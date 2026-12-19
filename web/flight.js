// UltraRealFlightSim - Real Earth Browser Prototype
// Detail-first: Real WGS84 terrain + imagery via Cesium, realistic flight model

Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6Im0wQ1FqSnp2Mmk1OExwQ2siLCJqdGkiOiI0MzkyZWRkMy03ZjViLTQ2YzYtOGYzNy1hZDViNjg2MzRiNjYiLCJpZCI6NTcxMzMzLCJzdWIiOiJYQ2hhbXBpb242NyIsImlzcyI6Imh0dHBzOi8vYXBpLmNlc2l1bS5jb20iLCJhdWQiOiJVbHRyYVJlYWxGbGlnaHRTaW0tR3JvayIsImlhdCI6MTc5NzY2NDIxMH0.2h6h9tqDE9w8j3zk53OVt8kvk0LXH_QpG003aYzFRW4'; // Placeholder - user must replace with own free token from ion.cesium.com

// Better: instruct user, but for prototype we use a public demo approach + fallback

const viewer = new Cesium.Viewer('cesiumContainer', {
    terrain: Cesium.Terrain.fromWorldTerrain(),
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
    shadows: true,
    shouldAnimate: true
});

// High quality settings for detail
viewer.scene.globe.depthTestAgainstTerrain = true;
viewer.scene.globe.enableLighting = true;
viewer.scene.fog.enabled = true;
viewer.scene.fog.density = 0.0002;
viewer.scene.skyAtmosphere.show = true;
viewer.scene.globe.maximumScreenSpaceError = 1.5; // higher detail
viewer.resolutionScale = window.devicePixelRatio || 1.0;

// Optional OSM Buildings for extra realism (cities)
try {
    const osmBuildings = await Cesium.createOsmBuildingsAsync();
    viewer.scene.primitives.add(osmBuildings);
} catch(e) { console.warn('OSM Buildings not available', e); }

// Hide loading when ready
viewer.scene.globe.tileLoadProgressEvent.addEventListener(function(queued) {
    if (queued === 0) {
        document.getElementById('loading').classList.add('hidden');
    }
});
setTimeout(() => document.getElementById('loading').classList.add('hidden'), 8000);

// ===================== FLIGHT MODEL =====================
// Simple but realistic 6DOF-ish model inspired by real GA aircraft (Cessna 172 class)

const aircraft = {
    // State (SI units internally, convert for display)
    position: Cesium.Cartesian3.fromDegrees(113.918480, 22.308046, 50), // VHHH Hong Kong default
    velocity: new Cesium.Cartesian3(0, 0, 0),
    orientation: Cesium.Quaternion.IDENTITY.clone(),

    // Controls
    throttle: 0.30,      // 0-1
    pitchInput: 0,       // -1 to 1
    rollInput: 0,
    yawInput: 0,
    flaps: 0,            // 0, 10, 20, 30 degrees
    gearDown: true,

    // Physical parameters (approximate Cessna 172)
    mass: 1000,          // kg
    wingArea: 16.2,      // m²
    wingspan: 11.0,
    cl0: 0.31,
    cla: 4.4,            // per radian
    cd0: 0.027,
    oswald: 0.75,
    maxThrust: 1200,     // N approx
    pitchRateMax: 1.2,   // rad/s
    rollRateMax: 2.0,
    yawRateMax: 0.8,

    // Derived
    airspeed: 0,
    alpha: 0,
    beta: 0,
    pitch: 0,
    bank: 0,
    heading: 0,
    altitude: 50,
    verticalSpeed: 0
};

// Camera modes
let cameraMode = 'chase'; // chase | cockpit | free
let hudVisible = true;

// Input state
const keys = {};
window.addEventListener('keydown', e => { keys[e.code] = true; if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault(); });
window.addEventListener('keyup', e => { keys[e.code] = false; });

