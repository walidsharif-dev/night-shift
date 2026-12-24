# Night Shift roadmap

## Working today

Three simulated robots share a quay. Closing the middle lane takes the blue robot from 16 to 22 seconds. Its neighbours still arrive in 16.

The planner assumes point vehicles and fixed speeds. It cannot predict the behaviour of real vehicles.

## Next experiment

**Compare two deadlines.** Repeat the 65 single closures at 20 and 40 seconds. Count completed shifts by priority and separate deadlines from lost paths.

## Later possibilities

- Measure how often a second blockage changes which robot should go first.
- Could an online planner recover after a mid-shift closure without restarting the entire shift?

These are open research questions and proposals. Timing depends on the evidence and available contributors. [Share a finding](https://github.com/walidsharif-dev/night-shift/issues/new/choose) or see the [portfolio roadmap](https://github.com/walidsharif-dev/walidsharif-dev/blob/main/ROADMAP.md).
