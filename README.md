# UltraRealFlightSim

**One repository. Maximum detail.**

Ultra-realistic flight simulator project with the goal of getting as close as possible to Microsoft Flight Simulator level realism, with real-world Earth so you can find real places.

**TOP PRIORITY: DETAILED COMES FIRST.**

---

## Current Focus (Active)

### 1. Web Version (Browser-based)
Located in the `/web` folder.

- Runs entirely in the browser
- **Zero downloads for players**
- Uses CesiumJS for real-world terrain and satellite imagery
- Goal: Make it as detailed as possible in a web environment (similar direction to GeoFS, but with much deeper systems)

### 2. Aircraft Systems Documentation
Located in the `/systems` folder (being built).

Extremely detailed documentation and logic for real aircraft systems:
- Flight Controls
- Autopilot & FMS
- Electrical, Fuel, Hydraulics
- Pneumatics & ECS
- Landing Gear & Brakes
- Performance models
- Normal, Abnormal & Emergency procedures

This systems knowledge will be used in both the web version and any future versions.

---

## Repository Structure (Simplified)

```
UltraRealFlightSim/
├── README.md                 ← You are here
├── web/                      ← Browser version (CesiumJS) - CURRENT ACTIVE WORK
├── systems/                  ← Detailed aircraft systems documentation
├── docs/                     ← Architecture, roadmap, guides
└── Unreal/                   ← Original Unreal Engine notes (paused)
```

---

## How to try the Web Version

1. Go to the `web` folder
2. Open `index.html` in a modern browser  
   (or we can enable GitHub Pages later for a public link)

---

## Project Philosophy

- Detail comes first
- Real-world Earth is the goal
- Systems should be as realistic as possible
- Prefer solutions that players can use with zero downloads when possible

---

## Related older repos (will be cleaned up)

Previously separate repositories are being merged into this single one so everything stays in one place.

**This is now the only repository you need to care about.**
