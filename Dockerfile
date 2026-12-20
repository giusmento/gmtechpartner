# GM Tech Partner — static website served by nginx
ARG NGINX_VERSION=1.27-alpine
FROM nginx:${NGINX_VERSION}

# Server config is a template: the official image runs envsubst on
# /etc/nginx/templates/*.template at start-up (e.g. ${NGINX_PORT}).
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template

# Only the site itself goes into the image.
COPY index.html success-stories.html products.html /usr/share/nginx/html/
COPY css/ /usr/share/nginx/html/css/
COPY js/  /usr/share/nginx/html/js/

ENV NGINX_PORT=80
EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider "http://127.0.0.1:${NGINX_PORT}/" || exit 1
