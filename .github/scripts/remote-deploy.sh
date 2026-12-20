#!/usr/bin/env bash
# Runs ON THE VPS as the rootless deploy user, from the app directory (~/gmtechpartner by default).
# .github/workflows/deploy.yml copies it there with docker-compose.yml and prod.env (built from
# the site settings in the workflow env), then runs it over SSH with these variables (appleboy/ssh-action `envs:`):
#
#   IMAGE_NAME   ghcr.io/giusmento/gmtechpartner
#   IMAGE_TAG    short SHA to deploy (built by this run, or an existing tag on a rollback dispatch)
#   KEEP_IMAGES  images of this repository kept on the VPS (deployed + previous = rollback depth)
#   GHCR_USER / GHCR_TOKEN   pull credentials (the job's GITHUB_TOKEN), used with a private auth file
#
# Flow: preflight -> pull + arch check -> down (this project only) -> up -> health check on / and
# /success-stories.html, /products.html -> prune this repository's old images. If the health check fails, it restores the
# previous .env (previous tag) and starts that again, then exits 1 so the run still fails.
#
# The VPS is shared with other projects: this script never runs a global prune, `podman logout`,
# or `down` on another project, and it never touches ~/.config/containers/auth.json.
set -euo pipefail

: "${IMAGE_NAME:?IMAGE_NAME is required}" "${IMAGE_TAG:?IMAGE_TAG is required}"
: "${GHCR_USER:?GHCR_USER is required}" "${GHCR_TOKEN:?GHCR_TOKEN is required}"
KEEP_IMAGES="${KEEP_IMAGES:-2}"

PROJECT=gmtechpartner
CONTAINER=gmtechpartner-web
POD="pod_${PROJECT}"
C=(podman-compose -p "$PROJECT" -f docker-compose.yml)
REF="${IMAGE_NAME}:${IMAGE_TAG}"
export XDG_RUNTIME_DIR="${XDG_RUNTIME_DIR:-/run/user/$(id -u)}"

fail() { echo "::error::$*"; exit 1; }
# Value of KEY in an env file (last occurrence wins, surrounding quotes removed). Never printed.
env_get() { { grep -E "^$1=" "$2" || true; } | tail -n1 | cut -d= -f2- | sed -e "s/^[\"']//" -e "s/[\"']\$//"; }

dump_logs() {
  echo "::group::containers of ${POD}"; podman ps -a --filter "pod=${POD}" || true; echo "::endgroup::"
  echo "::group::logs ${CONTAINER}"; podman logs --tail 100 "$CONTAINER" 2>&1 || true; echo "::endgroup::"
}

# ---------------------------------------------------------------------------------------------
echo "=== preflight"
for bin in podman podman-compose curl; do command -v "$bin" >/dev/null || fail "$bin is not installed on the VPS"; done
[[ "$KEEP_IMAGES" =~ ^[1-9][0-9]*$ ]] || fail "KEEP_IMAGES must be a positive integer"
[ -f docker-compose.yml ] || fail "docker-compose.yml is missing in $(pwd)"
[ -s prod.env ] || fail "prod.env is missing or empty (it is written by the deploy workflow)"

HOST_PORT="$(env_get HOST_PORT prod.env)"
[[ "$HOST_PORT" =~ ^[0-9]+$ ]] && [ "$HOST_PORT" -ge 1024 ] && [ "$HOST_PORT" -le 65535 ] \
  || fail "HOST_PORT (deploy.yml env) must be a number between 1024 and 65535"
[ -n "$(env_get SERVER_NAME prod.env)" ] || fail "SERVER_NAME is missing or empty (deploy.yml env)"
bind="$(env_get HOST_BIND prod.env)"
[ -z "$bind" ] || [ "$bind" = "127.0.0.1" ] \
  || fail "HOST_BIND must be unset or 127.0.0.1: the host nginx proxy terminates TLS, the site must not be public"

# The port must be free, or already held by THIS project's container (a redeploy).
if command -v ss >/dev/null && grep -q . <<<"$(ss -Hltn "sport = :${HOST_PORT}")"; then
  running="$(podman inspect -f '{{.State.Running}}' "$CONTAINER" 2>/dev/null || echo false)"
  if [ "$running" != "true" ] || ! grep -q ":${HOST_PORT}\$" <<<"$(podman port "$CONTAINER" 2>/dev/null || true)"; then
    fail "host port ${HOST_PORT} is used by another process on the VPS: choose a free HOST_PORT in deploy.yml (or the HOST_PORT repo variable)"
  fi
fi

# New .env = the workflow's site settings + the values the deploy pins (the image tag is exactly the one built, never latest).
(
  umask 077
  { grep -vE '^(IMAGE_NAME|IMAGE_TAG|HOST_BIND|CONTAINER_NAME)=' prod.env || true
    echo "HOST_BIND=127.0.0.1"
    echo "CONTAINER_NAME=${CONTAINER}"
    echo "IMAGE_NAME=${IMAGE_NAME}"
    echo "IMAGE_TAG=${IMAGE_TAG}"
  } > .env.next
)
rm -f prod.env

