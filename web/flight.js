// UltraRealFlightSim - Large visible aircraft + starts stationary
// Stable settings for school iPads

Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6Im0wQ1FqSnp2Mmk1OExwQ2siLCJqdGkiOiI0MzkyZWRkMy03ZjViLTQ2YzYtOGYzNy1hZDViNjg2MzRiNjYiLCJpZCI6NTcxMzMzLCJzdWIiOiJYQ2hhbXBpb242NyIsImlzcyI6Imh0dHBzOi8vYXBpLmNlc2l1bS5jb20iLCJhdWQiOiJVbHRyYVJlYWxGbGlnaHRTaW0tR3JvayIsImlhdCI6MTc5NzY2NDIxMH0.2h6h9tqDE9w8j3zk53OVt8kvk0LXH_QpG003aYzFRW4';

// ===================== AIRCRAFT DATABASE =====================
const AIRCRAFT_DB = {
    b737: {
        name: 'Boeing 737-800', short: 'B737-800',
        mass: 70000, wingArea: 125, wingspan: 35.8, length: 39.5,
        cl0: 0.28, cla: 5.0, cd0: 0.021, oswald: 0.80,
        maxThrust: 240000, pitchRateMax: 0.55, rollRateMax: 0.85, yawRateMax: 0.35,
        fuselage: Cesium.Color.fromCssColorString('#e8eef5'),
        wings: Cesium.Color.fromCssColorString('#c5cdd8'),
        engines: Cesium.Color.fromCssColorString('#4a5568'),
        accent: Cesium.Color.fromCssColorString('#1e3a5f'),
        scale: 1.0
    },
    b777: {
        name: 'Boeing 777-300ER', short: 'B777-300ER',
        mass: 250000, wingArea: 428, wingspan: 64.8, length: 73.9,
        cl0: 0.30, cla: 5.2, cd0: 0.019, oswald: 0.82,
        maxThrust: 700000, pitchRateMax: 0.40, rollRateMax: 0.55, yawRateMax: 0.25,
        fuselage: Cesium.Color.fromCssColorString('#f0f4f8'),
        wings: Cesium.Color.fromCssColorString('#d0d8e4'),
        engines: Cesium.Color.fromCssColorString('#2d3748'),
        accent: Cesium.Color.fromCssColorString('#1a365d'),
        scale: 1.9
    },
    b747: {
        name: 'Boeing 747-8', short: 'B747-8',
        mass: 340000, wingArea: 554, wingspan: 68.4, length: 76.3,
        cl0: 0.32, cla: 5.0, cd0: 0.020, oswald: 0.81,
        maxThrust: 1100000, pitchRateMax: 0.32, rollRateMax: 0.45, yawRateMax: 0.20,
        fuselage: Cesium.Color.fromCssColorString('#f8fafc'),
        wings: Cesium.Color.fromCssColorString('#e2e8f0'),
        engines: Cesium.Color.fromCssColorString('#1a202c'),
        accent: Cesium.Color.fromCssColorString('#2b6cb0'),
        scale: 2.2
    },
    a320: {
        name: 'Airbus A320neo', short: 'A320neo',
        mass: 72000, wingArea: 122, wingspan: 35.8, length: 37.6,
        cl0: 0.29, cla: 5.1, cd0: 0.020, oswald: 0.81,
        maxThrust: 240000, pitchRateMax: 0.58, rollRateMax: 0.90, yawRateMax: 0.36,
        fuselage: Cesium.Color.fromCssColorString('#edf2f7'),
        wings: Cesium.Color.fromCssColorString('#cbd5e0'),
        engines: Cesium.Color.fromCssColorString('#4a5568'),
        accent: Cesium.Color.fromCssColorString('#2c5282'),
        scale: 1.0
    },
    a321: {
        name: 'Airbus A321neo', short: 'A321neo',
        mass: 89000, wingArea: 122, wingspan: 35.8, length: 44.5,
        cl0: 0.30, cla: 5.0, cd0: 0.021, oswald: 0.80,
        maxThrust: 280000, pitchRateMax: 0.50, rollRateMax: 0.78, yawRateMax: 0.32,
        fuselage: Cesium.Color.fromCssColorString('#e2e8f0'),
        wings: Cesium.Color.fromCssColorString('#a0aec0'),
        engines: Cesium.Color.fromCssColorString('#2d3748'),
        accent: Cesium.Color.fromCssColorString('#2b6cb0'),
        scale: 1.15
    },
    a380: {
        name: 'Airbus A380-800', short: 'A380-800',
        mass: 510000, wingArea: 845, wingspan: 79.8, length: 72.7,
        cl0: 0.33, cla: 5.3, cd0: 0.018, oswald: 0.83,
        maxThrust: 1400000, pitchRateMax: 0.28, rollRateMax: 0.38, yawRateMax: 0.18,
        fuselage: Cesium.Color.fromCssColorString('#f7fafc'),
        wings: Cesium.Color.fromCssColorString('#edf2f7'),
        engines: Cesium.Color.fromCssColorString('#1a202c'),
        accent: Cesium.Color.fromCssColorString('#2c5282'),
        scale: 2.5
    }
};

