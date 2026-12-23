// UltraRealFlightSim - Detail-first rewrite
// Proper aircraft + Gate selection + Project Flight controls + new HUD

Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6Im0wQ1FqSnp2Mmk1OExwQ2siLCJqdGkiOiI0MzkyZWRkMy03ZjViLTQ2YzYtOGYzNy1hZDViNjg2MzRiNjYiLCJpZCI6NTcxMzMzLCJzdWIiOiJYQ2hhbXBpb242NyIsImlzcyI6Imh0dHBzOi8vYXBpLmNlc2l1bS5jb20iLCJhdWQiOiJVbHRyYVJlYWxGbGlnaHRTaW0tR3JvayIsImlhdCI6MTc5NzY2NDIxMH0.2h6h9tqDE9w8j3zk53OVt8kvk0LXH_QpG003aYzFRW4';

// ===================== DATA =====================
const AIRPORTS = [
    { icao:'VHHH', name:'Hong Kong International', city:'Hong Kong', lat:22.308046, lon:113.918480, elev:28,
      gates:[ {id:'T1-G1',lat:22.3135,lon:113.9225}, {id:'T1-G5',lat:22.3140,lon:113.9250}, {id:'T1-G12',lat:22.3155,lon:113.9280}, {id:'T2-G1',lat:22.3060,lon:113.9300}, {id:'Cargo-1',lat:22.3020,lon:113.9150} ] },
    { icao:'RJTT', name:'Tokyo Haneda', city:'Tokyo', lat:35.5494, lon:139.7798, elev:11,
      gates:[ {id:'T1-A1',lat:35.5520,lon:139.7820}, {id:'T1-B5',lat:35.5480,lon:139.7850}, {id:'T2-C1',lat:35.5450,lon:139.7750} ] },
    { icao:'WSSS', name:'Singapore Changi', city:'Singapore', lat:1.3644, lon:103.9915, elev:7,
      gates:[ {id:'T1-A1',lat:1.3610,lon:103.9900}, {id:'T2-B3',lat:1.3680,lon:103.9950}, {id:'T3-C1',lat:1.3560,lon:103.9860} ] },
    { icao:'OMDB', name:'Dubai International', city:'Dubai', lat:25.2532, lon:55.3657, elev:19,
      gates:[ {id:'T1-A1',lat:25.2480,lon:55.3600}, {id:'T3-B5',lat:25.2550,lon:55.3700}, {id:'T3-C10',lat:25.2600,lon:55.3750} ] },
    { icao:'EGLL', name:'London Heathrow', city:'London', lat:51.4700, lon:-0.4543, elev:25,
      gates:[ {id:'T2-A1',lat:51.4680,lon:-0.4500}, {id:'T3-B2',lat:51.4720,lon:-0.4600}, {id:'T5-C1',lat:51.4750,lon:-0.4450} ] },
    { icao:'KJFK', name:'New York JFK', city:'New York', lat:40.6413, lon:-73.7781, elev:4,
      gates:[ {id:'T1-A1',lat:40.6430,lon:-73.7850}, {id:'T4-B5',lat:40.6450,lon:-73.7750}, {id:'T8-C1',lat:40.6480,lon:-73.7900} ] },
    { icao:'KLAX', name:'Los Angeles International', city:'Los Angeles', lat:33.9416, lon:-118.4085, elev:38,
      gates:[ {id:'TBIT-1',lat:33.9430,lon:-118.4100}, {id:'T4-A1',lat:33.9450,lon:-118.4050}, {id:'T7-B2',lat:33.9380,lon:-118.4150} ] },
    { icao:'YSSY', name:'Sydney Kingsford Smith', city:'Sydney', lat:-33.9399, lon:151.1753, elev:6,
      gates:[ {id:'T1-A1',lat:-33.9370,lon:151.1780}, {id:'T1-B5',lat:-33.9420,lon:151.1720}, {id:'T2-C1',lat:-33.9350,lon:151.1800} ] },
    { icao:'ZSPD', name:'Shanghai Pudong', city:'Shanghai', lat:31.1443, lon:121.8083, elev:4,
      gates:[ {id:'T1-A1',lat:31.1400,lon:121.8050}, {id:'T2-B3',lat:31.1480,lon:121.8120} ] },
    { icao:'BIKF', name:'Keflavik International', city:'Reykjavik', lat:63.9850, lon:-22.6056, elev:52,
      gates:[ {id:'A1',lat:63.9870,lon:-22.6100}, {id:'B2',lat:63.9830,lon:-22.6000} ] }
];