// Mouse look
let mouseDown = false;
let lastMouseX = 0, lastMouseY = 0;
let lookH = 0, lookV = 0;
viewer.canvas.addEventListener('mousedown', e => { if(e.button===0){ mouseDown=true; lastMouseX=e.clientX; lastMouseY=e.clientY; }});
window.addEventListener('mouseup', () => mouseDown=false);
window.addEventListener('mousemove', e => {
    if(mouseDown){
        lookH += (e.clientX - lastMouseX) * 0.003;
        lookV += (e.clientY - lastMouseY) * 0.003;
        lookV = Cesium.Math.clamp(lookV, -1.2, 1.2);
        lastMouseX = e.clientX; lastMouseY = e.clientY;
    }
});

// Keyboard handling each frame
function processInput(dt) {
    // Pitch
    aircraft.pitchInput = 0;
    if (keys['KeyW'] || keys['ArrowUp']) aircraft.pitchInput = 1;
    if (keys['KeyS'] || keys['ArrowDown']) aircraft.pitchInput = -1;

    // Roll
    aircraft.rollInput = 0;
    if (keys['KeyA'] || keys['ArrowLeft']) aircraft.rollInput = -1;
    if (keys['KeyD'] || keys['ArrowRight']) aircraft.rollInput = 1;

    // Yaw
    aircraft.yawInput = 0;
    if (keys['KeyQ']) aircraft.yawInput = -1;
    if (keys['KeyE']) aircraft.yawInput = 1;

    // Throttle
    if (keys['KeyR']) aircraft.throttle = Math.min(1, aircraft.throttle + 0.4*dt);
    if (keys['KeyF']) aircraft.throttle = Math.max(0, aircraft.throttle - 0.4*dt);

    // Gear toggle
    if (keys['KeyG']) { aircraft.gearDown = !aircraft.gearDown; keys['KeyG']=false; }

    // Flaps cycle
    if (keys['KeyV']) {
        aircraft.flaps = (aircraft.flaps + 10) % 40;
        keys['KeyV']=false;
    }

    // Camera
    if (keys['KeyC']) {
        cameraMode = cameraMode === 'chase' ? 'cockpit' : (cameraMode === 'cockpit' ? 'free' : 'chase');
        keys['KeyC']=false;
    }

    // HUD
    if (keys['KeyH']) {
        hudVisible = !hudVisible;
        document.getElementById('hud').style.display = hudVisible ? 'block' : 'none';
        keys['KeyH']=false;
    }
}

