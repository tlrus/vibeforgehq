# VibeForge landing page

This directory contains the restored static site. The latest first-screen animation and its playback controls are on [the English page](en.html). The [Russian page](ru.html) and the pilot and stabilization pages use assets from the same directory.

Open `en.html` directly, or run a local HTTP server from the repository root.

```sh
python -m http.server 8000 --directory sites/recovered-landing
```

Then open [the local English preview](http://localhost:8000/en.html). The site has no build step. External booking and contact links use the network.
