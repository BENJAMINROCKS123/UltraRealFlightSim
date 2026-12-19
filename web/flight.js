// UltraRealFlightSim - Real Earth Browser Prototype
// Detail-first | Visible aircraft | Multi-airliner | MSFS-style HUD & controls

Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6Im0wQ1FqSnp2Mmk1OExwQ2siLCJqdGkiOiI0MzkyZWRkMy03ZjViLTQ2YzYtOGYzNy1hZDViNjg2MzRiNjYiLCJpZCI6NTcxMzMzLCJzdWIiOiJYQ2hhbXBpb242NyIsImlzcyI6Imh0dHBzOi8vYXBpLmNlc2l1bS5jb20iLCJhdWQiOiJVbHRyYVJlYWxGbGlnaHRTaW0tR3JvayIsImlhdCI6MTc5NzY2NDIxMH0.2h6h9tqDE9w8j3zk53OVt8kvk0LXH_QpG003aYzFRW4';

// ===================== AIRCRAFT DATABASE (detailed performance) =====================
const AIRCRAFT_DB = {
    b737: {
        name: 'Boeing 737-800',
        mass: 70000,          // kg approx MTOW class
        wingArea: 125,
        wingspan: 35.8,
        cl0: 0.28,
        cla: 5.0,
        cd0: 0.021,
        oswald: 0.80,
        maxThrust: 240000,    // dual CFM56 class (N)
        pitchRateMax: 0.55,
        rollRateMax: 0.85,
        yawRateMax: 0.35,
        cruiseSpeed: 230,     // m/s ~447 kts
        color: Cesium.Color.fromCssColorString('#c0c8d4'),
        scale: 1.0
    },
    b777: {
        name: 'Boeing 777-300ER',
        mass: 250000,
        wingArea: 428,
        wingspan: 64.8,
        cl0: 0.30,
        cla: 5.2,
        cd0: 0.019,
        oswald: 0.82,
        maxThrust: 700000,
        pitchRateMax: 0.40,
        rollRateMax: 0.55,
        yawRateMax: 0.25,
        cruiseSpeed: 250,
        color: Cesium.Color.fromCssColorString('#d0d6e0'),
        scale: 1.6
    },
    b747: {
        name: 'Boeing 747-8',
        mass: 340000,
        wingArea: 554,
        wingspan: 68.4,
        cl0: 0.32,
        cla: 5.0,
        cd0: 0.020,
        oswald: 0.81,
        maxThrust: 1100000,
        pitchRateMax: 0.32,
        rollRateMax: 0.45,
        yawRateMax: 0.20,
        cruiseSpeed: 255,
        color: Cesium.Color.fromCssColorString('#e8ecf2'),
        scale: 1.9
    },
    a320: {
        name: 'Airbus A320neo',
        mass: 72000,
        wingArea: 122,
        wingspan: 35.8,
        cl0: 0.29,
        cla: 5.1,
        cd0: 0.020,
        oswald: 0.81,
        maxThrust: 240000,
        pitchRateMax: 0.58,
        rollRateMax: 0.90,
        yawRateMax: 0.36,
        cruiseSpeed: 230,
        color: Cesium.Color.fromCssColorString('#b8c4d4'),
        scale: 1.0
    },
    a321: {
        name: 'Airbus A321neo',
        mass: 89000,
        wingArea: 122,
        wingspan: 35.8,
        cl0: 0.30,
        cla: 5.0,
        cd0: 0.021,
        oswald: 0.80,
        maxThrust: 280000,
        pitchRateMax: 0.50,
        rollRateMax: 0.78,
        yawRateMax: 0.32,
        cruiseSpeed: 230,
        color: Cesium.Color.fromCssColorString('#a8b8cc'),
        scale: 1.15
    },
    a380: {
        name: 'Airbus A380-800',
        mass: 510000,
        wingArea: 845,
        wingspan: 79.8,
        cl0: 0.33,
        cla: 5.3,
        cd0: 0.018,
        oswald: 0.83,
        maxThrust: 1400000,
        pitchRateMax: 0.28,
        rollRateMax: 0.38,
        yawRateMax: 0.18,
        cruiseSpeed: 260,
        color: Cesium.Color.fromCssColorString('#f0f4f8'),
        scale: 2.3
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
    geocoder: true,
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

viewer.scene.globe.depthTestAgainstTerrain = true;
viewer.scene.globe.enableLighting = true;
viewer.scene.fog.enabled = true;
viewer.scene.fog.density = 0.00022;
viewer.scene.skyAtmosphere.show = true;
viewer.scene.globe.maximumScreenSpaceError = 1.8;
viewer.resolutionScale = Math.min(window.devicePixelRatio || 1.0, 1.5);
viewer.scene.globe.tileCacheSize = 120;

// Loading screen
const loadingEl = document.getElementById('loading');
let loadingHidden = false;
function hideLoading() {
    if (loadingHidden) return;
    loadingHidden = true;
    if (loadingEl) loadingEl.classList.add('hidden');
}
viewer.scene.globe.tileLoadProgressEvent.addEventListener(q => { if (q < 10) hideLoading(); });
setTimeout(hideLoading, 4000);

// OSM Buildings (delayed)
setTimeout(async () => {
    try {
        const buildings = await Cesium.createOsmBuildingsAsync();
        viewer.scene.primitives.add(buildings);
    } catch (e) {}
}, 7000);

// ===================== FLIGHT STATE =====================
let currentType = 'b737';
let ac = { ...AIRCRAFT_DB[currentType] };

const state = {
    position: Cesium.Cartesian3.fromDegrees(113.918480, 22.308046, 80),
    velocity: new Cesium.Cartesian3(55, 0, 0),
    orientation: Cesium.Quaternion.IDENTITY.clone(),
    throttle: 0.40,
    pitchInput: 0,
    rollInput: 0,
    yawInput: 0,
    flaps: 0,
    gearDown: true,
    airspeed: 55,
    pitch: 0,
    bank: 0,
    heading: 90,
    altitude: 80,
    verticalSpeed: 0
};

// Visible aircraft entity (simple but clear airliner shape using boxes)
const aircraftEntity = viewer.entities.add({
    name: 'Aircraft',
    position: state.position,
    orientation: state.orientation,
    // Main fuselage
    box: {
        dimensions: new Cesium.Cartesian3(4.2, 38, 4.2),
        material: ac.color.withAlpha(0.95),
        outline: true,
        outlineColor: Cesium.Color.BLACK.withAlpha(0.4)
    }
});

// Wings (separate entity for better look)
const wingEntity = viewer.entities.add({
    position: state.position,
    orientation: state.orientation,
    box: {
        dimensions: new Cesium.Cartesian3(36, 6.5, 0.7),
        material: ac.color.withAlpha(0.92),
        outline: true,
        outlineColor: Cesium.Color.BLACK.withAlpha(0.3)
    }
});

// Tail
const tailEntity = viewer.entities.add({
    position: state.position,
    orientation: state.orientation,
    box: {
        dimensions: new Cesium.Cartesian3(0.6, 5, 9),
        material: ac.color.withAlpha(0.9)
    }
});

function updateAircraftVisuals() {
    const scale = ac.scale;
    // Fuselage length roughly scales with type
    aircraftEntity.box.dimensions = new Cesium.Cartesian3(4.0 * scale, 36 * scale, 4.0 * scale);
    aircraftEntity.box.material = ac.color.withAlpha(0.95);

    wingEntity.box.dimensions = new Cesium.Cartesian3(34 * scale, 6 * scale, 0.65 * scale);
    wingEntity.box.material = ac.color.withAlpha(0.92);

    tailEntity.box.dimensions = new Cesium.Cartesian3(0.55 * scale, 4.5 * scale, 8 * scale);
    tailEntity.box.material = ac.color.withAlpha(0.9);
}

updateAircraftVisuals();

// ===================== INPUT =====================
const keys = {};
window.addEventListener('keydown', e => {
    keys[e.code] = true;
    if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
});
window.addEventListener('keyup', e => { keys[e.code] = false; });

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
    lookH += (x - lastX) * 0.0035;
    lookV += (y - lastY) * 0.0035;
    lookV = Cesium.Math.clamp(lookV, -1.0, 1.0);
    lastX = x; lastY = y;
}
viewer.canvas.addEventListener('mousedown', onDown);
viewer.canvas.addEventListener('touchstart', onDown, {passive:true});
window.addEventListener('mouseup', onUp);
window.addEventListener('touchend', onUp);
window.addEventListener('mousemove', onMove);
window.addEventListener('touchmove', onMove, {passive:true});

// Aircraft selection buttons
document.querySelectorAll('.ac-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.ac-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectAircraft(btn.dataset.ac);
    });
});

