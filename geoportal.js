/**
 * KURUWITA GEO-PORTAL — map logic
 * Built on Leaflet.js + OpenStreetMap / OpenTopoMap tiles (both free,
 * no API key). Reads its data from js/geo-data.js.
 */
(function () {
  "use strict";

  const PIN_PATH =
    "M12 0C5.4 0 0 5.4 0 12c0 9 12 24 12 24s12-15 12-24C24 5.4 18.6 0 12 0z";

  function pinDivIcon(hexColor, size) {
    size = size || 30;
    const svg =
      '<svg viewBox="0 0 24 36" width="' + size + '" height="' + (size * 1.5) + '" ' +
      'xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 3px 4px rgba(0,0,0,.4))">' +
      '<path d="' + PIN_PATH + '" fill="' + hexColor + '" stroke="#152016" stroke-width="1.5"/>' +
      '<circle cx="12" cy="12" r="4.3" fill="#fff"/>' +
      '</svg>';
    return L.divIcon({
      className: "pin-marker",
      html: svg,
      iconSize: [size, size * 1.5],
      iconAnchor: [size / 2, size * 1.5],
      popupAnchor: [0, -(size * 1.3)]
    });
  }

  function toGeoJSONPoint(p) {
    return {
      type: "Feature",
      properties: { name: p.name, category: p.category, description: p.blurb, source: p.source || "" },
      geometry: { type: "Point", coordinates: [p.lng, p.lat] }
    };
  }

  function downloadBlob(filename, dataObj) {
    const blob = new Blob([JSON.stringify(dataObj, null, 2)], { type: "application/geo+json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  document.addEventListener("DOMContentLoaded", function () {
    const mapEl = document.getElementById("map");
    if (!mapEl || typeof L === "undefined") return;

    const map = L.map("map", { zoomControl: false, scrollWheelZoom: true })
      .setView([6.807, 80.363], 13);

    L.control.zoom({ position: "bottomright" }).addTo(map);
    L.control.scale({ position: "bottomleft", imperial: false }).addTo(map);

    // ---- basemaps (both free, no key) ----
    const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });
    const topo = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
      maxZoom: 17,
      attribution: 'Map data: &copy; OpenStreetMap contributors, SRTM | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)'
    });
    osm.addTo(map);

    document.querySelectorAll("[data-basemap]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-basemap]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const which = btn.getAttribute("data-basemap");
        map.eachLayer((l) => { if (l === osm || l === topo) map.removeLayer(l); });
        (which === "topo" ? topo : osm).addTo(map);
      });
    });

    // ---- feature layers, grouped by category ----
    const layerGroups = { core: L.layerGroup(), nature: L.layerGroup(), heritage: L.layerGroup() };
    const allFeatures = [];

    KURUWITA_POINTS.forEach((p) => {
      const color = LAYER_META[p.category].color;
      const marker = L.marker([p.lat, p.lng], { icon: pinDivIcon(color) });
      const popupHtml =
        '<h4>' + p.name + '</h4>' +
        '<p>' + p.blurb + '</p>' +
        '<div class="coord">' + p.lat.toFixed(5) + '&deg;N, ' + p.lng.toFixed(5) + '&deg;E</div>' +
        (p.source ? '<div class="coord" style="opacity:.7">Source: ' + p.source + '</div>' : '') +
        '<a class="dl" href="#" data-download="' + p.id + '">&#8595; Download this point (GeoJSON)</a>';
      marker.bindPopup(popupHtml);
      marker.on("popupopen", () => {
        const link = document.querySelector('[data-download="' + p.id + '"]');
        if (link) {
          link.addEventListener("click", (e) => {
            e.preventDefault();
            downloadBlob(p.id + ".geojson", toGeoJSONPoint(p));
          });
        }
      });
      marker.addTo(layerGroups[p.category]);
      allFeatures.push(toGeoJSONPoint(p));
    });

    // river line
    const riverLatLngs = KURU_GANGA_LINE.coords.map((c) => [c[0], c[1]]);
    const river = L.polyline(riverLatLngs, {
      color: LAYER_META.nature.color, weight: 4, opacity: 0.85, dashArray: "1 8", lineCap: "round"
    }).bindPopup(
      '<h4>' + KURU_GANGA_LINE.name + '</h4><p>' + KURU_GANGA_LINE.blurb + '</p>' +
      '<div class="coord">Indicative course — not a surveyed centreline</div>'
    );
    river.addTo(layerGroups.nature);
    allFeatures.push({
      type: "Feature",
      properties: { name: KURU_GANGA_LINE.name, category: "nature", description: KURU_GANGA_LINE.blurb },
      geometry: { type: "LineString", coordinates: KURU_GANGA_LINE.coords.map((c) => [c[1], c[0]]) }
    });

    Object.values(layerGroups).forEach((g) => g.addTo(map));

    // ---- layer toggle checkboxes ----
    document.querySelectorAll("[data-layer]").forEach((chk) => {
      chk.addEventListener("change", () => {
        const key = chk.getAttribute("data-layer");
        if (chk.checked) layerGroups[key].addTo(map);
        else map.removeLayer(layerGroups[key]);
      });
    });

    // ---- click-anywhere coordinate readout ----
    const readout = document.getElementById("coord-readout");
    map.on("click", (e) => {
      if (readout) {
        readout.textContent = "Clicked: " + e.latlng.lat.toFixed(5) + "\u00B0N, " + e.latlng.lng.toFixed(5) + "\u00B0E";
      }
    });

    // ---- locate me ----
    const locateBtn = document.getElementById("locate-btn");
    if (locateBtn) {
      locateBtn.addEventListener("click", () => {
        if (!navigator.geolocation) { alert("Geolocation isn't available in this browser."); return; }
        locateBtn.textContent = "Locating\u2026";
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const { latitude, longitude } = pos.coords;
            L.marker([latitude, longitude], { icon: pinDivIcon("#2B6672", 26) })
              .addTo(map).bindPopup("You are here").openPopup();
            map.setView([latitude, longitude], 14);
            locateBtn.textContent = "Locate me";
          },
          () => { alert("Couldn't get your location — check browser permissions."); locateBtn.textContent = "Locate me"; },
          { timeout: 8000 }
        );
      });
    }

    // ---- export all data ----
    const exportBtn = document.getElementById("export-all-btn");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        downloadBlob("kuruwita-geoportal-data.geojson", { type: "FeatureCollection", features: allFeatures });
      });
    }

    // fit bounds to all points on load
    const group = L.featureGroup(Object.values(layerGroups));
    if (group.getLayers().length) map.fitBounds(group.getBounds().pad(0.25));
  });
})();
