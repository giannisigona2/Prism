<p align="center"><img src="../PrismFiles/assets/prism.svg" width="90" alt="Prism"></p>
<h1 align="center">Prism</h1>
<p align="center">Fullscreen Spotify visuals that move with the beat. Word-synced lyrics when available.</p>
<p align="center"><a href="https://github.com/giannisigona2/Prism/releases/download/v15.4/Prism-15.4.zip"><strong>Download Prism 15.4 for Windows x64</strong></a></p>

| Prism | Christmas | New Year’s Eve |
| :---: | :---: | :---: |
| ![Neon helix](docs/prism.webp) | ![Snowy village](docs/christmas.webp) | ![Midnight fireworks](docs/newyear.webp) |

### Install or update

1. Sign in to [Spotify for Windows](https://www.spotify.com/download/windows/), then quit Spotify.
2. Extract the ZIP and run **Setup.bat**. Setup handles Spicetify and keeps existing Prism settings and lyrics.
3. Open Spotify and click **Prism** in the playback bar. Choose **Look → Auto** for beat-driven switching.

**New in 15.4** · Five new text effects, smoother transitions and a timing fix for *Girls Like*.

<details>
<summary>Privacy, startup and removal</summary>

Prism reads system audio, including other apps, while Spotify runs. No microphone, audio uploads or recordings. Timing providers can receive track IDs, artist, title and duration.

To disable automatic startup, remove **Prism Watcher** from `shell:startup` and sign out and back in. Use **Spotify + Prism** to start manually.

To remove Prism, run `spicetify config extensions Prism.js-` then `spicetify apply`. For a bundled CLI, use `.\spicetify\spicetify.exe` from the install folder. If it has a private `config` folder, first set `$env:SPICETIFY_CONFIG="$PWD\config"` and `$env:SPICETIFY_STATE="$PWD\state"` in PowerShell. Back up `data/Tracks` before deleting the installation.

</details>

[License](../PrismFiles/LICENSE) · [Credits](../PrismFiles/NOTICE) · Independent of Spotify
