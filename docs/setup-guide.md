# Complete Setup Guide – UltraRealFlightSim

This guide gets you from zero to flying over **real-world Earth** using Unreal Engine 5 + Cesium for Unreal + JSBSim.

**Detail comes first** — follow every step carefully.

## Prerequisites

### Hardware (Recommended)
- CPU: Modern multi-core (Ryzen 7 / Intel i7 or better)
- GPU: RTX 3070 / RX 6700 XT or better (RTX 4070+ preferred for Nanite + Lumen)
- RAM: 32 GB minimum, 64 GB ideal
- Storage: Fast SSD, at least 100 GB free for project + caches

### Software
- Windows 10/11 (primary), or Linux / macOS with care
- Git
- Visual Studio 2022 (with C++ game development workload) on Windows
- Epic Games Launcher

---

## Step 1 – Install Unreal Engine 5

1. Download and install the **Epic Games Launcher**.
2. Install **Unreal Engine 5.5 or newer** (5.6 / 5.7 / 5.8 recommended for latest Cesium support).
3. During installation, include:
   - Starter Content (optional)
   - C++ support

---

## Step 2 – Create a New Project

1. Open Unreal Engine.
2. Create a new project:
   - Template: **Games → Blank**
   - Blueprint or C++ (C++ recommended for long-term)
   - Quality: Maximum
   - Raytracing: Optional (Lumen works without it)
   - Project name: `UltraRealFlightSim` (or your preference)
3. Enable the following plugins (Edit → Plugins):
   - **Georeferencing**
   - **Cesium for Unreal** (after installing it – see next step)

---

## Step 3 – Install Cesium for Unreal

### Option A – From Epic Marketplace (easiest)
1. In the Epic Launcher, go to Unreal Engine → Marketplace.
2. Search for **“Cesium for Unreal”**.
3. Install it for your engine version.

### Option B – From GitHub Releases (recommended for latest)
1. Go to: https://github.com/CesiumGS/cesium-unreal/releases
2. Download the ZIP matching your Unreal Engine version (e.g. CesiumForUnreal-57-v2.32.0.zip).
3. Extract the `CesiumForUnreal` folder into:
   - Project: `YourProject/Plugins/`
   - or Engine: `UE_5.x/Engine/Plugins/Marketplace/`
4. Restart Unreal Engine and enable the plugin.

### Create a Cesium ion Account (Free)
1. Sign up at https://ion.cesium.com
2. Create a new Access Token with the required scopes.
3. In Unreal: Cesium panel → Connect to Cesium ion → paste token.

---

## Step 4 – Add Real-World Terrain

1. In your level, delete the default floor/sky if present.
2. From the Cesium panel / Place Actors:
   - Add **Cesium World Terrain**
   - Add **Bing Maps Aerial** (or your preferred imagery)
   - Optionally add **Cesium OSM Buildings**
3. Select the **CesiumGeoreference** actor.
4. Set Origin Latitude / Longitude / Height to a real location, for example:
   - Hong Kong International (VHHH): Latitude `22.308046`, Longitude `113.918480`
   - Mount Everest region: Latitude `27.9881`, Longitude `86.9250`
5. The entire real Earth is now available. You can fly anywhere.

---

## Step 5 – Integrate JSBSim (Flight Dynamics)

Official source: https://github.com/JSBSim-Team/jsbsim

### Quick Path (Recommended)
1. Clone the repository:
   ```bash
   git clone https://github.com/JSBSim-Team/jsbsim.git
   ```
2. Follow the instructions in `jsbsim/UnrealEngine/README.md`.
3. The repository contains a ready Unreal reference application and the **JSBSimFlightDynamicsModel** plugin.
4. Copy the plugin into your project’s `Plugins` folder or open the reference project and migrate content.

Key points from the official guide:
- Build JSBSim as dynamic libraries.
- Place the plugin so Unreal can find the libraries and aircraft model files.
- Compatible with UE 5.5 – 5.8 (check the README for exact versions).

### Minimal Test
- Place a JSBSim-powered aircraft actor in the level.
- Bind basic controls (throttle, aileron, elevator, rudder).
- Confirm the aircraft responds with realistic dynamics and stays georeferenced to the Cesium globe.

---

## Step 6 – First Flight Checklist

- [ ] Cesium World Terrain + imagery visible
- [ ] Georeference origin set to a known real location
- [ ] Aircraft spawns at correct altitude above terrain
- [ ] Controls respond
- [ ] You can recognize real roads, coastline, or mountains
- [ ] No major precision jitter when moving far from origin (double precision + Cesium helps)

---

## Useful Resources

- Cesium for Unreal Quickstart: https://cesium.com/learn/unreal/unreal-quickstart/
- Cesium for Unreal GitHub: https://github.com/CesiumGS/cesium-unreal
- JSBSim: https://github.com/JSBSim-Team/jsbsim
- JSBSim Unreal README: https://github.com/JSBSim-Team/jsbsim/blob/master/UnrealEngine/README.md
- Epic Antoinette Project DIY Tutorial: https://dev.epicgames.com/community/learning/tutorials/mmL/unreal-engine-a-diy-flight-simulator-tutorial

---

## Troubleshooting

**Terrain not appearing**  
→ Check Cesium ion token and that the tileset is enabled.

**Aircraft falls through terrain**  
→ Ensure collision is enabled on Cesium tilesets and ground interaction is configured in the JSBSim plugin.

**Jitter / precision issues far from origin**  
→ Keep the CesiumGeoreference origin near your current flying area or use origin rebasing strategies.

**Plugin not loading**  
→ Verify the plugin is in the correct Plugins folder and matches your Unreal Engine version.

---

Once you have a basic flyable scene over real terrain, return to this repository and we will expand it into the full UltraRealFlightSim project structure together.