// ===================== VIEWER =====================
const viewer = new Cesium.Viewer('cesiumContainer', {
    terrain: Cesium.Terrain.fromWorldTerrain({
        requestVertexNormals: false,
        requestWaterMask: false
    }),
    baseLayer: Cesium.ImageryLayer.fromWorldImagery({
        style: Cesium.IonWorldImageryStyle.AERIAL
    }),
    animation: false,
    timeline: false,
    baseLayerPicker: false,
    geocoder: false,
    homeButton: false,
    sceneModePicker: false,
    navigationHelpButton: false,
    fullscreenButton: true,
    vrButton: false,
    infoBox: false,
    selectionIndicator: false,
    shadows: false,
    shouldAnimate: true
});

// Stable settings
viewer.scene.globe.depthTestAgainstTerrain = true;
viewer.scene.globe.enableLighting = false;
viewer.scene.fog.enabled = false;
viewer.scene.skyAtmosphere.show = true;
viewer.scene.globe.maximumScreenSpaceError = 2.2;
viewer.resolutionScale = 1.0;
viewer.scene.globe.tileCacheSize = 80;

// Loading
const loadingEl = document.getElementById('loading');
let loadingHidden = false;
function hideLoading() {
    if (loadingHidden) return;
    loadingHidden = true;
    if (loadingEl) loadingEl.classList.add('hidden');
}
viewer.scene.globe.tileLoadProgressEvent.addEventListener(q => { if (q < 10) hideLoading(); });
setTimeout(hideLoading, 3500);

// ===================== STATE - STARTS STATIONARY =====================
let currentType = 'b737';
let ac = { ...AIRCRAFT_DB[currentType] };

const state = {
    // Start higher so the plane is clearly above the ground
    position: Cesium.Cartesian3.fromDegrees(113.918480, 22.308046, 45),
    velocity: new Cesium.Cartesian3(0, 0, 0),   // COMPLETELY STATIONARY
    orientation: Cesium.Quaternion.fromHeadingPitchRoll(
        new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(90), 0, 0)
    ),
    throttle: 0.0,          // engines idle
    pitchInput: 0, rollInput: 0, yawInput: 0,
    flaps: 0, gearDown: true,
    airspeed: 0, pitch: 0, bank: 0, heading: 90, altitude: 45, verticalSpeed: 0
};

// ===================== LARGE AIRCRAFT =====================
let parts = {};

