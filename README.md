# izzylocks-cartoon

Renders the Izzylocks daily "30 days, you decide" cartoon (a family locksmith adventure).

- `lib/rig.js`: the cast. Each character is a vector rig (body, poses, expressions, mouth).
- `lib/sets.js`: the places and props, including the lock shop, a customer's front door, the van, keys, padlocks and safes.
- `lib/engine.js`: draws one frame for any time `t`: camera, acting, lip sync, pop-ups, captions, scoreboard and vote card.
- `build.js`: turns an episode file into a HyperFrames project.
- `render_episode.js`: downloads the voice lines, tightens pauses (max 0.3 s), speeds up 1.08x, gets exact word times, adds sound effects, builds, checks and renders.
- `tools/stills.js`: model sheets and set stills for review.
- `.github/workflows/render.yml`: n8n calls this with an episode file; the finished mp4 is published as a release and n8n is told the URL.

HyperFrames is pinned to 0.9.99 in package.json. Episode files live in `episodes/`. Rules live in CLAUDE.md.
