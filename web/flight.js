// UltraRealFlightSim - Real Earth Browser Prototype
// Optimized for iPad + GitHub Pages. Detail-first but loads fast.

Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6Im0wQ1FqSnp2Mmk1OExwQ2siLCJqdGkiOiI0MzkyZWRkMy03ZjViLTQ2YzYtOGYzNy1hZDViNjg2MzRiNjYiLCJpZCI6NTcxMzMzLCJzdWIiOiJYQ2hhbXBpb242NyIsImlzcyI6Imh0dHBzOi8vYXBpLmNlc2l1bS5jb20iLCJhdWQiOiJVbHRyYVJlYWxGbGlnaHRTaW0tR3JvayIsImlhdCI6MTc5NzY2NDIxMH0.2h6h9tqDE9w8j3zk53OVt8kvk0LXH_QpG003aYzFRW4';

// Create viewer with settings tuned for mobile / faster first load
const viewer = new Cesium.Viewer('cesiumContainer', {
    terrain: Cesium.Terrain.fromWorldTerrain({
        requestVertexNormals: false,   // faster
        requestWaterMask: false
    }),
    baseLayer: Cesium.ImageryLayer.fromWorldImagery({
        style: Cesium.IonWorldImageryStyle.AERIAL
    }),
    animation: false,
    timeline: false,
    baseLayerPicker: false,
    geocoder: true,
    homeButton: false,
    sceneModePicker: false,
    navigationHelpButton: false,
    fullscreenButton: true,
    vrButton: false,
    infoBox: false,
    selectionIndicator: false,
    shadows: false,                    // better performance on iPad
    shouldAnimate: true,
    requestRenderMode: false
});

// Balanced quality settings (still detailed, but not extreme)
viewer.scene.globe.depthTestAgainstTerrain = true;
viewer.scene.globe.enableLighting = true;
viewer.scene.fog.enabled = true;
viewer.scene.fog.density = 0.00025;
viewer.scene.skyAtmosphere.show = true;
viewer.scene.globe.maximumScreenSpaceError = 2.0;  // slightly lower detail = much faster tiles
viewer.resolutionScale = Math.min(window.devicePixelRatio || 1.0, 1.5); // cap for iPad

// Performance helpers
viewer.scene.globe.tileCacheSize = 100;
viewer.scene.globe.preloadSiblings = false;
viewer.scene.globe.preloadAncestors = false;

// ========== RELIABLE LOADING SCREEN FIX ==========
const loadingEl = document.getElementById('loading');
let loadingHidden = false;

function hideLoading() {
    if (loadingHidden) return;
    loadingHidden = true;
    if (loadingEl) {
        loadingEl.classList.add('hidden');
    }
}

// Hide as soon as the globe has some tiles OR after short timeout
viewer.scene.globe.tileLoadProgressEvent.addEventListener(function (queuedTileCount) {
    if (queuedTileCount < 8) {          // don't wait for zero
        hideLoading();
    }
});

// Hard fallback - never stay stuck
setTimeout(hideLoading, 3500);

// Also hide when camera finishes initial fly
viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(113.918480, 22.308046, 800),
    orientation: {
        heading: Cesium.Math.toRadians(90),
        pitch: Cesium.Math.toRadians(-25),
        roll: 0
    },
    duration: 1.8,
    complete: hideLoading
});

// Optional: load OSM buildings later (doesn't block startup)
setTimeout(async () => {
    try {
        const osmBuildings = await Cesium.createOsmBuildingsAsync();
        viewer.scene.primitives.add(osmBuildings);
        console.log('OSM Buildings loaded');
    } catch (e) {
        console.warn('OSM Buildings skipped', e);
    }
}, 6000);

// ===================== FLIGHT MODEL =====================
const aircraft = {
    position: Cesium.Cartesian3.fromDegrees(113.918480, 22.308046, 60),
    velocity: new Cesium.Cartesian3(35, 0, 0),
    orientation: Cesium.Quaternion.IDENTITY.clone(),

    throttle: 0.35,
    pitchInput: 0,
    rollInput: 0,
    yawInput: 0,
    flaps: 0,
    gearDown: true,

    mass: 1000,
    wingArea: 16.2,
    wingspan: 11.0,
    cl0: 0.31,
    cla: 4.4,
    cd0: 0.027,
    oswald: 0.75,
    maxThrust: 1300,
    pitchRateMax: 1.1,
    rollRateMax: 1.8,
    yawRateMax: 0.7,

    airspeed: 0,
    pitch: 0,
    bank: 0,
    heading: 0,
    altitude: 60,
    verticalSpeed: 0
};

let cameraMode = 'chase';
let hudVisible = true;

// Input
const keys = {};
window.addEventListener('keydown', e => {
    keys[e.code] = true;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
});
window.addEventListener('keyup', e => { keys[e.code] = false; });

// Touch / mouse look support for iPad
let pointerDown = false;
let lastX = 0, lastY = 0;
let lookH = 0, lookV = 0;