// Physics update
function updatePhysics(dt) {
    // Convert orientation to Euler for simple rates
    const hpr = Cesium.HeadingPitchRoll.fromQuaternion(aircraft.orientation);
    let heading = hpr.heading;
    let pitch = hpr.pitch;
    let roll = hpr.roll;

    // Control rates
    const pitchRate = aircraft.pitchInput * aircraft.pitchRateMax * (0.6 + 0.4*aircraft.airspeed/60);
    const rollRate  = aircraft.rollInput  * aircraft.rollRateMax  * (0.5 + 0.5*aircraft.airspeed/50);
    const yawRate   = aircraft.yawInput   * aircraft.yawRateMax;

    pitch += pitchRate * dt;
    roll  += rollRate  * dt;
    heading += (yawRate + Math.sin(roll)*0.3) * dt; // coordinated turn assist

    // Clamp pitch
    pitch = Cesium.Math.clamp(pitch, -Cesium.Math.toRadians(30), Cesium.Math.toRadians(30));
    // Soft roll limit
    roll = Cesium.Math.clamp(roll, -Cesium.Math.toRadians(80), Cesium.Math.toRadians(80));

    aircraft.orientation = Cesium.Quaternion.fromHeadingPitchRoll(
        new Cesium.HeadingPitchRoll(heading, pitch, roll)
    );

    // Simple aerodynamic model
    const speed = Cesium.Cartesian3.magnitude(aircraft.velocity);
    aircraft.airspeed = speed;

    // Dynamic pressure
    const rho = 1.225 * Math.exp(-aircraft.altitude / 8500); // approx density
    const q = 0.5 * rho * speed * speed;

    // Angle of attack approximation from pitch relative to velocity (simplified)
    let velPitch = 0;
    if (speed > 1) {
        const vel = Cesium.Cartesian3.normalize(aircraft.velocity, new Cesium.Cartesian3());
        // rough
        velPitch = Math.asin(Cesium.Math.clamp(vel.z, -1, 1));
    }
    aircraft.alpha = pitch - velPitch;

    // Lift & Drag
    const flapsRad = Cesium.Math.toRadians(aircraft.flaps);
    const cl = aircraft.cl0 + aircraft.cla * aircraft.alpha + 0.5 * Math.sin(flapsRad);
    const ar = aircraft.wingspan * aircraft.wingspan / aircraft.wingArea;
    const cd = aircraft.cd0 + (cl*cl)/(Math.PI*ar*aircraft.oswald) + 0.01*(aircraft.flaps/30);

    const lift = cl * q * aircraft.wingArea;
    const drag = cd * q * aircraft.wingArea;

    // Thrust
    const thrust = aircraft.throttle * aircraft.maxThrust * (0.7 + 0.3*rho/1.225);

    // Gravity
    const gravity = 9.81 * aircraft.mass;

    // Forces in body-ish frame then world (very simplified)
    // Forward acceleration
    const accelForward = (thrust - drag) / aircraft.mass;
    const accelUp = (lift - gravity * Math.cos(pitch)) / aircraft.mass;

    // Build acceleration vector from current orientation
    const forward = new Cesium.Cartesian3();
    const up = new Cesium.Cartesian3();
    const right = new Cesium.Cartesian3();
    const rotMatrix = Cesium.Matrix3.fromQuaternion(aircraft.orientation);
    Cesium.Matrix3.getColumn(rotMatrix, 0, right);   // approx
    Cesium.Matrix3.getColumn(rotMatrix, 1, forward); // Cesium ENU-ish needs care
    Cesium.Matrix3.getColumn(rotMatrix, 2, up);

    // Better: use velocity integration in local frame then transform
    // Simplified integration for prototype
    const speedChange = accelForward * dt;
    const newSpeed = Math.max(0, speed + speedChange);

    // Direction of flight roughly follows nose with some lag
    const direction = Cesium.Matrix3.multiplyByVector(
        Cesium.Matrix3.fromQuaternion(aircraft.orientation),
        new Cesium.Cartesian3(0, 1, 0), // forward in local
        new Cesium.Cartesian3()
    );
    Cesium.Cartesian3.normalize(direction, direction);

    // Apply climb from pitch
    const climbFactor = Math.sin(pitch);
    direction.z += climbFactor * 0.4;
    Cesium.Cartesian3.normalize(direction, direction);

    aircraft.velocity = Cesium.Cartesian3.multiplyByScalar(direction, newSpeed, new Cesium.Cartesian3());

    // Gravity effect on velocity
    aircraft.velocity.z -= 9.81 * dt * 0.6; // damped for playability

    // Integrate position
    const deltaPos = Cesium.Cartesian3.multiplyByScalar(aircraft.velocity, dt, new Cesium.Cartesian3());
    aircraft.position = Cesium.Cartesian3.add(aircraft.position, deltaPos, new Cesium.Cartesian3());

    // Ground collision (simple)
    const carto = Cesium.Cartographic.fromCartesian(aircraft.position);
    if (carto) {
        aircraft.altitude = carto.height;
        if (carto.height < 2 && aircraft.gearDown) {
            // on ground
            carto.height = 2;
            aircraft.position = Cesium.Cartesian3.fromRadians(carto.longitude, carto.latitude, carto.height);
            aircraft.velocity.z = Math.max(0, aircraft.velocity.z);
            // friction
            aircraft.velocity.x *= 0.98;
            aircraft.velocity.y *= 0.98;
        } else if (carto.height < 0.5) {
            carto.height = 0.5;
            aircraft.position = Cesium.Cartesian3.fromRadians(carto.longitude, carto.latitude, carto.height);
            aircraft.velocity.z = 0;
        }
    }

    // Store for HUD
    aircraft.pitch = Cesium.Math.toDegrees(pitch);
    aircraft.bank = Cesium.Math.toDegrees(roll);
    aircraft.heading = (Cesium.Math.toDegrees(heading) + 360) % 360;
    aircraft.verticalSpeed = aircraft.velocity.z * 196.85; // m/s to fpm approx
}

