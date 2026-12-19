# UltraRealFlightSim – Browser Prototype (Real Earth)

This is the **immediate playable** ultra-detailed real-world flight simulator prototype.

## Features
- Full real-world Earth using **Cesium World Terrain** + aerial imagery
- Real locations (default: Hong Kong International Airport – VHHH)
- You can fly to Mount Everest, your house, anywhere on the planet
- OSM Buildings for cities
- Realistic-ish flight model (Cessna 172 class)
- Full HUD: IAS, altitude, vertical speed, heading, attitude, throttle, flaps, gear
- Chase / Cockpit camera
- Keyboard + mouse controls

## How to Run

1. Go to https://ion.cesium.com and create a **free** account.
2. Create an Access Token.
3. Open `flight.js` and replace the `Cesium.Ion.defaultAccessToken` value with your token.
4. Serve the `web/` folder with any static server:

```bash
cd web
npx serve .
# or python -m http.server 8000
```

5. Open the URL in Chrome / Edge (best performance).

## Controls
- **W / S** or Arrow Up/Down → Pitch
- **A / D** or Arrow Left/Right → Roll
- **Q / E** → Yaw
- **R / F** → Throttle up / down
- **G** → Gear
- **V** → Flaps
- **C** → Cycle camera (Chase → Cockpit → Free)
- **H** → Toggle HUD
- Mouse drag → Look around (cockpit mode)

## Next Steps Toward Full MSFS-Level Detail
- Replace simple flight model with full JSBSim (WASM)
- Add high-detail airports
- Photogrammetry cities
- Live weather
- Multiple aircraft
- Unreal Engine 5 version (main long-term path in the root of this repository)

**Detail comes first.**
