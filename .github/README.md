<p align="center"><img src="../PrismFiles/assets/prism.svg" width="90" alt="Prism"></p>
<h1 align="center">Prism</h1>
<p align="center">Fullscreen Spotify visuals that move with the beat. Word-synced effects for Spicetify.</p>
<p align="center"><a href="https://github.com/giannisigona2/Prism/releases/download/v16.27/Prism-16.27.zip"><strong>Download Prism 16.27 for Windows x64</strong></a></p>

| Prism | Christmas | New Year’s Eve |
| :---: | :---: | :---: |
| ![Neon helix](docs/prism.webp) | ![Snowy village](docs/christmas.webp) | ![Midnight fireworks](docs/newyear.webp) |

### Install or update

1. Sign in to [Spotify for Windows](https://www.spotify.com/download/windows/), then quit Spotify.
2. Extract the ZIP and run **Setup.bat**. Setup handles Spicetify and keeps existing Prism settings and lyrics.
3. Open Spotify and click **Prism** in the playback bar. Click **↺** on **Look** to return to Auto.

**16.27** · Creator keeps sampling in the background. Sharper 1080 × 1920 exports at 60 fps with timestamped audio. Live visuals still support 240 fps.

Press **C**, enter **Songs to record**, click **Record MP4**, then play. Prism counts the current song first, pauses after the last and exports one MP4 per song to Videos/Prism. Leave blank for manual clips.

Queue limit is 99 songs or 60 minutes. Keep Spotify open during export. Requires Windows 11 and FFmpeg (winget install Gyan.FFmpeg). Only record audio you have permission to share.

<details>
<summary>Privacy, startup and removal</summary>

Prism checks GitHub for updates when Spotify starts. Choose **Update** beside Prism or in fullscreen to install a verified release. Spotify restarts automatically once the update succeeds.

Prism reads system audio, including other apps, while Spotify runs. No microphone or audio uploads. Only Creator recording saves Spotify audio, with temporary files during export. Timing providers can receive track IDs, artist, title and duration.

To disable automatic startup, remove **Prism Watcher** from `shell:startup` and sign out and back in. Use **Spotify + Prism** to start manually.

To remove Prism, run `spicetify config extensions Prism.js-` then `spicetify apply`. For a bundled CLI, use `.\spicetify\spicetify.exe` from the install folder. If it has a private `config` folder, first set `$env:SPICETIFY_CONFIG="$PWD\config"` and `$env:SPICETIFY_STATE="$PWD\state"` in PowerShell. Back up `data/Tracks` before deleting the installation.

</details>

[License](../PrismFiles/LICENSE) · [Credits](../PrismFiles/NOTICE) · Independent of Spotify
