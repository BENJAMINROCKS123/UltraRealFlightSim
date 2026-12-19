// UltraRealFlightSim - Full menu system + large visible aircraft
// Detail-first, school-iPad stable

Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6Im0wQ1FqSnp2Mmk1OExwQ2siLCJqdGkiOiI0MzkyZWRkMy03ZjViLTQ2YzYtOGYzNy1hZDViNjg2MzRiNjYiLCJpZCI6NTcxMzMzLCJzdWIiOiJYQ2hhbXBpb242NyIsImlzcyI6Imh0dHBzOi8vYXBpLmNlc2l1bS5jb20iLCJhdWQiOiJVbHRyYVJlYWxGbGlnaHRTaW0tR3JvayIsImlhdCI6MTc5NzY2NDIxMH0.2h6h9tqDE9w8j3zk53OVt8kvk0LXH_QpG003aYzFRW4';

// ===================== AIRPORTS (major world airports) =====================
const AIRPORTS = [
    { icao: 'VHHH', name: 'Hong Kong International', city: 'Hong Kong', lat: 22.308046, lon: 113.918480, elev: 28 },
    { icao: 'RJTT', name: 'Tokyo Haneda', city: 'Tokyo', lat: 35.5494, lon: 139.7798, elev: 11 },
    { icao: 'RJAA', name: 'Tokyo Narita', city: 'Tokyo', lat: 35.7647, lon: 140.3863, elev: 41 },
    { icao: 'WSSS', name: 'Singapore Changi', city: 'Singapore', lat: 1.3644, lon: 103.9915, elev: 7 },
    { icao: 'OMDB', name: 'Dubai International', city: 'Dubai', lat: 25.2532, lon: 55.3657, elev: 19 },
    { icao: 'EGLL', name: 'London Heathrow', city: 'London', lat: 51.4700, lon: -0.4543, elev: 25 },
    { icao: 'LFPG', name: 'Paris Charles de Gaulle', city: 'Paris', lat: 49.0097, lon: 2.5479, elev: 119 },
    { icao: 'EDDF', name: 'Frankfurt Airport', city: 'Frankfurt', lat: 50.0379, lon: 8.5622, elev: 111 },
    { icao: 'EHAM', name: 'Amsterdam Schiphol', city: 'Amsterdam', lat: 52.3105, lon: 4.7683, elev: -3 },
    { icao: 'KJFK', name: 'New York JFK', city: 'New York', lat: 40.6413, lon: -73.7781, elev: 4 },
    { icao: 'KLAX', name: 'Los Angeles International', city: 'Los Angeles', lat: 33.9416, lon: -118.4085, elev: 38 },
    { icao: 'KORD', name: 'Chicago O\'Hare', city: 'Chicago', lat: 41.9742, lon: -87.9073, elev: 204 },
    { icao: 'KATL', name: 'Atlanta Hartsfield-Jackson', city: 'Atlanta', lat: 33.6407, lon: -84.4277, elev: 313 },
    { icao: 'KDEN', name: 'Denver International', city: 'Denver', lat: 39.8561, lon: -104.6737, elev: 1655 },
    { icao: 'KSEA', name: 'Seattle-Tacoma', city: 'Seattle', lat: 47.4502, lon: -122.3088, elev: 132 },
    { icao: 'KSFO', name: 'San Francisco International', city: 'San Francisco', lat: 37.6213, lon: -122.3790, elev: 4 },
    { icao: 'YSSY', name: 'Sydney Kingsford Smith', city: 'Sydney', lat: -33.9399, lon: 151.1753, elev: 6 },
    { icao: 'YMML', name: 'Melbourne Airport', city: 'Melbourne', lat: -37.6733, lon: 144.8433, elev: 132 },
    { icao: 'NZAA', name: 'Auckland Airport', city: 'Auckland', lat: -37.0082, lon: 174.7850, elev: 7 },
    { icao: 'VTBS', name: 'Bangkok Suvarnabhumi', city: 'Bangkok', lat: 13.6900, lon: 100.7501, elev: 5 },
    { icao: 'WMKK', name: 'Kuala Lumpur International', city: 'Kuala Lumpur', lat: 2.7456, lon: 101.7099, elev: 21 },
    { icao: 'RPLL', name: 'Manila Ninoy Aquino', city: 'Manila', lat: 14.5086, lon: 121.0198, elev: 23 },
    { icao: 'ZSPD', name: 'Shanghai Pudong', city: 'Shanghai', lat: 31.1443, lon: 121.8083, elev: 4 },
    { icao: 'ZBAD', name: 'Beijing Daxing', city: 'Beijing', lat: 39.5098, lon: 116.4105, elev: 30 },
    { icao: 'RCTP', name: 'Taiwan Taoyuan', city: 'Taipei', lat: 25.0797, lon: 121.2342, elev: 32 },
    { icao: 'RKSI', name: 'Seoul Incheon', city: 'Seoul', lat: 37.4602, lon: 126.4407, elev: 7 },
    { icao: 'FACT', name: 'Cape Town International', city: 'Cape Town', lat: -33.9648, lon: 18.6017, elev: 46 },
    { icao: 'FAOR', name: 'Johannesburg OR Tambo', city: 'Johannesburg', lat: -26.1392, lon: 28.2460, elev: 1694 },
    { icao: 'SBGR', name: 'São Paulo Guarulhos', city: 'São Paulo', lat: -23.4356, lon: -46.4731, elev: 750 },
    { icao: 'SCEL', name: 'Santiago Arturo Merino Benítez', city: 'Santiago', lat: -33.3930, lon: -70.7858, elev: 474 },
    { icao: 'CEQT', name: 'Iqaluit', city: 'Iqaluit', lat: 63.7564, lon: -68.5556, elev: 34 },
    { icao: 'BIKF', name: 'Keflavik International', city: 'Reykjavik', lat: 63.9850, lon: -22.6056, elev: 52 }
];

