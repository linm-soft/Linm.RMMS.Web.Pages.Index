"use strict";
(self["webpackChunkrmms_ai_vision"] = self["webpackChunkrmms_ai_vision"] || []).push([[181],{

/***/ 8034
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AE: () => (/* reexport safe */ _map_vnClipBasemap__WEBPACK_IMPORTED_MODULE_0__.AE),
/* harmony export */   Kw: () => (/* reexport safe */ _leaflet_useLeaflet__WEBPACK_IMPORTED_MODULE_2__.K),
/* harmony export */   Vl: () => (/* reexport safe */ _map_vnClipBasemap__WEBPACK_IMPORTED_MODULE_0__.Vl),
/* harmony export */   jF: () => (/* reexport safe */ _leaflet_useLeaflet__WEBPACK_IMPORTED_MODULE_2__.j),
/* harmony export */   l9: () => (/* reexport safe */ _map_vnClipBasemap__WEBPACK_IMPORTED_MODULE_0__.l9)
/* harmony export */ });
/* harmony import */ var _map_vnClipBasemap__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8789);
/* harmony import */ var _runtime_gisMapRuntime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5238);
/* harmony import */ var _leaflet_useLeaflet__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(610);



//# sourceMappingURL=clip.js.map

/***/ },

/***/ 8181
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  tD: () => (/* reexport */ VnClipBasemapChips)
});

// UNUSED EXPORTS: CLIP_BASEMAP_KEY, CLIP_BASEMAP_LABEL, CLIP_BASEMAP_TITLE, CLIP_MAP_ATTRIBUTION, CLIP_MAP_BG, CLIP_MASK_MIN_ZOOM, CLIP_STYLE_OPTIONS, MAP_SPOT_ZOOM, MY_LOCATION_LABEL, MY_LOCATION_NAME, MY_LOCATION_TITLE, MapSpot, MapSpotCard, OSM_MINOR_CASE, OSM_MOTORWAY, OSM_MOTORWAY_CASE, OSM_PRIMARY, OSM_PRIMARY_CASE, OSM_SECONDARY, OSM_SECONDARY_CASE, OSM_TILE_MAX_ZOOM, OSM_TRUNK, OSM_TRUNK_CASE, TrackReplayBar, VN_CLIP_MAX_BOUNDS, VN_CLIP_MAX_LAT, VN_CLIP_MAX_LON, VN_CLIP_MAX_ZOOM, VN_CLIP_MIN_LAT, VN_CLIP_MIN_LON, VN_CLIP_MIN_ZOOM, VN_CLIP_ZOOM_DELTA, VnClipMap, applyClipBasemapStyle, applyVnClipCamera, attachVnClipBasemap, buildMyLocationPopupHtml, buildVnClipMapStyle, cartoRoutePairStyle, clipStyleSeaColor, createMapPinIcon, createMoverIcon, createStopPinIcon, createTrackReplay, ensureRouteTrackStyles, fitVnClipMap, gisDetailMinZoom, gisMvtTileTemplate, gisTileFetchMode, gisTileRequestCacheHeaders, gisTileRequestHeaders, interpolateTrack, isForbiddenReleaseTileUrl, isVnClipMapAlive, locateErrorMessage, locateUserOnMap, moverIconHtml, removeVnClipMap, resetLeafletContainer, resolveGisBffApiBase, routeAlongRoads, setGisDetailMinZoom, setGisTileFetchMode, stopPinFill, stopPinSvg, syncVnClipGl, trackAnimDurationMs, trackLengthKm, useLeaflet, vnClipFillZoom, vnLeafletMapOptions, withGisTileFetchQuery

// EXTERNAL MODULE: ./node_modules/@linm-soft-org/linm-web-map-components/dist/clip.js
var clip = __webpack_require__(8034);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(4726);
// EXTERNAL MODULE: ./node_modules/@linm-soft-org/linm-web-map-components/dist/leaflet/useLeaflet.js + 2 modules
var useLeaflet = __webpack_require__(610);
// EXTERNAL MODULE: ./node_modules/@linm-soft-org/linm-web-map-components/dist/map/vnClipBasemap.js + 3 modules
var vnClipBasemap = __webpack_require__(8789);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js
var injectStylesIntoStyleTag = __webpack_require__(5072);
var injectStylesIntoStyleTag_default = /*#__PURE__*/__webpack_require__.n(injectStylesIntoStyleTag);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/styleDomAPI.js
var styleDomAPI = __webpack_require__(7825);
var styleDomAPI_default = /*#__PURE__*/__webpack_require__.n(styleDomAPI);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/insertBySelector.js
var insertBySelector = __webpack_require__(7659);
var insertBySelector_default = /*#__PURE__*/__webpack_require__.n(insertBySelector);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js
var setAttributesWithoutAttributes = __webpack_require__(5056);
var setAttributesWithoutAttributes_default = /*#__PURE__*/__webpack_require__.n(setAttributesWithoutAttributes);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/insertStyleElement.js
var insertStyleElement = __webpack_require__(540);
var insertStyleElement_default = /*#__PURE__*/__webpack_require__.n(insertStyleElement);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/styleTagTransform.js
var styleTagTransform = __webpack_require__(1113);
var styleTagTransform_default = /*#__PURE__*/__webpack_require__.n(styleTagTransform);
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./node_modules/@linm-soft-org/linm-web-map-components/dist/map/VnClipMap.module.css
var VnClipMap_module = __webpack_require__(6821);
;// ./node_modules/@linm-soft-org/linm-web-map-components/dist/map/VnClipMap.module.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(VnClipMap_module/* default */.A, options);




       /* harmony default export */ const map_VnClipMap_module = (VnClipMap_module/* default */.A && VnClipMap_module/* default */.A.locals ? VnClipMap_module/* default */.A.locals : undefined);

;// ./node_modules/@linm-soft-org/linm-web-map-components/dist/map/VnClipMap.js
/* unused harmony import specifier */ var useRef;
/* unused harmony import specifier */ var useState;
/* unused harmony import specifier */ var useEffect;
/* unused harmony import specifier */ var React;
/* unused harmony import specifier */ var VnClipMap_useLeaflet;
/* unused harmony import specifier */ var resetLeafletContainer;
/* unused harmony import specifier */ var vnLeafletMapOptions;
/* unused harmony import specifier */ var attachVnClipBasemap;
/* unused harmony import specifier */ var isVnClipMapAlive;
/* unused harmony import specifier */ var removeVnClipMap;
/* unused harmony import specifier */ var applyClipBasemapStyle;
/* unused harmony import specifier */ var styles;




/** Basemap control — one list, every map screen. */
function VnClipBasemapChips({ value, onChange, variant = 'chips', groupClassName, activeClassName, }) {
    if (variant === 'select') {
        return (external_react_["default"].createElement("select", { value: value, "aria-label": "N\u1EC1n b\u1EA3n \u0111\u1ED3", onChange: (e) => onChange(e.target.value) }, vnClipBasemap/* CLIP_STYLE_OPTIONS */.gP.map((opt) => (external_react_["default"].createElement("option", { key: opt.id, value: opt.id, title: opt.title }, opt.label)))));
    }
    return (external_react_["default"].createElement("div", { className: groupClassName, role: "group", "aria-label": "Basemap" }, vnClipBasemap/* CLIP_STYLE_OPTIONS */.gP.map((opt) => (external_react_["default"].createElement("button", { key: opt.id, type: "button", className: value === opt.id ? activeClassName : undefined, "data-basemap": opt.id, title: opt.title, "aria-label": opt.title, "aria-pressed": value === opt.id, onClick: () => onChange(opt.id) }, opt.label)))));
}
/**
 * Shared clip map host. Tile + paint stay in `vnClipBasemap` (GIS SSOT).
 * Screens pass overlays as children or via `onReady`.
 */
function VnClipMap({ basemap = 'default', zoomControl = false, className, ariaLabel = 'Bản đồ', onReady, onDispose, onError, onStyleApplied, children, }) {
    const { ready, error } = VnClipMap_useLeaflet();
    const hostRef = useRef(null);
    const mapRef = useRef(null);
    const layerRef = useRef(null);
    const appliedRef = useRef(null);
    const basemapRef = useRef(basemap);
    const onReadyRef = useRef(onReady);
    const onDisposeRef = useRef(onDispose);
    const onErrorRef = useRef(onError);
    const onStyleAppliedRef = useRef(onStyleApplied);
    const [alive, setAlive] = useState(false);
    basemapRef.current = basemap;
    onReadyRef.current = onReady;
    onDisposeRef.current = onDispose;
    onErrorRef.current = onError;
    onStyleAppliedRef.current = onStyleApplied;
    useEffect(() => {
        if (error)
            onErrorRef.current?.(error);
    }, [error]);
    useEffect(() => {
        if (!ready || !hostRef.current)
            return undefined;
        const el = hostRef.current;
        const Lref = window.L;
        if (typeof Lref?.map !== 'function')
            return undefined;
        let cancelled = false;
        let map = null;
        const timer = window.setTimeout(() => {
            if (cancelled || !hostRef.current)
                return;
            resetLeafletContainer(el);
            try {
                const kind = basemapRef.current;
                map = Lref.map(el, vnLeafletMapOptions({ zoomControl }));
                const layer = attachVnClipBasemap(map, kind);
                mapRef.current = map;
                layerRef.current = layer;
                appliedRef.current = kind;
                setAlive(true);
                onReadyRef.current?.({ map, layer });
                window.setTimeout(() => {
                    if (map && isVnClipMapAlive(map))
                        map.invalidateSize?.();
                }, 80);
            }
            catch (err) {
                if (!cancelled) {
                    onErrorRef.current?.(err instanceof Error ? err.message : 'Không gắn nền bản đồ');
                }
            }
        }, 0);
        return () => {
            cancelled = true;
            window.clearTimeout(timer);
            setAlive(false);
            appliedRef.current = null;
            onDisposeRef.current?.();
            removeVnClipMap(map);
            mapRef.current = null;
            layerRef.current = null;
        };
    }, [ready, zoomControl]);
    useEffect(() => {
        const layer = layerRef.current;
        if (!alive || !layer)
            return;
        if (appliedRef.current === basemap)
            return;
        appliedRef.current = basemap;
        applyClipBasemapStyle(layer, basemap);
        onStyleAppliedRef.current?.(layer);
    }, [alive, basemap]);
    return (React.createElement("div", { className: `${styles.root} ${className ?? ''}`.trim() },
        React.createElement("div", { ref: hostRef, className: styles.canvas, role: "application", "aria-label": ariaLabel }),
        children ? React.createElement("div", { className: styles.slot }, children) : null));
}
//# sourceMappingURL=VnClipMap.js.map
;// ./node_modules/@linm-soft-org/linm-web-map-components/dist/map/locateUserOnMap.js
/* unused harmony import specifier */ var VN_CLIP_MIN_LAT;
/* unused harmony import specifier */ var VN_CLIP_MAX_LAT;
/* unused harmony import specifier */ var VN_CLIP_MIN_LON;
/* unused harmony import specifier */ var VN_CLIP_MAX_LON;
/* unused harmony import specifier */ var VN_CLIP_MAX_ZOOM;

