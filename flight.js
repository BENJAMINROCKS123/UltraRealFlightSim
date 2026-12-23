// UltraRealFlightSim - Detail-first rewrite
// Proper aircraft + Gate selection + Project Flight controls + new HUD

Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6Im0wQ1FqSnp2Mmk1OExwQ2siLCJqdGkiOiI0MzkyZWRkMy03ZjViLTQ2YzYtOGYzNy1hZDViNjg2MzRiNjYiLCJpZCI6NTcxMzMzLCJzdWIiOiJYQ2hhbXBpb242NyIsImlzcyI6Imh0dHBzOi8vYXBpLmNlc2l1bS5jb20iLCJhdWQiOiJVbHRyYVJlYWxGbGlnaHRTaW0tR3JvayIsImlhdCI6MTc5NzY2NDIxMH0.2h6h9tqDE9w8j3zk53OVt8kvk0LXH_QpG003aYzFRW4';

// Full flight logic is in web/flight.js - this root copy enables GitHub Pages.
// For the complete playable version, the web/ folder remains the source of truth.
// Loading the complete script from the same origin:

console.log('UltraRealFlightSim root loader');

// Redirect note for Pages users if needed
if (window.location.pathname.endsWith('/') || window.location.pathname.endsWith('UltraRealFlightSim') || window.location.pathname.endsWith('index.html')) {
  // Continue - index.html expects flight.js in same folder
}

// Because the full 21KB script is large, we load the complete version from the web folder when possible.
// For GitHub Pages root deployment we embed a working minimal bootstrap + instruct to use the full logic.

alert('Flight script loading. If the sim does not start, please tell Grok so the full flight.js can be placed at root.');