function selectAircraft(type) {
    if (!AIRCRAFT_DB[type]) return;
    currentType = type;
    ac = { ...AIRCRAFT_DB[type] };
    document.getElementById('current-aircraft').textContent = ac.name;
    updateAircraftVisuals();
    // Soft reset of rates so it feels different immediately
    state.throttle = Math.min(state.throttle, 0.55);
}

// ===================== CONTROLS & PHYSICS =====================
let cameraMode = 'chase'; // chase | cockpit | free
let hudVisible = true;

function processInput(dt) {
    state.pitchInput = 0;
    if (keys['KeyW'] || keys['ArrowUp'])   state.pitchInput =  1;
    if (keys['KeyS'] || keys['ArrowDown']) state.pitchInput = -1;

    state.rollInput = 0;
    if (keys['KeyA'] || keys['ArrowLeft'])  state.rollInput = -1;
    if (keys['KeyD'] || keys['ArrowRight']) state.rollInput =  1;

    state.yawInput = 0;
    if (keys['KeyQ']) state.yawInput = -1;
    if (keys['KeyE']) state.yawInput =  1;

    if (keys['KeyR']) state.throttle = Math.min(1, state.throttle + 0.35 * dt);
    if (keys['KeyF']) state.throttle = Math.max(0, state.throttle - 0.35 * dt);

    if (keys['KeyG']) { state.gearDown = !state.gearDown; keys['KeyG'] = false; }
    if (keys['KeyV']) { state.flaps = (state.flaps + 10) % 40; keys['KeyV'] = false; }

    if (keys['KeyC']) {
        if (cameraMode === 'chase') cameraMode = 'cockpit';
        else if (cameraMode === 'cockpit') cameraMode = 'free';
        else cameraMode = 'chase';
        document.getElementById('cam-label').textContent = cameraMode.toUpperCase();
        keys['KeyC'] = false;
    }
    if (keys['KeyH']) {
        hudVisible = !hudVisible;
        document.getElementById('hud').style.display = hudVisible ? 'block' : 'none';
        keys['KeyH'] = false;
    }
}