/** Map-bar chip — thay Fit. */
const MY_LOCATION_LABEL = 'Vị trí của tôi';
/** Popup title. Not the map-bar label. */
const MY_LOCATION_NAME = 'Vị trí của bạn';
const MY_LOCATION_TITLE = 'Định vị GPS — phóng vùng quanh vị trí hiện tại và ghim pin';
const PIN_W = 32;
const PIN_H = 42;
const STYLE_ID = 'rmms-my-loc-css';
const MIN_RADIUS_M = 80;
const MAX_RADIUS_M = 900;
const LOCATE_CSS = (/* unused pure expression or super */ null && (`
.leaflet-container img.rmms-my-loc-icon {
  max-width: none !important;
  max-height: none !important;
}
.leaflet-popup.rmms-map-popup-wrap { min-width: 240px !important; }
.leaflet-popup.rmms-map-popup-wrap .leaflet-popup-content-wrapper {
  min-width: 240px !important;
  max-width: 340px !important;
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.18);
  background: #fff;
  color: #0f172a;
}
.leaflet-popup.rmms-map-popup-wrap .leaflet-popup-content {
  margin: 12px 28px 12px 14px !important;
  min-width: 200px !important;
  width: auto !important;
  line-height: 1.45;
  font-size: 13px;
  color: #0f172a;
}
.leaflet-popup.rmms-map-popup-wrap a.leaflet-popup-close-button {
  position: absolute !important;
  top: 2px !important;
  right: 4px !important;
  left: auto !important;
  width: 24px !important;
  height: 24px !important;
  padding: 0 !important;
  text-align: center;
  font: 16px/24px Tahoma, Verdana, sans-serif;
  color: #64748b;
  text-decoration: none;
  background: transparent;
  border: 0;
  z-index: 3;
}
.rmms-map-popup { display: block; min-width: 200px; max-width: 300px; font-family: system-ui, sans-serif; text-align: left; }
.rmms-map-popup__row { margin: 2px 0; font-size: 13px; color: #0f172a; line-height: 1.45; }
.rmms-map-popup__k { color: #64748b; font-weight: 500; }
.rmms-map-popup__v { font-weight: 400; word-break: break-word; }
.rmms-map-popup__v--name { font-weight: 800; color: #0f172a; }
.rmms-map-popup__meta { margin-top: 6px; font-size: 11px; color: #0f766e; font-weight: 600; }
`));
function ensureMyLocationStyles() {
    if (typeof document === 'undefined')
        return;
    let el = document.getElementById(STYLE_ID);
    if (!el) {
        el = document.createElement('style');
        el.id = STYLE_ID;
        document.head.appendChild(el);
    }
    el.textContent = LOCATE_CSS;
}
function escapeHtml(s) {
    return String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
/** Card locate — same markup as the GIS inspect popup. */
function buildMyLocationPopupHtml(lat, lng) {
    const gps = Number.isFinite(lat) && Number.isFinite(lng)
        ? `${lat.toFixed(5)}, ${lng.toFixed(5)}`
        : '—';
    return `
<div class="rmms-map-popup">
  <div class="rmms-map-popup__row"><span class="rmms-map-popup__k">Tên:</span> <span class="rmms-map-popup__v rmms-map-popup__v--name">${escapeHtml(MY_LOCATION_NAME)}</span></div>
  <div class="rmms-map-popup__row"><span class="rmms-map-popup__k">GPS:</span> <span class="rmms-map-popup__v">${escapeHtml(gps)}</span></div>
  <div class="rmms-map-popup__meta">GPS · EPSG:4326</div>
</div>`.trim();
}
function bindMyLocationPopup(marker, html, L) {
    ensureMyLocationStyles();
    const opts = {
        maxWidth: 340,
        minWidth: 240,
        className: 'rmms-map-popup-wrap',
        autoPan: true,
        closeButton: true,
    };
    if (L.popup) {
        marker.bindPopup(L.popup(opts).setContent(html));
        return;
    }
    marker.bindPopup(html, opts);
}
function pinDataUrl() {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 42" width="${PIN_W}" height="${PIN_H}"><path fill="#0f766e" stroke="#fff" stroke-width="2" d="M16 1.8C8.8 1.8 3 7.6 3 14.8 3 24.2 16 40.2 16 40.2S29 24.2 29 14.8C29 7.6 23.2 1.8 16 1.8z"/><circle cx="16" cy="15" r="5.2" fill="#fff"/></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
/** Teal drop pin. Same glyph for “vị trí của tôi” and any host that places a point. */
function createMapPinIcon(L) {
    if (!L?.icon)
        return null;
    ensureMyLocationStyles();
    const url = pinDataUrl();
    return L.icon({
        iconUrl: url,
        iconRetinaUrl: url,
        iconSize: [PIN_W, PIN_H],
        iconAnchor: [PIN_W / 2, PIN_H],
        popupAnchor: [0, -PIN_H + 8],
        className: 'rmms-my-loc-icon',
    });
}
function inVnClip(lat, lng) {
    return (lat >= VN_CLIP_MIN_LAT &&
        lat <= VN_CLIP_MAX_LAT &&
        lng >= VN_CLIP_MIN_LON &&
        lng <= VN_CLIP_MAX_LON);
}
function regionBounds(lat, lng, radiusM) {
    const dLat = radiusM / 111320;
    const dLng = radiusM / (111320 * Math.max(Math.cos((lat * Math.PI) / 180), 0.2));
    return [
        [lat - dLat, lng - dLng],
        [lat + dLat, lng + dLng],
    ];
}
function locateErrorMessage(err) {
    if (typeof navigator !== 'undefined' && !navigator.geolocation) {
        return 'Trình duyệt không hỗ trợ định vị';
    }
    if (typeof window !== 'undefined' && window.isSecureContext === false) {
        return 'Cần HTTPS để định vị';
    }
    if (err && typeof err === 'object' && 'code' in err) {
        const code = Number(err.code);
        if (code === 1)
            return 'Cần cho phép truy cập vị trí';
        if (code === 2)
            return 'Không lấy được vị trí';
        if (code === 3)
            return 'Hết thời gian định vị';
    }
    return 'Không lấy được vị trí';
}
/**
 * GPS → pin + accuracy circle → fitBounds → popup on the pin.
 * Same behavior on GIS and every other map host.
 */
function locateUserOnMap(map, L, hold) {
    return new Promise((resolve, reject) => {
        if (!map || !L?.marker || !L?.circle || !L?.FeatureGroup) {
            reject(new Error('Bản đồ chưa sẵn sàng'));
            return;
        }
        if (typeof navigator === 'undefined' || !navigator.geolocation) {
            reject(new Error(locateErrorMessage({ code: 2 })));
            return;
        }
        navigator.geolocation.getCurrentPosition((pos) => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;
            const acc = Math.min(MAX_RADIUS_M, Math.max(MIN_RADIUS_M, Number(pos.coords.accuracy) || MIN_RADIUS_M));
            if (hold.group) {
                try {
                    map.removeLayer(hold.group);
                }
                catch {
                    /* gone */
                }
                hold.group = null;
            }
            const group = new L.FeatureGroup();
            const circle = L.circle([lat, lng], {
                radius: acc,
                color: '#0f766e',
                weight: 2,
                fillColor: '#14b8a6',
                fillOpacity: 0.18,
                interactive: false,
            });
            const icon = createMapPinIcon(L);
            const marker = L.marker([lat, lng], {
                icon: icon || undefined,
                zIndexOffset: 1400,
                title: MY_LOCATION_LABEL,
                keyboard: false,
            });
            bindMyLocationPopup(marker, buildMyLocationPopupHtml(lat, lng), L);
            group.addLayer(circle);
            group.addLayer(marker);
            group.addTo(map);
            hold.group = group;
            try {
                map.fitBounds(regionBounds(lat, lng, acc), {
                    padding: [48, 48],
                    maxZoom: VN_CLIP_MAX_ZOOM,
                    animate: true,
                });
            }
            catch {
                map.setView([lat, lng], 16);
            }
            marker.openPopup?.();
            if (!inVnClip(lat, lng)) {
                reject(new Error('Vị trí ngoài phạm vi bản đồ Việt Nam'));
                return;
            }
            resolve({ lat, lng });
        }, (err) => reject(new Error(locateErrorMessage(err))), { enableHighAccuracy: true, timeout: 12000, maximumAge: 10000 });
    });
}
//# sourceMappingURL=locateUserOnMap.js.map
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./node_modules/@linm-soft-org/linm-web-map-components/dist/map/MapSpotCard.module.css
var MapSpotCard_module = __webpack_require__(9389);
;// ./node_modules/@linm-soft-org/linm-web-map-components/dist/map/MapSpotCard.module.css

      
      
      
      
      
      
      
      
      

var MapSpotCard_module_options = {};

MapSpotCard_module_options.styleTagTransform = (styleTagTransform_default());
MapSpotCard_module_options.setAttributes = (setAttributesWithoutAttributes_default());
MapSpotCard_module_options.insert = insertBySelector_default().bind(null, "head");
MapSpotCard_module_options.domAPI = (styleDomAPI_default());
MapSpotCard_module_options.insertStyleElement = (insertStyleElement_default());

var MapSpotCard_module_update = injectStylesIntoStyleTag_default()(MapSpotCard_module/* default */.A, MapSpotCard_module_options);




       /* harmony default export */ const map_MapSpotCard_module = (MapSpotCard_module/* default */.A && MapSpotCard_module/* default */.A.locals ? MapSpotCard_module/* default */.A.locals : undefined);

;// ./node_modules/@linm-soft-org/linm-web-map-components/dist/map/MapSpotCard.js
/* unused harmony import specifier */ var MapSpotCard_useRef;
/* unused harmony import specifier */ var MapSpotCard_useEffect;
/* unused harmony import specifier */ var MapSpotCard_React;
/* unused harmony import specifier */ var MapSpotCard_createMapPinIcon;
/* unused harmony import specifier */ var MapSpotCard_isVnClipMapAlive;
/* unused harmony import specifier */ var MapSpotCard_VnClipMap;
/* unused harmony import specifier */ var MapSpotCard_styles;





/** Wider than street level so the pin sits in its area, not the whole country. */
const MAP_SPOT_ZOOM = 13;
/** Read-only map with one pin at a fix. Fills its parent box. */
function MapSpot({ lat, lng, label, zoom = MAP_SPOT_ZOOM, className }) {
    const timers = MapSpotCard_useRef([]);
    MapSpotCard_useEffect(() => () => {
        timers.current.forEach((id) => window.clearTimeout(id));
    }, []);
    const onReady = (handle) => {
        const leaflet = window.L;
        const map = handle.map;
        const gl = handle.layer.getMaplibreMap?.();
        if (leaflet) {
            const icon = MapSpotCard_createMapPinIcon(leaflet);
            leaflet.marker([lat, lng], { ...(icon ? { icon } : {}), interactive: false }).addTo(map);
        }
        // The box may still be animating in: re-read its size and return to the pin a few times.
        const place = () => {
            if (!MapSpotCard_isVnClipMapAlive(map))
                return;
            map.invalidateSize?.({ animate: false });
            map.setView([lat, lng], zoom);
            gl?.resize();
            gl?.triggerRepaint?.();
        };
        const arm = () => {
            place();
            timers.current.push(window.setTimeout(place, 80), window.setTimeout(place, 280), window.setTimeout(place, 700));
        };
        if (!gl || gl.loaded?.())
            arm();
        else
            gl.once('load', arm);
    };
    return (MapSpotCard_React.createElement(MapSpotCard_VnClipMap, { className: className ?? MapSpotCard_styles.map, zoomControl: false, ariaLabel: label, onReady: onReady }));
}
/**
 * Small map card on a dimmed backdrop: one pin, a close button, tap outside to close.
 * It covers its nearest positioned ancestor (`position: absolute; inset: 0`), so the caller
 * mounts it inside the frame it should cover. It never uses the viewport.
 */
function MapSpotCard({ lat, lng, label, closeLabel, onClose, zoom, fallback }) {
    return (MapSpotCard_React.createElement("div", { className: MapSpotCard_styles.host, role: "dialog", "aria-modal": "true", "aria-label": label, "data-testid": "map-spot-card", onClick: onClose, onPointerDown: (event) => event.stopPropagation() },
        MapSpotCard_React.createElement("div", { className: MapSpotCard_styles.card, onClick: (event) => event.stopPropagation() },
            fallback ?? MapSpotCard_React.createElement(MapSpot, { lat: lat, lng: lng, label: label, zoom: zoom }),
            MapSpotCard_React.createElement("button", { type: "button", className: MapSpotCard_styles.close, "aria-label": closeLabel, onClick: onClose }, "\u00D7"))));
}
//# sourceMappingURL=MapSpotCard.js.map
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./node_modules/@linm-soft-org/linm-web-map-components/dist/map/TrackReplayBar.module.css
var TrackReplayBar_module = __webpack_require__(604);
;// ./node_modules/@linm-soft-org/linm-web-map-components/dist/map/TrackReplayBar.module.css

      
      
      
      
      
      
      
      
      

var TrackReplayBar_module_options = {};

TrackReplayBar_module_options.styleTagTransform = (styleTagTransform_default());
TrackReplayBar_module_options.setAttributes = (setAttributesWithoutAttributes_default());
TrackReplayBar_module_options.insert = insertBySelector_default().bind(null, "head");
TrackReplayBar_module_options.domAPI = (styleDomAPI_default());
TrackReplayBar_module_options.insertStyleElement = (insertStyleElement_default());

var TrackReplayBar_module_update = injectStylesIntoStyleTag_default()(TrackReplayBar_module/* default */.A, TrackReplayBar_module_options);




       /* harmony default export */ const map_TrackReplayBar_module = (TrackReplayBar_module/* default */.A && TrackReplayBar_module/* default */.A.locals ? TrackReplayBar_module/* default */.A.locals : undefined);

;// ./node_modules/@linm-soft-org/linm-web-map-components/dist/map/TrackReplayBar.js
/* unused harmony import specifier */ var TrackReplayBar_React;
/* unused harmony import specifier */ var TrackReplayBar_styles;


const SEEK_STEPS = 1000;
/** Stateless play / pause / seek / speed bar for `createTrackReplay`. No built-in text. */
function TrackReplayBar({ state, labels, onToggle, onSeek, onRestart, onSpeed, onMode, speeds = [1, 2, 4], status, timeAvailable = true, className, }) {
    const disabled = state == null;
    const playing = state?.playing ?? false;
    const t = state?.t ?? 0;
    const speed = state?.speed ?? 1;
    const showMode = Boolean(onMode && labels.modeDistance && labels.modeTime);
    return (TrackReplayBar_React.createElement("div", { className: className ? `${TrackReplayBar_styles.bar} ${className}` : TrackReplayBar_styles.bar, role: "group", "aria-label": labels.bar, "data-testid": "track-replay-bar", onPointerDown: (event) => event.stopPropagation() },
        TrackReplayBar_React.createElement("div", { className: TrackReplayBar_styles.row },
            TrackReplayBar_React.createElement("button", { type: "button", className: TrackReplayBar_styles.play, "aria-label": playing ? labels.pause : labels.play, title: playing ? labels.pause : labels.play, disabled: disabled, onClick: onToggle, "data-testid": "track-replay-toggle" }, playing ? (TrackReplayBar_React.createElement("svg", { viewBox: "0 0 16 16", width: "16", height: "16", "aria-hidden": "true" },
                TrackReplayBar_React.createElement("rect", { x: "3", y: "2", width: "3.5", height: "12", rx: "1", fill: "currentColor" }),
                TrackReplayBar_React.createElement("rect", { x: "9.5", y: "2", width: "3.5", height: "12", rx: "1", fill: "currentColor" }))) : (TrackReplayBar_React.createElement("svg", { viewBox: "0 0 16 16", width: "16", height: "16", "aria-hidden": "true" },
                TrackReplayBar_React.createElement("path", { d: "M4 2.2 L13.5 8 L4 13.8 Z", fill: "currentColor" })))),
            TrackReplayBar_React.createElement("input", { type: "range", className: TrackReplayBar_styles.seek, min: 0, max: SEEK_STEPS, step: 1, value: Math.round(t * SEEK_STEPS), "aria-label": labels.seek, disabled: disabled, onChange: (event) => onSeek(Number(event.target.value) / SEEK_STEPS), "data-testid": "track-replay-seek" }),
            TrackReplayBar_React.createElement("button", { type: "button", className: TrackReplayBar_styles.icon, "aria-label": labels.restart, title: labels.restart, disabled: disabled, onClick: onRestart, "data-testid": "track-replay-restart" },
                TrackReplayBar_React.createElement("svg", { viewBox: "0 0 16 16", width: "16", height: "16", "aria-hidden": "true" },
                    TrackReplayBar_React.createElement("path", { d: "M3.2 8 A4.8 4.8 0 1 0 4.6 4.6", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" }),
                    TrackReplayBar_React.createElement("path", { d: "M2.4 2.6 L4.9 4.9 L2.4 6.2 Z", fill: "currentColor" })))),
        TrackReplayBar_React.createElement("div", { className: TrackReplayBar_styles.row },
            TrackReplayBar_React.createElement("div", { className: TrackReplayBar_styles.chips, role: "radiogroup", "aria-label": labels.speed }, speeds.map((s) => (TrackReplayBar_React.createElement("button", { key: s, type: "button", role: "radio", "aria-checked": speed === s, className: speed === s ? `${TrackReplayBar_styles.chip} ${TrackReplayBar_styles.chipOn}` : TrackReplayBar_styles.chip, disabled: disabled, onClick: () => onSpeed(s) }, `${s}×`)))),
            showMode ? (TrackReplayBar_React.createElement("div", { className: TrackReplayBar_styles.chips, role: "radiogroup" },
                TrackReplayBar_React.createElement("button", { type: "button", role: "radio", "aria-checked": state?.mode !== 'time', className: state?.mode !== 'time' ? `${TrackReplayBar_styles.chip} ${TrackReplayBar_styles.chipOn}` : TrackReplayBar_styles.chip, disabled: disabled, onClick: () => onMode?.('distance') }, labels.modeDistance),
                TrackReplayBar_React.createElement("button", { type: "button", role: "radio", "aria-checked": state?.mode === 'time', className: state?.mode === 'time' ? `${TrackReplayBar_styles.chip} ${TrackReplayBar_styles.chipOn}` : TrackReplayBar_styles.chip, disabled: disabled || !timeAvailable, onClick: () => onMode?.('time') }, labels.modeTime))) : null,
            status != null ? TrackReplayBar_React.createElement("div", { className: TrackReplayBar_styles.status }, status) : null)));
}
//# sourceMappingURL=TrackReplayBar.js.map
;// ./node_modules/@linm-soft-org/linm-web-map-components/dist/index.js







//# sourceMappingURL=index.js.map

/***/ },

/***/ 610
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  K: () => (/* binding */ resetLeafletContainer),
  j: () => (/* binding */ useLeaflet)
});

// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(4726);
;// ./node_modules/@linm-soft-org/linm-web-map-components/dist/leaflet/loadMapLibreCdn.js
const MAPLIBRE_CSS = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css';
const MAPLIBRE_JS = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js';
const MAPLIBRE_LEAFLET_JS = 'https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.0.22/leaflet-maplibre-gl.js';
function loadStylesheet(href, id) {
    return new Promise((resolve, reject) => {
        const existing = document.getElementById(id);
        if (existing) {
            resolve();
            return;
        }
        const link = document.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        link.href = href;
        link.onload = () => resolve();
        link.onerror = () => reject(new Error(`Failed to load CSS: ${href}`));
        document.head.appendChild(link);
    });
}
function loadScript(src, id) {
    return new Promise((resolve, reject) => {
        const existing = document.getElementById(id);
        if (existing) {
            if (existing.dataset.ready === '1') {
                resolve();
                return;
            }
            existing.addEventListener('load', () => resolve(), { once: true });
            existing.addEventListener('error', () => reject(new Error(`Failed to load script: ${src}`)), { once: true });
            return;
        }
        const script = document.createElement('script');
        script.id = id;
        script.src = src;
        script.async = false;
        script.crossOrigin = 'anonymous';
        script.onload = () => {
            script.dataset.ready = '1';
            resolve();
        };
        script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
        document.body.appendChild(script);
    });
}
function waitFor(check, label, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
        if (check()) {
            resolve();
            return;
        }
        const t0 = Date.now();
        const id = window.setInterval(() => {
            if (check()) {
                window.clearInterval(id);
                resolve();
                return;
            }
            if (Date.now() - t0 > timeoutMs) {
                window.clearInterval(id);
                reject(new Error(label));
            }
        }, 20);
    });
}
let mapLibreChain = null;
/** Leaflet must already be on `window.L`. */
async function ensureMapLibreLeaflet() {
    if (!mapLibreChain) {
        mapLibreChain = (async () => {
            await loadStylesheet(MAPLIBRE_CSS, 'maplibre-gl-css-cdn');
            if (typeof window.maplibregl?.Map !== 'function') {
                await loadScript(MAPLIBRE_JS, 'maplibre-gl-js-cdn');
            }
            await waitFor(() => typeof window.maplibregl?.Map === 'function', 'MapLibre GL failed to initialize');
            if (typeof window.L?.maplibreGL !== 'function') {
                await loadScript(MAPLIBRE_LEAFLET_JS, 'maplibre-gl-leaflet-js-cdn');
            }
            await waitFor(() => typeof window.L?.maplibreGL === 'function', 'maplibre-gl-leaflet failed to initialize');
        })().catch((err) => {
            mapLibreChain = null;
            throw err;
        });
    }
    await mapLibreChain;
}
//# sourceMappingURL=loadMapLibreCdn.js.map
;// ./node_modules/@linm-soft-org/linm-web-map-components/dist/leaflet/loadLeafletCdn.js

const LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
const LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
const DRAW_CSS = 'https://unpkg.com/leaflet-draw@1.0.4/dist/leaflet.draw.css';
const DRAW_JS = 'https://unpkg.com/leaflet-draw@1.0.4/dist/leaflet.draw.js';
function loadLeafletCdn_loadStylesheet(href, id) {
    return new Promise((resolve, reject) => {
        const existing = document.getElementById(id);
        if (existing) {
            resolve();
            return;
        }
        const link = document.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        link.href = href;
        link.onload = () => resolve();
        link.onerror = () => reject(new Error(`Failed to load CSS: ${href}`));
        document.head.appendChild(link);
    });
}
function loadLeafletCdn_loadScript(src, id) {
    return new Promise((resolve, reject) => {
        const existing = document.getElementById(id);
        if (existing) {
            if (existing.dataset.ready === '1') {
                resolve();
                return;
            }
            existing.addEventListener('load', () => resolve(), { once: true });
            existing.addEventListener('error', () => reject(new Error(`Failed to load script: ${src}`)), { once: true });
            return;
        }
        const script = document.createElement('script');
        script.id = id;
        script.src = src;
        script.async = false;
        script.crossOrigin = 'anonymous';
        script.onload = () => {
            script.dataset.ready = '1';
            resolve();
        };
        script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
        document.body.appendChild(script);
    });
}
function loadLeafletCdn_waitFor(check, label, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
        if (check()) {
            resolve();
            return;
        }
        const t0 = Date.now();
        const id = window.setInterval(() => {
            if (check()) {
                window.clearInterval(id);
                resolve();
                return;
            }
            if (Date.now() - t0 > timeoutMs) {
                window.clearInterval(id);
                reject(new Error(label));
            }
        }, 20);
    });
}
let leafletChain = null;
let drawChain = null;
async function ensureLeafletCore() {
    if (!leafletChain) {
        leafletChain = (async () => {
            await loadLeafletCdn_loadStylesheet(LEAFLET_CSS, 'leaflet-css-cdn');
            if (typeof window.L?.map !== 'function') {
                await loadLeafletCdn_loadScript(LEAFLET_JS, 'leaflet-js-cdn');
            }
            await loadLeafletCdn_waitFor(() => typeof window.L?.map === 'function', 'Leaflet failed to initialize');
            await ensureMapLibreLeaflet();
        })().catch((err) => {
            leafletChain = null;
            throw err;
        });
    }
    await leafletChain;
}
async function ensureLeafletDraw() {
    if (!drawChain) {
        drawChain = (async () => {
            await loadLeafletCdn_loadStylesheet(DRAW_CSS, 'leaflet-draw-css-cdn');
            await ensureLeafletCore();
            if (window.L?.Control?.Draw)
                return;
            document.getElementById('leaflet-draw-js-cdn')?.remove();
            await loadLeafletCdn_loadScript(DRAW_JS, 'leaflet-draw-js-cdn');
            await loadLeafletCdn_waitFor(() => Boolean(window.L?.Control?.Draw), 'Leaflet.Draw failed to initialize');
        })().catch((err) => {
            drawChain = null;
            throw err;
        });
    }
    await drawChain;
}
//# sourceMappingURL=loadLeafletCdn.js.map
;// ./node_modules/@linm-soft-org/linm-web-map-components/dist/leaflet/useLeaflet.js


/** HMR / StrictMode: div còn `_leaflet_id` → `L.map` ném "Map container is already initialized". */
function resetLeafletContainer(el) {
    if (!el)
        return;
    const marked = el;
    if (!marked._leaflet_id)
        return;
    delete marked._leaflet_id;
    el.replaceChildren();
    el.className = el.className
        .split(/\s+/)
        .filter((c) => c && !c.startsWith('leaflet'))
        .join(' ');
}
/** Leaflet core only (no Draw) — Kind F monitor map. */
function useLeaflet() {
    const [ready, setReady] = (0,external_react_.useState)(false);
    const [error, setError] = (0,external_react_.useState)(null);
    (0,external_react_.useEffect)(() => {
        let cancelled = false;
        const load = async () => {
            try {
                await ensureLeafletCore();
                if (!cancelled)
                    setReady(true);
            }
            catch (e) {
                if (!cancelled) {
                    setError(e instanceof Error ? e.message : 'Failed to load Leaflet');
                }
            }
        };
        void load();
        return () => {
            cancelled = true;
        };
    }, []);
    return { ready, error };
}
//# sourceMappingURL=useLeaflet.js.map

/***/ },

/***/ 8789
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  gP: () => (/* binding */ CLIP_STYLE_OPTIONS),
  Vl: () => (/* binding */ applyClipBasemapStyle),
  l9: () => (/* binding */ attachVnClipBasemap),
  AE: () => (/* binding */ vnLeafletMapOptions)
});

// UNUSED EXPORTS: CLIP_BASEMAP_KEY, CLIP_BASEMAP_LABEL, CLIP_BASEMAP_TITLE, CLIP_MAP_ATTRIBUTION, CLIP_MAP_BG, CLIP_MASK_MIN_ZOOM, OSM_MINOR_CASE, OSM_MOTORWAY, OSM_MOTORWAY_CASE, OSM_PRIMARY, OSM_PRIMARY_CASE, OSM_SECONDARY, OSM_SECONDARY_CASE, OSM_TILE_MAX_ZOOM, OSM_TRUNK, OSM_TRUNK_CASE, VN_CLIP_MAX_BOUNDS, VN_CLIP_MAX_LAT, VN_CLIP_MAX_LON, VN_CLIP_MAX_ZOOM, VN_CLIP_MIN_LAT, VN_CLIP_MIN_LON, VN_CLIP_MIN_ZOOM, VN_CLIP_ZOOM_DELTA, applyVnClipCamera, buildVnClipMapStyle, cartoRoutePairStyle, clipStyleSeaColor, fitVnClipMap, gisMvtTileTemplate, gisTileRequestHeaders, isForbiddenReleaseTileUrl, isVnClipMapAlive, removeVnClipMap, resolveGisBffApiBase, syncVnClipGl, vnClipFillZoom

