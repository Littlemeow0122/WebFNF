# WebFNF

This is a standalone HTML5/JavaScript build of Friday Night Funkin'. The
browser entry point is [`index.html`](./index.html); its JavaScript bundle and
original game assets are copied into this workspace, so the page does not load
files from `Funkin/`.

Run it from this directory over HTTP:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Do not open `index.html` with `file://`;
the browser needs HTTP to load the game assets. Haxe, Haxelib, and Lime were
used to create the build, but are not needed to run it. The page stays black
until the browser confirms that the original DS-Digital font has loaded.

The service worker caches a small, explicit set of menu images and their
sprite metadata for later visits. It does not cache `Funkin.js` or `web.js`.