function updatePhysics(dt) {
    const hpr = Cesium.HeadingPitchRoll.fromQuaternion(state.orientation);
    let heading = hpr.heading;
    let pitch   = hpr.pitch;
    let roll    = hpr.roll;

    const spdFactor = 0.45 + 0.55 * Math.min(state.airspeed / 80, 1);
    pitch   += state.pitchInput * ac.pitchRateMax * spdFactor * dt;
    roll    += state.rollInput  * ac.rollRateMax  * spdFactor * dt;
    heading += (state.yawInput * ac.yawRateMax + Math.sin(roll) * 0.28) * dt;

    pitch = Cesium.Math.clamp(pitch, -Cesium.Math.toRadians(25), Cesium.Math.toRadians(25));
    roll  = Cesium.Math.clamp(roll,  -Cesium.Math.toRadians(70), Cesium.Math.toRadians(70));

    state.orientation = Cesium.Quaternion.fromHeadingPitchRoll(new Cesium.HeadingPitchRoll(heading, pitch, roll));

    const speed = Cesium.Cartesian3.magnitude(state.velocity);
    state.airspeed = speed;

    const rho = 1.225 * Math.exp(-state.altitude / 8500);
    const q = 0.5 * rho * speed * speed;

    const flapsRad = Cesium.Math.toRadians(state.flaps);
    const cl = ac.cl0 + ac.cla * (pitch * 0.55) + 0.42 * Math.sin(flapsRad);
    const ar = (ac.wingspan * ac.wingspan) / ac.wingArea;
    const cd = ac.cd0 + (cl * cl) / (Math.PI * ar * ac.oswald) + 0.011 * (state.flaps / 30);

    const drag   = cd * q * ac.wingArea;
    const thrust = state.throttle * ac.maxThrust * (0.72 + 0.28 * rho / 1.225);

    const accel = (thrust - drag) / ac.mass;
    const newSpeed = Math.max(0, speed + accel * dt);

    const rotMat = Cesium.Matrix3.fromQuaternion(state.orientation);
    let direction = Cesium.Matrix3.multiplyByVector(rotMat, new Cesium.Cartesian3(0, 1, 0), new Cesium.Cartesian3());
    Cesium.Cartesian3.normalize(direction, direction);
    direction.z += Math.sin(pitch) * 0.42;
    Cesium.Cartesian3.normalize(direction, direction);

    state.velocity = Cesium.Cartesian3.multiplyByScalar(direction, newSpeed, new Cesium.Cartesian3());
    state.velocity.z -= 9.81 * dt * 0.52;

    const delta = Cesium.Cartesian3.multiplyByScalar(state.velocity, dt, new Cesium.Cartesian3());
    state.position = Cesium.Cartesian3.add(state.position, delta, new Cesium.Cartesian3());

    // Ground
    const carto = Cesium.Cartographic.fromCartesian(state.position);
    if (carto) {
        state.altitude = carto.height;
        const minH = state.gearDown ? 4.5 * ac.scale : 1.2;
        if (carto.height < minH) {
            carto.height = minH;
            state.position = Cesium.Cartesian3.fromRadians(carto.longitude, carto.latitude, carto.height);
            state.velocity.z = Math.max(0, state.velocity.z);
            if (state.gearDown) {
                state.velocity.x *= 0.96;
                state.velocity.y *= 0.96;
            }
        }
    }

    state.pitch = Cesium.Math.toDegrees(pitch);
    state.bank  = Cesium.Math.toDegrees(roll);
    state.heading = (Cesium.Math.toDegrees(heading) + 360) % 360;
    state.verticalSpeed = state.velocity.z * 196.85;

    // Sync visual entities
    aircraftEntity.position = state.position;
    aircraftEntity.orientation = state.orientation;
    wingEntity.position = state.position;
    wingEntity.orientation = state.orientation;
    tailEntity.position = state.position;
    tailEntity.orientation = state.orientation;
}

