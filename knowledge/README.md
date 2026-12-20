# Knowledge base — GM Tech Partner

Questa cartella è la **fonte di verità** sui contenuti dello studio (team, progetti e
qualsiasi area aggiunta in futuro). Il sito pubblico deriva da qui: quando un file
cambia, l'agente `knowledge-sync` allinea il sito.

La cartella non viene pubblicata: il Dockerfile copia solo HTML, CSS e JS.

## Convenzioni

- Un file `.md` per area, nome in minuscolo (`team.md`, `success_story.md`, `services.md`…).
- Lingua: `success_story.md` e `products.md` sono in inglese (testo pronto per il sito); gli altri file sono in italiano e vengono tradotti in inglese sul sito.
- Ogni file inizia con `# Titolo` e `Ultimo aggiornamento: AAAA-MM-GG`.
- Le entità hanno un ID stabile quando servono deep link o riferimenti (es. `P-01`).
- Ciò che non è definitivo si marca come **Placeholder** o **da definire**: il sito
  lo tiene con un commento `<!-- TODO: replace -->`.
- Riservatezza: tutto ciò che è marcato `Pubblicabile: No` / `Publishable: No` resta solo qui.

## Mappa knowledge → sito

Aggiungi una riga quando crei una nuova area. Se una riga manca, `knowledge-sync`
propone dove pubblicare l'area e chiede conferma prima di creare nuove sezioni.

| File | Destinazione sul sito | Cosa allineare | Regole |
|------|-----------------------|----------------|--------|
| `team.md` | `index.html` → `#network` (People) | ordine card, nome, titolo, badge ruolo, bio, expertise, link | Founder/Principal = badge pieno, Associate = badge muted; personaggi illustrati finché non ci sono foto/nomi reali |
| `success_story.md` | `success-stories.html` → story list | storie (titolo = `Project name`), categoria, settore, cliente, challenge, outcome, stack | solo `Publishable: Yes` o `Anonymous` (senza nome cliente); `id` stabile per i deep link |
| `products.md` | `products.html` → sezioni Services e Open source | card per prodotto: nome, tagline, tipo, pricing (services) o licenza (open source), descrizione, feature, stack, link sito/repo | solo `Publishable: Yes`; campi "to be confirmed" restano TODO sul sito |

### Aree previste (non ancora create)

Esempi di aree che potranno essere aggiunte, con la destinazione probabile:

| File | Destinazione probabile |
|------|------------------------|
| `company.md` | Hero, footer (ragione sociale, P.IVA), meta tag |
| `services.md` | `index.html` → `#expertise` (discipline e "How we work") |
| `partners.md` | `index.html` → `#network` (International collaboration) |
| `contacts.md` | `index.html` → `#contact`, footer, link social |