function rebuildAircraft() {
    Object.values(parts).forEach(e => viewer.entities.remove(e));
    parts = {};

    // Make it significantly larger so it is easy to see
    const s = ac.scale * 2.4;

    parts.fuselage = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: {
            dimensions: new Cesium.Cartesian3(6.5 * s, ac.length * s, 6.5 * s),
            material: ac.fuselage
        }
    });

    parts.wings = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: {
            dimensions: new Cesium.Cartesian3(ac.wingspan * s, 11 * s, 1.4 * s),
            material: ac.wings
        }
    });

    parts.vtail = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: {
            dimensions: new Cesium.Cartesian3(1.3 * s, 8 * s, 15 * s),
            material: ac.accent
        }
    });

    parts.htail = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: {
            dimensions: new Cesium.Cartesian3(20 * s, 6 * s, 1.0 * s),
            material: ac.wings
        }
    });

    parts.engL = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: {
            dimensions: new Cesium.Cartesian3(3.8 * s, 7.5 * s, 3.8 * s),
            material: ac.engines
        }
    });

    parts.engR = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: {
            dimensions: new Cesium.Cartesian3(3.8 * s, 7.5 * s, 3.8 * s),
            material: ac.engines
        }
    });
}

rebuildAircraft();

function syncParts() {
    const s = ac.scale * 2.4;
    const pos = state.position;
    const orient = state.orientation;
    const rot = Cesium.Matrix3.fromQuaternion(orient);

    function offset(x, y, z) {
        const local = new Cesium.Cartesian3(x, y, z);
        const world = Cesium.Matrix3.multiplyByVector(rot, local, new Cesium.Cartesian3());
        return Cesium.Cartesian3.add(pos, world, new Cesium.Cartesian3());
    }

    parts.fuselage.position = pos;
    parts.fuselage.orientation = orient;

    parts.wings.position = pos;
    parts.wings.orientation = orient;

    parts.vtail.position = offset(0, -ac.length * 0.37 * s, 7.5 * s);
    parts.vtail.orientation = orient;

    parts.htail.position = offset(0, -ac.length * 0.39 * s, 2.2 * s);
    parts.htail.orientation = orient;

    parts.engL.position = offset(-11 * s, -3.5 * s, -3.8 * s);
    parts.engL.orientation = orient;
    parts.engR.position = offset( 11 * s, -3.5 * s, -3.8 * s);
    parts.engR.orientation = orient;
}

// ===================== INPUT =====================
const keys = {};
window.addEventListener('keydown', e => {
    keys[e.code] = true;
    if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
});
window.addEventListener('keyup', e => keys[e.code] = false);

let pointerDown = false, lastX = 0, lastY = 0, lookH = 0, lookV = 0;
function onDown(e) {
    pointerDown = true;
    lastX = e.clientX ?? e.touches?.[0]?.clientX;
    lastY = e.clientY ?? e.touches?.[0]?.clientY;
}
function onUp() { pointerDown = false; }
function onMove(e) {
    if (!pointerDown) return;
    const x = e.clientX ?? e.touches?.[0]?.clientX;
    const y = e.clientY ?? e.touches?.[0]?.clientY;
    if (x == null) return;
    lookH += (x - lastX) * 0.003;
    lookV += (y - lastY) * 0.003;
    lookV = Cesium.Math.clamp(lookV, -0.9, 0.9);
    lastX = x; lastY = y;
}
viewer.canvas.addEventListener('mousedown', onDown);
viewer.canvas.addEventListener('touchstart', onDown, { passive: true });
window.addEventListener('mouseup', onUp);
window.addEventListener('touchend', onUp);
window.addEventListener('mousemove', onMove);
window.addEventListener('touchmove', onMove, { passive: true });

document.querySelectorAll('.ac-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.ac-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectAircraft(btn.dataset.ac);
    });
});

document.getElementById('help-btn')?.addEventListener('click', () => {
    document.getElementById('help-panel')?.classList.toggle('show');
});

function selectAircraft(type) {
    if (!AIRCRAFT_DB[type]) return;
    currentType = type;
    ac = { ...AIRCRAFT_DB[type] };
    const nameEl = document.getElementById('ac-name');
    if (nameEl) nameEl.textContent = ac.short;
    rebuildAircraft();
    syncParts();
}