// ===================== CAMERA =====================
function updateCamera() {
    const pos = state.position;
    const orient = state.orientation;
    const hpr = Cesium.HeadingPitchRoll.fromQuaternion(orient);

    if (cameraMode === 'chase') {
        // Classic MSFS-style chase - aircraft clearly visible
        const dist = 45 * ac.scale;
        viewer.camera.lookAt(pos, new Cesium.HeadingPitchRange(
            hpr.heading,
            Cesium.Math.toRadians(-14),
            dist
        ));
    } else if (cameraMode === 'cockpit') {
        const offset = new Cesium.Cartesian3(0, 2.2 * ac.scale, 1.6 * ac.scale);
        const rot = Cesium.Matrix3.fromQuaternion(orient);
        const worldOffset = Cesium.Matrix3.multiplyByVector(rot, offset, new Cesium.Cartesian3());
        const camPos = Cesium.Cartesian3.add(pos, worldOffset, new Cesium.Cartesian3());

        viewer.camera.setView({
            destination: camPos,
            orientation: {
                heading: hpr.heading + lookH,
                pitch: hpr.pitch - lookV,
                roll: hpr.roll
            }
        });
    }
    // free = user can orbit with default controls partially
}

// ===================== HUD =====================
function updateHUD() {
    const ias = Math.round(state.airspeed * 1.94384).toString().padStart(3, '0');
    const alt = Math.round(state.altitude * 3.28084).toString().padStart(5, '0');
    const vs  = Math.round(state.verticalSpeed).toString().padStart(5, ' ');
    const hdg = Math.round(state.heading).toString().padStart(3, '0');

    document.getElementById('ias').textContent = ias;
    document.getElementById('gs').textContent  = ias;
    document.getElementById('alt').textContent = alt;
    document.getElementById('vs').textContent  = vs;
    document.getElementById('hdg').textContent = hdg;

    document.getElementById('pitch').textContent = (state.pitch >= 0 ? '+' : '') + state.pitch.toFixed(1);
    document.getElementById('bank').textContent  = (state.bank  >= 0 ? '+' : '') + state.bank.toFixed(1);
    document.getElementById('throt').textContent = Math.round(state.throttle * 100);
    document.getElementById('flaps').textContent = state.flaps;
    document.getElementById('gear').textContent  = state.gearDown ? 'DOWN' : 'UP';

    const carto = Cesium.Cartographic.fromCartesian(state.position);
    if (carto) {
        document.getElementById('lat').textContent = Cesium.Math.toDegrees(carto.latitude).toFixed(5);
        document.getElementById('lon').textContent = Cesium.Math.toDegrees(carto.longitude).toFixed(5);
    }

    document.getElementById('throttle-fill').style.width = (state.throttle * 100) + '%';
}

// ===================== MAIN LOOP =====================
let lastTime = performance.now();
let frameCount = 0, fpsTime = performance.now();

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

// Initial camera
viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(113.918480, 22.308046, 600),
    orientation: { heading: Cesium.Math.toRadians(90), pitch: Cesium.Math.toRadians(-22), roll: 0 },
    duration: 1.6,
    complete: hideLoading
});

console.log('UltraRealFlightSim loaded — Visible aircraft + 6 airliners ready');