const AIRCRAFT_DB = {
    b737:  { name:'Boeing 737-800', short:'B737-800', mass:70000, wingArea:125, wingspan:35.8, length:39.5, cl0:0.28, cla:5.0, cd0:0.021, oswald:0.80, maxThrust:240000, pitchRateMax:0.9, rollRateMax:1.2, yawRateMax:0.5, scale:1.0, color:'#e8eef5' },
    b777:  { name:'Boeing 777-300ER', short:'B777-300ER', mass:250000, wingArea:428, wingspan:64.8, length:73.9, cl0:0.30, cla:5.2, cd0:0.019, oswald:0.82, maxThrust:700000, pitchRateMax:0.6, rollRateMax:0.7, yawRateMax:0.3, scale:1.7, color:'#f0f4f8' },
    b747:  { name:'Boeing 747-8', short:'B747-8', mass:340000, wingArea:554, wingspan:68.4, length:76.3, cl0:0.32, cla:5.0, cd0:0.020, oswald:0.81, maxThrust:1100000, pitchRateMax:0.5, rollRateMax:0.55, yawRateMax:0.25, scale:2.0, color:'#f8fafc' },
    a320:  { name:'Airbus A320neo', short:'A320neo', mass:72000, wingArea:122, wingspan:35.8, length:37.6, cl0:0.29, cla:5.1, cd0:0.020, oswald:0.81, maxThrust:240000, pitchRateMax:0.95, rollRateMax:1.25, yawRateMax:0.55, scale:0.95, color:'#edf2f7' },
    a321:  { name:'Airbus A321neo', short:'A321neo', mass:89000, wingArea:122, wingspan:35.8, length:44.5, cl0:0.30, cla:5.0, cd0:0.021, oswald:0.80, maxThrust:280000, pitchRateMax:0.85, rollRateMax:1.1, yawRateMax:0.45, scale:1.1, color:'#e2e8f0' },
    a380:  { name:'Airbus A380-800', short:'A380-800', mass:510000, wingArea:845, wingspan:79.8, length:72.7, cl0:0.33, cla:5.3, cd0:0.018, oswald:0.83, maxThrust:1400000, pitchRateMax:0.4, rollRateMax:0.45, yawRateMax:0.2, scale:2.3, color:'#f7fafc' }
};

const FLAP_SETTINGS = ['UP', '1', '5', '10', '15', '25', '30', '40', 'LAND'];
const SPOILER_SETTINGS = ['RET', '1/4', '1/2', '3/4', 'FULL', 'ARM'];

// ===================== STATE =====================
let viewer = null;
let currentType = 'b737';
let ac = { ...AIRCRAFT_DB[currentType] };
let selectedAirport = null;
let selectedGate = null;
let inFlight = false;
let cameraMode = 'chase';

const state = {
    position: null,
    velocity: new Cesium.Cartesian3(0,0,0),
    orientation: Cesium.Quaternion.IDENTITY.clone(),
    throttle: 0,
    pitch: 0, bank: 0, heading: 90,
    airspeed: 0, altitude: 40, verticalSpeed: 0,
    flapsIdx: 0,
    spoilersIdx: 0,
    gearDown: true,
    parkingBrake: true,
    wheelBrakes: false,
    rudder: 0,
    lights: 0
};

let mouseX = 0, mouseY = 0;
let pointerLocked = false;