// ===================== AIRCRAFT =====================
const AIRCRAFT_DB = {
    b737: { name: 'Boeing 737-800', short: 'B737-800', mass: 70000, wingArea: 125, wingspan: 35.8, length: 39.5, cl0: 0.28, cla: 5.0, cd0: 0.021, oswald: 0.80, maxThrust: 240000, pitchRateMax: 0.55, rollRateMax: 0.85, yawRateMax: 0.35, fuselage: Cesium.Color.fromCssColorString('#e8eef5'), wings: Cesium.Color.fromCssColorString('#c5cdd8'), engines: Cesium.Color.fromCssColorString('#4a5568'), accent: Cesium.Color.fromCssColorString('#1e3a5f'), scale: 1.0 },
    b777: { name: 'Boeing 777-300ER', short: 'B777-300ER', mass: 250000, wingArea: 428, wingspan: 64.8, length: 73.9, cl0: 0.30, cla: 5.2, cd0: 0.019, oswald: 0.82, maxThrust: 700000, pitchRateMax: 0.40, rollRateMax: 0.55, yawRateMax: 0.25, fuselage: Cesium.Color.fromCssColorString('#f0f4f8'), wings: Cesium.Color.fromCssColorString('#d0d8e4'), engines: Cesium.Color.fromCssColorString('#2d3748'), accent: Cesium.Color.fromCssColorString('#1a365d'), scale: 1.9 },
    b747: { name: 'Boeing 747-8', short: 'B747-8', mass: 340000, wingArea: 554, wingspan: 68.4, length: 76.3, cl0: 0.32, cla: 5.0, cd0: 0.020, oswald: 0.81, maxThrust: 1100000, pitchRateMax: 0.32, rollRateMax: 0.45, yawRateMax: 0.20, fuselage: Cesium.Color.fromCssColorString('#f8fafc'), wings: Cesium.Color.fromCssColorString('#e2e8f0'), engines: Cesium.Color.fromCssColorString('#1a202c'), accent: Cesium.Color.fromCssColorString('#2b6cb0'), scale: 2.2 },
    a320: { name: 'Airbus A320neo', short: 'A320neo', mass: 72000, wingArea: 122, wingspan: 35.8, length: 37.6, cl0: 0.29, cla: 5.1, cd0: 0.020, oswald: 0.81, maxThrust: 240000, pitchRateMax: 0.58, rollRateMax: 0.90, yawRateMax: 0.36, fuselage: Cesium.Color.fromCssColorString('#edf2f7'), wings: Cesium.Color.fromCssColorString('#cbd5e0'), engines: Cesium.Color.fromCssColorString('#4a5568'), accent: Cesium.Color.fromCssColorString('#2c5282'), scale: 1.0 },
    a321: { name: 'Airbus A321neo', short: 'A321neo', mass: 89000, wingArea: 122, wingspan: 35.8, length: 44.5, cl0: 0.30, cla: 5.0, cd0: 0.021, oswald: 0.80, maxThrust: 280000, pitchRateMax: 0.50, rollRateMax: 0.78, yawRateMax: 0.32, fuselage: Cesium.Color.fromCssColorString('#e2e8f0'), wings: Cesium.Color.fromCssColorString('#a0aec0'), engines: Cesium.Color.fromCssColorString('#2d3748'), accent: Cesium.Color.fromCssColorString('#2b6cb0'), scale: 1.15 },
    a380: { name: 'Airbus A380-800', short: 'A380-800', mass: 510000, wingArea: 845, wingspan: 79.8, length: 72.7, cl0: 0.33, cla: 5.3, cd0: 0.018, oswald: 0.83, maxThrust: 1400000, pitchRateMax: 0.28, rollRateMax: 0.38, yawRateMax: 0.18, fuselage: Cesium.Color.fromCssColorString('#f7fafc'), wings: Cesium.Color.fromCssColorString('#edf2f7'), engines: Cesium.Color.fromCssColorString('#1a202c'), accent: Cesium.Color.fromCssColorString('#2c5282'), scale: 2.5 }
};

