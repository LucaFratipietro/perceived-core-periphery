// Leaflet is loaded as a regular script in index.html, so it is available globally as L.
const map = L.map("map").setView([45.5019, -73.5674], 11);

L.marker([45.5019, -73.5674]).addTo(map);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
	maxZoom: 19,
	attribution:
		'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);


