# Migration to Unreal Engine 5 + Cesium

The browser-based CesiumJS prototype has reached its practical detail limit.

## Decision
Main development moves to **Unreal Engine 5 + Cesium for Unreal**.

## Why
- Nanite: massive geometric detail
- Lumen: high-quality lighting
- Real aircraft models with full animation
- Same real-world Earth data via Cesium
- Path to Microsoft Flight Simulator-class fidelity

## What stays
- `web/` folder remains as a lightweight prototype and menu testbed
- All design decisions (controls, gate selection, aircraft list, detail-first philosophy) carry over

## What changes
- Primary development happens in Unreal
- Aircraft will be real 3D models instead of procedural boxes
- Proper animation of flaps, gear, control surfaces becomes possible