// ===================== VIEWER =====================
function createViewer() {
    if (viewer) return;
    viewer = new Cesium.Viewer('cesiumContainer', {
        terrain: Cesium.Terrain.fromWorldTerrain({ requestVertexNormals:false, requestWaterMask:false }),
        baseLayer: Cesium.ImageryLayer.fromWorldImagery({ style: Cesium.IonWorldImageryStyle.AERIAL }),
        animation:false, timeline:false, baseLayerPicker:false, geocoder:false,
        homeButton:false, sceneModePicker:false, navigationHelpButton:false,
        fullscreenButton:true, vrButton:false, infoBox:false, selectionIndicator:false,
        shadows:false, shouldAnimate:true
    });
    viewer.scene.globe.depthTestAgainstTerrain = true;
    viewer.scene.globe.enableLighting = false;
    viewer.scene.fog.enabled = false;
    viewer.resolutionScale = 1.0;
    viewer.scene.globe.maximumScreenSpaceError = 1.5; // lower = more detailed terrain
    viewer.scene.globe.tileCacheSize = 1000;
    viewer.scene.requestRenderMode = false;

    viewer.canvas.addEventListener('click', () => {
        if (inFlight) viewer.canvas.requestPointerLock();
    });
    document.addEventListener('pointerlockchange', () => {
        pointerLocked = document.pointerLockElement === viewer.canvas;
    });
    document.addEventListener('mousemove', (e) => {
        if (!pointerLocked || !inFlight) return;
        mouseX += e.movementX * 0.0015;
        mouseY += e.movementY * 0.0015;
        mouseX = Cesium.Math.clamp(mouseX, -1.2, 1.2);
        mouseY = Cesium.Math.clamp(mouseY, -1.0, 1.0);
    });
}

// ===================== AIRCRAFT =====================
let aircraftEntity = null;

function spawnAircraft() {
    if (!viewer) return;
    if (aircraftEntity) {
        viewer.entities.remove(aircraftEntity);
        aircraftEntity = null;
    }
    if (window._extraEntities) {
        window._extraEntities.forEach(e => viewer.entities.remove(e));
    }
    window._extraEntities = [];

    const s = Math.max(ac.scale, 0.9) * 2.2;
    const color = Cesium.Color.fromCssColorString(ac.color || '#e8eef5');
    const dark = Cesium.Color.fromCssColorString('#1e293b');

    // Fuselage
    aircraftEntity = viewer.entities.add({
        position: state.position,
        orientation: new Cesium.ConstantProperty(state.orientation),
        box: {
            dimensions: new Cesium.Cartesian3(5.5 * s, ac.length * 0.55 * s, 5.2 * s),
            material: color,
            outline: true,
            outlineColor: dark
        }
    });

    // Wings
    const wings = viewer.entities.add({
        position: state.position,
        orientation: new Cesium.ConstantProperty(state.orientation),
        box: {
            dimensions: new Cesium.Cartesian3(ac.wingspan * 0.55 * s, 8 * s, 1.2 * s),
            material: color.withAlpha(0.95),
            outline: true,
            outlineColor: dark
        }
    });
    window._extraEntities.push(wings);

    // Vertical tail
    const tail = viewer.entities.add({
        position: state.position,
        orientation: new Cesium.ConstantProperty(state.orientation),
        box: {
            dimensions: new Cesium.Cartesian3(1.4 * s, 4 * s, 7 * s),
            material: color,
            outline: true,
            outlineColor: dark
        }
    });
    window._extraEntities.push(tail);
}

function syncAircraft() {
    if (!aircraftEntity) return;
    aircraftEntity.position = state.position;
    aircraftEntity.orientation = state.orientation;
    if (window._extraEntities) {
        window._extraEntities.forEach(e => {
            e.position = state.position;
            e.orientation = state.orientation;
        });
    }
}

// ===================== MENUS =====================
function showMain() {
    document.getElementById('main-menu').classList.remove('hidden');
    ['free-flight-menu','gate-menu','aircraft-select-menu','coming-soon','loading','hud'].forEach(id => {
        document.getElementById(id).classList.remove('show');
    });
    inFlight = false;
    if (document.pointerLockElement) document.exitPointerLock();
}

function showComing(text) {
    document.getElementById('coming-text').textContent = text;
    document.getElementById('coming-soon').classList.add('show');
}

function buildAirports() {
    const list = document.getElementById('airport-list');
    list.innerHTML = '';
    AIRPORTS.forEach(ap => {
        const el = document.createElement('div');
        el.className = 'airport-card';
        el.innerHTML = `<div class="icao">${ap.icao}</div><div class="name">${ap.name}</div><div class="name" style="opacity:0.5">${ap.city}</div>`;
        el.onclick = () => {
            selectedAirport = ap;
            document.getElementById('free-flight-menu').classList.remove('show');
            document.getElementById('gate-menu').classList.add('show');
            buildGates();
        };
        list.appendChild(el);
    });
}

