<p align="center"><img src="../PrismFiles/assets/prism.svg" width="90" alt="Prism"></p>
<h1 align="center">Prism</h1>
<p align="center">Fullscreen Spotify visuals that move with the beat. Word-synced effects for Spicetify.</p>
<p align="center"><a href="https://github.com/giannisigona2/Prism/releases/download/v17.4/Prism-17.4.zip"><strong>Download Prism 17.4 for Windows x64</strong></a></p>

| Prism | Christmas | New Year’s Eve |
| :---: | :---: | :---: |
| ![Neon helix](docs/prism.webp) | ![Snowy village](docs/christmas.webp) | ![Midnight fireworks](docs/newyear.webp) |

### Install or update

1. Sign in to [Spotify for Windows](https://www.spotify.com/download/windows/), then quit Spotify.
2. Extract the ZIP and run **Setup.bat**. Setup handles Spicetify and keeps existing Prism settings and lyrics.
3. Open Spotify and click **Prism** in the playback bar. Click **↺** on **Look** to return to Auto.

### Prism Creator · 17.4

Open **Prism Creator** from your desktop for vertical 1080p exports at 60 or 90 fps. Requires Edge or Chrome and FFmpeg (`winget install Gyan.FFmpeg`).

- Drop in an **MP3**, paste its Spotify track link and click **Render queue**. Creator analyses the vocals and beat locally and exports an MP4 with AAC audio.
- Paste a Spotify link to match a tagged recording in Videos/Prism or your output folder. Missing audio blocks export unless you select **Silent video only**.
- Import your MP4 to keep its audio and rebuild the visuals. Add a track link if identification fails.

English vocal analysis runs locally. First use downloads ~55 MB. Line timings and difficult matches trigger a second model (~160 MB) that aligns the known lyrics to the audio. Creator checks difficult vocals in up to five passes and reports how many word times are estimated. Use **Save to** to choose a drive with enough space.

For live recording in Spotify, press **C**. Only share audio you have permission to use.

<details>
<summary>Privacy, startup and removal</summary>

Prism checks GitHub for updates when Spotify starts. Choose **Update** beside Prism or in fullscreen to install a verified release. Spotify restarts automatically once the update succeeds.

Prism reads system audio, including other apps, while Spotify runs. No microphone or audio uploads. Only Creator recording saves Spotify audio, with temporary files during export. Timing providers can receive track IDs, artist, title and duration.

To disable automatic startup, remove **Prism Watcher** from `shell:startup` and sign out and back in. Use **Spotify + Prism** to start manually.

To remove Prism, run `spicetify config extensions Prism.js-` then `spicetify apply`. For a bundled CLI, use `.\spicetify\spicetify.exe` from the install folder. If it has a private `config` folder, first set `$env:SPICETIFY_CONFIG="$PWD\config"` and `$env:SPICETIFY_STATE="$PWD\state"` in PowerShell. Back up `data/Tracks` before deleting the installation.

</details>

[License](../PrismFiles/LICENSE) · [Credits](../PrismFiles/NOTICE) · Independent of Spotify