function onPointerDown(e) {
    pointerDown = true;
    lastX = e.clientX || (e.touches && e.touches[0].clientX);
    lastY = e.clientY || (e.touches && e.touches[0].clientY);
}
function onPointerUp() { pointerDown = false; }
function onPointerMove(e) {
    if (!pointerDown) return;
    const x = e.clientX || (e.touches && e.touches[0].clientX);
    const y = e.clientY || (e.touches && e.touches[0].clientY);
    if (x === undefined) return;
    lookH += (x - lastX) * 0.004;
    lookV += (y - lastY) * 0.004;
    lookV = Cesium.Math.clamp(lookV, -1.1, 1.1);
    lastX = x;
    lastY = y;
}

viewer.canvas.addEventListener('mousedown', onPointerDown);
viewer.canvas.addEventListener('touchstart', onPointerDown, { passive: true });
window.addEventListener('mouseup', onPointerUp);
window.addEventListener('touchend', onPointerUp);
window.addEventListener('mousemove', onPointerMove);
window.addEventListener('touchmove', onPointerMove, { passive: true });

// Process controls
function processInput(dt) {
    aircraft.pitchInput = 0;
    if (keys['KeyW'] || keys['ArrowUp']) aircraft.pitchInput = 1;
    if (keys['KeyS'] || keys['ArrowDown']) aircraft.pitchInput = -1;

    aircraft.rollInput = 0;
    if (keys['KeyA'] || keys['ArrowLeft']) aircraft.rollInput = -1;
    if (keys['KeyD'] || keys['ArrowRight']) aircraft.rollInput = 1;

    aircraft.yawInput = 0;
    if (keys['KeyQ']) aircraft.yawInput = -1;
    if (keys['KeyE']) aircraft.yawInput = 1;

    if (keys['KeyR']) aircraft.throttle = Math.min(1, aircraft.throttle + 0.45 * dt);
    if (keys['KeyF']) aircraft.throttle = Math.max(0, aircraft.throttle - 0.45 * dt);

    if (keys['KeyG']) { aircraft.gearDown = !aircraft.gearDown; keys['KeyG'] = false; }
    if (keys['KeyV']) { aircraft.flaps = (aircraft.flaps + 10) % 40; keys['KeyV'] = false; }
    if (keys['KeyC']) {
        cameraMode = cameraMode === 'chase' ? 'cockpit' : (cameraMode === 'cockpit' ? 'free' : 'chase');
        keys['KeyC'] = false;
    }
    if (keys['KeyH']) {
        hudVisible = !hudVisible;
        document.getElementById('hud').style.display = hudVisible ? 'block' : 'none';
        keys['KeyH'] = false;
    }
}

// Physics (simplified but stable)
function updatePhysics(dt) {
    const hpr = Cesium.HeadingPitchRoll.fromQuaternion(aircraft.orientation);
    let heading = hpr.heading;
    let pitch = hpr.pitch;
    let roll = hpr.roll;

    const speedFactor = 0.5 + 0.5 * Math.min(aircraft.airspeed / 50, 1);
    pitch += aircraft.pitchInput * aircraft.pitchRateMax * speedFactor * dt;
    roll  += aircraft.rollInput  * aircraft.rollRateMax  * speedFactor * dt;
    heading += (aircraft.yawInput * aircraft.yawRateMax + Math.sin(roll) * 0.35) * dt;

    pitch = Cesium.Math.clamp(pitch, -Cesium.Math.toRadians(28), Cesium.Math.toRadians(28));
    roll  = Cesium.Math.clamp(roll,  -Cesium.Math.toRadians(75), Cesium.Math.toRadians(75));

    aircraft.orientation = Cesium.Quaternion.fromHeadingPitchRoll(
        new Cesium.HeadingPitchRoll(heading, pitch, roll)
    );

    const speed = Cesium.Cartesian3.magnitude(aircraft.velocity);
    aircraft.airspeed = speed;

    const rho = 1.225 * Math.exp(-aircraft.altitude / 8500);
    const q = 0.5 * rho * speed * speed;

    const flapsRad = Cesium.Math.toRadians(aircraft.flaps);
    const cl = aircraft.cl0 + aircraft.cla * (pitch * 0.6) + 0.45 * Math.sin(flapsRad);
    const ar = (aircraft.wingspan * aircraft.wingspan) / aircraft.wingArea;
    const cd = aircraft.cd0 + (cl * cl) / (Math.PI * ar * aircraft.oswald) + 0.012 * (aircraft.flaps / 30);

    const drag = cd * q * aircraft.wingArea;
    const thrust = aircraft.throttle * aircraft.maxThrust * (0.75 + 0.25 * rho / 1.225);

    const accelForward = (thrust - drag) / aircraft.mass;
    const newSpeed = Math.max(0, speed + accelForward * dt);

    // Direction roughly follows aircraft nose
    const rotMat = Cesium.Matrix3.fromQuaternion(aircraft.orientation);
    const direction = Cesium.Matrix3.multiplyByVector(rotMat, new Cesium.Cartesian3(0, 1, 0), new Cesium.Cartesian3());
    Cesium.Cartesian3.normalize(direction, direction);

    // Add climb component from pitch
    direction.z += Math.sin(pitch) * 0.45;
    Cesium.Cartesian3.normalize(direction, direction);

    aircraft.velocity = Cesium.Cartesian3.multiplyByScalar(direction, newSpeed, new Cesium.Cartesian3());
    aircraft.velocity.z -= 9.81 * dt * 0.55;

    // Integrate position
    const delta = Cesium.Cartesian3.multiplyByScalar(aircraft.velocity, dt, new Cesium.Cartesian3());
    aircraft.position = Cesium.Cartesian3.add(aircraft.position, delta, new Cesium.Cartesian3());

    // Simple ground handling
    const carto = Cesium.Cartographic.fromCartesian(aircraft.position);
    if (carto) {
        aircraft.altitude = carto.height;
        if (carto.height < 3 && aircraft.gearDown) {
            carto.height = 3;
            aircraft.position = Cesium.Cartesian3.fromRadians(carto.longitude, carto.latitude, carto.height);
            aircraft.velocity.z = Math.max(0, aircraft.velocity.z);
            aircraft.velocity.x *= 0.97;
            aircraft.velocity.y *= 0.97;
        } else if (carto.height < 1) {
            carto.height = 1;
            aircraft.position = Cesium.Cartesian3.fromRadians(carto.longitude, carto.latitude, carto.height);
            aircraft.velocity.z = 0;
        }
    }

    aircraft.pitch = Cesium.Math.toDegrees(pitch);
    aircraft.bank = Cesium.Math.toDegrees(roll);
    aircraft.heading = (Cesium.Math.toDegrees(heading) + 360) % 360;
    aircraft.verticalSpeed = aircraft.velocity.z * 196.85;
}

