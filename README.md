# Nova Elegance — official store

Live: https://novaelegance.github.io · Admin: https://novaelegance.github.io/admin.html

- `index.html` — the shop. It renders everything from `data/store.json`.
- `data/store.json` — products, prices, sizes, texts, Drop teaser, FAQ, contact settings.
- `images/` — product photos.
- `admin.html` — admin panel. Log in with a fine-grained GitHub token (Contents: read & write on this repo only). Every "Publish" makes one commit with the new photos + store.json; GitHub Pages redeploys in ~1 minute.

Orders and waitlist sign-ups are emailed through formsubmit.co to the address set in the admin.