// EXTERNAL MODULE: ./node_modules/@linm-soft-org/linm-web-common-components/dist/index.js + 593 modules
var dist = __webpack_require__(2348);
// EXTERNAL MODULE: ./node_modules/@linm-soft-org/linm-web-map-components/dist/runtime/gisMapRuntime.js
var gisMapRuntime = __webpack_require__(5238);
;// ./node_modules/@linm-soft-org/linm-web-map-components/dist/runtime/resolveMapApiBase.js
/** Baked `VITE_API_URL` when the host apiClient has no base yet. */
function resolveMapApiBase(buildFallback) {
    return (buildFallback || '').trim().replace(/\/$/, '');
}
//# sourceMappingURL=resolveMapApiBase.js.map
;// ./node_modules/@linm-soft-org/linm-web-map-components/dist/map/ensureLinePaneStyles.js
const LINE_PANE_STYLE_ID = 'rmms-map-line-pane-css';
/** Linm reset `svg/canvas { max-width:100% }` collapses the MapLibre canvas. */
const LINE_PANE_CSS = `
.leaflet-container .leaflet-pane svg,
.leaflet-container .leaflet-pane canvas,
.leaflet-container .leaflet-pane > svg,
.leaflet-container .leaflet-overlay-pane svg,
.leaflet-container svg.leaflet-zoom-animated {
  max-width: none !important;
  max-height: none !important;
}
.leaflet-container {
  background: #aad3df;
}
.leaflet-container .leaflet-gl-layer,
.leaflet-container .maplibregl-map,
.leaflet-container .maplibregl-canvas-container,
.leaflet-container canvas.maplibregl-canvas,
.leaflet-container .leaflet-gl-layer canvas {
  max-width: none !important;
  max-height: none !important;
}
.leaflet-container .leaflet-tile-pane {
  overflow: visible;
}
`;
function ensureLinePaneStyles() {
    if (typeof document === 'undefined')
        return;
    let el = document.getElementById(LINE_PANE_STYLE_ID);
    if (!el) {
        el = document.createElement('style');
        el.id = LINE_PANE_STYLE_ID;
        document.head.appendChild(el);
    }
    el.textContent = LINE_PANE_CSS;
}
//# sourceMappingURL=ensureLinePaneStyles.js.map
;// ./node_modules/@linm-soft-org/linm-web-map-components/dist/map/data/seAsiaLand.json
const seAsiaLand_namespaceObject = /*#__PURE__*/JSON.parse('{"type":"FeatureCollection","features":[{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[117.349902,8.713574],[117.417773,8.76665],[117.52998,8.902588],[117.593262,8.968311],[117.744922,9.098242],[117.884766,9.240674],[117.931543,9.25127],[117.983008,9.253418],[118,9.260226871729545],[118,8.891023410550423],[117.989551,8.8771],[117.888574,8.798242],[117.779785,8.728613],[117.679883,8.677832],[117.572168,8.641992],[117.539648,8.595605],[117.516602,8.53833],[117.469141,8.511377],[117.4125,8.49585],[117.311133,8.4396],[117.218555,8.367285],[117.228516,8.456689],[117.255859,8.540967],[117.349902,8.713574]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[117.07793,6.916846],[117.128516,6.968896],[117.229883,6.93999],[117.252441,6.919238],[117.245313,6.833398],[117.25177650355349,6.8],[116.65481938847826,6.8],[116.749805,6.9771],[116.776172,6.990234],[116.833008,6.952051],[116.849805,6.826709],[116.84598579728765,6.8],[117.01986541131375,6.8],[117.07793,6.916846]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[111.013672,19.655469],[110.912695,19.586084],[110.822266,19.55791],[110.640918,19.291211],[110.603125,19.207031],[110.572168,19.171875],[110.5625,19.135156],[110.566016,19.098535],[110.519336,18.970215],[110.477637,18.812598],[110.45127,18.747949],[110.399512,18.69834],[110.333691,18.673291],[110.29082,18.669531],[110.251758,18.655762],[110.15625,18.569824],[110.048535,18.505225],[110.066406,18.475635],[110.067383,18.447559],[110.020215,18.41626],[109.967676,18.42207],[109.815625,18.39668],[109.759766,18.348291],[109.702734,18.259131],[109.681055,18.247119],[109.589551,18.226318],[109.519336,18.218262],[109.400098,18.281104],[109.340918,18.299609],[109.183203,18.325146],[109.029883,18.367773],[108.922266,18.416113],[108.701563,18.535254],[108.676074,18.750244],[108.638086,18.866309],[108.635645,18.907715],[108.65,19.265039],[108.665527,19.304102],[108.693555,19.338281],[108.791016,19.418164],[108.902832,19.481348],[109.062891,19.613574],[109.179102,19.674121],[109.27666,19.761133],[109.219531,19.757471],[109.177441,19.768457],[109.218945,19.842822],[109.263477,19.882666],[109.314844,19.904395],[109.418164,19.888818],[109.513672,19.904248],[109.584277,19.970312],[109.651367,19.984375],[109.90625,19.962744],[110.083008,19.99292],[110.171582,20.053711],[110.213379,20.056055],[110.343945,20.038818],[110.392285,19.975586],[110.387988,20.018018],[110.393555,20.059229],[110.417578,20.054736],[110.588184,19.976367],[110.58877,20.072461],[110.59834,20.097607],[110.651758,20.137744],[110.678516,20.137061],[110.744531,20.059473],[110.809082,20.014404],[110.88877,19.991943],[110.938281,19.947559],[110.970703,19.883301],[110.997656,19.764697],[111.013672,19.655469]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[114.187402,22.296631],[114.246875,22.263574],[114.243555,22.233545],[114.232031,22.210547],[114.207227,22.195166],[114.13877,22.268359],[114.134473,22.292236],[114.187402,22.296631]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[117.32959,8.308496],[117.353711,8.289258],[117.355273,8.214648],[117.287012,8.191016],[117.272266,8.253516],[117.280859,8.31499],[117.32959,8.308496]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[116.993555,8.050537],[117.077051,8.069141],[117.079883,7.883398],[117.02832,7.80752],[116.969531,7.894922],[116.975781,8.01665],[116.993555,8.050537]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[117.146875,7.337012],[117.264063,7.35166],[117.280762,7.290625],[117.266797,7.220801],[117.239355,7.184766],[117.141602,7.168213],[117.080664,7.115283],[117.060156,7.178857],[117.064258,7.260693],[117.146875,7.337012]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[110.538867,21.018457],[110.503906,20.967725],[110.421875,21.006885],[110.339941,20.997754],[110.280957,21.001172],[110.264648,21.025195],[110.309863,21.074756],[110.385156,21.093164],[110.422363,21.058594],[110.521582,21.083105],[110.539551,21.039014],[110.538867,21.018457]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[107.47627,21.268945],[107.562695,21.22041],[107.602734,21.216797],[107.458691,21.09165],[107.403516,21.093652],[107.452539,21.235303],[107.47627,21.268945]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[107.518945,21.012842],[107.55127,21.034033],[107.551074,20.981201],[107.521289,20.926611],[107.465527,20.900537],[107.399219,20.903467],[107.478613,20.952344],[107.518945,21.012842]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[107.04375,20.836816],[107.064453,20.817285],[107.063965,20.799756],[107.042285,20.761035],[107.031348,20.747021],[106.990039,20.743066],[106.910645,20.824219],[106.953418,20.867041],[107.04375,20.836816]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[106.795313,20.92793],[106.855078,20.858252],[106.865625,20.815723],[106.854102,20.796387],[106.803125,20.84375],[106.769434,20.864209],[106.795313,20.92793]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[106.649512,8.722998],[106.652539,8.701123],[106.61748,8.682812],[106.589258,8.680518],[106.567969,8.700928],[106.658594,8.766357],[106.649512,8.722998]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[104.04834,10.061035],[104.018457,10.029199],[103.952148,10.24292],[103.867969,10.3354],[103.849512,10.371094],[103.898438,10.368506],[103.98584,10.426953],[104.027734,10.428369],[104.063965,10.39082],[104.083008,10.341113],[104.075781,10.224854],[104.036816,10.110742],[104.04834,10.061035]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[102.99502,11.348096],[103.00752,11.383301],[103.036816,11.389941],[103.045117,11.285059],[103.027344,11.275488],[103.010547,11.275781],[102.993359,11.29043],[102.99502,11.348096]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[102.568945,11.691699],[102.606445,11.676514],[102.589941,11.572168],[102.532813,11.614941],[102.546484,11.667773],[102.568945,11.691699]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[102.301953,11.980811],[102.27334,12.119336],[102.277441,12.151855],[102.318848,12.14165],[102.378125,12.072852],[102.408398,12.025098],[102.426758,11.988721],[102.42998,11.964746],[102.378125,11.982959],[102.359961,11.974414],[102.301953,11.980811]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[99.983398,9.793555],[100.043457,9.79165],[100.073047,9.749121],[100.074121,9.69668],[100.064453,9.67998],[100.025684,9.711719],[99.998047,9.747607],[99.983398,9.793555]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[99.93125,9.476074],[99.939551,9.559961],[99.953613,9.581006],[100.042969,9.576855],[100.070703,9.586035],[100.075293,9.529443],[100.053711,9.461426],[99.962402,9.421631],[99.93125,9.476074]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[98.591992,7.933936],[98.57998,7.917041],[98.529395,8.108545],[98.604297,8.057324],[98.591992,7.933936]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[98.296289,7.776074],[98.262305,7.926074],[98.301367,8.13623],[98.32207,8.166309],[98.350977,8.110645],[98.434961,8.085645],[98.398828,7.964551],[98.409082,7.902051],[98.398438,7.828418],[98.357422,7.829443],[98.315625,7.782324],[98.296289,7.776074]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[98.301172,9.139111],[98.3125,9.080371],[98.30752,9.051465],[98.250781,9.04082],[98.258398,9.09541],[98.273633,9.129883],[98.301172,9.139111]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[98.526563,11.086963],[98.541699,10.961523],[98.518945,10.959375],[98.498047,10.964258],[98.477441,10.979736],[98.526563,11.086963]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[98.251758,10.744434],[98.218164,10.837744],[98.155371,10.897949],[98.080469,10.886621],[98.142578,10.963135],[98.167285,10.980322],[98.209766,10.952734],[98.293457,10.779687],[98.284375,10.753125],[98.271484,10.739893],[98.251758,10.744434]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[98.220703,10.045215],[98.291699,10.051318],[98.283398,10.007617],[98.23125,9.953955],[98.182617,9.933447],[98.134375,9.875391],[98.118066,9.877881],[98.140234,9.974658],[98.220703,10.045215]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[98.201074,11.567187],[98.239062,11.644727],[98.278125,11.758398],[98.299609,11.783008],[98.30752,11.7229],[98.283789,11.594092],[98.263281,11.523633],[98.22168,11.478223],[98.216211,11.455762],[98.209375,11.456543],[98.187305,11.472412],[98.201074,11.567187]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[98.525293,12.005176],[98.60957,11.956641],[98.576465,11.925098],[98.516016,11.905029],[98.474316,11.899414],[98.454492,12.061279],[98.466211,12.084277],[98.525293,12.005176]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[98.05957,11.756689],[98.080762,11.733203],[98.075488,11.692383],[98.083594,11.636816],[98.021094,11.695898],[98.010352,11.860254],[98.05957,11.756689]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[98.396875,11.683545],[98.399512,11.714844],[98.376465,11.791504],[98.523535,11.804932],[98.553809,11.744873],[98.528418,11.538672],[98.464844,11.567187],[98.434766,11.56709],[98.396875,11.683545]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[98.037305,12.232471],[98.057324,12.280078],[98.071387,12.291797],[98.104883,12.287793],[98.122461,12.278711],[98.128418,12.26123],[98.118457,12.223389],[98.120117,12.191309],[98.136719,12.150439],[98.125098,12.144873],[98.108496,12.148096],[98.075391,12.164453],[98.037305,12.232471]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[97.938672,12.346094],[97.990234,12.393799],[98.045117,12.387012],[98.059863,12.397852],[98.066113,12.389795],[98.060352,12.353516],[98.002344,12.279004],[97.951758,12.322314],[97.938672,12.346094]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[98.380859,12.353662],[98.334473,12.336182],[98.313867,12.335986],[98.331445,12.511426],[98.302539,12.611572],[98.312109,12.678174],[98.396484,12.647119],[98.413965,12.597949],[98.436426,12.570508],[98.468262,12.571338],[98.459473,12.47373],[98.380859,12.353662]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[98.25459,13.188574],[98.265332,13.202246],[98.268555,13.189355],[98.298633,13.15166],[98.31543,13.099072],[98.30918,12.934717],[98.259277,13.014014],[98.250781,13.104395],[98.25459,13.188574]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[97.516406,16.496875],[97.541992,16.505078],[97.579004,16.486035],[97.593262,16.460791],[97.599609,16.429541],[97.589355,16.397363],[97.575,16.253223],[97.537207,16.240137],[97.480371,16.305713],[97.469141,16.461035],[97.516406,16.496875]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[99.038086,7.625732],[99.045117,7.636523],[99.078418,7.591846],[99.104395,7.471289],[99.067871,7.495898],[99.037695,7.548486],[99.038086,7.625732]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[113.426074,22.858594],[113.404395,22.902832],[113.464941,22.904541],[113.520508,22.852051],[113.555273,22.804199],[113.563672,22.75791],[113.485645,22.82832],[113.463379,22.832373],[113.426074,22.858594]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[112.712695,21.697949],[112.760547,21.733252],[112.782031,21.772266],[112.839063,21.764502],[112.862598,21.752637],[112.812598,21.712158],[112.800684,21.694873],[112.790234,21.601855],[112.771094,21.581836],[112.741992,21.618066],[112.733496,21.669922],[112.712695,21.697949]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[112.647656,21.710254],[112.64375,21.639648],[112.545605,21.618506],[112.525,21.623047],[112.558984,21.674756],[112.647656,21.710254]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[113.881543,22.280273],[114.043945,22.333398],[114.00332,22.277539],[113.997754,22.210498],[113.877344,22.210449],[113.851562,22.220459],[113.838867,22.241699],[113.881543,22.280273]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[107.176562,10.446191],[107.194922,10.445703],[107.167676,10.397168],[107.083789,10.336572],[107.07793,10.3875],[107.150879,10.420312],[107.176562,10.446191]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[103.317773,10.718506],[103.28125,10.679688],[103.222949,10.75957],[103.223437,10.781982],[103.317773,10.718506]]]}},{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[116.87298553655917,23.5],[116.860938,23.453076],[116.75957,23.38252],[116.712109,23.360498],[116.629395,23.353857],[116.682324,23.327393],[116.698828,23.277783],[116.669141,23.228174],[116.586426,23.218262],[116.538281,23.179688],[116.519824,23.006592],[116.470703,22.945898],[116.345508,22.941064],[116.251855,22.981348],[116.22207,22.949561],[116.206348,22.918652],[116.157422,22.887451],[116.062598,22.879102],[115.852148,22.801563],[115.755859,22.823926],[115.64043,22.853418],[115.561133,22.824707],[115.534668,22.765186],[115.49834,22.718848],[115.38252,22.718848],[115.289941,22.775977],[115.195801,22.817285],[115.091504,22.781689],[115.012109,22.708936],[114.914453,22.684619],[114.896387,22.639502],[114.853809,22.616797],[114.750391,22.626318],[114.711133,22.738721],[114.65166,22.755273],[114.592773,22.698437],[114.571973,22.654053],[114.544434,22.620605],[114.554199,22.528906],[114.496191,22.527051],[114.420117,22.583252],[114.340625,22.593213],[114.266016,22.540967],[114.291113,22.499463],[114.28457,22.457617],[114.325195,22.437402],[114.335254,22.39624],[114.290527,22.373779],[114.287891,22.325293],[114.267969,22.295557],[114.139063,22.348438],[114.032813,22.375879],[113.937305,22.36499],[113.902539,22.396094],[113.896484,22.428174],[114.006738,22.484033],[114.01543,22.511914],[113.931152,22.531055],[113.82832,22.607227],[113.754492,22.733643],[113.661133,22.80166],[113.619629,22.861426],[113.603418,22.968896],[113.586328,23.02002],[113.592188,23.076953],[113.620508,23.12749],[113.519727,23.1021],[113.445312,23.055078],[113.460352,22.995703],[113.441895,22.940576],[113.331055,22.912012],[113.337793,22.888818],[113.344824,22.8646],[113.432031,22.789404],[113.449805,22.726123],[113.484766,22.692383],[113.553027,22.594043],[113.551465,22.40415],[113.588867,22.350488],[113.576465,22.297266],[113.548145,22.222607],[113.498828,22.20166],[113.415723,22.178369],[113.367383,22.164844],[113.327734,22.14541],[113.266406,22.08877],[113.149023,22.075],[113.08877,22.207959],[113.008203,22.119336],[112.983789,21.938232],[112.953906,21.907324],[112.903809,21.881445],[112.808594,21.944629],[112.725391,21.902344],[112.660742,21.859473],[112.634082,21.819873],[112.586328,21.776855],[112.494727,21.818311],[112.421289,21.880615],[112.439453,21.927344],[112.429297,21.958105],[112.396094,21.981348],[112.359668,21.978027],[112.377441,21.91748],[112.389746,21.801221],[112.356445,21.767578],[112.30498,21.741699],[112.193359,21.763135],[112.117188,21.806494],[112.025195,21.843018],[111.943945,21.849658],[111.926465,21.77627],[111.873438,21.717139],[111.824609,21.709766],[111.775977,21.719238],[111.711914,21.655225],[111.681641,21.608496],[111.602734,21.559082],[111.392383,21.535107],[111.319141,21.486133],[111.220605,21.493896],[111.144238,21.482227],[111.100586,21.484717],[111.061133,21.510986],[111.016895,21.511719],[110.996777,21.430273],[110.878027,21.395947],[110.771094,21.386523],[110.652148,21.279102],[110.567187,21.214062],[110.504297,21.207422],[110.458008,21.230566],[110.43457,21.326904],[110.410937,21.338135],[110.397461,21.247705],[110.374609,21.172363],[110.331152,21.131348],[110.193555,21.037646],[110.154004,20.944629],[110.180371,20.858594],[110.36543,20.837598],[110.388477,20.790527],[110.370508,20.752051],[110.326172,20.719922],[110.313086,20.67168],[110.511523,20.518262],[110.517578,20.46001],[110.486914,20.426855],[110.449512,20.35542],[110.344727,20.294824],[110.123145,20.263721],[109.938477,20.295117],[109.88252,20.364063],[109.88584,20.413135],[109.931641,20.398877],[109.983887,20.403271],[109.968359,20.448145],[109.946387,20.474365],[109.861035,20.514307],[109.791992,20.621875],[109.805273,20.711475],[109.767383,20.780713],[109.72627,20.83877],[109.684766,20.873633],[109.662598,20.916895],[109.704492,21.052734],[109.68125,21.131641],[109.760156,21.228369],[109.77959,21.337451],[109.921094,21.376465],[109.930762,21.480566],[109.82959,21.483594],[109.759375,21.560059],[109.743359,21.527979],[109.686914,21.524609],[109.594336,21.671973],[109.566406,21.690576],[109.521484,21.693408],[109.544043,21.537939],[109.435547,21.479492],[109.34668,21.453955],[109.22041,21.443408],[109.148633,21.425537],[109.081543,21.440283],[109.098145,21.487354],[109.133496,21.543604],[109.101758,21.590479],[109.030566,21.626514],[108.921777,21.624414],[108.846387,21.634473],[108.77168,21.630469],[108.743945,21.65127],[108.674512,21.724658],[108.61582,21.770459],[108.589355,21.815967],[108.61582,21.868896],[108.59375,21.901025],[108.479883,21.904639],[108.480859,21.828809],[108.492578,21.739404],[108.525684,21.671387],[108.502148,21.633447],[108.444336,21.607324],[108.382812,21.679199],[108.35459,21.696924],[108.324805,21.693506],[108.302148,21.621924],[108.246289,21.558398],[108.145605,21.565186],[108.067383,21.525977],[107.972656,21.507959],[107.925781,21.498926],[107.809082,21.497119],[107.707227,21.405859],[107.636719,21.368066],[107.526953,21.33623],[107.409961,21.284814],[107.376172,21.194141],[107.37334,21.128467],[107.354297,21.055176],[107.164746,20.94873],[107.111719,20.95957],[107.075195,20.999268],[107.019238,20.991211],[106.981445,20.971387],[106.936426,20.974072],[106.88623,20.95],[106.820605,20.95752],[106.760254,20.991113],[106.725195,20.999902],[106.683398,21.000293],[106.675488,20.960498],[106.737305,20.806152],[106.753418,20.735059],[106.550781,20.526562],[106.572852,20.392187],[106.517969,20.288867],[106.395508,20.205908],[106.165723,19.992041],[106.062207,19.987354],[105.984082,19.939062],[105.813965,19.587451],[105.812109,19.466992],[105.785352,19.378857],[105.791113,19.294189],[105.716406,19.127783],[105.639063,19.057178],[105.621777,18.966309],[105.732031,18.779297],[105.744238,18.746289],[105.808203,18.64585],[105.839258,18.57417],[105.888281,18.50249],[106.065625,18.316357],[106.144531,18.259424],[106.239551,18.220703],[106.411914,18.053174],[106.499023,17.946436],[106.459375,17.873682],[106.478906,17.71958],[106.355859,17.765039],[106.370508,17.746875],[106.516797,17.662793],[106.735742,17.367188],[106.926172,17.221387],[107.119922,17.055518],[107.180371,16.897949],[107.355078,16.79375],[107.549316,16.642578],[107.54082,16.608643],[107.593457,16.568066],[107.724121,16.487842],[107.803125,16.403076],[107.833789,16.322461],[107.882031,16.309619],[107.936328,16.329395],[107.990723,16.337109],[108.029395,16.331104],[108.087988,16.242725],[108.169727,16.163672],[108.208984,16.091064],[108.24082,16.100781],[108.267383,16.089795],[108.274023,16.029053],[108.286035,15.989063],[108.395312,15.872461],[108.447461,15.762695],[108.577832,15.584717],[108.674219,15.483594],[108.742773,15.426611],[108.821289,15.37793],[108.898242,15.180518],[108.939941,15.001465],[109.022461,14.802832],[109.084863,14.716162],[109.087012,14.552588],[109.137305,14.384131],[109.191406,14.270459],[109.207324,14.154297],[109.223926,14.09668],[109.244629,14.053418],[109.30332,13.856445],[109.288086,13.765039],[109.24707,13.854736],[109.252051,13.590527],[109.288086,13.450781],[109.271875,13.279346],[109.30957,13.219189],[109.376758,13.025488],[109.423926,12.955957],[109.42002,12.719043],[109.444922,12.599609],[109.381445,12.670752],[109.335547,12.751904],[109.274023,12.709033],[109.218945,12.645801],[109.304688,12.391162],[109.206836,12.415381],[109.215723,12.0729],[109.25625,11.992871],[109.25918,11.954541],[109.247266,11.908691],[109.220215,11.958838],[109.214551,12.010449],[109.199121,11.999023],[109.199902,11.972461],[109.167285,11.912012],[109.15752,11.837109],[109.192676,11.773438],[109.198633,11.724854],[109.173242,11.664746],[109.13252,11.601074],[109.039648,11.592676],[109.018457,11.468359],[108.986719,11.336377],[108.820801,11.31543],[108.700293,11.199268],[108.55127,11.155957],[108.418555,11.040723],[108.27168,10.934277],[108.176172,10.920166],[108.094922,10.897266],[108.001367,10.720361],[107.845117,10.700098],[107.564453,10.555469],[107.470313,10.48584],[107.384473,10.458643],[107.261523,10.398389],[107.235059,10.419873],[107.194141,10.471582],[107.087793,10.49834],[107.035742,10.556299],[107.020703,10.630957],[107.006641,10.660547],[106.983691,10.618311],[106.966113,10.440723],[106.947461,10.400342],[106.902051,10.382812],[106.812695,10.433301],[106.727344,10.535645],[106.605859,10.464941],[106.643066,10.45625],[106.698438,10.462061],[106.741211,10.444385],[106.777539,10.376123],[106.77627,10.338965],[106.757422,10.295801],[106.643555,10.288916],[106.491699,10.304102],[106.464063,10.298291],[106.602441,10.231738],[106.729004,10.193311],[106.785254,10.151172],[106.785254,10.116455],[106.71416,10.060205],[106.65918,9.991406],[106.658105,9.94873],[106.656836,9.901074],[106.595605,9.859863],[106.557324,9.868066],[106.449121,9.939648],[106.136426,10.22168],[106.183594,10.14209],[106.507422,9.82124],[106.564355,9.715625],[106.572461,9.641113],[106.53916,9.603564],[106.484082,9.559424],[106.378027,9.556104],[106.204004,9.675439],[105.925684,9.961719],[105.830957,10.000732],[106.1125,9.673584],[106.158594,9.594141],[106.206152,9.502344],[106.192578,9.447803],[106.168359,9.396729],[105.500977,9.093213],[105.401367,8.962402],[105.322266,8.801123],[105.191211,8.711328],[105.114355,8.629199],[104.891895,8.583252],[104.77041,8.597656],[104.896289,8.746631],[104.818555,8.801855],[104.814648,9.185498],[104.845215,9.606152],[104.903223,9.81626],[104.987109,9.868652],[105.092578,9.900977],[105.094922,9.945264],[105.084473,9.995703],[105.027832,10.067432],[104.96582,10.100586],[104.873242,10.114795],[104.801953,10.202734],[104.747656,10.199121],[104.663477,10.169922],[104.612695,10.207666],[104.594043,10.266895],[104.516113,10.33999],[104.426367,10.41123],[104.262402,10.54126],[103.937109,10.586621],[103.901758,10.643945],[103.870508,10.655127],[103.840527,10.580566],[103.661914,10.508936],[103.587109,10.552197],[103.532227,10.604639],[103.54043,10.668701],[103.59209,10.721045],[103.680859,10.758594],[103.721875,10.890137],[103.654297,11.058691],[103.59502,11.107764],[103.532422,11.14668],[103.466699,11.083984],[103.411328,10.976758],[103.353613,10.921582],[103.272168,10.909277],[103.152832,10.913721],[103.106445,11.073779],[103.091113,11.211084],[103.107422,11.367773],[103.125488,11.460645],[103.010547,11.588672],[103.004199,11.710596],[102.948633,11.773486],[102.932324,11.741699],[102.933887,11.706689],[102.912305,11.703857],[102.883691,11.772754],[102.791602,11.888623],[102.762988,12.012451],[102.654883,12.148828],[102.594141,12.203027],[102.574805,12.157812],[102.540234,12.109229],[102.434082,12.179248],[102.343164,12.252588],[102.259082,12.394336],[102.248438,12.361426],[102.22959,12.331641],[102.13418,12.443018],[102.034375,12.531885],[101.944531,12.563672],[101.889063,12.593262],[101.835742,12.640381],[101.723633,12.689355],[101.444922,12.618945],[101.090234,12.673633],[100.953711,12.62124],[100.897754,12.653809],[100.863281,12.714502],[100.896387,12.818164],[100.903906,13.034912],[100.946094,13.187256],[100.92627,13.303027],[100.946973,13.357568],[100.962695,13.431982],[100.906543,13.462402],[100.656055,13.521289],[100.60293,13.568164],[100.536426,13.514453],[100.235645,13.484473],[100.122363,13.439551],[100.01748,13.353174],[99.990527,13.243457],[100.051074,13.17124],[100.089941,13.045654],[99.982031,12.771484],[99.963965,12.690039],[100.005664,12.354736],[99.989062,12.170801],[99.930273,12.047461],[99.837109,11.936621],[99.79873,11.748779],[99.725488,11.661768],[99.627344,11.462891],[99.561328,11.215186],[99.514355,11.100586],[99.486914,10.889551],[99.284766,10.569141],[99.237305,10.388135],[99.165039,10.319824],[99.190332,10.265869],[99.194629,10.175439],[99.169336,9.93418],[99.160742,9.734033],[99.191309,9.627148],[99.288281,9.4146],[99.265039,9.352979],[99.253906,9.265234],[99.335449,9.225439],[99.393848,9.213721],[99.723828,9.314209],[99.835547,9.288379],[99.877539,9.194629],[99.904688,9.112891],[99.960645,8.67124],[99.989551,8.589209],[100.05625,8.511133],[100.129297,8.428076],[100.154102,8.442969],[100.158887,8.473779],[100.163477,8.508398],[100.228711,8.424707],[100.279395,8.268506],[100.453516,7.442285],[100.503711,7.337305],[100.545215,7.226904],[100.439355,7.280762],[100.410742,7.464307],[100.380371,7.541504],[100.342969,7.552881],[100.283789,7.551514],[100.27998,7.584326],[100.324316,7.644189],[100.317383,7.715967],[100.256641,7.774902],[100.158203,7.728125],[100.160742,7.599268],[100.204883,7.500537],[100.371387,7.280127],[100.423535,7.187842],[100.489746,7.161377],[100.58623,7.175977],[100.70166,7.081982],[100.792578,6.994678],[101.017871,6.860937],[101.154395,6.875146],[101.301953,6.908301],[101.400879,6.899561],[101.497949,6.865283],[101.56615287006863,6.8],[99.80041393780274,6.8],[99.695996,6.87666],[99.720313,7.106201],[99.667773,7.150879],[99.602441,7.155322],[99.553027,7.218799],[99.596973,7.355615],[99.529102,7.329492],[99.435156,7.334375],[99.358594,7.372217],[99.300391,7.561328],[99.263672,7.619043],[99.183398,7.718066],[99.077637,7.718066],[99.042676,7.765625],[99.051074,7.887842],[98.973926,7.962793],[98.872461,8.023926],[98.788672,8.059814],[98.703516,8.256738],[98.636328,8.305029],[98.579199,8.344287],[98.499805,8.317822],[98.474023,8.246924],[98.420996,8.178223],[98.360742,8.186963],[98.305469,8.226221],[98.238184,8.423096],[98.226953,8.543652],[98.241797,8.767871],[98.325977,8.968945],[98.371387,9.290527],[98.443164,9.492822],[98.492969,9.561426],[98.561914,9.8375],[98.702539,10.190381],[98.658008,10.179053],[98.562598,10.034961],[98.521289,10.107227],[98.496875,10.18252],[98.523047,10.353125],[98.464941,10.67583],[98.500977,10.718945],[98.535645,10.740674],[98.598828,10.864404],[98.675586,10.986914],[98.682617,11.133105],[98.744727,11.240381],[98.730078,11.32998],[98.733301,11.435254],[98.746387,11.521289],[98.741406,11.591699],[98.790723,11.665088],[98.875977,11.719727],[98.840234,11.739258],[98.804785,11.779248],[98.693652,11.718359],[98.636328,11.738379],[98.624902,11.801465],[98.639063,11.869141],[98.644922,11.910303],[98.689453,11.956738],[98.686328,12.047119],[98.663867,12.126709],[98.696289,12.225244],[98.630566,12.225488],[98.600293,12.245312],[98.619141,12.3],[98.678711,12.348486],[98.624414,12.440723],[98.664648,12.539941],[98.663184,12.662402],[98.635645,12.770508],[98.637109,12.848242],[98.595117,12.986035],[98.575977,13.161914],[98.487109,13.293066],[98.421289,13.483789],[98.24541,13.733496],[98.248438,13.840381],[98.238965,13.934473],[98.200391,13.980176],[98.149512,13.647607],[98.110645,13.712891],[98.098242,13.89834],[98.072656,13.986475],[98.100195,14.161523],[97.998438,14.335303],[97.976562,14.461475],[97.909766,14.652686],[97.929297,14.695557],[98.01875,14.652588],[97.936523,14.763916],[97.869141,14.738721],[97.812305,14.858936],[97.799805,15.184912],[97.74375,15.306787],[97.774219,15.430957],[97.710352,15.875537],[97.584277,16.01958],[97.609277,16.143848],[97.640625,16.253857],[97.633691,16.457666],[97.664648,16.520459],[97.725977,16.568555],[97.668457,16.551611],[97.619629,16.537207],[97.505078,16.525293],[97.375879,16.522949],[97.331055,16.671777],[97.26748,16.743115],[97.211719,16.892578],[97.17832,17.062012],[97.200195,17.09541],[97.100195,17.164551],[97.074512,17.206934],[97,17.285732072704633],[97,23.5],[116.87298553655917,23.5]]]}}]}');
;// ./node_modules/@linm-soft-org/linm-web-map-components/dist/map/vnClipBasemap.js





