# Terrain & Real-World Scenery Pipeline

**Goal**: Every real-world place must be findable and recognisable.

## Data Layers

1. **Elevation (DEM)**  
   Cesium World Terrain (or equivalent high-quality global DEM). Provides correct mountain heights, valleys, coastlines, and airport elevations.

2. **Imagery**  
   High-resolution orthophotos / satellite imagery (Bing Maps Aerial, Esri, or other licensed sources via Cesium ion). This is what makes your house and roads visible.

3. **3D Buildings**  
   - Global: Cesium OSM Buildings  
   - High detail: Photogrammetry or custom 3D Tiles for selected cities and airports

4. **Airports & Navigation**  
   Separate high-detail models or 3D Tiles placed at exact real-world coordinates. Runway lengths, headings, markings, and lighting must match reality as closely as possible.

## Streaming Strategy

- 3D Tiles hierarchical LOD
- Only refine tiles near the aircraft
- Aggressive caching + background loading in the direction of flight
- World Partition integration where beneficial

## Accuracy Targets

- Horizontal position: within a few meters for major features
- Vertical: correct relative to WGS84 / EGM96 as provided by the terrain dataset
- Visual recognition: user should be able to identify their own neighbourhood from the air

## Future Improvements

- Regional ultra-high-resolution orthophoto packs
- Custom photogrammetry of important airports
- Seasonal / time-of-day imagery variants
- Procedural vegetation that respects real land-cover data