// Camera update
function updateCamera() {
    const pos = aircraft.position;
    const orient = aircraft.orientation;

    if (cameraMode === 'chase') {
        // Behind and above
        const offset = new Cesium.Cartesian3(0, -25, 8);
        const rot = Cesium.Matrix3.fromQuaternion(orient);
        const worldOffset = Cesium.Matrix3.multiplyByVector(rot, offset, new Cesium.Cartesian3());
        const camPos = Cesium.Cartesian3.add(pos, worldOffset, new Cesium.Cartesian3());

        viewer.camera.lookAt(pos, new Cesium.HeadingPitchRange(
            Cesium.HeadingPitchRoll.fromQuaternion(orient).heading,
            Cesium.Math.toRadians(-10),
            30
        ));
    } else if (cameraMode === 'cockpit') {
        const offset = new Cesium.Cartesian3(0, 1.5, 1.2);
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
    } else {
        // free - do nothing, user can use default Cesium controls partially
    }
}

// HUD update
function updateHUD() {
    const ias = (aircraft.airspeed * 1.94384).toFixed(0).padStart(3,'0'); // m/s to knots
    const gs  = ias; // simplified
    const alt = (aircraft.altitude * 3.28084).toFixed(0).padStart(5,'0');
    const vs  = aircraft.verticalSpeed.toFixed(0).padStart(4,' ');
    const hdg = aircraft.heading.toFixed(0).padStart(3,'0');

    document.getElementById('ias').textContent = ias;
    document.getElementById('gs').textContent = gs;
    document.getElementById('alt').textContent = alt;
    document.getElementById('vs').textContent = vs;
    document.getElementById('hdg').textContent = hdg;

    document.getElementById('pitch').textContent = (aircraft.pitch >= 0 ? '+' : '') + aircraft.pitch.toFixed(1);
    document.getElementById('bank').textContent  = (aircraft.bank  >= 0 ? '+' : '') + aircraft.bank.toFixed(1);
    document.getElementById('throt').textContent = Math.round(aircraft.throttle*100);
    document.getElementById('flaps').textContent = aircraft.flaps;
    document.getElementById('gear').textContent  = aircraft.gearDown ? 'DOWN' : 'UP';

    const carto = Cesium.Cartographic.fromCartesian(aircraft.position);
    if (carto) {
        document.getElementById('lat').textContent = Cesium.Math.toDegrees(carto.latitude).toFixed(5);
        document.getElementById('lon').textContent = Cesium.Math.toDegrees(carto.longitude).toFixed(5);
    }

    document.getElementById('throttle-fill').style.width = (aircraft.throttle*100) + '%';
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

    // FPS
    frameCount++;
    if (now - fpsTime > 1000) {
        document.getElementById('fps').textContent = frameCount + ' FPS';
        frameCount = 0;
        fpsTime = now;
    }

    requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// Start at Hong Kong with slight speed
aircraft.velocity = new Cesium.Cartesian3(40, 0, 0); // ~80 knots initial

// Set initial camera
viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(113.918480, 22.308046, 500),
    orientation: {
        heading: Cesium.Math.toRadians(90),
        pitch: Cesium.Math.toRadians(-20),
        roll: 0
    },
    duration: 2
});

console.log('UltraRealFlightSim loaded - Real Earth ready. Replace Cesium Ion token for best imagery quality.');