// ===================== VIEWER =====================
let viewer = null;
let terrainEnabled = true;

function createViewer() {
    if (viewer) return viewer;
    viewer = new Cesium.Viewer('cesiumContainer', {
        terrain: Cesium.Terrain.fromWorldTerrain({ requestVertexNormals: false, requestWaterMask: false }),
        baseLayer: Cesium.ImageryLayer.fromWorldImagery({ style: Cesium.IonWorldImageryStyle.AERIAL }),
        animation: false, timeline: false, baseLayerPicker: false, geocoder: false,
        homeButton: false, sceneModePicker: false, navigationHelpButton: false,
        fullscreenButton: true, vrButton: false, infoBox: false, selectionIndicator: false,
        shadows: false, shouldAnimate: true
    });
    viewer.scene.globe.depthTestAgainstTerrain = true;
    viewer.scene.globe.enableLighting = false;
    viewer.scene.fog.enabled = false;
    viewer.scene.skyAtmosphere.show = true;
    viewer.scene.globe.maximumScreenSpaceError = 2.0;
    viewer.resolutionScale = 1.0;
    return viewer;
}

// ===================== STATE =====================
let currentType = 'b737';
let ac = { ...AIRCRAFT_DB[currentType] };
let selectedAirport = null;

const state = {
    position: Cesium.Cartesian3.fromDegrees(113.918480, 22.308046, 40),
    velocity: new Cesium.Cartesian3(0, 0, 0),
    orientation: Cesium.Quaternion.fromHeadingPitchRoll(new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(90), 0, 0)),
    throttle: 0,
    pitchInput: 0, rollInput: 0, yawInput: 0,
    flaps: 0, gearDown: true,
    airspeed: 0, pitch: 0, bank: 0, heading: 90, altitude: 40, verticalSpeed: 0
};

let parts = {};
let cameraMode = 'chase';
let hudVisible = true;
let inFlight = false;

// ===================== LARGE VISIBLE AIRCRAFT =====================
function rebuildAircraft() {
    if (!viewer) return;
    Object.values(parts).forEach(e => viewer.entities.remove(e));
    parts = {};
    const s = ac.scale * 3.2; // very large so it is impossible to miss

    parts.fuselage = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: { dimensions: new Cesium.Cartesian3(7 * s, ac.length * s, 7 * s), material: ac.fuselage }
    });
    parts.wings = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: { dimensions: new Cesium.Cartesian3(ac.wingspan * s, 12 * s, 1.6 * s), material: ac.wings }
    });
    parts.vtail = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: { dimensions: new Cesium.Cartesian3(1.5 * s, 9 * s, 16 * s), material: ac.accent }
    });
    parts.htail = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: { dimensions: new Cesium.Cartesian3(22 * s, 7 * s, 1.2 * s), material: ac.wings }
    });
    parts.engL = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: { dimensions: new Cesium.Cartesian3(4.2 * s, 8 * s, 4.2 * s), material: ac.engines }
    });
    parts.engR = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: { dimensions: new Cesium.Cartesian3(4.2 * s, 8 * s, 4.2 * s), material: ac.engines }
    });
}

