async function createGoogleMapsRoute(origin, waypoints){
    const base = 'https://www.google.com/maps/dir/?api=1';
    const dest = waypoints[waypoints.length - 1];
    const wpts = waypoints.slice(0, -1).join('|');
    return `${base}&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}&waypoints=${encodeURIComponent(wpts)}&travelmode=driving`;
}

module.exports = {createGoogleMapsRoute}