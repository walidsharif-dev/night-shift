# Night Shift

A lane closes at midnight. Can the robots finish the shift?

**[Try Night Shift](https://walidsharif-dev.github.io/night-shift/)** · [Night Shift portfolio](https://walidsharif-dev.github.io/night-shift/) · [Walid Sharif](https://github.com/walidsharif-dev)

[![Night Shift running in a desktop browser](preview.jpg)](https://walidsharif-dev.github.io/night-shift/)

| Experiment | The question | Explore |
| --- | --- | --- |
| **Detour** | Can a fleet recover from a blocked lane? | [Try it](https://walidsharif-dev.github.io/detour/) · [Source](https://github.com/walidsharif-dev/detour) |
| **Reach** | Can the crane reach that container? | [Try it](https://walidsharif-dev.github.io/reach/) · [Source](https://github.com/walidsharif-dev/reach) |
| **Dock School** | Can a rover learn its route by trial and error? | [Try it](https://walidsharif-dev.github.io/dock-school/) · [Source](https://github.com/walidsharif-dev/dock-school) |
| **Pilot or Pass?** | Would you fund a harbour robotics trial? | [Try it](https://walidsharif-dev.github.io/pilot-or-pass/) · [Source](https://github.com/walidsharif-dev/pilot-or-pass) |
| **Lightwake** | What would a night of robot movement look like as art? | [Try it](https://walidsharif-dev.github.io/lightwake/) · [Source](https://github.com/walidsharif-dev/lightwake) |

## Inside the harbour

**Close the lane** to divert R01. The original route stays visible as a dotted line. A trip from the west gate to Bay 04 takes 16 seconds in the open case and 22 after the closure. The other two robots can still deliver at 16 seconds. Open Detour to inspect the paths one second at a time, then pass the run to Lightwake to print it.

## Rendering and assumptions

The canvas projects the Detour grid onto two sloping axes. The vessel, quay, cranes, containers, contour lines and lights form a static layer. Each animation frame projects vehicle positions interpolated from the computed route. Animation speed only affects playback. The result is measured in simulated seconds. A reduced-motion preference leaves the scene paused until requested.

The homepage uses the same A* reservation engine as Detour. A snapshot is kept here so it builds independently. The integration checks compare the two copies. The illustrations in the gallery are captures from the running experiments.

The harbour is fictional. The model assumes one cell per second, fixed priorities and no acceleration or turn penalty. A useful follow-up would compare congestion under several dispatch priority orders and different shift deadlines.

## Run and verify

Use Node.js 24. There are no package downloads, API keys or runtime dependencies. Run these commands from this repository.

```sh
node --test test.mjs verify-types.mjs
node build.mjs
```

Open `dist/index.html` directly for this experiment. To follow links between projects, serve sibling folders under their repository names or use the published sites. The preview in the release bundle includes all six pages in one file.

The build checks syntax, runtime data types and model behaviour before producing a self-contained HTML page. The Pages workflow tests pull requests. It publishes successful builds from main when Pages uses GitHub Actions. The standalone browser entry point is `app.mjs`, and `engine.mjs` contains the calculation model.

## Credits

Part of Walid Sharif’s Night Shift, developed with AI assistance from OpenAI Codex. The fictional data, graphics and interface were created for this project. The GitHub mark identifies the profile link and belongs to GitHub. No third-party runtime libraries, tracking scripts or hosted fonts are included.
