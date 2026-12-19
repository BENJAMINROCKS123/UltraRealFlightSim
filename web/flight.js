// UltraRealFlightSim - Visible detailed aircraft + compact collapsible HUD
// Detail-first priority

Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6Im0wQ1FqSnp2Mmk1OExwQ2siLCJqdGkiOiI0MzkyZWRkMy03ZjViLTQ2YzYtOGYzNy1hZDViNjg2MzRiNjYiLCJpZCI6NTcxMzMzLCJzdWIiOiJYQ2hhbXBpb242NyIsImlzcyI6Imh0dHBzOi8vYXBpLmNlc2l1bS5jb20iLCJhdWQiOiJVbHRyYVJlYWxGbGlnaHRTaW0tR3JvayIsImlhdCI6MTc5NzY2NDIxMH0.2h6h9tqDE9w8j3zk53OVt8kvk0LXH_QpG003aYzFRW4';

// ===================== DETAILED AIRCRAFT DATABASE =====================
const AIRCRAFT_DB = {
    b737: {
        name: 'Boeing 737-800',
        short: 'B737-800',
        mass: 70000,
        wingArea: 125,
        wingspan: 35.8,
        length: 39.5,
        cl0: 0.28, cla: 5.0, cd0: 0.021, oswald: 0.80,
        maxThrust: 240000,
        pitchRateMax: 0.55, rollRateMax: 0.85, yawRateMax: 0.35,
        // Livery colors
        fuselage: Cesium.Color.fromCssColorString('#e8eef5'),
        wings: Cesium.Color.fromCssColorString('#d0d8e4'),
        engines: Cesium.Color.fromCssColorString('#4a5568'),
        accent: Cesium.Color.fromCssColorString('#1e3a5f'),
        scale: 1.0
    },
    b777: {
        name: 'Boeing 777-300ER',
        short: 'B777-300ER',
        mass: 250000, wingArea: 428, wingspan: 64.8, length: 73.9,
        cl0: 0.30, cla: 5.2, cd0: 0.019, oswald: 0.82,
        maxThrust: 700000,
        pitchRateMax: 0.40, rollRateMax: 0.55, yawRateMax: 0.25,
        fuselage: Cesium.Color.fromCssColorString('#f0f4f8'),
        wings: Cesium.Color.fromCssColorString('#dde3ec'),
        engines: Cesium.Color.fromCssColorString('#2d3748'),
        accent: Cesium.Color.fromCssColorString('#1a365d'),
        scale: 1.85
    },
    b747: {
        name: 'Boeing 747-8',
        short: 'B747-8',
        mass: 340000, wingArea: 554, wingspan: 68.4, length: 76.3,
        cl0: 0.32, cla: 5.0, cd0: 0.020, oswald: 0.81,
        maxThrust: 1100000,
        pitchRateMax: 0.32, rollRateMax: 0.45, yawRateMax: 0.20,
        fuselage: Cesium.Color.fromCssColorString('#f8fafc'),
        wings: Cesium.Color.fromCssColorString('#e2e8f0'),
        engines: Cesium.Color.fromCssColorString('#1a202c'),
        accent: Cesium.Color.fromCssColorString('#2b6cb0'),
        scale: 2.1
    },
    a320: {
        name: 'Airbus A320neo',
        short: 'A320neo',
        mass: 72000, wingArea: 122, wingspan: 35.8, length: 37.6,
        cl0: 0.29, cla: 5.1, cd0: 0.020, oswald: 0.81,
        maxThrust: 240000,
        pitchRateMax: 0.58, rollRateMax: 0.90, yawRateMax: 0.36,
        fuselage: Cesium.Color.fromCssColorString('#edf2f7'),
        wings: Cesium.Color.fromCssColorString('#cbd5e0'),
        engines: Cesium.Color.fromCssColorString('#4a5568'),
        accent: Cesium.Color.fromCssColorString('#2c5282'),
        scale: 0.95
    },
    a321: {
        name: 'Airbus A321neo',
        short: 'A321neo',
        mass: 89000, wingArea: 122, wingspan: 35.8, length: 44.5,
        cl0: 0.30, cla: 5.0, cd0: 0.021, oswald: 0.80,
        maxThrust: 280000,
        pitchRateMax: 0.50, rollRateMax: 0.78, yawRateMax: 0.32,
        fuselage: Cesium.Color.fromCssColorString('#e2e8f0'),
        wings: Cesium.Color.fromCssColorString('#a0aec0'),
        engines: Cesium.Color.fromCssColorString('#2d3748'),
        accent: Cesium.Color.fromCssColorString('#2b6cb0'),
        scale: 1.12
    },
    a380: {
        name: 'Airbus A380-800',
        short: 'A380-800',
        mass: 510000, wingArea: 845, wingspan: 79.8, length: 72.7,
        cl0: 0.33, cla: 5.3, cd0: 0.018, oswald: 0.83,
        maxThrust: 1400000,
        pitchRateMax: 0.28, rollRateMax: 0.38, yawRateMax: 0.18,
        fuselage: Cesium.Color.fromCssColorString('#f7fafc'),
        wings: Cesium.Color.fromCssColorString('#edf2f7'),
        engines: Cesium.Color.fromCssColorString('#1a202c'),
        accent: Cesium.Color.fromCssColorString('#2c5282'),
        scale: 2.4
    }
};