function buildGates() {
    const list = document.getElementById('gate-list');
    list.innerHTML = '';
    (selectedAirport.gates || []).forEach(g => {
        const el = document.createElement('div');
        el.className = 'gate-card';
        el.innerHTML = `<div class="icao">${g.id}</div><div class="name">Gate ${g.id}</div>`;
        el.onclick = () => {
            selectedGate = g;
            document.getElementById('gate-menu').classList.remove('show');
            document.getElementById('aircraft-select-menu').classList.add('show');
            buildAircraft();
        };
        list.appendChild(el);
    });
}

function buildAircraft() {
    const grid = document.getElementById('ac-grid');
    grid.innerHTML = '';
    Object.keys(AIRCRAFT_DB).forEach(key => {
        const a = AIRCRAFT_DB[key];
        const el = document.createElement('div');
        el.className = 'ac-card';
        el.innerHTML = `<div class="icao">${a.short}</div><div class="name">${a.name}</div>`;
        el.onclick = () => startFlight(key);
        grid.appendChild(el);
    });
}

function startFlight(typeKey) {
    currentType = typeKey;
    ac = { ...AIRCRAFT_DB[typeKey] };

    document.getElementById('aircraft-select-menu').classList.remove('show');
    document.getElementById('main-menu').classList.add('hidden');
    document.getElementById('loading').classList.add('show');

    createViewer();

    const gate = selectedGate || selectedAirport.gates[0];
    const height = (selectedAirport.elev || 20) + 12;

    state.position = Cesium.Cartesian3.fromDegrees(gate.lon, gate.lat, height);
    state.velocity = new Cesium.Cartesian3(0,0,0);
    state.orientation = Cesium.Quaternion.fromHeadingPitchRoll(new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(90), 0, 0));
    state.throttle = 0;
    state.airspeed = 0;
    state.altitude = height;
    state.pitch = 0;
    state.bank = 0;
    state.heading = 90;
    state.flapsIdx = 0;
    state.spoilersIdx = 0;
    state.gearDown = true;
    state.parkingBrake = true;
    state.rudder = 0;
    mouseX = 0; mouseY = 0;

    spawnAircraft();
    syncAircraft();

    setTimeout(() => {
        document.getElementById('loading').classList.remove('show');
        document.getElementById('hud').classList.add('show');
        inFlight = true;
        updateParkingUI();

        viewer.camera.lookAt(state.position, new Cesium.HeadingPitchRange(
            Cesium.Math.toRadians(90),
            Cesium.Math.toRadians(-22),
            Math.max(120, 90 * ac.scale)
        ));
    }, 1000);
}

// Menu buttons
document.getElementById('btn-free').onclick = () => {
    document.getElementById('main-menu').classList.add('hidden');
    document.getElementById('free-flight-menu').classList.add('show');
    buildAirports();
};
document.getElementById('btn-jobs').onclick = () => showComing('Jobs / Career is not available yet.');
document.getElementById('btn-atc').onclick  = () => showComing('Air Traffic Control is not available yet.');
document.getElementById('btn-train').onclick= () => showComing('Flight Training is not available yet.');
document.getElementById('ff-back').onclick   = showMain;
document.getElementById('gate-back').onclick = () => {
    document.getElementById('gate-menu').classList.remove('show');
    document.getElementById('free-flight-menu').classList.add('show');
};
document.getElementById('ac-back').onclick = () => {
    document.getElementById('aircraft-select-menu').classList.remove('show');
    document.getElementById('gate-menu').classList.add('show');
};
document.getElementById('coming-back').onclick = () => {
    document.getElementById('coming-soon').classList.remove('show');
    showMain();
};
document.getElementById('help-btn').onclick = () => {
    document.getElementById('help-panel').classList.toggle('show');
};

