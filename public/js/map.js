const MAP_TOKEN = mapToken;

window.addEventListener("load", () => {
  const mapEl = document.getElementById("map");
  const mapStatus = document.getElementById("map-status");

  if (!mapEl) return;

  if (typeof mapboxgl === "undefined") {
    if (mapStatus) mapStatus.textContent = "Map library failed to load.";
    return;
  }

  if (!MAP_TOKEN) {
    if (mapStatus) mapStatus.textContent = "Map token is missing.";
    return;
  }

  const lng = Number(mapEl.dataset.lng || 77.209);
  const lat = Number(mapEl.dataset.lat || 28.6139);
  const title = mapEl.dataset.title || "Listing";
  const location = mapEl.dataset.location || "";
  const country = mapEl.dataset.country || "";
  const coordinates = [lng, lat];

  // Build the popup from text nodes: listing fields are user input.
  const popupContent = document.createElement("div");
  const heading = document.createElement("h4");
  heading.textContent = location;
  const note = document.createElement("p");
  note.textContent = "Exact Location provided after booking";
  popupContent.append(heading, note);

  mapboxgl.accessToken = MAP_TOKEN;

  const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v12",
    center: coordinates,
    zoom: 9
  });

  new mapboxgl.Marker({ color: "#fe424d" })
    .setLngLat(coordinates)
    .setPopup(
      new mapboxgl.Popup({ offset: 25 }).setDOMContent(popupContent)
    )
    .addTo(map);

  map.on("load", () => {
    if (mapStatus) mapStatus.textContent = "";
    map.resize();
  });
});