# ---------------------------------------------------------------------------------------------
echo "=== login + pull ${REF}"
# Private auth file: other projects' registry logins on this VPS stay untouched.
REGISTRY_AUTH_FILE="$(mktemp)"; export REGISTRY_AUTH_FILE
echo '{}' > "$REGISTRY_AUTH_FILE"
trap 'rm -f "$REGISTRY_AUTH_FILE"' EXIT
printf '%s' "$GHCR_TOKEN" | podman login ghcr.io -u "$GHCR_USER" --password-stdin >/dev/null
podman pull --quiet "$REF" >/dev/null

case "$(uname -m)" in aarch64|arm64) host_arch=arm64 ;; x86_64|amd64) host_arch=amd64 ;; *) host_arch="$(uname -m)" ;; esac
img_arch="$(podman image inspect -f '{{.Architecture}}' "$REF")"
[ "$img_arch" = "$host_arch" ] || fail "image is ${img_arch} but the VPS is ${host_arch} (check platforms: in deploy.yml)"

# Previous deployment (for the automatic rollback): the .env currently in use.
PREV_TAG=""; PREV_NAME=""
if [ -f .env ]; then
  PREV_TAG="$(env_get IMAGE_TAG .env)"; PREV_NAME="$(env_get IMAGE_NAME .env)"
  cp -p .env .env.prev
fi
echo "previous tag: ${PREV_TAG:-none (first deploy)}"

# ---------------------------------------------------------------------------------------------
start_stack() {
  "${C[@]}" up -d || return 1
  podman pod exists "$POD" || { echo "::error::pod ${POD} was not created (podman-compose must run with pods)"; return 1; }
}

healthy() { # expected image ref, host port
  local want="$1" port="$2" path ok i
  for i in $(seq 1 30); do
    [ "$(podman inspect -f '{{.State.Running}}' "$CONTAINER" 2>/dev/null || echo false)" = "true" ] && break
    [ "$i" = 30 ] && { echo "::error::${CONTAINER} is not running"; return 1; }
    sleep 2
  done
  # Make sure the port answers from OUR container with the expected image, not from something else.
  [ "$(podman inspect -f '{{.ImageName}}' "$CONTAINER")" = "$want" ] \
    || { echo "::error::${CONTAINER} runs $(podman inspect -f '{{.ImageName}}' "$CONTAINER"), expected ${want}"; return 1; }
  for path in / /success-stories.html /products.html; do
    ok=0
    for i in $(seq 1 30); do
      if curl -fsS --max-time 5 -o /dev/null "http://127.0.0.1:${port}${path}"; then ok=1; break; fi
      sleep 2
    done
    [ "$ok" = 1 ] || { echo "::error::health check failed: http://127.0.0.1:${port}${path}"; return 1; }
    echo "OK   http://127.0.0.1:${port}${path}"
  done
}

rollback() {
  if [ -z "$PREV_TAG" ] || [ "$PREV_TAG" = "$IMAGE_TAG" ] || [ ! -f .env.prev ]; then
    echo "::error::no previous deployment to roll back to"; return 1
  fi
  local prev_ref="${PREV_NAME:-$IMAGE_NAME}:${PREV_TAG}" prev_port
  echo "=== automatic rollback to ${prev_ref}"
  podman image exists "$prev_ref" || podman pull --quiet "$prev_ref" >/dev/null || return 1
  "${C[@]}" down --remove-orphans || true
  cp -p .env.prev .env
  prev_port="$(env_get HOST_PORT .env)"
  start_stack && healthy "$prev_ref" "$prev_port"
}

# ---------------------------------------------------------------------------------------------
echo "=== stop the current gmtechpartner stack (this project only; nothing to stop on the first deploy)"
"${C[@]}" down --remove-orphans || true
mv .env.next .env

echo "=== start ${REF}"
if start_stack && healthy "$REF" "$HOST_PORT"; then
  echo "=== prune: keep ${KEEP_IMAGES} image(s) of ${IMAGE_NAME} (deployed + previous first); others are left alone"
  keep=("$IMAGE_TAG")
  if [ -n "$PREV_TAG" ] && [ "$PREV_TAG" != "$IMAGE_TAG" ] && [ "${PREV_NAME:-$IMAGE_NAME}" = "$IMAGE_NAME" ]; then
    keep+=("$PREV_TAG")
  fi
  while read -r tag; do # newest first
    [ -z "$tag" ] || [ "$tag" = "<none>" ] && continue
    case " ${keep[*]} " in *" ${tag} "*) continue ;; esac
    if [ "${#keep[@]}" -lt "$KEEP_IMAGES" ]; then keep+=("$tag"); continue; fi
    podman rmi "${IMAGE_NAME}:${tag}" >/dev/null || echo "kept ${IMAGE_NAME}:${tag} (in use)"
  done < <(podman image ls --filter "reference=${IMAGE_NAME}" --format '{{.Tag}}')
  echo "kept tags: ${keep[*]}"
  echo "=== deployed ${REF}"
  exit 0
fi

dump_logs
if rollback; then
  echo "::error::deploy of ${IMAGE_TAG} failed its health check; ROLLED BACK to ${PREV_TAG}, which is healthy"
else
  dump_logs
  echo "::error::deploy of ${IMAGE_TAG} failed and no healthy rollback was possible: manual intervention needed"
fi
exit 1
