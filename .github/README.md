<p align="center"><img src="../PrismFiles/assets/prism.svg" width="100" alt="Prism icon"></p>
<h1 align="center">Prism</h1>
<p align="center"><strong>Turn the Spotify playback bar into a fullscreen light show.</strong><br>Windows x64 · Spicetify · LGPL 2.1</p>

<p align="center"><a href="https://github.com/giannisigona2/Prism/releases/download/v15.3.1/Prism-15.3.1.zip"><strong>Download Prism 15.3.1 for Windows</strong></a> &nbsp; · &nbsp; <a href="#get-started">Installation</a> &nbsp; · &nbsp; <a href="#word-timing">Word timing</a></p>

| Prism | Christmas | New Year’s Eve |
| :---: | :---: | :---: |
| ![Turquoise and violet helix](docs/prism.webp) | ![Snow, sleigh and illuminated village](docs/christmas.webp) | ![Fireworks and clock](docs/newyear.webp) |
| Album colours and luminous tunnels | Snowfall, ornaments and a flying sleigh | Fireworks, local time and a countdown |

*Renderer previews with simulated beat input. The player adds the current track and lyrics.*

## Get started

1. Install [Spotify for Windows](https://www.spotify.com/download/windows/) directly from Spotify. Sign in and quit Spotify and any older Prism helper.
2. Download [Prism-15.3.1.zip](https://github.com/giannisigona2/Prism/releases/download/v15.3.1/Prism-15.3.1.zip) and extract the entire archive.
3. Double-click **Setup.bat** as your regular Windows user. If setup finds an existing installation, click **Update Prism** to reuse its folder, settings and cached lyrics. For a new installation choose an empty destination and click **Install Prism**. Keep the console open while setup downloads the runtime, builds the launcher and applies the extension.
4. Launch Spotify normally. Click **Prism** in the playback bar.

Setup adds **Prism Watcher** to your Windows Startup folder. It checks for Spotify every 1.5 seconds and starts the helpers only while Spotify runs. If the timing service stays offline, fullscreen suggests opening the **Spotify + Prism** desktop shortcut. To disable automatic launch, remove **Prism Watcher.lnk** from **shell:startup** and sign out and back in.

After successful installation, setup removes its own unchanged extracted release folder. It preserves the ZIP, modified folders and source checkouts. Choose a destination outside the extracted folder.

The switch beside Prism controls Spotify desktop styling. It starts off for new users and remembers an explicit choice. Setup uses the Windows taskbar pin option where available. If Windows requires a manual pin, right-click the desktop shortcut and choose **Pin to taskbar**. Fullscreen works with either setting. Use **Look** to step through scenes, right-click to go back, or leave it on **Auto** for beat-driven changes. Hover over volume to use the wheel. The track header shows **Word sync**, **Line sync** or **No lyrics**. Developer controls start off each session and can be enabled in settings. The seasonal clock uses Windows local time. Try Ripple, Iris, Braid, Facet and Magnet for individual letter animations.

## Word timing

Prism looks up the playing track and the next queued track. **Find timing** checks the current song in the bottom playback bar, a playlist entry or a search result. **✓ Word sync** means all vocal lines have word cues. **Prism unavailable** means no complete usable set was found or a provider failed. Click to retry. Native Spotify line lyrics may still appear. A complete set can still be inaccurate if the publisher used a different edit.

## What runs on your PC

- The Windows launcher reads the default audio output, including other applications, for visual effects. It uses no microphone and stores no audio. Exit Spotify completely to stop the helper.
- The local timing server and audio meter use loopback ports 17864 and 17865. No AI service or API key is required.
- Track IDs, ISRCs or title, artist and duration can go to AMLL via GitHub, LRCLIB, lrc.red and LyricsDB. Audio stays on your machine. Timing data lives under `data/Tracks` in your install folder. Preferences and imported lyrics use Spotify local storage.
- Setup needs internet access and the Windows .NET Framework compiler. It verifies portable Node.js and, when needed, [Spicetify](https://spicetify.app/docs/getting-started) downloads against pinned SHA-256 hashes. An existing CLI and profile are reused. A fresh CLI gets private configuration and state inside the install folder. Applying the extension changes Spotify and can restart it.

## Recovery and removal

If Spotify updates and Prism disappears, reapply your Spicetify configuration. For a private CLI, run the following from PowerShell in the **installed** folder.

```powershell
$env:SPICETIFY_CONFIG = "$PWD\config"
$env:SPICETIFY_STATE = "$PWD\state"
.\spicetify\spicetify.exe backup apply
```

Use the environment variables only if the private `config` folder exists. With an existing CLI, use `spicetify` instead. To remove the extension, run `spicetify config extensions Prism.js-` and `spicetify apply` with the same CLI. If Prism was your only mod and you want stock Spotify, use `spicetify restore` before removing the private CLI. Disable automatic launch as described above. Close Spotify, remove the desktop shortcut and delete only your installed Prism folder. Keep any data you want first.

On first install, setup saves the previous extension and shortcut when present as `previous.js` and `previous.lnk`. Restore the former to the profile’s `Extensions/Prism.js` and reapply, then restore the shortcut under its original name. The original profile settings are saved in `original.ini`.

## Development

Work in the PrismFiles directory with Node 24. Run `npm ci --ignore-scripts` and `npm test`. The extension is `src/Prism.js`, the Windows audio meter and launcher are in `src/Pulse.cs`, and the timing service starts at `src/server.cjs`. Tests use synthetic timing fixtures. Please leave recordings, personal caches and credentials out of pull requests.

Prism is independent of Spotify. See [LICENSE](../PrismFiles/LICENSE) and [NOTICE](../PrismFiles/NOTICE) for attribution and terms.