function syncParts() {
    if (!viewer || !parts.fuselage) return;
    const s = ac.scale * 3.2;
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
    parts.vtail.position = offset(0, -ac.length * 0.36 * s, 8 * s);
    parts.vtail.orientation = orient;
    parts.htail.position = offset(0, -ac.length * 0.38 * s, 2.5 * s);
    parts.htail.orientation = orient;
    parts.engL.position = offset(-12 * s, -4 * s, -4.2 * s);
    parts.engL.orientation = orient;
    parts.engR.position = offset( 12 * s, -4 * s, -4.2 * s);
    parts.engR.orientation = orient;
}

// ===================== MENU LOGIC =====================
function showMainMenu() {
    document.getElementById('main-menu').classList.remove('hidden');
    document.getElementById('free-flight-menu').classList.remove('show');
    document.getElementById('aircraft-select-menu').classList.remove('show');
    document.getElementById('coming-soon').classList.remove('show');
    document.getElementById('hud').classList.remove('show');
    document.getElementById('loading').classList.remove('show');
    inFlight = false;
}

function showComingSoon(text) {
    document.getElementById('coming-text').textContent = text || 'This feature is not available yet.';
    document.getElementById('coming-soon').classList.add('show');
}

function buildAirportList() {
    const list = document.getElementById('airport-list');
    list.innerHTML = '';
    AIRPORTS.forEach(ap => {
        const card = document.createElement('div');
        card.className = 'airport-card';
        card.innerHTML = `<div class="icao">${ap.icao}</div><div class="name">${ap.name}</div><div class="loc">${ap.city}</div>`;
        card.onclick = () => {
            selectedAirport = ap;
            document.getElementById('free-flight-menu').classList.remove('show');
            document.getElementById('aircraft-select-menu').classList.add('show');
            buildAircraftList();
        };
        list.appendChild(card);
    });
}

function buildAircraftList() {
    const grid = document.getElementById('ac-grid');
    grid.innerHTML = '';
    Object.keys(AIRCRAFT_DB).forEach(key => {
        const a = AIRCRAFT_DB[key];
        const card = document.createElement('div');
        card.className = 'ac-card';
        card.innerHTML = `<div class="ac-title">${a.short}</div><div style="font-size:12px;opacity:0.6;margin-top:6px">${a.name}</div>`;
        card.onclick = () => startFlight(key);
        grid.appendChild(card);
    });
}

function startFlight(typeKey) {
    currentType = typeKey;
    ac = { ...AIRCRAFT_DB[typeKey] };

    document.getElementById('aircraft-select-menu').classList.remove('show');
    document.getElementById('main-menu').classList.add('hidden');
    document.getElementById('loading').classList.add('show');

    createViewer();

    // Spawn at selected airport, stationary, clearly above ground
    const ap = selectedAirport || AIRPORTS[0];
    const startHeight = (ap.elev || 30) + 35;
    state.position = Cesium.Cartesian3.fromDegrees(ap.lon, ap.lat, startHeight);
    state.velocity = new Cesium.Cartesian3(0, 0, 0);
    state.throttle = 0;
    state.orientation = Cesium.Quaternion.fromHeadingPitchRoll(new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(90), 0, 0));
    state.airspeed = 0;
    state.altitude = startHeight;
    state.pitch = 0;
    state.bank = 0;
    state.heading = 90;
    state.flaps = 0;
    state.gearDown = true;

    rebuildAircraft();
    syncParts();

    // Force camera to a clear chase view of the plane
    setTimeout(() => {
        document.getElementById('loading').classList.remove('show');
        document.getElementById('hud').classList.add('show');
        inFlight = true;

        viewer.camera.lookAt(state.position, new Cesium.HeadingPitchRange(
            Cesium.Math.toRadians(90),
            Cesium.Math.toRadians(-28),
            280 * ac.scale
        ));
    }, 1200);
}

