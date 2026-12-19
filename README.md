# The Quiet Arcana

A Thai-language tarot app for self-reflection. Choose a spread, draw from a 78-card Rider–Waite–Smith deck, and reveal each card at your own pace.

**[Open The Quiet Arcana on GitHub Pages](https://panuwizzle.github.io/the-quiet-arcana/)**

## Choose a spread

| Spread | What you'll explore |
| --- | --- |
| 3 cards (3 ใบ) | Past, present, and future |
| 5 cards (5 ใบ) | The situation, challenge, underlying factors, advice, and likely outcome |
| Celtic Cross (10 ใบ) | A deeper look at the question, including outside influences, hopes, and fears |

Select a spread and tap **เริ่มเปิดไพ่** to begin. Pick cards from the fan until the spread appears. Tap any card to reveal it and read its position and meaning in Thai. Each card can appear upright (ตั้งตรง) or reversed (กลับหัว).

## Run locally

Open [index.html](index.html) directly in a browser for a quick preview. The app includes a copy of the card meanings for local file use.

To preview changes to [card-meanings.json](card-meanings.json), run this command from the repository root with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). No build step or package installation is required.

## Edit the deck

- [index.html](index.html) contains the layout, styles, reading logic, spread positions, and embedded meanings.
- [card-meanings.json](card-meanings.json) provides the Thai `upright` and `reversed` meanings when served over HTTP or HTTPS. Keep the `embedded-meanings` block in `index.html` in sync so local previews and the hosted site show the same text.
- [Cards/](Cards/) contains the card faces and `CardBacks.jpg`. Each card key matches its image filename without the extension, such as `17-TheStar` and `Cards/17-TheStar.jpg`. Preserve capitalization for GitHub Pages.

## License and artwork

The project is dedicated to the public domain under [CC0 1.0 Universal](LICENSE).

Card artwork comes from [Rider-Waite Smith Tarot Cards (CC0) via luciellaes](https://luciellaes.itch.io/rider-waite-smith-tarot-cards-cc0).

## Install and use offline

Open the HTTPS site online and wait for **พร้อมใช้ออฟไลน์**. This confirms the page, all 78 card faces, the card back, meanings, manifest, and icons are cached. Google Fonts are optional; system fonts work offline.

Use your browser's Install app / Add to Home Screen / Create shortcut command. On iPhone or iPad, use Safari → Share → Add to Home Screen. Icons are provided at 192 and 512 pixels, with a separate 180-pixel Apple Touch icon.

For a travel check, close the app after it is ready, enable airplane mode, reopen from the home-screen icon, and draw and reveal all ten Celtic Cross cards. If preparation fails, reconnect and reload. Browser storage can be cleared or evicted; open online and check readiness again before travelling.

Service workers require HTTPS or localhost; opening `index.html` directly does not install offline support. No hosting migration is needed. When changing app files or artwork, bump `CACHE_NAME` in `sw.js` to refresh the offline bundle. The new worker activates only after every required asset downloads successfully; older caches for this app are then removed.