const ROUTE_BLUE_CASE = '#1D4ED8';
const GUIDE_BLUE = '#2563EB';
/** SSOT camera — `docs/context/features/gis-osm-clip.md` · cấm Lat min 8.0.
 * Lon tây 97° — nạp đất Thái/Lào (102° cắt giữa quốc gia = mép thẳng + biển giả). */
const VN_CLIP_MIN_LON = 97.0;
const VN_CLIP_MAX_LON = 118.0;
const VN_CLIP_MIN_LAT = 6.8;
const VN_CLIP_MAX_LAT = 23.5;
const VN_CLIP_MIN_ZOOM = 5;
/** Street / pin — MBTiles max 12; Leaflet z16 = GL z15 (plugin −1); overzoom từ z12. */
const OSM_TILE_MAX_ZOOM = 12;
const VN_CLIP_MAX_ZOOM = 16;
/** Khớp BE `MaskMinZoom` — invert z<8 = outer ring chữ nhật (GAP-MAP-MASK-HOLES). */
const CLIP_MASK_MIN_ZOOM = 8;
/** Cùng bước cho +/- , phím, và lăn chuột (không dùng wheelPx fractional). */
const VN_CLIP_ZOOM_DELTA = 1;
const WHEEL_STEP_COOLDOWN_MS = 90;
/** Leaflet [[south, west], [north, east]]. */
const VN_CLIP_MAX_BOUNDS = [
    [VN_CLIP_MIN_LAT, VN_CLIP_MIN_LON],
    [VN_CLIP_MAX_LAT, VN_CLIP_MAX_LON],
];
const CLIP_BASEMAP_KEY = 'clipped';
const CLIP_BASEMAP_LABEL = 'Nền VN (clip)';
const CLIP_BASEMAP_TITLE = 'Nền Việt Nam — tile BFF clip gis.vn (không OSM.org / Esri / Google)';
/** Product attribution — hide Leaflet prefix (BSD; not a tile-license must). */
const CLIP_MAP_ATTRIBUTION = 'RMMS.vn';
const CLIP_STYLE_OPTIONS = [
    {
        id: 'default',
        label: 'Tiêu chuẩn',
        title: 'Nền tiêu chuẩn — OSM Carto muted, tile clip BFF (không OSM.org)',
    },
    {
        id: 'sat',
        label: 'Vệ tinh',
        title: 'Nền vệ tinh — địa hình clip (landcover), không Esri / Google satellite',
    },
];
/** OSM Carto (openstreetmap-carto) trên MVT BFF — cấm tile OSM.org. */
const OSM_WOOD = '#add19e';
const OSM_GRASS = '#cdebb0';
const OSM_FARM = '#eef0d5';
const OSM_SAND = '#f5e9c6';
const OSM_WETLAND = '#c8d7cf';
const OSM_PARK = '#c8facc';
const OSM_RESIDENTIAL = '#d4d2d0';
const OSM_INDUSTRIAL = '#dcc8da';
const OSM_COMMERCIAL = '#e8d0d0';
/** OSM Carto (openstreetmap-carto) — nền đường (fill) + biên (casing). GAP-MAP-ROAD-CARTO-01 */
const OSM_MOTORWAY = '#e892a2';
const OSM_TRUNK = '#f9b29c';
const OSM_PRIMARY = '#fcd6a4';
const OSM_SECONDARY = '#f7fabf';
const OSM_MOTORWAY_CASE = '#dc2a67';
const OSM_TRUNK_CASE = '#c84e2f';
const OSM_PRIMARY_CASE = '#a06b00';
const OSM_SECONDARY_CASE = '#707d05';
const OSM_MINOR_CASE = '#8f8f8f';
const CLIP_THEME = {
    default: {
        sea: '#aad3df',
        water: '#aad3df',
        land: '#e8e4dc',
        landAbroad: '#b7b1a6',
        landcover: OSM_WOOD,
        landcoverOp: 0.32,
        landuse: OSM_RESIDENTIAL,
        landuseOp: 0.22,
        outline: '#8a968a',
        outlineW: 1.4,
        province: '#b0b8b0',
        roadCasing: OSM_MINOR_CASE,
        roadMinor: '#ffffff',
        roadW: [5, 0.5, 8, 1.15, 12, 2.8],
        building: '#d9d0c9',
        label: '#333333',
        halo: '#f5f2eb',
        waterLabel: '#3d6b80',
    },
    streets: {
        sea: '#aad3df',
        water: '#aad3df',
        land: '#e8e4dc',
        landAbroad: '#b7b1a6',
        landcover: OSM_WOOD,
        landcoverOp: 0.32,
        landuse: OSM_RESIDENTIAL,
        landuseOp: 0.22,
        outline: '#8a968a',
        outlineW: 1.6,
        province: '#b0b8b0',
        roadCasing: OSM_MINOR_CASE,
        roadMinor: '#ffffff',
        roadW: [5, 0.85, 8, 1.8, 12, 4],
        building: '#d9d0c9',
        label: '#333333',
        halo: '#f5f2eb',
        waterLabel: '#3d6b80',
    },
    sat: {
        sea: '#0e7490',
        water: '#155e75',
        land: '#4d7c0f',
        landAbroad: '#3f4a28',
        landcover: '#65a30d',
        landcoverOp: 0.72,
        landuse: '#3f6212',
        landuseOp: 0.45,
        outline: '#fef08a',
        outlineW: 2,
        province: '#a3e635',
        roadCasing: '#1c1917',
        roadMinor: '#e7e5e4',
        roadW: [5, 0.35, 8, 0.7, 12, 1.8],
        building: '#44403c',
        label: '#fafafa',
        halo: '#14532d',
        waterLabel: '#e0f2fe',
    },
};
/** Letterbox / Leaflet container — biển mặc định, không navy void. */
const CLIP_MAP_BG = CLIP_THEME.default.sea;
function clipStyleSeaColor(kind) {
    return CLIP_THEME[kind].sea;
}
/**
 * Nhãn nền tiếng Việt. OpenMapTiles có `name:vi` + `name_en` = "National Route N".
 * Cấm coalesce sang `name_en` / `name:en` / `name_int` / `name:latin` — đó là EN.
 * Đoạn OSM chỉ có `name=National Route N` (thiếu name:vi) → đổi Quốc lộ.
 */
