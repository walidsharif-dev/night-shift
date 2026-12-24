# Night Shift v0.1.0

First experimental release candidate for this browser simulation. [Open Night Shift](https://walidsharif-dev.github.io/night-shift/) or [watch the walkthrough](https://walidsharif-dev.github.io/night-shift/watch.html).

## Try it

Three simulated robots share a quay. Closing the middle lane takes the blue robot from 16 to 22 seconds. Its neighbours still arrive in 16.

## Included

- Six dispatch orders across 65 simulated closures.
- A 36-second recording, English captions, transcript and still preview.
- A method note, public roadmap and reporting guides.

## Verify locally

Run `node build.mjs` with Node.js 24. The build checks the model and creates `dist/index.html`. Open the file in a modern browser for the offline experiment. The walkthrough and related projects use separate files.

**Scope.** The planner assumes point vehicles and fixed speeds. It cannot predict the behaviour of real vehicles.