// Camera
function updateCamera() {
    const pos = aircraft.position;
    const orient = aircraft.orientation;

    if (cameraMode === 'chase') {
        viewer.camera.lookAt(pos, new Cesium.HeadingPitchRange(
            Cesium.HeadingPitchRoll.fromQuaternion(orient).heading,
            Cesium.Math.toRadians(-12),
            28
        ));
    } else if (cameraMode === 'cockpit') {
        const offset = new Cesium.Cartesian3(0, 1.8, 1.1);
        const rot = Cesium.Matrix3.fromQuaternion(orient);
        const worldOffset = Cesium.Matrix3.multiplyByVector(rot, offset, new Cesium.Cartesian3());
        const camPos = Cesium.Cartesian3.add(pos, worldOffset, new Cesium.Cartesian3());

        const hpr = Cesium.HeadingPitchRoll.fromQuaternion(orient);
        viewer.camera.setView({
            destination: camPos,
            orientation: {
                heading: hpr.heading + lookH,
                pitch: hpr.pitch - lookV,
                roll: hpr.roll
            }
        });
    }
}

// HUD
function updateHUD() {
    const ias = Math.round(aircraft.airspeed * 1.94384).toString().padStart(3, '0');
    const alt = Math.round(aircraft.altitude * 3.28084).toString().padStart(5, '0');
    const vs  = Math.round(aircraft.verticalSpeed).toString().padStart(4, ' ');
    const hdg = Math.round(aircraft.heading).toString().padStart(3, '0');

    document.getElementById('ias').textContent = ias;
    document.getElementById('gs').textContent = ias;
    document.getElementById('alt').textContent = alt;
    document.getElementById('vs').textContent = vs;
    document.getElementById('hdg').textContent = hdg;

    document.getElementById('pitch').textContent = (aircraft.pitch >= 0 ? '+' : '') + aircraft.pitch.toFixed(1);
    document.getElementById('bank').textContent  = (aircraft.bank  >= 0 ? '+' : '') + aircraft.bank.toFixed(1);
    document.getElementById('throt').textContent = Math.round(aircraft.throttle * 100);
    document.getElementById('flaps').textContent = aircraft.flaps;
    document.getElementById('gear').textContent  = aircraft.gearDown ? 'DOWN' : 'UP';

    const carto = Cesium.Cartographic.fromCartesian(aircraft.position);
    if (carto) {
        document.getElementById('lat').textContent = Cesium.Math.toDegrees(carto.latitude).toFixed(5);
        document.getElementById('lon').textContent = Cesium.Math.toDegrees(carto.longitude).toFixed(5);
    }

    document.getElementById('throttle-fill').style.width = (aircraft.throttle * 100) + '%';
}

// Main loop
let lastTime = performance.now();
let frameCount = 0;
let fpsTime = performance.now();

function tick(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    processInput(dt);
    updatePhysics(dt);
    updateCamera();
    updateHUD();

    frameCount++;
    if (now - fpsTime > 1000) {
        document.getElementById('fps').textContent = frameCount + ' FPS';
        frameCount = 0;
        fpsTime = now;
    }

    requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

console.log('UltraRealFlightSim ready - optimized for iPad & GitHub Pages');