// ===================== VIEWER =====================
const viewer = new Cesium.Viewer('cesiumContainer', {
    terrain: Cesium.Terrain.fromWorldTerrain({ requestVertexNormals: false, requestWaterMask: false }),
    baseLayer: Cesium.ImageryLayer.fromWorldImagery({ style: Cesium.IonWorldImageryStyle.AERIAL }),
    animation: false, timeline: false, baseLayerPicker: false, geocoder: true,
    homeButton: false, sceneModePicker: false, navigationHelpButton: false,
    fullscreenButton: true, vrButton: false, infoBox: false, selectionIndicator: false,
    shadows: false, shouldAnimate: true
});

viewer.scene.globe.depthTestAgainstTerrain = true;
viewer.scene.globe.enableLighting = true;
viewer.scene.fog.enabled = true;
viewer.scene.fog.density = 0.0002;
viewer.scene.skyAtmosphere.show = true;
viewer.scene.globe.maximumScreenSpaceError = 1.7;
viewer.resolutionScale = Math.min(window.devicePixelRatio || 1, 1.5);

// Loading
const loadingEl = document.getElementById('loading');
let loadingHidden = false;
function hideLoading() {
    if (loadingHidden) return;
    loadingHidden = true;
    loadingEl?.classList.add('hidden');
}
viewer.scene.globe.tileLoadProgressEvent.addEventListener(q => { if (q < 8) hideLoading(); });
setTimeout(hideLoading, 3500);

setTimeout(async () => {
    try {
        const b = await Cesium.createOsmBuildingsAsync();
        viewer.scene.primitives.add(b);
    } catch(e) {}
}, 6000);

// ===================== STATE =====================
let currentType = 'b737';
let ac = { ...AIRCRAFT_DB[currentType] };

const state = {
    position: Cesium.Cartesian3.fromDegrees(113.918480, 22.308046, 120),
    velocity: new Cesium.Cartesian3(70, 0, 0),
    orientation: Cesium.Quaternion.fromHeadingPitchRoll(new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(90), 0, 0)),
    throttle: 0.45,
    pitchInput: 0, rollInput: 0, yawInput: 0,
    flaps: 0, gearDown: true,
    airspeed: 70, pitch: 0, bank: 0, heading: 90, altitude: 120, verticalSpeed: 0
};

// ===================== DETAILED AIRCRAFT MODEL (multi-part) =====================
// We build a clear, recognizable airliner from multiple boxes so it is ALWAYS visible

