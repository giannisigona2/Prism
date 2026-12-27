<p align="center"><img src="../PrismFiles/assets/prism.svg" width="90" alt="Prism"></p>
<h1 align="center">Prism</h1>
<p align="center">Fullscreen Spotify visuals that move with the beat. Word-synced effects for Spicetify.</p>
<p align="center"><a href="https://github.com/giannisigona2/Prism/releases/download/v16.6/Prism-16.6.zip"><strong>Download Prism 16.6 for Windows x64</strong></a></p>

| Prism | Christmas | New Year’s Eve |
| :---: | :---: | :---: |
| ![Neon helix](docs/prism.webp) | ![Snowy village](docs/christmas.webp) | ![Midnight fireworks](docs/newyear.webp) |

### Install or update

1. Sign in to [Spotify for Windows](https://www.spotify.com/download/windows/), then quit Spotify.
2. Extract the ZIP and run **Setup.bat**. Setup handles Spicetify and keeps existing Prism settings and lyrics.
3. Open Spotify and click **Prism** in the playback bar. Click **↺** on **Look** to return to Auto.

**New in 16.6** · **Surprise** keeps your bass EQ steady, with softer repeats and no synth drops. Quit and reopen Spotify after updating.

<details>
<summary>Privacy, startup and removal</summary>

Prism checks GitHub for updates when Spotify starts. Choose **Update** beside Prism or in fullscreen to install a verified release. Spotify may restart during an update.

Prism reads system audio, including other apps, while Spotify runs. Surprise uses a separate one-second Spotify-only buffer in memory for repeats on supported Windows devices. Repeats play through the default Windows output. No microphone, audio uploads or saved recordings. Timing providers can receive track IDs, artist, title and duration.

To disable automatic startup, remove **Prism Watcher** from `shell:startup` and sign out and back in. Use **Spotify + Prism** to start manually.

To remove Prism, run `spicetify config extensions Prism.js-` then `spicetify apply`. For a bundled CLI, use `.\spicetify\spicetify.exe` from the install folder. If it has a private `config` folder, first set `$env:SPICETIFY_CONFIG="$PWD\config"` and `$env:SPICETIFY_STATE="$PWD\state"` in PowerShell. Back up `data/Tracks` before deleting the installation.

</details>

[License](../PrismFiles/LICENSE) · [Credits](../PrismFiles/NOTICE) · Independent of Spotify
