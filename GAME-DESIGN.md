# PORTOBBLE — Master Design & Technical Reference

## v0.7 development

The owner approved HF03 as the default orthographic presentation across all 50 levels. Vehicles follow the deck during heel and travel. The original grid and gameplay rules remain authoritative.

PORTOBBLE's core loop is **load → balance → plan exit → sail**. A good load must satisfy all three pillars: **space + weight + exit order**.

## Space

The ferry has two independent lanes with five cells each and an exit at the right. A vehicle occupies consecutive cells equal to its configured length. It cannot overlap, cross lanes, or extend beyond a lane. The v0.1 fleet is motorcycle (1 cell), car (2), van (2), ambulance (2), and truck (3).

## Weight

Each vehicle has a central, data-defined weight. A level also defines the ferry's maximum total weight. SAIL rejects a load above that limit.

## Balance

Lane A contributes negative vehicle weight and Lane B contributes positive vehicle weight. Balance is `Lane B weight − Lane A weight`. A load is safe when the absolute value is within the level's configured tolerance. This deterministic value drives labels and the on-screen needle; the small ferry tilt is visual feedback only.

## Exit order

Both lane exits are on the right. A priority vehicle is blocked when another vehicle occupies cells between its front and its lane's exit. From Level 6 onward the ambulance must be able to exit first. SAIL names both the blocked vehicle and blocker, while successful priority levels animate unloading in order.

## Stars

- 1 star: complete inside `balanceTolerance` but outside `goodBalanceThreshold`.
- 2 stars: complete at or inside the level's `goodBalanceThreshold`.
- 3 stars: complete at or inside the level's `perfectBalanceThreshold` (which need not be zero).

Each level configures all three values separately, and the thresholds are inclusive. Speed is never scored.

## Level progression

The campaign contains 50 handcrafted levels. Level 1 starts unlocked. Completion unlocks the next level and retains the best stars locally. Mastery objectives add replay goals such as move limits, perfect balance or avoiding rejected placements.

## Routes and manifests

- Levels 1–10 teach loading, balance and priority. Chapter 1 crosses open water without a named destination.
- Levels 11–20 introduce destinations and ordered unloading. Port IDs A–D map to Brindle Bay, Seabrook Harbour, Marlow Quay and Ironhaven Port in `src/data/ports.ts`.
- Levels 21–30 add tide constraints. Check each leg after departing cargo has been removed.
- Levels 31–40 introduce intermediate pickups. Through-cargo stays locked. Players may arrange the new manifest before sailing again.
- Levels 41–50 combine the established constraints.

## Architecture and invariants

Phaser 3 renders a 390 × 700 portrait scene. TypeScript and Vite build the web client. Level definitions live in `src/data`. Rules and the solver own logical placement, weight, legal departures and results. `SaveSystem` persists local progress under `portobble-save-v1`.

`GameScene` animates the ferry and attaches loaded vehicles to deck-local anchors. `FerryTransformMapper` projects those anchors to the screen and maps the dragged centre back into deck space for previews and drops. Waiting cargo remains on the quay. Destination, priority and lock indicators follow the vehicle. Cargo stays attached until its individual unloading animation starts.

The origin clears to the left before open water. A named destination enters from the right and settles before unloading and pickups. The ramp follows the hull.

## HF03 review and QA

Run `npm run dev`. Open `/?debug&level=2&review` to drag manually. Use Level 3 for unsafe tilt and Level 45 with `&solve` for a loaded priority route. Use an isolated browser origin for debug play. Add `&fps` to sample average frame rates by phase.

Open / for normal play. HF03 loads one ferry, five vehicle types and four ports in WebP. `?art=hf03` still works. `?art=hf02` selects the SVG set and `?visual=legacy` overrides both for the original presentation. Only the selected family is loaded. Use Level 45 to review a full deck and Level 31 for pickup and lock badges.

For presentation changes, check transform round trips, tilted placement, Undo, Reset, unloading and pickups. Run focused Vitest checks and `npm run build`. Reserve full regression for shared rule changes, unexpected failures or release closure.

## HF03 performance on PC-A10

The owner accepted the HF03 artwork and ferry attachment. The asset switch remains available for comparison. HF03 uses Phaser Canvas on Windows when the browser reports up to four logical processors. Other configurations retain Phaser AUTO. Canvas reuses a gradient texture because it ignores the WebGL graphics gradient command.

In foreground desktop Chrome on PC-A10, run `/?debug&level=45&review&solve&sail&fps` on a local test origin. Add `&autoRenderer` to compare with Phaser AUTO. The meter counts frame intervals from the first sailing update through the final unload, including intermediate stops. It freezes at completion. These are game-loop samples. The older 15.9 FPS sample included time on the results screen.

| Renderer | Three runs (FPS) | Median FPS | Frame intervals over 50 ms | Median crossing |
| --- | --- | ---: | ---: | ---: |
| AUTO (WebGL) | 19.2, 20.1, 19.3 | 19.3 | 256/619 | 10.62 s |
| Canvas | 49.2, 42.4, 46.1 | 46.1 | 5/1150 | 8.39 s |

Both sets used the same development server, verified solution and original animation durations. The Windows selection is a hardware heuristic tested on this PC. Other GPUs may behave differently.