// ===================== CONTROLS =====================
const keys = {};
window.addEventListener('keydown', e => {
    keys[e.code] = true;
    if (e.code === 'Escape') { showMain(); return; }
    if (!inFlight) return;

    if (e.code === 'KeyF') {
        state.flapsIdx = (state.flapsIdx + 1) % FLAP_SETTINGS.length;
        keys['KeyF'] = false;
    }
    if (e.code === 'KeyR') {
        state.spoilersIdx = (state.spoilersIdx + 1) % SPOILER_SETTINGS.length;
        keys['KeyR'] = false;
    }
    if (e.code === 'KeyG') {
        state.gearDown = !state.gearDown;
        keys['KeyG'] = false;
    }
    if (e.code === 'Space') {
        state.parkingBrake = !state.parkingBrake;
        updateParkingUI();
        keys['Space'] = false;
        e.preventDefault();
    }
    if (e.code === 'KeyT') state.throttle = 1;
    if (e.code === 'KeyQ') state.throttle = 0;
    if (e.code === 'KeyZ') state.rudder = -1;
    if (e.code === 'KeyX') state.rudder = 0;
    if (e.code === 'KeyC') state.rudder = 1;
    if (e.code === 'KeyV') {
        cameraMode = cameraMode === 'chase' ? 'cockpit' : 'chase';
        document.getElementById('cam-label').textContent = 'CAM: ' + cameraMode.toUpperCase();
        keys['KeyV'] = false;
    }
    if (e.code === 'KeyL') {
        state.lights = (state.lights + 1) % 4;
        keys['KeyL'] = false;
    }
    if (e.code === 'KeyP') {
        if (state.parkingBrake) state.parkingBrake = false;
        state.throttle = 0.15;
        const hpr = Cesium.HeadingPitchRoll.fromQuaternion(state.orientation);
        const back = new Cesium.Cartesian3(-Math.sin(hpr.heading)*8, -Math.cos(hpr.heading)*8, 0);
        state.velocity = back;
        keys['KeyP'] = false;
    }
});
window.addEventListener('keyup', e => {
    keys[e.code] = false;
    if (e.code === 'KeyZ' || e.code === 'KeyC') state.rudder = 0;
});

function updateParkingUI() {
    const el = document.getElementById('parking-indicator');
    if (state.parkingBrake) el.classList.add('show');
    else el.classList.remove('show');
}