const NAME_FIELD = [
    'let',
    'n',
    [
        'coalesce',
        ['get', 'name:vi'],
        ['get', 'name_vi'],
        ['get', 'name:nonlatin'],
        ['get', 'name_nonlatin'],
        ['get', 'name'],
        ['get', 'ref'],
        '',
    ],
    [
        'case',
        ['==', ['slice', ['var', 'n'], 0, 16], 'National Route '],
        ['concat', 'Quốc lộ ', ['slice', ['var', 'n'], 16]],
        ['==', ['slice', ['var', 'n'], 0, 17], 'National Highway '],
        ['concat', 'Quốc lộ ', ['slice', ['var', 'n'], 17]],
        ['==', ['slice', ['var', 'n'], 0, 16], 'Provincial Road '],
        ['concat', 'Tỉnh lộ ', ['slice', ['var', 'n'], 16]],
        ['==', ['var', 'n'], 'Ho Chi Minh Highway'],
        'Đường Hồ Chí Minh',
        ['==', ['var', 'n'], 'Asian Highway 1'],
        'Đường xuyên Á 1',
        ['var', 'n'],
    ],
];
/** Hoàng Sa / Trường Sa / Biển Đông — luôn hiện (OSM thường thiếu hoặc tên Trung). */
function vnSeaPlaceGeojson() {
    return {
        type: 'FeatureCollection',
        features: [
            {
                type: 'Feature',
                properties: { name: 'Quần đảo Hoàng Sa', kind: 'archipelago' },
                geometry: { type: 'Point', coordinates: [112.33, 16.83] },
            },
            {
                type: 'Feature',
                properties: { name: 'Quần đảo Trường Sa', kind: 'archipelago' },
                geometry: { type: 'Point', coordinates: [111.62, 8.72] },
            },
            {
                type: 'Feature',
                properties: { name: 'Biển Đông', kind: 'sea' },
                geometry: { type: 'Point', coordinates: [114.15, 14.55] },
            },
        ],
    };
}
function vnSeaFillGeojson() {
    return {
        type: 'FeatureCollection',
        features: [
            {
                type: 'Feature',
                properties: {},
                geometry: {
                    type: 'Polygon',
                    coordinates: [
                        [
                            [VN_CLIP_MIN_LON, VN_CLIP_MIN_LAT],
                            [VN_CLIP_MAX_LON, VN_CLIP_MIN_LAT],
                            [VN_CLIP_MAX_LON, VN_CLIP_MAX_LAT],
                            [VN_CLIP_MIN_LON, VN_CLIP_MAX_LAT],
                            [VN_CLIP_MIN_LON, VN_CLIP_MIN_LAT],
                        ],
                    ],
                },
            },
        ],
    };
}
const FORBIDDEN_TILE = /openstreetmap\.org|arcgisonline\.com|cartocdn\.com|googleapis\.com|maps\.google/i;
function stripSlash(url) {
    return url.trim().replace(/\/$/, '');
}
function toAbsoluteApiBase(raw) {
    const trimmed = stripSlash(raw);
    if (!trimmed)
        return '';
    if (/^https?:\/\//i.test(trimmed))
        return trimmed;
    if (trimmed.startsWith('/') && typeof window !== 'undefined') {
        return `${window.location.origin}${trimmed}`;
    }
    return trimmed;
}
/** `{origin}/web-bff/api/v1` — never MapService `:5021`. */
function resolveGisBffApiBase() {
    const client = dist/* apiClient */.uE4;
    let raw = '';
    if (typeof client.getBaseURL === 'function') {
        raw = client.getBaseURL() || '';
    }
    if (!raw)
        raw = client.defaults?.baseURL || '';
    if (!raw) {
        raw = resolveMapApiBase("https://web-bff.rmms.vn/web-bff/api/v1");
    }
    return toAbsoluteApiBase(raw);
}
function gisMvtTileTemplate(layer) {
    const path = `${resolveGisBffApiBase()}/gis/tiles/${encodeURIComponent(layer)}/{z}/{x}/{y}.pbf`;
    return (0,gisMapRuntime/* withGisTileFetchQuery */.QY)(path);
}
function isForbiddenReleaseTileUrl(url) {
    return FORBIDDEN_TILE.test(url);
}
function headerString(bag, key) {
    if (!bag)
        return '';
    const direct = bag[key];
    if (typeof direct === 'string' && direct.trim())
        return direct.trim();
    const lower = bag[key.toLowerCase()];
    if (typeof lower === 'string' && lower.trim())
        return lower.trim();
    return '';
}
/** JWT + company for overlay MVT; guest basemap/mask OK without. */
function gisTileRequestHeaders() {
    const headers = {};
    const client = dist/* apiClient */.uE4;
    const common = {
        ...(client.defaults?.headers || {}),
        ...(client.defaults?.headers?.common || {}),
    };
    const auth = headerString(common, 'Authorization');
    if (auth)
        headers.Authorization = auth;
    const company = headerString(common, 'X-Company-Id');
    if (company)
        headers['X-Company-Id'] = company;
    return headers;
}
function osmLandcoverFill(kind, theme) {
    if (kind === 'sat')
        return theme.landcover;
    return [
        'match',
        ['get', 'class'],
        'wood',
        OSM_WOOD,
        'grass',
        OSM_GRASS,
        'farmland',
        OSM_FARM,
        'sand',
        OSM_SAND,
        'wetland',
        OSM_WETLAND,
        'ice',
        '#ddecec',
        'rock',
        '#d0ccc4',
        theme.landcover,
    ];
}
function osmLanduseFill(kind, theme) {
    if (kind === 'sat')
        return theme.landuse;
    return [
        'match',
        ['get', 'class'],
        'residential',
        OSM_RESIDENTIAL,
        'suburb',
        OSM_RESIDENTIAL,
        'neighbourhood',
        OSM_RESIDENTIAL,
        'commercial',
        OSM_COMMERCIAL,
        'retail',
        OSM_COMMERCIAL,
        'industrial',
        OSM_INDUSTRIAL,
        'garages',
        OSM_INDUSTRIAL,
        'railway',
        OSM_INDUSTRIAL,
        'park',
        OSM_PARK,
        'recreation_ground',
        OSM_PARK,
        'forest',
        OSM_WOOD,
        'wood',
        OSM_WOOD,
        'grass',
        OSM_GRASS,
        'meadow',
        OSM_GRASS,
        'village_green',
        OSM_GRASS,
        'farm',
        OSM_FARM,
        'farmland',
        OSM_FARM,
        'orchard',
        '#aedfa3',
        'vineyard',
        '#aedfa3',
        'allotments',
        '#c9e1bf',
        'cemetery',
        '#aacbaf',
        'hospital',
        '#ebcece',
        'school',
        '#ffffe5',
        'pitch',
        '#90d090',
        'stadium',
        '#90d090',
        'quarry',
        '#c5c3c3',
        'military',
        '#f3e3dd',
        theme.landuse,
    ];
}
const ROAD_LINE_LAYOUT = {
    'line-cap': 'round',
    'line-join': 'round',
    'line-sort-key': [
        'match',
        ['get', 'class'],
        'motorway',
        50,
        'trunk',
        40,
        'primary',
        30,
        'secondary',
        20,
        'tertiary',
        10,
        0,
    ],
};
const ROAD_Z = [5, 8, 12, 14, 16, 18];
const ROAD_FILL_W = {
    motorway: [0.8, 1.8, 4.4, 7.2, 12, 12],
    trunk: [0.7, 1.6, 4.0, 6.6, 11, 11],
    primary: [0.6, 1.5, 3.6, 6.0, 10, 10],
    secondary: [0.35, 1.05, 2.6, 4.4, 7.2, 7.2],
    tertiary: [0.25, 0.85, 2.1, 3.5, 5.8, 5.8],
};
const ROAD_FILL_MINOR = [0.2, 0.6, 1.5, 2.8, 4.8, 4.8];
/** Extra width = biên 2 phía (không +0.35px — nhìn thành nét đơn). */
const ROAD_CASE_PAD = [0.95, 1.4, 2.3, 2.9, 3.6, 3.6];
function round2(n) {
    return Math.round(n * 100) / 100;
}
function osmRoadWidth(pad, scale) {
    const expr = ['interpolate', ['linear'], ['zoom']];
    for (let i = 0; i < ROAD_Z.length; i++) {
        const extra = pad[i];
        expr.push(ROAD_Z[i], [
            'match',
            ['get', 'class'],
            'motorway',
            round2((ROAD_FILL_W.motorway[i] + extra) * scale),
            'trunk',
            round2((ROAD_FILL_W.trunk[i] + extra) * scale),
            'primary',
            round2((ROAD_FILL_W.primary[i] + extra) * scale),
            'secondary',
            round2((ROAD_FILL_W.secondary[i] + extra) * scale),
            'tertiary',
            round2((ROAD_FILL_W.tertiary[i] + extra) * scale),
            round2((ROAD_FILL_MINOR[i] + extra) * scale),
        ]);
    }
    return expr;
}
function osmRoadFill(kind, theme) {
    if (kind === 'sat') {
        return [
            'match',
            ['get', 'class'],
            'motorway',
            '#f59e0b',
            'trunk',
            '#fbbf24',
            'primary',
            '#fde68a',
            'secondary',
            '#fef08a',
            theme.roadMinor,
        ];
    }
    return [
        'match',
        ['get', 'class'],
        'motorway',
        OSM_MOTORWAY,
        'trunk',
        OSM_TRUNK,
        'primary',
        OSM_PRIMARY,
        'secondary',
        OSM_SECONDARY,
        theme.roadMinor,
    ];
}
function osmRoadCasing(kind, theme) {
    if (kind === 'sat')
        return theme.roadCasing;
    return [
        'match',
        ['get', 'class'],
        'motorway',
        OSM_MOTORWAY_CASE,
        'trunk',
        OSM_TRUNK_CASE,
        'primary',
        OSM_PRIMARY_CASE,
        'secondary',
        OSM_SECONDARY_CASE,
        theme.roadCasing,
    ];
}
function roadPairLayers(suffix, filter, kind, theme, scale) {
    const caseOp = kind === 'sat' ? 0.7 : 1;
    return [
        {
            id: `road-casing${suffix}`,
            type: 'line',
            source: 'clip',
            'source-layer': 'transportation',
            filter,
            layout: ROAD_LINE_LAYOUT,
            paint: {
                'line-color': osmRoadCasing(kind, theme),
                'line-opacity': caseOp,
                'line-width': osmRoadWidth(ROAD_CASE_PAD, scale),
            },
        },
        {
            id: `road${suffix}`,
            type: 'line',
            source: 'clip',
            'source-layer': 'transportation',
            filter,
            layout: ROAD_LINE_LAYOUT,
            paint: {
                'line-color': osmRoadFill(kind, theme),
                'line-width': osmRoadWidth([0, 0, 0, 0, 0, 0], scale),
            },
        },
    ];
}
/** Overlay lớp Tuyến đường — pair blue (khác nền OSM Carto peach). */
function cartoRoutePairStyle() {
    return {
        casing: {
            pane: 'overlayPane',
            color: ROUTE_BLUE_CASE,
            weight: 10,
            opacity: 1,
            lineCap: 'round',
            lineJoin: 'round',
            interactive: false,
        },
        fill: {
            pane: 'overlayPane',
            color: GUIDE_BLUE,
            weight: 6,
            opacity: 1,
            lineCap: 'round',
            lineJoin: 'round',
        },
    };
}
function buildVnClipMapStyle(kind = 'default') {
    const theme = CLIP_THEME[kind];
    const streets = gisMvtTileTemplate('basemap');
    const provinces = gisMvtTileTemplate('boundaries');
    const maskTiles = gisMvtTileTemplate('mask');
    const roadScale = kind === 'sat' ? 0.55 : 1;
    const roadNotRail = [
        '!',
        [
            'in',
            ['get', 'class'],
            ['literal', ['rail', 'transit', 'cable_car', 'aerialway']],
        ],
    ];
    const roadMajorClass = [
        'in',
        ['get', 'class'],
        ['literal', ['motorway', 'trunk', 'primary', 'secondary']],
    ];
    const roadMinorFilter = ['all', roadNotRail, ['!', roadMajorClass]];
    const roadMajorFilter = ['all', roadNotRail, roadMajorClass];
    return {
        version: 8,
        glyphs: `${resolveGisBffApiBase()}/gis/fonts/{fontstack}/{range}.pbf`,
        sources: {
            sea: { type: 'geojson', data: vnSeaFillGeojson() },
            abroad: {
                type: 'geojson',
                data: seAsiaLand_namespaceObject,
            },
            islands: { type: 'geojson', data: vnSeaPlaceGeojson() },
            clip: {
                type: 'vector',
                tiles: [streets],
                scheme: 'xyz',
                minzoom: 0,
                maxzoom: OSM_TILE_MAX_ZOOM,
                bounds: [VN_CLIP_MIN_LON, VN_CLIP_MIN_LAT, VN_CLIP_MAX_LON, VN_CLIP_MAX_LAT],
                volatile: (0,gisMapRuntime/* gisTileFetchMode */.rp)() === 'real',
            },
            provinces: {
                type: 'vector',
                tiles: [provinces],
                scheme: 'xyz',
                minzoom: 0,
                /** Leaflet max 16 → GL 15; native MVT so zoom-in không overzoom đất thành trống. */
                maxzoom: VN_CLIP_MAX_ZOOM,
                bounds: [VN_CLIP_MIN_LON, VN_CLIP_MIN_LAT, VN_CLIP_MAX_LON, VN_CLIP_MAX_LAT],
                volatile: (0,gisMapRuntime/* gisTileFetchMode */.rp)() === 'real',
            },
            mask: {
                type: 'vector',
                tiles: [maskTiles],
                scheme: 'xyz',
                minzoom: CLIP_MASK_MIN_ZOOM,
                maxzoom: VN_CLIP_MAX_ZOOM,
                bounds: [VN_CLIP_MIN_LON, VN_CLIP_MIN_LAT, VN_CLIP_MAX_LON, VN_CLIP_MAX_LAT],
                volatile: (0,gisMapRuntime/* gisTileFetchMode */.rp)() === 'real',
            },
        },
        layers: [
            {
                id: 'bg',
                type: 'background',
                paint: { 'background-color': theme.sea },
            },
            {
                id: 'sea-fill',
                type: 'fill',
                source: 'sea',
                paint: { 'fill-color': theme.sea },
            },
            {
                id: 'water',
                type: 'fill',
                source: 'clip',
                'source-layer': 'water',
                paint: {
                    /** Ocean tile = cùng theme.sea — cấm ô PBF ocean lệch màu vs nền. */
                    'fill-color': [
                        'match',
                        ['coalesce', ['get', 'class'], ''],
                        'ocean',
                        theme.sea,
                        'sea',
                        theme.sea,
                        theme.water,
                    ],
                    'fill-antialias': true,
                },
            },
            {
                id: 'landcover',
                type: 'fill',
                source: 'clip',
                'source-layer': 'landcover',
                minzoom: CLIP_MASK_MIN_ZOOM,
                paint: {
                    'fill-color': osmLandcoverFill(kind, theme),
                    'fill-opacity': theme.landcoverOp,
                },
            },
            {
                id: 'landuse',
                type: 'fill',
                source: 'clip',
                'source-layer': 'landuse',
                minzoom: CLIP_MASK_MIN_ZOOM,
                paint: {
                    'fill-color': osmLanduseFill(kind, theme),
                    'fill-opacity': theme.landuseOp,
                },
            },
            {
                id: 'clip-mask',
                type: 'fill',
                source: 'mask',
                'source-layer': 'mask',
                minzoom: CLIP_MASK_MIN_ZOOM,
                paint: {
                    /** Invert = biển (ô tile). Đất ngoài VN = abroad-land (NE 50m), không tô mask bằng đất. */
                    'fill-color': theme.sea,
                    'fill-opacity': 1,
                    'fill-antialias': true,
                },
            },
            {
                id: 'abroad-land',
                type: 'fill',
                source: 'abroad',
                paint: {
                    'fill-color': theme.landAbroad,
                    'fill-opacity': 1,
                    'fill-antialias': true,
                },
            },
            {
                id: 'vn-land',
                type: 'fill',
                source: 'provinces',
                'source-layer': 'basemap',
                paint: {
                    'fill-color': theme.land,
                    'fill-opacity': 1,
                    'fill-antialias': true,
                },
            },
            {
                id: 'water-inland',
                type: 'fill',
                source: 'clip',
                'source-layer': 'water',
                filter: ['!', ['in', ['get', 'class'], ['literal', ['ocean']]]],
                paint: { 'fill-color': theme.water, 'fill-antialias': true },
            },
            {
                id: 'waterway',
                type: 'line',
                source: 'clip',
                'source-layer': 'waterway',
                paint: { 'line-color': theme.water, 'line-width': 0.8 },
            },
            ...roadPairLayers('-minor', roadMinorFilter, kind, theme, roadScale),
            ...roadPairLayers('', roadMajorFilter, kind, theme, roadScale),
            {
                id: 'building',
                type: 'fill',
                source: 'clip',
                'source-layer': 'building',
                minzoom: 12,
                paint: { 'fill-color': theme.building, 'fill-opacity': 0.7 },
            },
            {
                id: 'vn-line',
                type: 'line',
                source: 'provinces',
                'source-layer': 'basemap',
                paint: {
                    'line-color': theme.outline,
                    'line-width': ['interpolate', ['linear'], ['zoom'], 5, 0.6, 8, 0.9, 12, 1.2],
                    'line-opacity': 0.55,
                },
            },
            {
                id: 'road-label',
                type: 'symbol',
                source: 'clip',
                'source-layer': 'transportation_name',
                minzoom: 11,
                layout: {
                    'text-field': NAME_FIELD,
                    'text-font': ['Noto Sans Regular'],
                    'text-size': 11,
                    'symbol-placement': 'line',
                    'text-max-angle': 30,
                    'symbol-avoid-edges': false,
                    'text-keep-upright': true,
                },
                paint: {
                    'text-color': theme.label,
                    'text-halo-color': theme.halo,
                    'text-halo-width': 1.2,
                },
            },
            {
                id: 'place-city',
                type: 'symbol',
                source: 'clip',
                'source-layer': 'place',
                filter: ['in', ['get', 'class'], ['literal', ['city', 'town']]],
                layout: {
                    'text-field': NAME_FIELD,
                    'text-font': ['Noto Sans Regular'],
                    'text-size': ['match', ['get', 'class'], 'city', 14, 12],
                    'text-padding': 2,
                    'text-optional': true,
                    'symbol-avoid-edges': false,
                },
                paint: {
                    'text-color': theme.label,
                    'text-halo-color': theme.halo,
                    'text-halo-width': 1.6,
                },
            },
            {
                id: 'place-village',
                type: 'symbol',
                source: 'clip',
                'source-layer': 'place',
                minzoom: 10,
                filter: ['in', ['get', 'class'], ['literal', ['village', 'suburb', 'hamlet']]],
                layout: {
                    'text-field': NAME_FIELD,
                    'text-font': ['Noto Sans Regular'],
                    'text-size': 11,
                    'text-optional': true,
                    'symbol-avoid-edges': false,
                },
                paint: {
                    'text-color': theme.label,
                    'text-halo-color': theme.halo,
                    'text-halo-width': 1.1,
                },
            },
            {
                id: 'water-label',
                type: 'symbol',
                source: 'clip',
                'source-layer': 'water_name',
                layout: {
                    'text-field': NAME_FIELD,
                    'text-font': ['Noto Sans Regular'],
                    'text-size': 12,
                    'text-optional': true,
                    'symbol-avoid-edges': false,
                },
                paint: {
                    'text-color': theme.waterLabel,
                    'text-halo-color': theme.sea,
                    'text-halo-width': 1.2,
                },
            },
            {
                id: 'sea-places',
                type: 'symbol',
                source: 'islands',
                minzoom: 0,
                layout: {
                    'text-field': ['get', 'name'],
                    'text-font': ['Noto Sans Regular'],
                    'text-size': [
                        'match',
                        ['get', 'kind'],
                        'sea',
                        15,
                        13,
                    ],
                    'text-letter-spacing': 0.04,
                    'text-max-width': 10,
                    'text-allow-overlap': true,
                    'text-ignore-placement': true,
                    'symbol-avoid-edges': false,
                },
                paint: {
                    'text-color': theme.waterLabel,
                    'text-halo-color': theme.sea,
                    'text-halo-width': 1.8,
                },
            },
        ],
    };
}
const VN_CLIP_FIT_PADDING = [8, 8];
/**
 * Leaflet `setMaxBounds` → `getCenter` đọc `_mapPane._leaflet_pos`.
 * Sau `map.remove()` pane bị `delete` nhưng `_loaded` vẫn true — timeout/resize
 * không clear sẽ ném `Cannot read properties of undefined (reading '_leaflet_pos')`.
 */
function isVnClipMapAlive(map) {
    if (!map)
        return false;
    const el = map.getContainer?.();
    if (!el?.isConnected)
        return false;
    const pane = map.getPane?.('mapPane');
    return Boolean(pane?.isConnected);
}
/**
 * Safe `map.remove()` for unmount. Leaflet 1.9.4 `_animateZoom` arms a 250ms
 * `setTimeout(_onZoomTransitionEnd)` that `remove()` never clears; if the map is
 * removed mid zoom (fitBounds / setView / wheel), that timer calls `_move` on the
 * deleted `_mapPane` → `Cannot read properties of undefined (reading '_leaflet_pos')`.
 * Clearing `_animatingZoom` makes the pending callback return early.
 */
function removeVnClipMap(map) {
    if (!map)
        return;
    const internal = map;
    internal._animatingZoom = false;
    try {
        map.stop?.();
        map.remove();
    }
    catch {
        /* already removed */
    }
}
/**
 * +/- control, keyboard, and mouse wheel all use `VN_CLIP_ZOOM_DELTA`.
 * Leaflet default wheel uses `delta / wheelPxPerZoomLevel` (fractional, ≠ click).
 */
function bindVnClipEqualZoom(map) {
    if (!isVnClipMapAlive(map))
        return;
    const el = map.getContainer?.();
    if (!el || el.dataset.vnZoomStep === '1')
        return;
    el.dataset.vnZoomStep = '1';
    map.scrollWheelZoom?.disable?.();
    let lastAt = 0;
    const onWheel = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const now = Date.now();
        if (now - lastAt < WHEEL_STEP_COOLDOWN_MS)
            return;
        lastAt = now;
        if (!isVnClipMapAlive(map))
            return;
        const step = VN_CLIP_ZOOM_DELTA;
        if (e.deltaY > 0)
            map.zoomOut?.(step);
        else if (e.deltaY < 0)
            map.zoomIn?.(step);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    const onUnload = () => {
        el.removeEventListener('wheel', onWheel);
        delete el.dataset.vnZoomStep;
        map.off?.('unload', onUnload);
    };
    map.on('unload', onUnload);
}
function vnLeafletMapOptions(extra) {
    return {
        zoomControl: true,
        minZoom: VN_CLIP_MIN_ZOOM,
        maxZoom: VN_CLIP_MAX_ZOOM,
        zoom: VN_CLIP_MIN_ZOOM,
        /** Fractional fill-zoom (GAP-MAP-ZOOM-FILL). Interactive step = zoomDelta, not wheelPx. */
        zoomSnap: 0,
        zoomDelta: VN_CLIP_ZOOM_DELTA,
        scrollWheelZoom: false,
        center: [
            (VN_CLIP_MIN_LAT + VN_CLIP_MAX_LAT) / 2,
            (VN_CLIP_MIN_LON + VN_CLIP_MAX_LON) / 2,
        ],
        maxBounds: VN_CLIP_MAX_BOUNDS,
        maxBoundsViscosity: 1,
        worldCopyJump: false,
        ...extra,
    };
}
/** Zoom vừa khít clip VN trong container. Floor SSOT = 5 — không zoom ra thế giới. */
function vnClipFillZoom(map) {
    if (!isVnClipMapAlive(map))
        return VN_CLIP_MIN_ZOOM;
    const size = map.getSize?.();
    if (!size || size.x < 16 || size.y < 16)
        return VN_CLIP_MIN_ZOOM;
    if (typeof map.getBoundsZoom !== 'function')
        return VN_CLIP_MIN_ZOOM;
    const z = map.getBoundsZoom(VN_CLIP_MAX_BOUNDS, false, VN_CLIP_FIT_PADDING);
    if (typeof z !== 'number' || !Number.isFinite(z))
        return VN_CLIP_MIN_ZOOM;
    return Math.max(VN_CLIP_MIN_ZOOM, z);
}
function applyVnClipCamera(map) {
    if (!isVnClipMapAlive(map))
        return;
    try {
        map.setMinZoom?.(VN_CLIP_MIN_ZOOM);
        const fill = vnClipFillZoom(map);
        map.setMinZoom?.(fill);
        map.setMaxZoom?.(VN_CLIP_MAX_ZOOM);
        map.setMaxBounds?.(VN_CLIP_MAX_BOUNDS);
        const cur = map.getZoom?.();
        if (typeof cur === 'number' && cur < fill - 1e-6) {
            map.setZoom?.(fill);
        }
        else if (typeof cur === 'number' && cur > VN_CLIP_MAX_ZOOM + 1e-6) {
            map.setZoom?.(VN_CLIP_MAX_ZOOM);
        }
    }
    catch {
        /* pane gone mid-call (unload / StrictMode) */
    }
}
/**
 * Default / zoom min = toàn bộ clip VN **fill** viewport.
 * Cấm `maxZoom: 5` (letterbox — GAP-MAP-ZOOM-FILL) · cấm auto fit seed/corridor.
 */
function fitVnClipMap(map) {
    if (!isVnClipMapAlive(map))
        return;
    try {
        map.invalidateSize?.({ animate: false });
        applyVnClipCamera(map);
        if (!isVnClipMapAlive(map))
            return;
        const fill = vnClipFillZoom(map);
        map.fitBounds(VN_CLIP_MAX_BOUNDS, {
            padding: VN_CLIP_FIT_PADDING,
            maxZoom: fill,
            animate: false,
        });
    }
    catch {
        /* pane gone mid-call */
    }
}
function paintLeafletSea(map, kind) {
    const el = map?.getContainer?.();
    if (el)
        el.style.background = clipStyleSeaColor(kind);
}
/**
 * Plugin tự set canvas transform + zoom = Leaflet−1.
 * Resize **chỉ** khi container đổi size — cấm zoomend/moveend (scale leftover → pin lệch tim đường).
 */
function resetClipGlCanvas(layer) {
    layer.getMaplibreMap?.()?.resize?.();
}
function bindClipGlMap(layer, kind) {
    const gl = layer.getMaplibreMap?.();
    gl?.setRenderWorldCopies?.(false);
    gl?.on?.('style.load', () => {
        gl.setRenderWorldCopies?.(false);
    });
    paintLeafletSea(layer._map, kind);
}
function syncClipGlSize(map, layer) {
    if (!isVnClipMapAlive(map))
        return;
    resetClipGlCanvas(layer);
    layer.getMaplibreMap?.()?.resize?.();
}
/** Leaflet size + MapLibre canvas — gọi khi dock collapse, zoom, pan (mobile canvas lệch). */
function syncVnClipGl(map, layer) {
    if (!isVnClipMapAlive(map))
        return;
    try {
        map.invalidateSize?.({ animate: false });
    }
    catch {
        return;
    }
    if (layer && typeof layer.getMaplibreMap === 'function') {
        syncClipGlSize(map, layer);
    }
}
function applyClipBasemapStyle(layer, kind) {
    const gl = layer.getMaplibreMap?.();
    gl?.setStyle?.(buildVnClipMapStyle(kind));
    bindClipGlMap(layer, kind);
    const map = layer._map;
    if (!map)
        return;
    window.setTimeout(() => {
        if (!isVnClipMapAlive(map))
            return;
        syncClipGlSize(map, layer);
    }, 0);
}
/**
 * MapLibre vector layer on Leaflet tilePane. Fail closed — no OSM.org fallback.
 * Fit camera trước addTo — GL init đúng tâm VN (plugin zoom = Leaflet − 1).
 */
function attachVnClipBasemap(map, kind = 'default') {
    const Lref = window.L;
    if (typeof Lref.maplibreGL !== 'function') {
        throw new Error('MapLibre clip layer chưa sẵn sàng');
    }
    ensureLinePaneStyles();
    map.attributionControl?.setPrefix?.(false);
    bindVnClipEqualZoom(map);
    paintLeafletSea(map, kind);
    fitVnClipMap(map);
    const layer = Lref.maplibreGL({
        style: buildVnClipMapStyle(kind),
        pane: 'tilePane',
        attribution: CLIP_MAP_ATTRIBUTION,
        renderWorldCopies: false,
        fadeDuration: 0,
        /** Plugin default 0.1. Non-zero + zoom (GL = Leaflet−1) → canvas lệch / map trống (GAP-MAP-PIN-ZOOM). */
        padding: 0,
        interactive: false,
        transformRequest: (url) => {
            if (isForbiddenReleaseTileUrl(url)) {
                return { url: 'data:application/vnd.mapbox-vector-tile,' };
            }
            if (!url.includes('/gis/tiles/') && !url.includes('/gis/fonts/')) {
                return { url };
            }
            const headers = {
                ...gisTileRequestHeaders(),
                ...(0,gisMapRuntime/* gisTileRequestCacheHeaders */.lh)(),
            };
            return Object.keys(headers).length ? { url, headers } : { url };
        },
    });
    layer.addTo(map);
    bindClipGlMap(layer, kind);
    fitVnClipMap(map);
    let disposed = false;
    const timers = [];
    const schedule = (fn, ms) => {
        const id = window.setTimeout(() => {
            if (disposed || !isVnClipMapAlive(map))
                return;
            fn();
        }, ms);
        timers.push(id);
    };
    const syncGl = () => {
        if (disposed || !isVnClipMapAlive(map))
            return;
        syncClipGlSize(map, layer);
    };
    const syncFill = () => {
        if (disposed || !isVnClipMapAlive(map))
            return;
        applyVnClipCamera(map);
        syncGl();
    };
    const onResize = () => syncFill();
    if (isVnClipMapAlive(map)) {
        try {
            map.invalidateSize?.({ animate: false });
        }
        catch {
            /* pane not ready */
        }
        syncFill();
    }
    map.on('resize', onResize);
    const host = map.getContainer?.();
    let roTimer = 0;
    const ro = host && typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            window.clearTimeout(roTimer);
            roTimer = window.setTimeout(syncFill, 50);
        })
        : null;
    if (host && ro)
        ro.observe(host);
    const onUnload = () => {
        disposed = true;
        timers.forEach((id) => window.clearTimeout(id));
        timers.length = 0;
        window.clearTimeout(roTimer);
        ro?.disconnect();
        map.off?.('resize', onResize);
    };
    map.on('unload', onUnload);
    schedule(syncFill, 0);
    schedule(() => {
        fitVnClipMap(map);
        syncGl();
    }, 50);
    schedule(syncFill, 200);
    schedule(syncFill, 600);
    return layer;
}
//# sourceMappingURL=vnClipBasemap.js.map

