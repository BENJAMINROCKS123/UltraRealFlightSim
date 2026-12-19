# Architecture – UltraRealFlightSim

**Guiding principle: Detail comes first.**

## High-Level Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Unreal Engine 5                         │
│  (Nanite · Lumen · World Partition · Double Precision)      │
├──────────────────────┬──────────────────────────────────────┤
│  Cesium for Unreal   │  JSBSim Flight Dynamics Plugin       │
│  - WGS84 Globe       │  - 6-DOF nonlinear equations         │
│  - Terrain streaming │  - Propulsion, gear, atmosphere      │
│  - Imagery / 3D Tiles│  - XML aircraft definitions          │
│  - OSM Buildings     │  - High-rate integration (120 Hz+)   │
└──────────────────────┴──────────────────────────────────────┘
           │                              │
           ▼                              ▼
   Real-world geospatial data      Aircraft systems & controls
   (Cesium ion, Bing, OSM, etc.)   (engines, fuel, electrics...)
```

## Coordinate Systems

- **Cesium / Earth**: ECEF and geographic (lat/lon/height) on WGS84 ellipsoid.
- **Unreal**: Local origin is placed via CesiumGeoreference actor. Double-precision support is critical for large distances.
- **JSBSim**: Operates in its own structural / body / Earth-centered frames. The plugin bridges JSBSim state into Unreal transforms using the georeference.

Correct georeferencing is non-negotiable for real-world accuracy (your house must be at the correct latitude/longitude).

## Terrain & Scenery Pipeline

1. **Base Globe**: Cesium World Terrain (or equivalent high-quality DEM).
2. **Imagery**: High-resolution aerial/satellite layers (Bing Maps Aerial, Esri, or licensed alternatives).
3. **3D Content**:
   - Cesium OSM Buildings for global coverage.
   - Photogrammetry / 3D Tiles for high-detail cities and airports when available.
4. **Streaming**: Hierarchical Level-of-Detail (HLOD) via 3D Tiles so only nearby high-detail tiles are loaded.
5. **Airports**: Separate high-detail models or 3D Tilesets placed at real coordinates. Runway markings, lights, PAPI, taxiways modeled or generated from real data.

## Flight Dynamics

- JSBSim provides the authoritative physics.
- Aircraft are defined entirely in XML (aerodynamics tables, mass properties, propulsion, flight controls, systems).
- The Unreal plugin (from JSBSim-Team) exposes properties and drives the visual aircraft actor.
- Goal: validated or near-validated models (especially for training-relevant aircraft).

## Aircraft Systems (Future Depth)

- Electrical buses, generators, batteries
- Fuel system with tanks, pumps, cross-feed
- Hydraulic / pneumatic where applicable
- Avionics (basic → advanced glass cockpits)
- Failures and abnormal procedures
- Detailed checklists and procedures

## Weather & Atmosphere

- JSBSim atmosphere model as baseline.
- Overlay of real METAR / GRIB data for live conditions.
- Visual: volumetric clouds, precipitation, visibility, wind effects on aircraft.

## Performance Considerations

- World Partition + Cesium streaming keep memory bounded.
- Nanite for complex airport/city geometry.
- Careful control of draw distance and tile refinement.
- JSBSim can run at fixed high rate independent of frame rate.

## Extensibility

- New aircraft = new JSBSim XML + 3D model + Unreal Blueprint/C++ wrapper.
- New regions of extreme detail = additional 3D Tilesets or orthophoto packs.
- Community can contribute high-fidelity airports and aircraft without changing core engine code.

## Key Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| Imagery licensing | Prefer Cesium ion free tier + open alternatives; document paid options clearly |
| Precision at planetary scale | Always use CesiumGeoreference + double precision |
| Flight model validation | Start with well-known JSBSim models (C172 etc.) and improve |
| Scope explosion | Strict phased roadmap; detail in core systems before features |

This architecture is deliberately chosen so that **real-world places are correct by default** and fidelity can be increased continuously.