// ===================== PHYSICS =====================
function updatePhysics(dt) {
    if (!inFlight) return;

    if (keys['KeyW']) state.throttle = Math.min(1, state.throttle + 0.4*dt);
    if (keys['KeyS']) state.throttle = Math.max(0, state.throttle - 0.4*dt);
    state.wheelBrakes = !!keys['KeyB'];

    let targetPitch = -mouseY * 0.35;
    let targetBank  =  mouseX * 0.7;

    const hpr = Cesium.HeadingPitchRoll.fromQuaternion(state.orientation);
    let heading = hpr.heading;
    let pitch = hpr.pitch;
    let roll  = hpr.roll;

    pitch += (targetPitch - pitch) * 3.5 * dt;
    roll  += (targetBank  - roll)  * 3.5 * dt;
    heading += state.rudder * ac.yawRateMax * dt;

    pitch = Cesium.Math.clamp(pitch, -Cesium.Math.toRadians(20), Cesium.Math.toRadians(20));
    roll  = Cesium.Math.clamp(roll,  -Cesium.Math.toRadians(60), Cesium.Math.toRadians(60));

    state.orientation = Cesium.Quaternion.fromHeadingPitchRoll(new Cesium.HeadingPitchRoll(heading, pitch, roll));

    let speed = Cesium.Cartesian3.magnitude(state.velocity);
    state.airspeed = speed;

    if (state.parkingBrake) {
        state.velocity.x *= 0.9;
        state.velocity.y *= 0.9;
        state.velocity.z = 0;
    } else {
        const rho = 1.225 * Math.exp(-state.altitude/8500);
        const q = 0.5 * rho * speed * speed;
        const flapFactor = state.flapsIdx * 0.04;
        const cl = ac.cl0 + ac.cla * (pitch*0.4) + flapFactor;
        const ar = (ac.wingspan**2)/ac.wingArea;
        const cd = ac.cd0 + (cl*cl)/(Math.PI*ar*ac.oswald) + state.spoilersIdx*0.01;

        const drag = cd * q * ac.wingArea;
        const thrust = state.throttle * ac.maxThrust * (0.7 + 0.3*rho/1.225);
        let newSpeed = Math.max(0, speed + ((thrust - drag)/ac.mass)*dt);

        if (state.wheelBrakes && state.gearDown) newSpeed *= (1 - 1.8*dt);

        const rot = Cesium.Matrix3.fromQuaternion(state.orientation);
        let dir = Cesium.Matrix3.multiplyByVector(rot, new Cesium.Cartesian3(0,1,0), new Cesium.Cartesian3());
        Cesium.Cartesian3.normalize(dir, dir);
        dir.z += Math.sin(pitch) * 0.35;
        Cesium.Cartesian3.normalize(dir, dir);

        state.velocity = Cesium.Cartesian3.multiplyByScalar(dir, newSpeed, new Cesium.Cartesian3());
        state.velocity.z -= 9.81 * dt * 0.45;
    }

    const delta = Cesium.Cartesian3.multiplyByScalar(state.velocity, dt, new Cesium.Cartesian3());
    state.position = Cesium.Cartesian3.add(state.position, delta, new Cesium.Cartesian3());

    const carto = Cesium.Cartographic.fromCartesian(state.position);
    if (carto) {
        state.altitude = carto.height;
        const minH = state.gearDown ? 10 * ac.scale : 2;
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
    state.bank  = Cesium.Math.toDegrees(roll);
    state.heading = (Cesium.Math.toDegrees(heading)+360)%360;
    state.verticalSpeed = state.velocity.z * 196.85;

    syncAircraft();
}

// ===================== CAMERA + HUD =====================
function updateCamera() {
    if (!inFlight || !viewer) return;
    const pos = state.position;
    const hpr = Cesium.HeadingPitchRoll.fromQuaternion(state.orientation);

    if (cameraMode === 'chase') {
        viewer.camera.lookAt(pos, new Cesium.HeadingPitchRange(
            hpr.heading,
            Cesium.Math.toRadians(-22),
            Math.max(120, 90 * ac.scale)
        ));
    } else {
        const offset = new Cesium.Cartesian3(0, 4*ac.scale, 2.5*ac.scale);
        const rot = Cesium.Matrix3.fromQuaternion(state.orientation);
        const world = Cesium.Matrix3.multiplyByVector(rot, offset, new Cesium.Cartesian3());
        const camPos = Cesium.Cartesian3.add(pos, world, new Cesium.Cartesian3());
        viewer.camera.setView({
            destination: camPos,
            orientation: { heading: hpr.heading, pitch: hpr.pitch, roll: hpr.roll }
        });
    }
}

function updateHUD() {
    if (!inFlight) return;
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

    set('ias', Math.round(state.airspeed*1.94384).toString().padStart(3,'0'));
    set('alt', Math.round(state.altitude*3.28084).toString().padStart(5,'0'));
    set('vs', Math.round(state.verticalSpeed));
    set('hdg', Math.round(state.heading).toString().padStart(3,'0'));
    set('throt', Math.round(state.throttle*100));
    set('pitch', (state.pitch>=0?'+':'') + state.pitch.toFixed(1) + '\u00b0');
    set('bank',  (state.bank>=0?'+':'')  + state.bank.toFixed(1)  + '\u00b0');
    set('gear', state.gearDown ? 'DN' : 'UP');
    set('flaps-display', FLAP_SETTINGS[state.flapsIdx]);
    set('spoilers-display', SPOILER_SETTINGS[state.spoilersIdx]);

    const fill = document.getElementById('throttle-fill-v');
    if (fill) fill.style.height = (state.throttle*100) + '%';
}

// ===================== LOOP =====================
let lastTime = performance.now();
let frames=0, fpsT=performance.now();

function tick(now) {
    const dt = Math.min((now-lastTime)/1000, 0.05);
    lastTime = now;
    updatePhysics(dt);
    updateCamera();
    updateHUD();
    frames++;
    if (now-fpsT > 1000) {
        const el = document.getElementById('fps');
        if (el) el.textContent = frames + ' FPS';
        frames=0; fpsT=now;
    }
    requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

console.log('UltraRealFlightSim \u2014 detailed CesiumJS build ready');