// Menu buttons
document.getElementById('btn-free').onclick = () => {
    document.getElementById('main-menu').classList.add('hidden');
    document.getElementById('free-flight-menu').classList.add('show');
    buildAirportList();
};
document.getElementById('btn-jobs').onclick = () => showComingSoon('Jobs / Career mode is not available yet.');
document.getElementById('btn-atc').onclick = () => showComingSoon('Air Traffic Control is not available yet.');
document.getElementById('btn-train').onclick = () => showComingSoon('Flight Training is not available yet.');

document.getElementById('ff-back').onclick = showMainMenu;
document.getElementById('ac-back').onclick = () => {
    document.getElementById('aircraft-select-menu').classList.remove('show');
    document.getElementById('free-flight-menu').classList.add('show');
};
document.getElementById('coming-back').onclick = () => {
    document.getElementById('coming-soon').classList.remove('show');
    showMainMenu();
};

document.getElementById('help-btn')?.addEventListener('click', () => {
    document.getElementById('help-panel')?.classList.toggle('show');
});

// ===================== INPUT + PHYSICS =====================
const keys = {};
window.addEventListener('keydown', e => {
    keys[e.code] = true;
    if (e.code === 'Escape') showMainMenu();
    if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
});
window.addEventListener('keyup', e => keys[e.code] = false);

let pointerDown = false, lastX = 0, lastY = 0, lookH = 0, lookV = 0;
function onDown(e) { pointerDown = true; lastX = e.clientX ?? e.touches?.[0]?.clientX; lastY = e.clientY ?? e.touches?.[0]?.clientY; }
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
window.addEventListener('mouseup', onUp);
window.addEventListener('touchend', onUp);
window.addEventListener('mousemove', onMove);
window.addEventListener('touchmove', onMove, { passive: true });

function processInput(dt) {
    if (!inFlight) return;
    state.pitchInput = (keys['KeyW']||keys['ArrowUp']?1:0) + (keys['KeyS']||keys['ArrowDown']?-1:0);
    state.rollInput  = (keys['KeyA']||keys['ArrowLeft']?-1:0) + (keys['KeyD']||keys['ArrowRight']?1:0);
    state.yawInput   = (keys['KeyQ']?-1:0) + (keys['KeyE']?1:0);
    if (keys['KeyR']) state.throttle = Math.min(1, state.throttle + 0.28*dt);
    if (keys['KeyF']) state.throttle = Math.max(0, state.throttle - 0.28*dt);
    if (keys['KeyG']) { state.gearDown = !state.gearDown; keys['KeyG']=false; }
    if (keys['KeyV']) { state.flaps = (state.flaps+10)%40; keys['KeyV']=false; }
    if (keys['KeyC']) {
        cameraMode = cameraMode==='chase' ? 'cockpit' : (cameraMode==='cockpit' ? 'free' : 'chase');
        const label = document.getElementById('cam-label');
        if (label) label.textContent = 'CAM: ' + cameraMode.toUpperCase();
        keys['KeyC']=false;
    }
    if (keys['KeyH']) {
        hudVisible = !hudVisible;
        document.getElementById('hud').style.opacity = hudVisible ? '1' : '0';
        keys['KeyH']=false;
    }
}

