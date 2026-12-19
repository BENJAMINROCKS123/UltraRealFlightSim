# UltraRealFlightSim – Setup Guide (Unreal Engine 5 + Cesium)

**Goal:** Maximum possible detail (Microsoft Flight Simulator class)

---

## 1. What You Need to Install

### Required
1. **Epic Games Launcher**  
   https://www.epicgames.com/store/en-US/download

2. **Unreal Engine 5.4 or newer** (5.5 recommended if available)  
   - Open Epic Games Launcher → Unreal Engine tab → Install Engine

3. **Visual Studio 2022** (for C++ support)  
   - Workload: “Game Development with C++”  
   - Also install “Windows 10/11 SDK”

4. **Cesium for Unreal Plugin**  
   - Inside Unreal Editor: Edit → Plugins → search “Cesium” → Install “Cesium for Unreal”  
   - Or from Fab / Epic Marketplace

5. **Git** (you already have the repo)

### Recommended
- At least **32 GB RAM** (64 GB ideal)
- Strong GPU (RTX 3070 / 4060 or better recommended for Nanite + Lumen)
- SSD with 200 GB+ free space

---

## 2. Create the Unreal Project

1. Open **Epic Games Launcher** → Unreal Engine → Launch
2. Click **Games** → **Blank** (or Third Person for quick start)
3. Project Settings:
   - C++ (recommended) or Blueprint
   - Maximum Quality
   - Raytracing enabled (optional but good)
   - Project Name: `UltraRealFlightSim`
   - Location: somewhere outside the GitHub folder first (we will move content later)

4. Once the project opens:
   - Enable Plugin: **Cesium for Unreal**
   - Restart the editor when asked

---

## 3. Add Cesium to the Level

1. In the Place Actors panel, search for **Cesium Georeference**
2. Drag **Cesium Georeference** into the level
3. Drag **Cesium World Terrain** into the level
4. Drag **Cesium Ion Raster Overlay** (Bing or Google aerial imagery)
5. Create a free Cesium ion token (same one we used for the web version) and paste it into the Cesium Ion session

You now have the real Earth streaming into Unreal.

---

## 4. Recommended Project Structure (inside Unreal)

```
Content/
├── Aircraft/
│   ├── Boeing737/
│   ├── Boeing777/
│   ├── Boeing747/
│   ├── A320/
│   ├── A321/
│   └── A380/
├── Airports/
│   └── (gate data, ground textures, etc.)
├── Core/
│   ├── FlightModel/
│   ├── Systems/
│   └── Camera/
├── UI/
│   ├── MainMenu/
│   ├── HUD/
│   └── Map/
├── Materials/
└── Maps/
    ├── MainMenu
    └── FreeFlight
```

---

## 5. Next Steps After Setup

1. Confirm Cesium World Terrain + imagery loads correctly
2. Create a simple pawn / aircraft actor
3. Import first high-detail aircraft model (glTF or FBX)
4. Set up basic chase camera + cockpit camera
5. Begin implementing the Project Flight style controls we already designed

---

## Detail Standards (Never Compromise)

- Aircraft must have visible, animated control surfaces (flaps, ailerons, spoilers, elevators, rudder)
- Landing gear must animate
- Real-world airports should eventually use proper flattening + detailed ground textures
- Lighting and materials should aim for photorealism (Lumen + Nanite)
- Real Earth locations must remain accurate (Cesium handles this)

---

**Detail is the #1 priority.**  
We will not take shortcuts that reduce visual or systems fidelity.