/***/ },

/***/ 5238
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   QY: () => (/* binding */ withGisTileFetchQuery),
/* harmony export */   lh: () => (/* binding */ gisTileRequestCacheHeaders),
/* harmony export */   rp: () => (/* binding */ gisTileFetchMode)
/* harmony export */ });
/* unused harmony exports gisTileSessionToken, bumpGisTileSession, setGisTileFetchMode, GIS_DETAIL_MIN_ZOOM_DEFAULT, gisDetailMinZoom, setGisDetailMinZoom, clusterDetailTargetZoom */
const LS_KEY = 'rmms.gis.tileFetch';
const QUERY_KEY = 'gisTiles';
let sessionBust = String(Date.now());
function gisTileSessionToken() {
    return sessionBust;
}
function bumpGisTileSession() {
    sessionBust = String(Date.now());
    return sessionBust;
}
function parseMode(raw) {
    const v = (raw || '').trim().toLowerCase();
    if (v === 'real' || v === 'live' || v === '1' || v === 'true')
        return 'real';
    if (v === 'cache' || v === '0' || v === 'false')
        return 'cache';
    return null;
}
function gisTileFetchMode() {
    if (typeof window !== 'undefined') {
        const fromQuery = parseMode(new URLSearchParams(window.location.search).get(QUERY_KEY));
        if (fromQuery)
            return fromQuery;
        try {
            const fromLs = parseMode(window.localStorage.getItem(LS_KEY));
            if (fromLs)
                return fromLs;
        }
        catch {
            /* private mode */
        }
    }
    const fromEnv = parseMode("");
    if (fromEnv)
        return fromEnv;
    return  false ? 0 : 'cache';
}
function setGisTileFetchMode(mode) {
    if (typeof window !== 'undefined') {
        try {
            window.localStorage.setItem(LS_KEY, mode);
        }
        catch {
            /* ignore */
        }
    }
    bumpGisTileSession();
}
/** Append session bust so browser/CDN cannot reuse empty 200 PBF. */
function withGisTileFetchQuery(tileUrl) {
    if (gisTileFetchMode() !== 'real')
        return tileUrl;
    const join = tileUrl.includes('?') ? '&' : '?';
    return `${tileUrl}${join}v=${encodeURIComponent(sessionBust)}`;
}
function gisTileRequestCacheHeaders() {
    if (gisTileFetchMode() !== 'real')
        return {};
    return {
        'Cache-Control': 'no-cache',
        Pragma: 'no-cache',
    };
}
/** Leaflet zoom tối thiểu hiện pin/detail tài sản. Default = 14 (LOD cũ). Clamp 5–16. */
const GIS_DETAIL_MIN_ZOOM_DEFAULT = 14;
const DETAIL_ZOOM_LS = 'rmms.gis.detailMinZoom';
const DETAIL_ZOOM_QUERY = 'gisDetailZoom';
const DETAIL_ZOOM_MIN = 5;
const DETAIL_ZOOM_MAX = 16;
function parseZoom(raw) {
    if (raw == null || String(raw).trim() === '')
        return null;
    const n = Number(String(raw).trim());
    if (!Number.isFinite(n))
        return null;
    const z = Math.round(n);
    if (z < DETAIL_ZOOM_MIN || z > DETAIL_ZOOM_MAX)
        return null;
    return z;
}
/** z ≥ giá trị này → LOD detail (pin từng TS). Query → localStorage → env → 14. */
function gisDetailMinZoom() {
    if (typeof window !== 'undefined') {
        const fromQuery = parseZoom(new URLSearchParams(window.location.search).get(DETAIL_ZOOM_QUERY));
        if (fromQuery != null)
            return fromQuery;
        try {
            const fromLs = parseZoom(window.localStorage.getItem(DETAIL_ZOOM_LS));
            if (fromLs != null)
                return fromLs;
        }
        catch {
            /* private mode */
        }
    }
    const fromEnv = parseZoom("");
    if (fromEnv != null)
        return fromEnv;
    return GIS_DETAIL_MIN_ZOOM_DEFAULT;
}
function setGisDetailMinZoom(zoom) {
    const z = parseZoom(String(zoom));
    if (z == null || typeof window === 'undefined')
        return;
    try {
        window.localStorage.setItem(DETAIL_ZOOM_LS, String(z));
    }
    catch {
        /* ignore */
    }
}
/** Click cụm: zoom tới min detail, không vượt maxZoom bản đồ. */
function clusterDetailTargetZoom(maxZoom, minZoom = DETAIL_ZOOM_MIN) {
    const cap = Number.isFinite(maxZoom) && maxZoom > 0 ? maxZoom : DETAIL_ZOOM_MAX;
    const floor = Number.isFinite(minZoom) && minZoom > 0 ? minZoom : DETAIL_ZOOM_MIN;
    return Math.min(cap, Math.max(floor, gisDetailMinZoom()));
}
//# sourceMappingURL=gisMapRuntime.js.map