function createAircraftParts() {
    // Remove old parts
    viewer.entities.removeAll();

    const s = ac.scale;

    // 1. Main Fuselage (long tube)
    const fuselage = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: {
            dimensions: new Cesium.Cartesian3(4.8 * s, ac.length * 0.95 * s, 4.8 * s),
            material: ac.fuselage,
            outline: true,
            outlineColor: Cesium.Color.BLACK.withAlpha(0.25)
        }
    });

    // 2. Wings (main)
    const wings = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: {
            dimensions: new Cesium.Cartesian3(ac.wingspan * 0.95 * s, 7.5 * s, 0.85 * s),
            material: ac.wings,
            outline: true,
            outlineColor: Cesium.Color.BLACK.withAlpha(0.2)
        }
    });

    // 3. Vertical Stabilizer (tail fin)
    const vStab = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: {
            dimensions: new Cesium.Cartesian3(0.7 * s, 6 * s, 11 * s),
            material: ac.accent,
            outline: false
        }
    });

    // 4. Horizontal Stabilizer
    const hStab = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: {
            dimensions: new Cesium.Cartesian3(16 * s, 4 * s, 0.55 * s),
            material: ac.wings
        }
    });

    // 5. Left Engine
    const engL = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: {
            dimensions: new Cesium.Cartesian3(2.8 * s, 5.5 * s, 2.8 * s),
            material: ac.engines
        }
    });

    // 6. Right Engine
    const engR = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: {
            dimensions: new Cesium.Cartesian3(2.8 * s, 5.5 * s, 2.8 * s),
            material: ac.engines
        }
    });

    // 7. Nose cone accent
    const nose = viewer.entities.add({
        position: state.position,
        orientation: state.orientation,
        box: {
            dimensions: new Cesium.Cartesian3(3.6 * s, 5 * s, 3.6 * s),
            material: ac.accent.withAlpha(0.9)
        }
    });

    return { fuselage, wings, vStab, hStab, engL, engR, nose };
}

let parts = createAircraftParts();

// Offset helper so engines and tail sit in correct places relative to fuselage
function getOffset(localOffset) {
    const rot = Cesium.Matrix3.fromQuaternion(state.orientation);
    return Cesium.Matrix3.multiplyByVector(rot, localOffset, new Cesium.Cartesian3());
}

function syncAircraftParts() {
    const s = ac.scale;
    const pos = state.position;
    const orient = state.orientation;

    // Fuselage at center
    parts.fuselage.position = pos;
    parts.fuselage.orientation = orient;

    // Wings at center
    parts.wings.position = pos;
    parts.wings.orientation = orient;

    // Vertical stab - toward rear and up
    const vOffset = getOffset(new Cesium.Cartesian3(0, -ac.length * 0.38 * s, 5.5 * s));
    parts.vStab.position = Cesium.Cartesian3.add(pos, vOffset, new Cesium.Cartesian3());
    parts.vStab.orientation = orient;

    // Horizontal stab - rear
    const hOffset = getOffset(new Cesium.Cartesian3(0, -ac.length * 0.40 * s, 1.5 * s));
    parts.hStab.position = Cesium.Cartesian3.add(pos, hOffset, new Cesium.Cartesian3());
    parts.hStab.orientation = orient;

    // Engines under wings
    const engY = -2.5 * s;
    const engZ = -2.8 * s;
    const engXL = getOffset(new Cesium.Cartesian3(-9 * s, engY, engZ));
    const engXR = getOffset(new Cesium.Cartesian3( 9 * s, engY, engZ));
    parts.engL.position = Cesium.Cartesian3.add(pos, engXL, new Cesium.Cartesian3());
    parts.engL.orientation = orient;
    parts.engR.position = Cesium.Cartesian3.add(pos, engXR, new Cesium.Cartesian3());
    parts.engR.orientation = orient;

    // Nose slightly forward
    const noseOff = getOffset(new Cesium.Cartesian3(0, ac.length * 0.42 * s, 0.3 * s));
    parts.nose.position = Cesium.Cartesian3.add(pos, noseOff, new Cesium.Cartesian3());
    parts.nose.orientation = orient;
}

// ===================== INPUT =====================
const keys = {};
window.addEventListener('keydown', e => {
    keys[e.code] = true;
    if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
});
window.addEventListener('keyup', e => keys[e.code] = false);

let pointerDown = false, lastX=0, lastY=0, lookH=0, lookV=0;
function onDown(e){ pointerDown=true; lastX=e.clientX??e.touches?.[0]?.clientX; lastY=e.clientY??e.touches?.[0]?.clientY; }
function onUp(){ pointerDown=false; }
function onMove(e){
    if(!pointerDown) return;
    const x=e.clientX??e.touches?.[0]?.clientX, y=e.clientY??e.touches?.[0]?.clientY;
    if(x==null) return;
    lookH += (x-lastX)*0.003; lookV += (y-lastY)*0.003;
    lookV = Cesium.Math.clamp(lookV, -0.9, 0.9);
    lastX=x; lastY=y;
}
viewer.canvas.addEventListener('mousedown', onDown);
viewer.canvas.addEventListener('touchstart', onDown, {passive:true});
window.addEventListener('mouseup', onUp);
window.addEventListener('touchend', onUp);
window.addEventListener('mousemove', onMove);
window.addEventListener('touchmove', onMove, {passive:true});

