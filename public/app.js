let lat = 41.8765983581543;
let lon = -87.6292495727539;

var map = L.map("map").setView([lat, lon], 13);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

let circleMarker = L.circleMarker([lat, lon], {
  radius: 5, // in pixels
  color: "red",
  fillColor: "#f03",
  fillOpacity: 0.7,
}).addTo(map);

window.addEventListener("DOMContentLoaded", fetchData);

// store bus markers
let busMarkers = {};

async function fetchData() {
  const resp = await fetch("http://localhost:3000/api/buses");
  const data = await resp.json();
  const buses = data["bustime-response"].vehicle;

  buses.forEach((bus) => {
    const id = bus.vid;
    const lat = bus.lat;
    const lon = bus.lon;

    if (busMarkers[id]) {
      busMarkers[id].setLatLng([lat, lon]);
    } else {
      //create a new bus marker
      const circle = L.circleMarker([lat, lon], {
        radius: 5,
        color: "red",
        fillColor: "#f03",
        fillOpacity: 0.7,
      }).addTo(map);

      busMarkers[id] = circle;
    }
  });
}

setInterval(fetchData, 1500);

// -----
// function updateBusMarker(map, marker, lat, lon) {}