/***/ },

/***/ 9389
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.host___inaim {
  position: absolute;
  inset: 0;
  z-index: 80;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(0, 0, 0, 0.55);
}

.card___dAWcF {
  position: relative;
  width: 100%;
  max-width: 400px;
  aspect-ratio: 1 / 1;
  max-height: 70%;
  border-radius: 16px;
  overflow: hidden;
  background: #d4e4ef;
}

.map___bQW0T {
  width: 100%;
  height: 100%;
}

.close___Q0reN {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 1000;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 22px;
  background: #fff;
  color: #1c1c1e;
  font-size: 24px;
  line-height: 44px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
  cursor: pointer;
}
`, "",{"version":3,"sources":["webpack://./node_modules/@linm-soft-org/linm-web-map-components/dist/map/MapSpotCard.module.css"],"names":[],"mappings":"AAAA;EACE,kBAAkB;EAClB,QAAQ;EACR,WAAW;EACX,aAAa;EACb,mBAAmB;EACnB,uBAAuB;EACvB,aAAa;EACb,+BAA+B;AACjC;;AAEA;EACE,kBAAkB;EAClB,WAAW;EACX,gBAAgB;EAChB,mBAAmB;EACnB,eAAe;EACf,mBAAmB;EACnB,gBAAgB;EAChB,mBAAmB;AACrB;;AAEA;EACE,WAAW;EACX,YAAY;AACd;;AAEA;EACE,kBAAkB;EAClB,QAAQ;EACR,UAAU;EACV,aAAa;EACb,WAAW;EACX,YAAY;EACZ,UAAU;EACV,SAAS;EACT,mBAAmB;EACnB,gBAAgB;EAChB,cAAc;EACd,eAAe;EACf,iBAAiB;EACjB,wCAAwC;EACxC,eAAe;AACjB","sourcesContent":[".host {\n  position: absolute;\n  inset: 0;\n  z-index: 80;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 16px;\n  background: rgba(0, 0, 0, 0.55);\n}\n\n.card {\n  position: relative;\n  width: 100%;\n  max-width: 400px;\n  aspect-ratio: 1 / 1;\n  max-height: 70%;\n  border-radius: 16px;\n  overflow: hidden;\n  background: #d4e4ef;\n}\n\n.map {\n  width: 100%;\n  height: 100%;\n}\n\n.close {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  z-index: 1000;\n  width: 44px;\n  height: 44px;\n  padding: 0;\n  border: 0;\n  border-radius: 22px;\n  background: #fff;\n  color: #1c1c1e;\n  font-size: 24px;\n  line-height: 44px;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);\n  cursor: pointer;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"host": `host___inaim`,
	"card": `card___dAWcF`,
	"map": `map___bQW0T`,
	"close": `close___Q0reN`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ },

/***/ 604
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.bar___DcxaV {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 10px;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.12);
  font: 12px/1.3 system-ui, sans-serif;
  color: #0f172a;
  min-width: 0;
}

.row___kZzCi {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex-wrap: wrap;
}

.play___eLDYu {
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 0;
  background: #0c84c0;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.icon___g3qx5 {
  flex: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid #cbd5e1;
  background: #fff;
  color: #334155;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.play___eLDYu:disabled,
.icon___g3qx5:disabled,
.chip___vce3B:disabled {
  opacity: 0.45;
  cursor: default;
}

.seek___FtvcV {
  flex: 1 1 120px;
  min-width: 80px;
  accent-color: #0c84c0;
  margin: 0;
}

.chips___OG3aY {
  display: inline-flex;
  gap: 4px;
}

.chip___vce3B {
  border: 1px solid #cbd5e1;
  background: #fff;
  color: #334155;
  border-radius: 999px;
  padding: 3px 9px;
  font: inherit;
  cursor: pointer;
}

.chipOn___xGoQO {
  background: #0c84c0;
  border-color: #0c84c0;
  color: #fff;
}

.status___Oy4rM {
  margin-left: auto;
  color: #475569;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}
`, "",{"version":3,"sources":["webpack://./node_modules/@linm-soft-org/linm-web-map-components/dist/map/TrackReplayBar.module.css"],"names":[],"mappings":"AAAA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;EACR,iBAAiB;EACjB,gBAAgB;EAChB,yBAAyB;EACzB,mBAAmB;EACnB,4CAA4C;EAC5C,oCAAoC;EACpC,cAAc;EACd,YAAY;AACd;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,QAAQ;EACR,YAAY;EACZ,eAAe;AACjB;;AAEA;EACE,UAAU;EACV,WAAW;EACX,YAAY;EACZ,kBAAkB;EAClB,SAAS;EACT,mBAAmB;EACnB,WAAW;EACX,oBAAoB;EACpB,mBAAmB;EACnB,uBAAuB;EACvB,eAAe;AACjB;;AAEA;EACE,UAAU;EACV,WAAW;EACX,YAAY;EACZ,kBAAkB;EAClB,yBAAyB;EACzB,gBAAgB;EAChB,cAAc;EACd,oBAAoB;EACpB,mBAAmB;EACnB,uBAAuB;EACvB,eAAe;AACjB;;AAEA;;;EAGE,aAAa;EACb,eAAe;AACjB;;AAEA;EACE,eAAe;EACf,eAAe;EACf,qBAAqB;EACrB,SAAS;AACX;;AAEA;EACE,oBAAoB;EACpB,QAAQ;AACV;;AAEA;EACE,yBAAyB;EACzB,gBAAgB;EAChB,cAAc;EACd,oBAAoB;EACpB,gBAAgB;EAChB,aAAa;EACb,eAAe;AACjB;;AAEA;EACE,mBAAmB;EACnB,qBAAqB;EACrB,WAAW;AACb;;AAEA;EACE,iBAAiB;EACjB,cAAc;EACd,mBAAmB;EACnB,gBAAgB;EAChB,uBAAuB;EACvB,YAAY;AACd","sourcesContent":[".bar {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 8px 10px;\n  background: #fff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.12);\n  font: 12px/1.3 system-ui, sans-serif;\n  color: #0f172a;\n  min-width: 0;\n}\n\n.row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  flex-wrap: wrap;\n}\n\n.play {\n  flex: none;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  border: 0;\n  background: #0c84c0;\n  color: #fff;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n\n.icon {\n  flex: none;\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  border: 1px solid #cbd5e1;\n  background: #fff;\n  color: #334155;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n\n.play:disabled,\n.icon:disabled,\n.chip:disabled {\n  opacity: 0.45;\n  cursor: default;\n}\n\n.seek {\n  flex: 1 1 120px;\n  min-width: 80px;\n  accent-color: #0c84c0;\n  margin: 0;\n}\n\n.chips {\n  display: inline-flex;\n  gap: 4px;\n}\n\n.chip {\n  border: 1px solid #cbd5e1;\n  background: #fff;\n  color: #334155;\n  border-radius: 999px;\n  padding: 3px 9px;\n  font: inherit;\n  cursor: pointer;\n}\n\n.chipOn {\n  background: #0c84c0;\n  border-color: #0c84c0;\n  color: #fff;\n}\n\n.status {\n  margin-left: auto;\n  color: #475569;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  min-width: 0;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"bar": `bar___DcxaV`,
	"row": `row___kZzCi`,
	"play": `play___eLDYu`,
	"icon": `icon___g3qx5`,
	"chip": `chip___vce3B`,
	"seek": `seek___FtvcV`,
	"chips": `chips___OG3aY`,
	"chipOn": `chipOn___xGoQO`,
	"status": `status___Oy4rM`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ },

/***/ 6821
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.root___AIocy {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;
  /* Leaflet panes sit at z-index 400–700. Keep that stack inside this layer
     so sibling chips and cards stay visible on top of the map. */
  z-index: 0;
  isolation: isolate;
}

.canvas___KrZcu {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.slot___zCFQU {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}

.slot___zCFQU > * {
  pointer-events: auto;
}

.canvas___KrZcu.leaflet-container {
  width: 100%;
  height: 100%;
  background: #aad3df;
  font-family: inherit;
}
`, "",{"version":3,"sources":["webpack://./node_modules/@linm-soft-org/linm-web-map-components/dist/map/VnClipMap.module.css"],"names":[],"mappings":"AAAA;EACE,kBAAkB;EAClB,WAAW;EACX,YAAY;EACZ,aAAa;EACb;iEAC+D;EAC/D,UAAU;EACV,kBAAkB;AACpB;;AAEA;EACE,kBAAkB;EAClB,QAAQ;EACR,WAAW;EACX,YAAY;EACZ,UAAU;AACZ;;AAEA;EACE,kBAAkB;EAClB,QAAQ;EACR,UAAU;EACV,oBAAoB;AACtB;;AAEA;EACE,oBAAoB;AACtB;;AAEA;EACE,WAAW;EACX,YAAY;EACZ,mBAAmB;EACnB,oBAAoB;AACtB","sourcesContent":[".root {\n  position: relative;\n  width: 100%;\n  height: 100%;\n  min-height: 0;\n  /* Leaflet panes sit at z-index 400–700. Keep that stack inside this layer\n     so sibling chips and cards stay visible on top of the map. */\n  z-index: 0;\n  isolation: isolate;\n}\n\n.canvas {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  z-index: 0;\n}\n\n.slot {\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n  pointer-events: none;\n}\n\n.slot > * {\n  pointer-events: auto;\n}\n\n.canvas:global(.leaflet-container) {\n  width: 100%;\n  height: 100%;\n  background: #aad3df;\n  font-family: inherit;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"root": `root___AIocy`,
	"canvas": `canvas___KrZcu`,
	"slot": `slot___zCFQU`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ }

}]);
//# sourceMappingURL=181.1c3366c6.linm-rmms-ai-vision.js.map