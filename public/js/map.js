mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
  container: 'map',
  style: 'mapbox://styles/mapbox/streets-v11',
  center: coordinates,
  zoom: 9
});

const markerEl = document.createElement('div');
markerEl.className = 'custom-marker';
markerEl.style.backgroundImage = 'url(https://cdn-icons-png.flaticon.com/512/2776/2776067.png)';
markerEl.style.width = '40px';
markerEl.style.height = '40px';
markerEl.style.backgroundSize = 'cover';
markerEl.style.cursor = 'pointer';

const popup = new mapboxgl.Popup({
  offset: 25,
  closeButton: false,
  closeOnClick: false
}).setHTML(`
  <h4>Cozy Beachfront Cottage</h4>
  <p>Austin, Texas</p>
  <p><b>Exact location will be provided after booking</b></p>
`);
const marker = new mapboxgl.Marker(markerEl)
  .setLngLat(coordinates)
  .addTo(map);

// Show popup on hover
markerEl.addEventListener('mouseenter', () => popup.addTo(map).setLngLat(coordinates));
markerEl.addEventListener('mouseleave', () => popup.remove());