// ===================== PHYSICS =====================
let cameraMode = 'chase';
let hudVisible = true;

function processInput(dt) {
    state.pitchInput = (keys['KeyW'] || keys['ArrowUp'] ? 1 : 0) + (keys['KeyS'] || keys['ArrowDown'] ? -1 : 0);
    state.rollInput  = (keys['KeyA'] || keys['ArrowLeft'] ? -1 : 0) + (keys['KeyD'] || keys['ArrowRight'] ? 1 : 0);
    state.yawInput   = (keys['KeyQ'] ? -1 : 0) + (keys['KeyE'] ? 1 : 0);

    if (keys['KeyR']) state.throttle = Math.min(1, state.throttle + 0.28 * dt);
    if (keys['KeyF']) state.throttle = Math.max(0, state.throttle - 0.28 * dt);

    if (keys['KeyG']) { state.gearDown = !state.gearDown; keys['KeyG'] = false; }
    if (keys['KeyV']) { state.flaps = (state.flaps + 10) % 40; keys['KeyV'] = false; }

    if (keys['KeyC']) {
        cameraMode = cameraMode === 'chase' ? 'cockpit' : (cameraMode === 'cockpit' ? 'free' : 'chase');
        const label = document.getElementById('cam-label');
        if (label) label.textContent = 'CAM: ' + cameraMode.toUpperCase();
        keys['KeyC'] = false;
    }
    if (keys['KeyH']) {
        hudVisible = !hudVisible;
        const hud = document.getElementById('hud');
        if (hud) hud.style.opacity = hudVisible ? '1' : '0';
        keys['KeyH'] = false;
    }
}

function updatePhysics(dt) {
    const hpr = Cesium.HeadingPitchRoll.fromQuaternion(state.orientation);
    let heading = hpr.heading;
    let pitch = hpr.pitch;
    let roll = hpr.roll;

    const spdF = 0.35 + 0.65 * Math.min(state.airspeed / 90, 1);
    pitch   += state.pitchInput * ac.pitchRateMax * spdF * dt;
    roll    += state.rollInput  * ac.rollRateMax  * spdF * dt;
    heading += (state.yawInput * ac.yawRateMax + Math.sin(roll) * 0.2) * dt;

    pitch = Cesium.Math.clamp(pitch, -Cesium.Math.toRadians(18), Cesium.Math.toRadians(18));
    roll  = Cesium.Math.clamp(roll,  -Cesium.Math.toRadians(55), Cesium.Math.toRadians(55));

    state.orientation = Cesium.Quaternion.fromHeadingPitchRoll(new Cesium.HeadingPitchRoll(heading, pitch, roll));

    const speed = Cesium.Cartesian3.magnitude(state.velocity);
    state.airspeed = speed;

    const rho = 1.225 * Math.exp(-state.altitude / 8500);
    const q = 0.5 * rho * speed * speed;
    const flapsR = Cesium.Math.toRadians(state.flaps);
    const cl = ac.cl0 + ac.cla * (pitch * 0.4) + 0.3 * Math.sin(flapsR);
    const ar = (ac.wingspan * ac.wingspan) / ac.wingArea;
    const cd = ac.cd0 + (cl * cl) / (Math.PI * ar * ac.oswald) + 0.008 * (state.flaps / 30);

    const drag = cd * q * ac.wingArea;
    const thrust = state.throttle * ac.maxThrust * (0.65 + 0.35 * rho / 1.225);
    const newSpeed = Math.max(0, speed + ((thrust - drag) / ac.mass) * dt);

    const rot = Cesium.Matrix3.fromQuaternion(state.orientation);
    let dir = Cesium.Matrix3.multiplyByVector(rot, new Cesium.Cartesian3(0, 1, 0), new Cesium.Cartesian3());
    Cesium.Cartesian3.normalize(dir, dir);
    dir.z += Math.sin(pitch) * 0.35;
    Cesium.Cartesian3.normalize(dir, dir);

    state.velocity = Cesium.Cartesian3.multiplyByScalar(dir, newSpeed, new Cesium.Cartesian3());
    state.velocity.z -= 9.81 * dt * 0.45;

    const delta = Cesium.Cartesian3.multiplyByScalar(state.velocity, dt, new Cesium.Cartesian3());
    state.position = Cesium.Cartesian3.add(state.position, delta, new Cesium.Cartesian3());

    const carto = Cesium.Cartographic.fromCartesian(state.position);
    if (carto) {
        state.altitude = carto.height;
        // Keep a clear minimum height so the plane is never buried
        const minH = state.gearDown ? 12 * ac.scale : 3;
        if (carto.height < minH) {
            carto.height = minH;
            state.position = Cesium.Cartesian3.fromRadians(carto.longitude, carto.latitude, carto.height);
            state.velocity.z = Math.max(0, state.velocity.z);
            if (state.gearDown) {
                state.velocity.x *= 0.92;
                state.velocity.y *= 0.92;
            }
        }
    }

    state.pitch = Cesium.Math.toDegrees(pitch);
    state.bank = Cesium.Math.toDegrees(roll);
    state.heading = (Cesium.Math.toDegrees(heading) + 360) % 360;
    state.verticalSpeed = state.velocity.z * 196.85;

    syncParts();
}