// UI buttons
document.querySelectorAll('.ac-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.ac-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectAircraft(btn.dataset.ac);
    });
});

document.getElementById('help-btn').addEventListener('click', () => {
    document.getElementById('help-panel').classList.toggle('show');
});

function selectAircraft(type) {
    if (!AIRCRAFT_DB[type]) return;
    currentType = type;
    ac = { ...AIRCRAFT_DB[type] };
    document.getElementById('ac-name').textContent = ac.short;
    parts = createAircraftParts();
    syncAircraftParts();
}

// ===================== CONTROLS + PHYSICS =====================
let cameraMode = 'chase';
let hudVisible = true;

function processInput(dt) {
    state.pitchInput = (keys['KeyW']||keys['ArrowUp']?1:0) + (keys['KeyS']||keys['ArrowDown']?-1:0);
    state.rollInput  = (keys['KeyA']||keys['ArrowLeft']?-1:0) + (keys['KeyD']||keys['ArrowRight']?1:0);
    state.yawInput   = (keys['KeyQ']?-1:0) + (keys['KeyE']?1:0);

    if (keys['KeyR']) state.throttle = Math.min(1, state.throttle + 0.32*dt);
    if (keys['KeyF']) state.throttle = Math.max(0, state.throttle - 0.32*dt);

    if (keys['KeyG']) { state.gearDown = !state.gearDown; keys['KeyG']=false; }
    if (keys['KeyV']) { state.flaps = (state.flaps+10)%40; keys['KeyV']=false; }

    if (keys['KeyC']) {
        cameraMode = cameraMode==='chase' ? 'cockpit' : (cameraMode==='cockpit' ? 'free' : 'chase');
        document.getElementById('cam-label').textContent = 'CAM: ' + cameraMode.toUpperCase();
        keys['KeyC']=false;
    }
    if (keys['KeyH']) {
        hudVisible = !hudVisible;
        document.getElementById('hud').style.opacity = hudVisible ? '1' : '0';
        keys['KeyH']=false;
    }
}

function updatePhysics(dt) {
    const hpr = Cesium.HeadingPitchRoll.fromQuaternion(state.orientation);
    let heading = hpr.heading, pitch = hpr.pitch, roll = hpr.roll;

    const spdF = 0.4 + 0.6 * Math.min(state.airspeed/90, 1);
    pitch   += state.pitchInput * ac.pitchRateMax * spdF * dt;
    roll    += state.rollInput  * ac.rollRateMax  * spdF * dt;
    heading += (state.yawInput * ac.yawRateMax + Math.sin(roll)*0.25) * dt;

    pitch = Cesium.Math.clamp(pitch, -Cesium.Math.toRadians(22), Cesium.Math.toRadians(22));
    roll  = Cesium.Math.clamp(roll,  -Cesium.Math.toRadians(65), Cesium.Math.toRadians(65));

    state.orientation = Cesium.Quaternion.fromHeadingPitchRoll(new Cesium.HeadingPitchRoll(heading, pitch, roll));

    const speed = Cesium.Cartesian3.magnitude(state.velocity);
    state.airspeed = speed;

    const rho = 1.225 * Math.exp(-state.altitude/8500);
    const q = 0.5 * rho * speed * speed;
    const flapsR = Cesium.Math.toRadians(state.flaps);
    const cl = ac.cl0 + ac.cla*(pitch*0.5) + 0.4*Math.sin(flapsR);
    const ar = (ac.wingspan**2)/ac.wingArea;
    const cd = ac.cd0 + (cl*cl)/(Math.PI*ar*ac.oswald) + 0.01*(state.flaps/30);

    const drag = cd * q * ac.wingArea;
    const thrust = state.throttle * ac.maxThrust * (0.7 + 0.3*rho/1.225);
    const newSpeed = Math.max(0, speed + ((thrust-drag)/ac.mass)*dt);

    const rot = Cesium.Matrix3.fromQuaternion(state.orientation);
    let dir = Cesium.Matrix3.multiplyByVector(rot, new Cesium.Cartesian3(0,1,0), new Cesium.Cartesian3());
    Cesium.Cartesian3.normalize(dir, dir);
    dir.z += Math.sin(pitch)*0.4;
    Cesium.Cartesian3.normalize(dir, dir);

    state.velocity = Cesium.Cartesian3.multiplyByScalar(dir, newSpeed, new Cesium.Cartesian3());
    state.velocity.z -= 9.81*dt*0.5;

    const delta = Cesium.Cartesian3.multiplyByScalar(state.velocity, dt, new Cesium.Cartesian3());
    state.position = Cesium.Cartesian3.add(state.position, delta, new Cesium.Cartesian3());

    const carto = Cesium.Cartographic.fromCartesian(state.position);
    if (carto) {
        state.altitude = carto.height;
        const minH = state.gearDown ? 5.5*ac.scale : 1.5;
        if (carto.height < minH) {
            carto.height = minH;
            state.position = Cesium.Cartesian3.fromRadians(carto.longitude, carto.latitude, carto.height);
            state.velocity.z = Math.max(0, state.velocity.z);
            if (state.gearDown) { state.velocity.x*=0.95; state.velocity.y*=0.95; }
        }
    }

    state.pitch = Cesium.Math.toDegrees(pitch);
    state.bank  = Cesium.Math.toDegrees(roll);
    state.heading = (Cesium.Math.toDegrees(heading)+360)%360;
    state.verticalSpeed = state.velocity.z * 196.85;

    syncAircraftParts();
}

