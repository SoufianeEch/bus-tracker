var map = L.map("map").setView([35.56260702792275, -5.362907599761922], 13);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

// var marker = L.marker([35.56260702792275, -5.362907599761922]).addTo(map)

let lat = 35.56260702792275;
let lng = -5.362907599761922;

let circleMarker = L.circleMarker([35.56260702792275, -5.362907599761922], {
  radius: 5,    // in pixels
  color: "red",
  fillColor: "#f03",
  fillOpacity: 0.7
}).addTo(map);