// ===================== CAMERA - FRAMES THE AIRCRAFT CLEARLY =====================
function updateCamera() {
    const pos = state.position;
    const hpr = Cesium.HeadingPitchRoll.fromQuaternion(state.orientation);

    if (cameraMode === 'chase') {
        // Far enough + high enough so the whole aircraft is big and centered
        const dist = 220 * ac.scale;
        viewer.camera.lookAt(pos, new Cesium.HeadingPitchRange(
            hpr.heading,
            Cesium.Math.toRadians(-25),
            dist
        ));
    } else if (cameraMode === 'cockpit') {
        const offset = new Cesium.Cartesian3(0, 5 * ac.scale, 3.2 * ac.scale);
        const rot = Cesium.Matrix3.fromQuaternion(state.orientation);
        const worldOff = Cesium.Matrix3.multiplyByVector(rot, offset, new Cesium.Cartesian3());
        const camPos = Cesium.Cartesian3.add(pos, worldOff, new Cesium.Cartesian3());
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

// ===================== HUD =====================
function updateHUD() {
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

    set('ias', Math.round(state.airspeed * 1.94384).toString().padStart(3, '0'));
    set('alt', Math.round(state.altitude * 3.28084).toString().padStart(5, '0'));
    set('vs', Math.round(state.verticalSpeed).toString().padStart(5, ' '));
    set('hdg', Math.round(state.heading).toString().padStart(3, '0'));
    set('pitch', (state.pitch >= 0 ? '+' : '') + state.pitch.toFixed(1));
    set('bank', (state.bank >= 0 ? '+' : '') + state.bank.toFixed(1));
    set('throt', Math.round(state.throttle * 100));
    set('flaps', state.flaps);
    set('gear', state.gearDown ? 'DN' : 'UP');

    const fill = document.getElementById('throttle-fill');
    if (fill) fill.style.width = (state.throttle * 100) + '%';
}

// ===================== LOOP =====================
let lastTime = performance.now();
let frames = 0, fpsT = performance.now();

function tick(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    processInput(dt);
    updatePhysics(dt);
    updateCamera();
    updateHUD();

    frames++;
    if (now - fpsT > 1000) {
        const el = document.getElementById('fps');
        if (el) el.textContent = frames + ' FPS';
        frames = 0;
        fpsT = now;
    }
    requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// Start with a clear view of the stationary aircraft
viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(113.918480, 22.308046, 350),
    orientation: {
        heading: Cesium.Math.toRadians(90),
        pitch: Cesium.Math.toRadians(-30),
        roll: 0
    },
    duration: 1.2,
    complete: hideLoading
});

console.log('UltraRealFlightSim — Large stationary aircraft ready');
