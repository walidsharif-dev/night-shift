# Night Shift · Harbour robotics simulator

Three simulated robots share a quay. Closing the middle lane takes the blue robot from 16 to 22 seconds. Its neighbours still arrive in 16.

**[Try Night Shift](https://walidsharif-dev.github.io/night-shift/)** · [Watch the 36-second film](https://walidsharif-dev.github.io/night-shift/watch.html) · [Transcript](media/TRANSCRIPT.md) · [Release notes](RELEASE.md)

[![An illustrated quay with three illuminated routes, cargo cranes and a ship](media/cover.jpg)](https://walidsharif-dev.github.io/night-shift/)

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

The homepage uses the same A* reservation engine as Detour. A snapshot is kept here so it builds independently. Compare the two copies when modifying either planner. The illustrations in the gallery are captures from the running experiments.

The harbour is fictional. The model assumes one cell per second, fixed priorities and no acceleration or turn penalty. The benchmark below holds the deadline at 40 seconds.

## When a different dispatch order helps

[Inspect the closure map](https://walidsharif-dev.github.io/night-shift/dispatch.html) or download the [full comparison](closures.csv).

With Bay 04 selected, the yard has 71 lane cells. Remove the six starts and destinations from consideration. For each of the remaining 65 cells, close just that cell and run all six planning orders. This gives 390 simulated runs.

| Priority choice | Shifts with three deliveries | Slowest completed shift |
| --- | ---: | ---: |
| 01, 02, 03 (browser default) | 61 of 65 | 28 s |
| 02, 03, 01 | 57 of 65 | 22 s |
| Fastest complete order for each closure | 65 of 65 | 22 s |

Try closing (12, 1) in Detour. R02 cannot complete its route under the default priority. The same thing happens at (13, 1), (14, 1) and (15, 1). Giving R02 first choice and R01 last solves these four, but loses eight other shifts. The best order depends on the blockage.

The comparison uses full knowledge of a single closure before planning starts. The browser still runs the original fixed order. This benchmark says nothing about reliability in a working port.

Run `node benchmark.mjs` for the summary or `node benchmark.mjs --csv` for the full [results](closures.csv). Each three-digit column gives the order of the robot IDs. Values are the last delivery time in simulated seconds. A blank marks an incomplete shift. The build compares the regenerated CSV with the checked-in results.


## Does the deadline change the preferred order?

Keep the 40-second planning horizon. In [closures.csv](closures.csv), count non-blank values at or below each arrival cut-off. Each column covers the same 65 closures.

| Arrival cut-off | Order 123 | Order 231 | Best order for each known closure |
| --- | ---: | ---: | ---: |
| 20 s | 20 | 20 | 20 |
| 22 s | 56 | 57 | 65 |
| 40 s | 61 | 57 | 65 |

The ranking reverses between 22 and 40 seconds. The difference depends on how late a delivery may be and still count. [HARBOUR 2050](https://walidsharif.com/research/harbour-2050/) asks what happens when the final crane lift also has to finish in time.

[Innovation Laboratory](https://walidsharif.com/lab/)

## Run and verify

Use Node.js 24. The build needs no package downloads, hosted model or API key.

```sh
node --test test.mjs verify-types.mjs
node build.mjs
```

[The model](engine.mjs) calculates the result. [The interface](app.mjs) reads inputs and draws the view. [The build](build.mjs) combines both with the styles and shell into `dist/index.html`. Open that file directly for a single experiment. For the full journey, serve sibling project folders under their repository names. [Setup and feedback](CONTRIBUTING.md) explains how.

[Full screenshot](preview.jpg) · [Animated excerpt](media/preview.webp) · [Download MP4](media/demo.mp4) · [English captions](media/demo.vtt)

## What comes next

Repeat the 65 single closures at 20 and 40 seconds. Count completed shifts by priority and separate deadlines from lost paths.

[Roadmap](ROADMAP.md) · [Issues](https://github.com/walidsharif-dev/night-shift/issues) · [Security](SECURITY.md) · [Changes](CHANGELOG.md) · [Editorial Policy](https://walidsharif.com/editorial-policy/)

## Credits

This fictional experiment is part of [Night Shift](https://walidsharif-dev.github.io/night-shift/), a portfolio by [Walid Sharif](https://walidsharif.com/) in Perth, Western Australia. The project uses simulated data. The GitHub mark identifies the profile link and belongs to GitHub. The recording shows the local application with simulated inputs. The code and artwork have no general reuse licence.
