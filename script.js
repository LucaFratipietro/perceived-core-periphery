// Leaflet is loaded as a regular script in index.html, so it is available globally as L.

const map = L.map("map", {dragging: true, scrollWheelZoom: true, doubleClickZoom: true, boxZoom: false,
	touchZoom: true, keyboard: true, zoomControl: true, attributionControl: true,
	maxBoundsViscosity: 1.0,
	maxBounds: L.latLngBounds([45.40, -73.98], [45.66, -73.40])
});

// Center the initial view on Montréal Island, with nearby Laval and South Shore visible.
const montrealRegion = L.latLngBounds(
	[45.40, -73.98], // southwest
	[45.66, -73.40]  // northeast
);

map.fitBounds(montrealRegion, { padding: [8, 8], maxZoom: 13 });
map.setMaxBounds(montrealRegion);
// Prevent zooming out so far that the view extends beyond the selected region.
map.setMinZoom(map.getBoundsZoom(montrealRegion));

L.marker([45.5019, -73.5674]).addTo(map);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
	maxZoom: 19,
	attribution:
		'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);


const popup = L.popup();

function onMapClick(e) {

    console.log(e);
    console.log(e.latlng);

	popup
		.setLatLng(e.latlng)
		.setContent("You clicked the map at " + e.latlng.toString())
		.openOn(map);
}

map.on('click', onMapClick);