// ===================== CAMERA - IMPORTANT FOR VISIBILITY =====================
function updateCamera() {
    const pos = state.position;
    const hpr = Cesium.HeadingPitchRoll.fromQuaternion(state.orientation);

    if (cameraMode === 'chase') {
        // Much farther and higher so the whole aircraft is clearly visible
        const dist = 90 * ac.scale;          // big distance
        viewer.camera.lookAt(pos, new Cesium.HeadingPitchRange(
            hpr.heading,
            Cesium.Math.toRadians(-18),     // looking down a bit
            dist
        ));
    } else if (cameraMode === 'cockpit') {
        const offset = new Cesium.Cartesian3(0, 3.5*ac.scale, 2.2*ac.scale);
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
    document.getElementById('ias').textContent  = Math.round(state.airspeed*1.94384).toString().padStart(3,'0');
    document.getElementById('alt').textContent  = Math.round(state.altitude*3.28084).toString().padStart(5,'0');
    document.getElementById('vs').textContent   = Math.round(state.verticalSpeed).toString().padStart(5,' ');
    document.getElementById('hdg').textContent  = Math.round(state.heading).toString().padStart(3,'0');
    document.getElementById('pitch').textContent = (state.pitch>=0?'+':'') + state.pitch.toFixed(1);
    document.getElementById('bank').textContent  = (state.bank>=0?'+':'') + state.bank.toFixed(1);
    document.getElementById('throt').textContent = Math.round(state.throttle*100);
    document.getElementById('flaps').textContent = state.flaps;
    document.getElementById('gear').textContent  = state.gearDown ? 'DN' : 'UP';
    document.getElementById('throttle-fill').style.width = (state.throttle*100)+'%';
}

// ===================== LOOP =====================
let lastTime = performance.now();
let frames=0, fpsT=performance.now();

function tick(now) {
    const dt = Math.min((now-lastTime)/1000, 0.05);
    lastTime = now;
    processInput(dt);
    updatePhysics(dt);
    updateCamera();
    updateHUD();

    frames++;
    if (now-fpsT > 1000) {
        document.getElementById('fps').textContent = frames + ' FPS';
        frames=0; fpsT=now;
    }
    requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// Start high enough and in good view
viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(113.918480, 22.308046, 900),
    orientation: { heading: Cesium.Math.toRadians(90), pitch: Cesium.Math.toRadians(-25), roll: 0 },
    duration: 1.5,
    complete: hideLoading
});

console.log('UltraRealFlightSim — Detailed visible aircraft + compact HUD ready');