function updatePhysics(dt) {
    if (!inFlight) return;
    const hpr = Cesium.HeadingPitchRoll.fromQuaternion(state.orientation);
    let heading = hpr.heading, pitch = hpr.pitch, roll = hpr.roll;

    const spdF = 0.35 + 0.65 * Math.min(state.airspeed / 90, 1);
    pitch   += state.pitchInput * ac.pitchRateMax * spdF * dt;
    roll    += state.rollInput  * ac.rollRateMax  * spdF * dt;
    heading += (state.yawInput * ac.yawRateMax + Math.sin(roll)*0.2) * dt;

    pitch = Cesium.Math.clamp(pitch, -Cesium.Math.toRadians(18), Cesium.Math.toRadians(18));
    roll  = Cesium.Math.clamp(roll,  -Cesium.Math.toRadians(55), Cesium.Math.toRadians(55));
    state.orientation = Cesium.Quaternion.fromHeadingPitchRoll(new Cesium.HeadingPitchRoll(heading, pitch, roll));

    const speed = Cesium.Cartesian3.magnitude(state.velocity);
    state.airspeed = speed;

    const rho = 1.225 * Math.exp(-state.altitude / 8500);
    const q = 0.5 * rho * speed * speed;
    const flapsR = Cesium.Math.toRadians(state.flaps);
    const cl = ac.cl0 + ac.cla * (pitch * 0.4) + 0.3 * Math.sin(flapsR);
    const ar = (ac.wingspan ** 2) / ac.wingArea;
    const cd = ac.cd0 + (cl*cl)/(Math.PI*ar*ac.oswald) + 0.008*(state.flaps/30);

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
        const minH = state.gearDown ? 18 * ac.scale : 4;
        if (carto.height < minH) {
            carto.height = minH;
            state.position = Cesium.Cartesian3.fromRadians(carto.longitude, carto.latitude, carto.height);
            state.velocity.z = Math.max(0, state.velocity.z);
            if (state.gearDown) { state.velocity.x *= 0.9; state.velocity.y *= 0.9; }
        }
    }

    state.pitch = Cesium.Math.toDegrees(pitch);
    state.bank = Cesium.Math.toDegrees(roll);
    state.heading = (Cesium.Math.toDegrees(heading) + 360) % 360;
    state.verticalSpeed = state.velocity.z * 196.85;

    syncParts();
}

function updateCamera() {
    if (!inFlight || !viewer) return;
    const pos = state.position;
    const hpr = Cesium.HeadingPitchRoll.fromQuaternion(state.orientation);

    if (cameraMode === 'chase') {
        const dist = 320 * ac.scale;
        viewer.camera.lookAt(pos, new Cesium.HeadingPitchRange(
            hpr.heading,
            Cesium.Math.toRadians(-26),
            dist
        ));
    } else if (cameraMode === 'cockpit') {
        const offset = new Cesium.Cartesian3(0, 6 * ac.scale, 3.5 * ac.scale);
        const rot = Cesium.Matrix3.fromQuaternion(state.orientation);
        const worldOff = Cesium.Matrix3.multiplyByVector(rot, offset, new Cesium.Cartesian3());
        const camPos = Cesium.Cartesian3.add(pos, worldOff, new Cesium.Cartesian3());
        viewer.camera.setView({
            destination: camPos,
            orientation: { heading: hpr.heading + lookH, pitch: hpr.pitch - lookV, roll: hpr.roll }
        });
    }
}

function updateHUD() {
    if (!inFlight) return;
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('ias', Math.round(state.airspeed * 1.94384).toString().padStart(3,'0'));
    set('alt', Math.round(state.altitude * 3.28084).toString().padStart(5,'0'));
    set('vs', Math.round(state.verticalSpeed).toString().padStart(5,' '));
    set('hdg', Math.round(state.heading).toString().padStart(3,'0'));
    set('pitch', (state.pitch>=0?'+':'') + state.pitch.toFixed(1));
    set('bank', (state.bank>=0?'+':'') + state.bank.toFixed(1));
    set('throt', Math.round(state.throttle*100));
    set('flaps', state.flaps);
    set('gear', state.gearDown ? 'DN' : 'UP');
    const fill = document.getElementById('throttle-fill');
    if (fill) fill.style.width = (state.throttle*100) + '%';
}

// ===================== LOOP =====================
let lastTime = performance.now();
let frames = 0, fpsT = performance.now();

function tick(now) {
    const dt = Math.min((now - lastTime)/1000, 0.05);
    lastTime = now;
    processInput(dt);
    updatePhysics(dt);
    updateCamera();
    updateHUD();
    frames++;
    if (now - fpsT > 1000) {
        const el = document.getElementById('fps');
        if (el) el.textContent = frames + ' FPS';
        frames = 0; fpsT = now;
    }
    requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// Attach pointer events after viewer exists
setTimeout(() => {
    if (viewer) {
        viewer.canvas.addEventListener('mousedown', onDown);
        viewer.canvas.addEventListener('touchstart', onDown, { passive: true });
    }
}, 500);

console.log('UltraRealFlightSim ready — Menu system active');
