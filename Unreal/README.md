# UltraRealFlightSim – Unreal Engine 5 + Cesium

**Top Priority: Maximum Detail**

This is the main development path for the ultra-realistic real-world flight simulator.

## Tech Stack
- Unreal Engine 5.4+ (Nanite + Lumen)
- Cesium for Unreal (real-world WGS84 terrain + imagery)
- Future: JSBSim or custom high-fidelity flight model
- High-detail aircraft (glTF / FBX with full control surface animation)

## Folder Structure
```
Unreal/
├── README.md                  ← this file
├── Docs/
│   ├── SetupGuide.md          ← step-by-step installation
│   ├── ProjectStructure.md
│   └── DetailStandards.md     ← what “ultra detailed” means for us
├── Content/                   ← (created inside Unreal Editor)
│   ├── Aircraft/
│   ├── Airports/
│   ├── Materials/
│   ├── UI/
│   └── Maps/
├── Source/                    ← C++ code (optional at start)
└── Config/
```

## Current Status
- Browser prototype (web/) remains as lightweight testbed
- Main simulator moves to Unreal Engine 5 + Cesium for Unreal
