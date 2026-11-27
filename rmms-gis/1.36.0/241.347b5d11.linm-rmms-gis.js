"use strict";
(self["webpackChunkrmms_gis"] = self["webpackChunkrmms_gis"] || []).push([[241],{

/***/ 8857
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Kx: () => (/* binding */ gisDetailMinZoom),
/* harmony export */   QA: () => (/* binding */ clusterDetailTargetZoom),
/* harmony export */   Zv: () => (/* binding */ setGisTileFetchMode),
/* harmony export */   rp: () => (/* binding */ gisTileFetchMode)
/* harmony export */ });
/* unused harmony exports gisTileSessionToken, bumpGisTileSession, withGisTileFetchQuery, gisTileRequestCacheHeaders, GIS_DETAIL_MIN_ZOOM_DEFAULT, setGisDetailMinZoom */
/**
 * Tile fetch mode — MFE SSOT (không đọc Map.Api `/cache`).
 * `real` / Live: bỏ HTTP cache ô PBF rỗng (zoom không request).
 * `cache`: cho phép max-age (prod).
 *
 * Ưu tiên: `?gisTiles=` → localStorage → `VITE_GIS_TILE_FETCH` → DEV=real / prod=cache.
 */

var LS_KEY = 'rmms.gis.tileFetch';
var QUERY_KEY = 'gisTiles';
var sessionBust = String(Date.now());
function gisTileSessionToken() {
  return sessionBust;
}
function bumpGisTileSession() {
  sessionBust = String(Date.now());
  return sessionBust;
}
function parseMode(raw) {
  var v = (raw || '').trim().toLowerCase();
  if (v === 'real' || v === 'live' || v === '1' || v === 'true') return 'real';
  if (v === 'cache' || v === '0' || v === 'false') return 'cache';
  return null;
}
function gisTileFetchMode() {
  if (typeof window !== 'undefined') {
    var fromQuery = parseMode(new URLSearchParams(window.location.search).get(QUERY_KEY));
    if (fromQuery) return fromQuery;
    try {
      var fromLs = parseMode(window.localStorage.getItem(LS_KEY));
      if (fromLs) return fromLs;
    } catch (_unused) {
      /* private mode */
    }
  }
  var fromEnv = parseMode("");
  if (fromEnv) return fromEnv;
  return  false ? 0 : 'cache';
}
function setGisTileFetchMode(mode) {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LS_KEY, mode);
    } catch (_unused2) {
      /* ignore */
    }
  }
  bumpGisTileSession();
}

/** Append session bust so browser/CDN cannot reuse empty 200 PBF. */
function withGisTileFetchQuery(tileUrl) {
  if (gisTileFetchMode() !== 'real') return tileUrl;
  var join = tileUrl.includes('?') ? '&' : '?';
  return "".concat(tileUrl).concat(join, "v=").concat(encodeURIComponent(sessionBust));
}
function gisTileRequestCacheHeaders() {
  if (gisTileFetchMode() !== 'real') return {};
  return {
    'Cache-Control': 'no-cache',
    Pragma: 'no-cache'
  };
}

/** Leaflet zoom tối thiểu hiện pin/detail tài sản. Default = 14 (LOD cũ). Clamp 5–16. */
var GIS_DETAIL_MIN_ZOOM_DEFAULT = 14;
var DETAIL_ZOOM_LS = 'rmms.gis.detailMinZoom';
var DETAIL_ZOOM_QUERY = 'gisDetailZoom';
var DETAIL_ZOOM_MIN = 5;
var DETAIL_ZOOM_MAX = 16;
function parseZoom(raw) {
  if (raw == null || String(raw).trim() === '') return null;
  var n = Number(String(raw).trim());
  if (!Number.isFinite(n)) return null;
  var z = Math.round(n);
  if (z < DETAIL_ZOOM_MIN || z > DETAIL_ZOOM_MAX) return null;
  return z;
}

/** z ≥ giá trị này → LOD detail (pin từng TS). Query → localStorage → env → 14. */
function gisDetailMinZoom() {
  if (typeof window !== 'undefined') {
    var fromQuery = parseZoom(new URLSearchParams(window.location.search).get(DETAIL_ZOOM_QUERY));
    if (fromQuery != null) return fromQuery;
    try {
      var fromLs = parseZoom(window.localStorage.getItem(DETAIL_ZOOM_LS));
      if (fromLs != null) return fromLs;
    } catch (_unused3) {
      /* private mode */
    }
  }
  var fromEnv = parseZoom("");
  if (fromEnv != null) return fromEnv;
  return GIS_DETAIL_MIN_ZOOM_DEFAULT;
}
function setGisDetailMinZoom(zoom) {
  var z = parseZoom(String(zoom));
  if (z == null || typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DETAIL_ZOOM_LS, String(z));
  } catch (_unused4) {
    /* ignore */
  }
}

/** Click cụm: zoom tới min detail, không vượt maxZoom bản đồ. */
function clusterDetailTargetZoom(maxZoom) {
  var minZoom = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : DETAIL_ZOOM_MIN;
  var cap = Number.isFinite(maxZoom) && maxZoom > 0 ? maxZoom : DETAIL_ZOOM_MAX;
  var floor = Number.isFinite(minZoom) && minZoom > 0 ? minZoom : DETAIL_ZOOM_MIN;
  return Math.min(cap, Math.max(floor, gisDetailMinZoom()));
}

/***/ },

/***/ 8522
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  K: () => (/* binding */ resetLeafletContainer),
  j: () => (/* binding */ useLeaflet)
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js
var asyncToGenerator = __webpack_require__(467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js + 3 modules
var slicedToArray = __webpack_require__(296);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/regenerator/index.js
var regenerator = __webpack_require__(4756);
var regenerator_default = /*#__PURE__*/__webpack_require__.n(regenerator);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(4726);
;// ./src/demo/loadMapLibreCdn.ts


var MAPLIBRE_CSS = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css';
var MAPLIBRE_JS = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js';
var MAPLIBRE_LEAFLET_JS = 'https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.0.22/leaflet-maplibre-gl.js';
function loadStylesheet(href, id) {
  return new Promise(function (resolve, reject) {
    var existing = document.getElementById(id);
    if (existing) {
      resolve();
      return;
    }
    var link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = function () {
      return resolve();
    };
    link.onerror = function () {
      return reject(new Error("Failed to load CSS: ".concat(href)));
    };
    document.head.appendChild(link);
  });
}
function loadScript(src, id) {
  return new Promise(function (resolve, reject) {
    var existing = document.getElementById(id);
    if (existing) {
      if (existing.dataset.ready === '1') {
        resolve();
        return;
      }
      existing.addEventListener('load', function () {
        return resolve();
      }, {
        once: true
      });
      existing.addEventListener('error', function () {
        return reject(new Error("Failed to load script: ".concat(src)));
      }, {
        once: true
      });
      return;
    }
    var script = document.createElement('script');
    script.id = id;
    script.src = src;
    script.async = false;
    script.crossOrigin = 'anonymous';
    script.onload = function () {
      script.dataset.ready = '1';
      resolve();
    };
    script.onerror = function () {
      return reject(new Error("Failed to load script: ".concat(src)));
    };
    document.body.appendChild(script);
  });
}
function waitFor(check, label) {
  var timeoutMs = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 15000;
  return new Promise(function (resolve, reject) {
    if (check()) {
      resolve();
      return;
    }
    var t0 = Date.now();
    var id = window.setInterval(function () {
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
var mapLibreChain = null;

/** Leaflet must already be on `window.L`. */
function ensureMapLibreLeaflet() {
  return _ensureMapLibreLeaflet.apply(this, arguments);
}
function _ensureMapLibreLeaflet() {
  _ensureMapLibreLeaflet = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2() {
    return regenerator_default().wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          if (!mapLibreChain) {
            mapLibreChain = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
              var _window$maplibregl, _window$L;
              return regenerator_default().wrap(function (_context) {
                while (1) switch (_context.prev = _context.next) {
                  case 0:
                    _context.next = 1;
                    return loadStylesheet(MAPLIBRE_CSS, 'maplibre-gl-css-cdn');
                  case 1:
                    if (!(typeof ((_window$maplibregl = window.maplibregl) === null || _window$maplibregl === void 0 ? void 0 : _window$maplibregl.Map) !== 'function')) {
                      _context.next = 2;
                      break;
                    }
                    _context.next = 2;
                    return loadScript(MAPLIBRE_JS, 'maplibre-gl-js-cdn');
                  case 2:
                    _context.next = 3;
                    return waitFor(function () {
                      var _window$maplibregl2;
                      return typeof ((_window$maplibregl2 = window.maplibregl) === null || _window$maplibregl2 === void 0 ? void 0 : _window$maplibregl2.Map) === 'function';
                    }, 'MapLibre GL failed to initialize');
                  case 3:
                    if (!(typeof ((_window$L = window.L) === null || _window$L === void 0 ? void 0 : _window$L.maplibreGL) !== 'function')) {
                      _context.next = 4;
                      break;
                    }
                    _context.next = 4;
                    return loadScript(MAPLIBRE_LEAFLET_JS, 'maplibre-gl-leaflet-js-cdn');
                  case 4:
                    _context.next = 5;
                    return waitFor(function () {
                      var _window$L2;
                      return typeof ((_window$L2 = window.L) === null || _window$L2 === void 0 ? void 0 : _window$L2.maplibreGL) === 'function';
                    }, 'maplibre-gl-leaflet failed to initialize');
                  case 5:
                  case "end":
                    return _context.stop();
                }
              }, _callee);
            }))().catch(function (err) {
              mapLibreChain = null;
              throw err;
            });
          }
          _context2.next = 1;
          return mapLibreChain;
        case 1:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  }));
  return _ensureMapLibreLeaflet.apply(this, arguments);
}
;// ./src/demo/loadLeafletCdn.ts
/* unused harmony import specifier */ var _asyncToGenerator;
/* unused harmony import specifier */ var _regeneratorRuntime;



var LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
var LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
var DRAW_CSS = 'https://unpkg.com/leaflet-draw@1.0.4/dist/leaflet.draw.css';
var DRAW_JS = 'https://unpkg.com/leaflet-draw@1.0.4/dist/leaflet.draw.js';
function loadLeafletCdn_loadStylesheet(href, id) {
  return new Promise(function (resolve, reject) {
    var existing = document.getElementById(id);
    if (existing) {
      resolve();
      return;
    }
    var link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = function () {
      return resolve();
    };
    link.onerror = function () {
      return reject(new Error("Failed to load CSS: ".concat(href)));
    };
    document.head.appendChild(link);
  });
}
function loadLeafletCdn_loadScript(src, id) {
  return new Promise(function (resolve, reject) {
    var existing = document.getElementById(id);
    if (existing) {
      if (existing.dataset.ready === '1') {
        resolve();
        return;
      }
      existing.addEventListener('load', function () {
        return resolve();
      }, {
        once: true
      });
      existing.addEventListener('error', function () {
        return reject(new Error("Failed to load script: ".concat(src)));
      }, {
        once: true
      });
      return;
    }
    var script = document.createElement('script');
    script.id = id;
    script.src = src;
    script.async = false;
    script.crossOrigin = 'anonymous';
    script.onload = function () {
      script.dataset.ready = '1';
      resolve();
    };
    script.onerror = function () {
      return reject(new Error("Failed to load script: ".concat(src)));
    };
    document.body.appendChild(script);
  });
}
function loadLeafletCdn_waitFor(check, label) {
  var timeoutMs = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 15000;
  return new Promise(function (resolve, reject) {
    if (check()) {
      resolve();
      return;
    }
    var t0 = Date.now();
    var id = window.setInterval(function () {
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
var leafletChain = null;
var drawChain = null;
function ensureLeafletCore() {
  return _ensureLeafletCore.apply(this, arguments);
}
function _ensureLeafletCore() {
  _ensureLeafletCore = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2() {
    return regenerator_default().wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          if (!leafletChain) {
            leafletChain = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
              var _window$L;
              return regenerator_default().wrap(function (_context) {
                while (1) switch (_context.prev = _context.next) {
                  case 0:
                    _context.next = 1;
                    return loadLeafletCdn_loadStylesheet(LEAFLET_CSS, 'leaflet-css-cdn');
                  case 1:
                    if (!(typeof ((_window$L = window.L) === null || _window$L === void 0 ? void 0 : _window$L.map) !== 'function')) {
                      _context.next = 2;
                      break;
                    }
                    _context.next = 2;
                    return loadLeafletCdn_loadScript(LEAFLET_JS, 'leaflet-js-cdn');
                  case 2:
                    _context.next = 3;
                    return loadLeafletCdn_waitFor(function () {
                      var _window$L2;
                      return typeof ((_window$L2 = window.L) === null || _window$L2 === void 0 ? void 0 : _window$L2.map) === 'function';
                    }, 'Leaflet failed to initialize');
                  case 3:
                    _context.next = 4;
                    return ensureMapLibreLeaflet();
                  case 4:
                  case "end":
                    return _context.stop();
                }
              }, _callee);
            }))().catch(function (err) {
              leafletChain = null;
              throw err;
            });
          }
          _context2.next = 1;
          return leafletChain;
        case 1:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  }));
  return _ensureLeafletCore.apply(this, arguments);
}
function ensureLeafletDraw() {
  return _ensureLeafletDraw.apply(this, arguments);
}
function _ensureLeafletDraw() {
  _ensureLeafletDraw = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime.mark(function _callee4() {
    return _regeneratorRuntime.wrap(function (_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          if (!drawChain) {
            drawChain = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime.mark(function _callee3() {
              var _window$L3, _document$getElementB;
              return _regeneratorRuntime.wrap(function (_context3) {
                while (1) switch (_context3.prev = _context3.next) {
                  case 0:
                    _context3.next = 1;
                    return loadLeafletCdn_loadStylesheet(DRAW_CSS, 'leaflet-draw-css-cdn');
                  case 1:
                    _context3.next = 2;
                    return ensureLeafletCore();
                  case 2:
                    if (!((_window$L3 = window.L) !== null && _window$L3 !== void 0 && (_window$L3 = _window$L3.Control) !== null && _window$L3 !== void 0 && _window$L3.Draw)) {
                      _context3.next = 3;
                      break;
                    }
                    return _context3.abrupt("return");
                  case 3:
                    (_document$getElementB = document.getElementById('leaflet-draw-js-cdn')) === null || _document$getElementB === void 0 || _document$getElementB.remove();
                    _context3.next = 4;
                    return loadLeafletCdn_loadScript(DRAW_JS, 'leaflet-draw-js-cdn');
                  case 4:
                    _context3.next = 5;
                    return loadLeafletCdn_waitFor(function () {
                      var _window$L4;
                      return Boolean((_window$L4 = window.L) === null || _window$L4 === void 0 || (_window$L4 = _window$L4.Control) === null || _window$L4 === void 0 ? void 0 : _window$L4.Draw);
                    }, 'Leaflet.Draw failed to initialize');
                  case 5:
                  case "end":
                    return _context3.stop();
                }
              }, _callee3);
            }))().catch(function (err) {
              drawChain = null;
              throw err;
            });
          }
          _context4.next = 1;
          return drawChain;
        case 1:
        case "end":
          return _context4.stop();
      }
    }, _callee4);
  }));
  return _ensureLeafletDraw.apply(this, arguments);
}
;// ./src/demo/useLeaflet.ts






/** HMR / StrictMode: div còn `_leaflet_id` → `L.map` ném "Map container is already initialized". */
function resetLeafletContainer(el) {
  if (!el) return;
  var marked = el;
  if (!marked._leaflet_id) return;
  delete marked._leaflet_id;
  el.replaceChildren();
  el.className = el.className.split(/\s+/).filter(function (c) {
    return c && !c.startsWith('leaflet');
  }).join(' ');
}

/** Leaflet core only (no Draw) — Kind F monitor map. */
function useLeaflet() {
  var _useState = (0,external_react_.useState)(false),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    ready = _useState2[0],
    setReady = _useState2[1];
  var _useState3 = (0,external_react_.useState)(null),
    _useState4 = (0,slicedToArray/* default */.A)(_useState3, 2),
    error = _useState4[0],
    setError = _useState4[1];
  (0,external_react_.useEffect)(function () {
    var cancelled = false;
    var load = /*#__PURE__*/function () {
      var _ref = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
        var _t;
        return regenerator_default().wrap(function (_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _context.prev = 0;
              _context.next = 1;
              return ensureLeafletCore();
            case 1:
              if (!cancelled) setReady(true);
              _context.next = 3;
              break;
            case 2:
              _context.prev = 2;
              _t = _context["catch"](0);
              if (!cancelled) {
                setError(_t instanceof Error ? _t.message : 'Failed to load Leaflet');
              }
            case 3:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [[0, 2]]);
      }));
      return function load() {
        return _ref.apply(this, arguments);
      };
    }();
    void load();
    return function () {
      cancelled = true;
    };
  }, []);
  return {
    ready: ready,
    error: error
  };
}

/***/ },

/***/ 567
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  d: () => (/* binding */ GisInspectImageGallery)
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js
var asyncToGenerator = __webpack_require__(467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js + 3 modules
var slicedToArray = __webpack_require__(296);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/regenerator/index.js
var regenerator = __webpack_require__(4756);
var regenerator_default = /*#__PURE__*/__webpack_require__.n(regenerator);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(4726);
// EXTERNAL MODULE: ./src/services/api.ts
var api = __webpack_require__(8724);
;// ./src/services/files/endpoint.ts



/** FileService.Bff via VITE_API_URL → web-bff/api/v1/files — cấm invent FilesController. */
var PREFIX = '/files';
var filesEndpoint = {
  getObject: function () {
    var _getObject = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(attachmentId) {
      return regenerator_default().wrap(function (_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            return _context.abrupt("return", api/* apiClient */.u.getBlob("".concat(PREFIX, "/").concat(encodeURIComponent(attachmentId), "/object")));
          case 1:
          case "end":
            return _context.stop();
        }
      }, _callee);
    }));
    function getObject(_x) {
      return _getObject.apply(this, arguments);
    }
    return getObject;
  }(),
  /** Share/download only — cấm dùng làm <img src> (FILE-ATT-09). */
  getUrl: function () {
    var _getUrl = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2(attachmentId) {
      var res;
      return regenerator_default().wrap(function (_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            _context2.next = 1;
            return api/* apiClient */.u.get("".concat(PREFIX, "/").concat(encodeURIComponent(attachmentId), "/url"));
          case 1:
            res = _context2.sent;
            return _context2.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context2.stop();
        }
      }, _callee2);
    }));
    function getUrl(_x2) {
      return _getUrl.apply(this, arguments);
    }
    return getUrl;
  }()
};
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(4848);
;// ./src/shared/map/GisInspectImageGallery.tsx






/** Read-only ImageGallery — getObject blob preview (FILE-ATT-09). */
var GisInspectImageGallery = function GisInspectImageGallery(_ref) {
  var fileIds = _ref.fileIds,
    emptyText = _ref.emptyText,
    onError = _ref.onError;
  var _React$useState = external_react_["default"].useState([]),
    _React$useState2 = (0,slicedToArray/* default */.A)(_React$useState, 2),
    slots = _React$useState2[0],
    setSlots = _React$useState2[1];
  var urlsRef = external_react_["default"].useRef([]);
  external_react_["default"].useEffect(function () {
    var cancelled = false;
    urlsRef.current.forEach(function (u) {
      return URL.revokeObjectURL(u);
    });
    urlsRef.current = [];
    var ids = (fileIds || []).map(function (x) {
      return String(x || '').trim();
    }).filter(Boolean);
    if (!ids.length) {
      setSlots([]);
      return function () {
        cancelled = true;
      };
    }
    setSlots(ids.map(function (id) {
      return {
        id: id,
        status: 'loading'
      };
    }));
    void Promise.all(ids.map(/*#__PURE__*/function () {
      var _ref2 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(id) {
        var blob, url, message, _t;
        return regenerator_default().wrap(function (_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _context.prev = 0;
              _context.next = 1;
              return filesEndpoint.getObject(id);
            case 1:
              blob = _context.sent;
              if (!cancelled) {
                _context.next = 2;
                break;
              }
              return _context.abrupt("return", {
                id: id,
                status: 'error',
                message: 'cancelled'
              });
            case 2:
              url = URL.createObjectURL(blob);
              urlsRef.current.push(url);
              return _context.abrupt("return", {
                id: id,
                status: 'ready',
                url: url
              });
            case 3:
              _context.prev = 3;
              _t = _context["catch"](0);
              message = _t instanceof Error ? _t.message : 'Không tải được ảnh';
              onError === null || onError === void 0 || onError(message);
              return _context.abrupt("return", {
                id: id,
                status: 'error',
                message: message
              });
            case 4:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [[0, 3]]);
      }));
      return function (_x) {
        return _ref2.apply(this, arguments);
      };
    }())).then(function (next) {
      if (!cancelled) setSlots(next);
    });
    return function () {
      cancelled = true;
      urlsRef.current.forEach(function (u) {
        return URL.revokeObjectURL(u);
      });
      urlsRef.current = [];
    };
  }, [fileIds.join('|'), onError]);
  if (!(fileIds !== null && fileIds !== void 0 && fileIds.length)) {
    return /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
      className: "rmms-inspect__gallery-empty",
      children: emptyText
    });
  }
  return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    className: "rmms-inspect__gallery",
    "data-testid": "gis-inspect-gallery",
    children: slots.map(function (s) {
      return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-inspect__gallery-item",
        children: [s.status === 'loading' ? /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-inspect__gallery-skel",
          "aria-busy": true
        }) : null, s.status === 'ready' ? /*#__PURE__*/(0,jsx_runtime.jsx)("img", {
          src: s.url,
          alt: "",
          className: "rmms-inspect__gallery-img"
        }) : null, s.status === 'error' ? /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-inspect__gallery-err",
          title: s.message,
          children: "L\u1ED7i \u1EA3nh"
        }) : null]
      }, s.id);
    })
  });
};

/***/ },

/***/ 5153
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   U: () => (/* binding */ ensureGisMapPageFill)
/* harmony export */ });
/** ErpAppLayout `.content` scrolls + pads — GIS map must fill remaining viewport. */

var STYLE_ID = 'rmms-gis-map-page-fill';
var CSS = "\n:has(> [data-gis-map-page]) {\n  padding: 0 !important;\n  overflow: hidden !important;\n  display: flex !important;\n  flex-direction: column !important;\n  min-height: 0 !important;\n  height: 100% !important;\n  flex: 1 1 auto !important;\n}\n[data-gis-map-page] {\n  flex: 1 1 auto;\n  min-height: 0;\n  height: 100%;\n  overflow: hidden;\n}\n";
function ensureGisMapPageFill() {
  if (typeof document === 'undefined') return;
  var el = document.getElementById(STYLE_ID);
  if (!el) {
    el = document.createElement('style');
    el.id = STYLE_ID;
    document.head.appendChild(el);
  }
  el.textContent = CSS;
}

/***/ },

/***/ 645
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  sB: () => (/* reexport */ mapAssetIcons/* ASSET_DISPLAY_MARKER_OPTS */.sB),
  oZ: () => (/* reexport */ GisAssetInspectPanel),
  vm: () => (/* reexport */ GisMapSideTabs),
  EC: () => (/* reexport */ GisPatrolInspectPanel),
  Sl: () => (/* reexport */ GisTileFetchToggle),
  tZ: () => (/* reexport */ LINE_PANES),
  nv: () => (/* reexport */ MapViewToggleIcon),
  fz: () => (/* reexport */ clip/* VN_CLIP_MAX_ZOOM */.fz),
  DA: () => (/* reexport */ clip/* VN_CLIP_MIN_ZOOM */.DA),
  tD: () => (/* reexport */ dist/* VnClipBasemapChips */.tD),
  HB: () => (/* reexport */ addCheckInMarker),
  Vl: () => (/* reexport */ clip/* applyClipBasemapStyle */.Vl),
  yk: () => (/* reexport */ asFileServiceGuids),
  fj: () => (/* reexport */ mapAssetIcons/* assetCodeForType */.fj),
  Hg: () => (/* reexport */ mapAssetIcons/* assetIconHtml */.Hg),
  MA: () => (/* reexport */ mapAssetIcons/* assetMeta */.MA),
  l9: () => (/* reexport */ clip/* attachVnClipBasemap */.l9),
  yI: () => (/* reexport */ mapAssetIcons/* bindAssetPopup */.yI),
  Sr: () => (/* reexport */ mapAssetIcons/* buildMapPopupHtml */.Sr),
  S7: () => (/* reexport */ clip/* cartoRoutePairStyle */.S7),
  tx: () => (/* reexport */ checkInKindOf),
  $J: () => (/* reexport */ checkInStatusLabel),
  Qh: () => (/* reexport */ osrmCenterline/* concatPathSegments */.Qh),
  tu: () => (/* reexport */ mapAssetIcons/* createAssetLeafletIcon */.tu),
  lV: () => (/* reexport */ mapAssetIcons/* createClusterLeafletIcon */.lV),
  sW: () => (/* reexport */ mapAssetIcons/* ensureAssetIconStyles */.sW),
  u_: () => (/* reexport */ ensureLinePanes),
  sU: () => (/* reexport */ osrmLineIndex/* ensureOsrmLineIndex */.sU),
  bL: () => (/* reexport */ fitIsolateSelection),
  QP: () => (/* reexport */ clip/* fitVnClipMap */.QP),
  $o: () => (/* reexport */ osrmCenterline/* isSparseGpsChord */.$o),
  yc: () => (/* reexport */ clip/* isVnClipMapAlive */.yc),
  oC: () => (/* reexport */ osrmCenterline/* longestOpenPath */.oC),
  zp: () => (/* reexport */ osrmLineIndex/* lookupOsrmPathsByRouteKey */.zp),
  Ql: () => (/* reexport */ osrmCenterline/* projectToPath */.Ql),
  uq: () => (/* reexport */ osrmCenterline/* routeHighwayLegs */.uq),
  Vt: () => (/* reexport */ osrmCenterline/* routeKmChainAlongHighway */.Vt),
  SF: () => (/* reexport */ clip/* syncVnClipGl */.zi),
  $M: () => (/* reexport */ trackLineStyle),
  Dd: () => (/* reexport */ mapAssetIcons/* typeLabel */.Dd),
  x0: () => (/* reexport */ useGisSideDock),
  AE: () => (/* reexport */ clip/* vnLeafletMapOptions */.AE),
  HT: () => (/* reexport */ osrmCenterline/* walkPathThroughStops */.HT)
});

// UNUSED EXPORTS: ASSET_CODE_META, ASSET_CODE_ORDER, ASSET_COLOR_SSOT, ASSET_ICON_ANCHOR, ASSET_ICON_SIZE, ASSET_POPUP_ANCHOR, CHECKIN_PIN, CLIP_BASEMAP_KEY, CLIP_BASEMAP_LABEL, CLIP_BASEMAP_TITLE, CLIP_MAP_ATTRIBUTION, CLIP_MAP_BG, CLIP_MASK_MIN_ZOOM, CLIP_STYLE_OPTIONS, CORRIDOR_STYLE, FOCUS_FIT_MAX_ZOOM, GIS_SIDE_TAB_ITEMS, KM_HEAD_BY_ROAD, MOCK_MAP_PINS, MY_LOCATION_LABEL, MY_LOCATION_NAME, MY_LOCATION_TITLE, MapPointDetailPanel, OSM_MINOR_CASE, OSM_MOTORWAY, OSM_MOTORWAY_CASE, OSM_PRIMARY, OSM_PRIMARY_CASE, OSM_SECONDARY, OSM_SECONDARY_CASE, OSM_TILE_MAX_ZOOM, OSM_TRUNK, OSM_TRUNK_CASE, OSRM_CHAIN_THIN, OSRM_DRAW_JUMP_KM, OSRM_JUMP_SPLIT_KM, OSRM_MATCH_RADIUS_M, OSRM_MATCH_THIN, QCVN_CITE, TRACK_LINE_DEFAULTS, TRACK_PALETTE, TYPE_ASSET_CODE, TYPE_LABEL, USE_STATUS_META, VN_CLIP_MAX_BOUNDS, VN_CLIP_MAX_LAT, VN_CLIP_MAX_LON, VN_CLIP_MIN_LAT, VN_CLIP_MIN_LON, VN_CLIP_ZOOM_DELTA, VnClipMap, applyVnClipCamera, assetCodeFromId, assetIconBareHtml, buildAssetLegendHtml, buildCheckInPopupHtml, buildMyLocationPopupHtml, buildVnClipMapStyle, checkInPinFill, checkInPinIcon, checkInPinSvg, clipStyleSeaColor, clusterIconSize, corridorStyle, createMapPinIcon, createTypeClusterLeafletIcon, decodePolyline, defaultDetailHtml, ensureCheckInPinStyles, ensureLinePaneStyles, formatClusterCount, gisDetailMinZoom, gisMvtTileTemplate, gisTileFetchMode, gisTileRequestCacheHeaders, gisTileRequestHeaders, gridTurnRatio, isForbiddenReleaseTileUrl, isPublicOsrmBase, lineGeomKey, locateErrorMessage, locateUserOnMap, lookupOsrmIndexedLine, normalizePoint, normalizePoints, osmHighwayNameRegex, osmHighwayRefRegex, osmNameMatchesRoute, osrmBaseUrl, projectToNearestPath, projectToPathHit, rememberOsrmIndexedLine, resetLeafletContainer, resolveGisBffApiBase, routeAlongStreets, routeDrivingTrack, setGisDetailMinZoom, setGisTileFetchMode, slicePathBetweenStops, snapPointToStreet, snapPointsToStreet, splitPathOnJump, thinWaypoints, trackColor, useLeaflet, vnClipFillZoom, withGisTileFetchQuery

// EXTERNAL MODULE: ./src/shared/map/mapAssetIcons.ts
var mapAssetIcons = __webpack_require__(4924);
;// ./src/shared/map/mapCheckInPin.ts
/**
 * SSOT pin check-in — mọi điểm trên `{PatrolGis}` (`/gis/tuan-duong`).
 * `/map-checkin-pin`
 */

var CHECKIN_PIN = {
  done: {
    fill: '#3CB448',
    label: 'Đã check-in'
  },
  pending: {
    fill: '#94a3b8',
    label: 'Chưa check-in'
  },
  skipped: {
    fill: '#64748b',
    label: 'Bỏ qua'
  }
};
function checkInKindOf(stop) {
  if (stop.kind === 'done' || stop.kind === 'pending' || stop.kind === 'skipped') {
    return stop.kind;
  }
  if (stop.pending) return 'pending';
  if (stop.checkedAt) return 'done';
  return 'pending';
}
function checkInPinFill(kind) {
  return CHECKIN_PIN[kind].fill;
}
function checkInStatusLabel(kind) {
  return CHECKIN_PIN[kind].label;
}

/** Teardrop số — không chip giờ (trạng thái + màu trong popup). */
function checkInPinSvg(n, fill) {
  var label = String(n);
  return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"28\" height=\"36\" viewBox=\"0 0 28 36\">\n  <ellipse cx=\"14\" cy=\"34.2\" rx=\"6\" ry=\"1.6\" fill=\"rgba(15,23,42,.35)\"/>\n  <path d=\"M14 1.6 C7.2 1.6 2.2 7.2 2.2 14.2 C2.2 22.8 14 34 14 34 C14 34 25.8 22.8 25.8 14.2 C25.8 7.2 20.8 1.6 14 1.6 Z\"\n    fill=\"".concat(fill, "\" stroke=\"#fff\" stroke-width=\"2.2\"/>\n  <text x=\"14\" y=\"17.2\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"11\" font-weight=\"700\"\n    font-family=\"system-ui,sans-serif\">").concat(label, "</text>\n</svg>");
}
function checkInPinIcon(L, n, kind) {
  ensureCheckInPinStyles();
  var svg = checkInPinSvg(n, checkInPinFill(kind));
  var url = "data:image/svg+xml;charset=UTF-8,".concat(encodeURIComponent(svg));
  return L.icon({
    iconUrl: url,
    iconRetinaUrl: url,
    iconSize: [28, 36],
    iconAnchor: [14, 34],
    popupAnchor: [0, -28],
    className: 'rmms-ci-pin-icon'
  });
}
function buildCheckInPopupHtml(opts) {
  var kind = checkInKindOf(opts);
  var snap = opts.snapped === true ? 'snap tuyến chính' : 'raw';
  var _CHECKIN_PIN$kind = CHECKIN_PIN[kind],
    fill = _CHECKIN_PIN$kind.fill,
    label = _CHECKIN_PIN$kind.label;
  var when = opts.checkedAt ? new Date(opts.checkedAt).toLocaleString('vi-VN', {
    hour12: false
  }) : '';
  var time = kind === 'done' && when ? " <span class=\"rmms-map-popup__when\">".concat(escapeHtml(when), "</span>") : '';
  var statusRow = "<div class=\"rmms-map-popup__row\"><span class=\"rmms-map-popup__k\">Tr\u1EA1ng th\xE1i:</span> <span class=\"rmms-map-popup__v\"><span class=\"rmms-map-popup__status\" style=\"background:".concat(fill, "\">").concat(label, "</span>").concat(time, "</span></div>");
  return "\n<div class=\"rmms-map-popup\">\n  ".concat(popupRow('Họ tên:', popupDash(opts.personName), {
    name: true
  }), "\n  ").concat(popupRow('Chức vụ:', popupDash(opts.jobTitle)), "\n  ").concat(popupRow('Tên vị trí:', popupDash(opts.placeName)), "\n  ").concat(popupRow('Tuyến đường:', popupDash(opts.route)), "\n  ").concat(popupRow('Tọa độ:', popupGps(opts.lat, opts.lng)), "\n  ").concat(statusRow, "\n  <div class=\"rmms-map-popup__meta\">").concat(snap, " \xB7 EPSG:4326</div>\n</div>").trim();
}

/** Mọi pin check-in trên trang tuần — cùng icon + popup SSOT. */
function addCheckInMarker(L, layer, opts) {
  var marker = L.marker(opts.latlng, {
    icon: checkInPinIcon(L, opts.n, opts.kind),
    zIndexOffset: 800,
    riseOnHover: true
  });
  layer.addLayer(marker);
  if (opts.onSelect) {
    var _marker$on;
    // Layer.on typed optional + zero-arg in declarations.d.ts (CDN Leaflet).
    (_marker$on = marker.on) === null || _marker$on === void 0 || _marker$on.call(marker, 'click', function () {
      var _opts$onSelect;
      (_opts$onSelect = opts.onSelect) === null || _opts$onSelect === void 0 || _opts$onSelect.call(opts);
    });
  } else {
    (0,mapAssetIcons/* bindAssetPopup */.yI)(marker, buildCheckInPopupHtml(opts), L);
  }
  return marker;
}
function ensureCheckInPinStyles() {
  if (typeof document === 'undefined') return;
  var id = 'rmms-checkin-pin-ssot-v1';
  var el = document.getElementById(id);
  if (!el) {
    el = document.createElement('style');
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = "\n.leaflet-container img.leaflet-marker-icon.rmms-ci-pin-icon,\n.leaflet-marker-pane img.rmms-ci-pin-icon {\n  background: transparent !important;\n  border: 0 !important;\n  width: 28px !important;\n  height: 36px !important;\n  max-width: none !important;\n  max-height: none !important;\n  display: block !important;\n}\n";
}
function popupDash(s) {
  var t = String(s !== null && s !== void 0 ? s : '').trim();
  return t || '—';
}
function popupRow(label, value, opts) {
  var nameCls = opts !== null && opts !== void 0 && opts.name ? ' rmms-map-popup__v--name' : '';
  return "<div class=\"rmms-map-popup__row\"><span class=\"rmms-map-popup__k\">".concat(escapeHtml(label), "</span> <span class=\"rmms-map-popup__v").concat(nameCls, "\">").concat(escapeHtml(value), "</span></div>");
}
function popupGps(lat, lng) {
  var a = Number(lat);
  var b = Number(lng);
  return Number.isFinite(a) && Number.isFinite(b) ? "".concat(a.toFixed(5), ", ").concat(b.toFixed(5)) : '—';
}
function escapeHtml(s) {
  return String(s !== null && s !== void 0 ? s : '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
// EXTERNAL MODULE: ./node_modules/@linm-soft-org/linm-web-map-components/dist/clip.js
var clip = __webpack_require__(8034);
;// ./src/shared/map/vnClipBasemap.ts
/** Clip engine lives in `@linm-soft-org/linm-web-map-components`. */

// EXTERNAL MODULE: ./node_modules/@linm-soft-org/linm-web-map-components/dist/index.js + 3 modules
var dist = __webpack_require__(9368);
;// ./src/shared/map/VnClipMap.tsx

// EXTERNAL MODULE: ./src/shared/map/locateUserOnMap.ts
var locateUserOnMap = __webpack_require__(5126);
;// ./src/shared/map/mapPointConfig.ts
/* unused harmony import specifier */ var assetMeta;
/* unused harmony import specifier */ var assetCodeFromId;
/* unused harmony import specifier */ var ASSET_CODE_META;
/**
 * Shared map REF — point config (icon · mã TS · lat/lng · detailHtml / React slot).
 * Parity: Demo `/demo/p/js/rmms-map-point-config.js`
 */


function defaultDetailHtml(point) {
  var _point$props, _point$props2, _point$props3, _point$props4;
  if (!point) {
    return "<div class=\"rmms-map-detail muted\">Ch\u01B0a ch\u1ECDn \u0111i\u1EC3m tr\xEAn b\u1EA3n \u0111\u1ED3.</div>";
  }
  var meta = assetMeta(point.assetCode);
  var code = point.code || point.id;
  var name = point.name || meta.label;
  var lat = Number(point.lat).toFixed(5);
  var lng = Number(point.lng).toFixed(5);
  var km = String(((_point$props = point.props) === null || _point$props === void 0 ? void 0 : _point$props.kmFrom) || ((_point$props2 = point.props) === null || _point$props2 === void 0 ? void 0 : _point$props2.km) || '').trim() || '—';
  var route = String(((_point$props3 = point.props) === null || _point$props3 === void 0 ? void 0 : _point$props3.route) || ((_point$props4 = point.props) === null || _point$props4 === void 0 ? void 0 : _point$props4.routeNamed) || '').trim() || '—';
  var status = point.status === 'broken' ? 'Lỗi / hỏng' : 'Đang dùng';
  return "\n<div class=\"rmms-map-detail\" data-point-id=\"".concat(escapeAttr(point.id), "\">\n  <div>T\xEAn \xB7 <strong>").concat(mapPointConfig_escapeHtml(name), "</strong></div>\n  <div>M\xE3 TS: \xB7 <code>").concat(mapPointConfig_escapeHtml(code), "</code></div>\n  <div>KM \xB7 ").concat(mapPointConfig_escapeHtml(km), "</div>\n  <div>GPS: \xB7 <code>").concat(lat, ", ").concat(lng, "</code></div>\n  <div>Tuy\u1EBFn: \xB7 ").concat(mapPointConfig_escapeHtml(route), "</div>\n  <div class=\"muted\">").concat(mapPointConfig_escapeHtml(status), " \xB7 ").concat(mapPointConfig_escapeHtml(meta.label), "</div>\n</div>").trim();
}
function normalizePoint(raw) {
  var _raw$lat, _ref, _raw$lng;
  var id = String(raw.id || raw.code || '');
  var assetCodeRaw = String(raw.assetCode || raw.layerCode || assetCodeFromId(id) || assetCodeFromId(String(raw.title || raw.name || '')) || 'TS').toUpperCase();
  var lat = Number((_raw$lat = raw.lat) !== null && _raw$lat !== void 0 ? _raw$lat : raw.latitude);
  var lng = Number((_ref = (_raw$lng = raw.lng) !== null && _raw$lng !== void 0 ? _raw$lng : raw.lon) !== null && _ref !== void 0 ? _ref : raw.longitude);
  var status = raw.status === 'broken' || raw.severity === 'high' ? 'broken' : raw.status || 'ok';
  return {
    id: id || "".concat(assetCodeRaw, "-").concat(lat, "-").concat(lng),
    assetCode: ASSET_CODE_META[assetCodeRaw] ? assetCodeRaw : 'TS',
    code: raw.code || id,
    name: raw.name || raw.title || '',
    lat: lat,
    lng: lng,
    status: status,
    iconUrl: raw.iconUrl,
    detailHtml: raw.detailHtml,
    detailContent: raw.detailContent,
    props: raw.props || {}
  };
}
function normalizePoints(list) {
  return (list || []).map(normalizePoint).filter(function (p) {
    return Number.isFinite(p.lat) && Number.isFinite(p.lng);
  });
}
function mapPointConfig_escapeHtml(s) {
  return String(s !== null && s !== void 0 ? s : '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function escapeAttr(s) {
  return mapPointConfig_escapeHtml(s).replace(/'/g, '&#39;');
}

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js
var asyncToGenerator = __webpack_require__(467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js + 3 modules
var slicedToArray = __webpack_require__(296);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/defineProperty.js
var defineProperty = __webpack_require__(4467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/regenerator/index.js
var regenerator = __webpack_require__(4756);
var regenerator_default = /*#__PURE__*/__webpack_require__.n(regenerator);
;// ./src/shared/map/mapLineLevels.ts




function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/**
 * Line levels + isolate focus — port Demo `_shared/map-layout.js`.
 * GAP-MAP-LINE-LEVEL · GAP-MAP-LINE-FOCUS · /agent-dev-oms-map R7b/R7c
 *
 * GAP-MAP-LINE-LEVEL (MFE): Linm reset.css `svg { max-width: 100% }` + Leaflet CSS
 * chỉ exempt `.leaflet-overlay-pane`. Corridor/track custom pane → SVG width 0 →
 * polyline biến mất, pin (img marker) vẫn hiện. Inject CSS cho mọi `.leaflet-pane`.
 */

var LINE_PANE_STYLE_ID = 'rmms-map-line-pane-css';

/** Override Linm reset — custom panes (rmms-corridor / rmms-track) không phải overlay-pane */
var LINE_PANE_CSS = "\n.leaflet-container .leaflet-pane svg,\n.leaflet-container .leaflet-pane canvas,\n.leaflet-container .leaflet-pane > svg,\n.leaflet-container .leaflet-overlay-pane svg,\n.leaflet-container svg.leaflet-zoom-animated {\n  max-width: none !important;\n  max-height: none !important;\n}\n/* Sea = CLIP_THEME.default.sea (OSM muted) \u2014 c\u1EA5m navy !important (l\u1ED7 tile 500 = kh\u1ED1i x\xE1m d\u1ECDc b\u1EDD). */\n.leaflet-container {\n  background: #aad3df;\n}\n/* Linm reset canvas/svg max-width:100% \u2192 MapLibre 0px. Plugin t\u1EF1 set px + transform \u2014 c\u1EA5m width/height 100% tr\xEAn .leaflet-gl-layer. */\n.leaflet-container .leaflet-gl-layer,\n.leaflet-container .maplibregl-map,\n.leaflet-container .maplibregl-canvas-container {\n  max-width: none !important;\n  max-height: none !important;\n}\n.leaflet-container canvas.maplibregl-canvas,\n.leaflet-container .leaflet-gl-layer canvas {\n  max-width: none !important;\n  max-height: none !important;\n}\n/* GAP-MAP-GL-CLIP-01 \u2014 c\u1EA5m overflow:hidden tr\xEAn tile-pane (canvas 0px).\n * C\u1EA5m overflow:visible tr\xEAn .leaflet-gl-layer / canvas-container \u2014 canvas scale tr\xE0n m\xE9p, 2 n\u1EC1n. */\n.leaflet-container .leaflet-tile-pane {\n  overflow: visible;\n}\n";
function ensureLinePaneStyles() {
  if (typeof document === 'undefined') return;
  var el = document.getElementById(LINE_PANE_STYLE_ID);
  if (!el) {
    el = document.createElement('style');
    el.id = LINE_PANE_STYLE_ID;
    document.head.appendChild(el);
  }
  el.textContent = LINE_PANE_CSS;
}

/** Cap Fit overview — parity `OVERVIEW_FIT_MAX_ZOOM` / GAP-MAP-FIT-DEFAULT */
var OVERVIEW_FIT_MAX_ZOOM = 13;
var TRACK_PALETTE = ['#2563eb', '#dc2626', '#7c3aed', '#16a34a', '#ea580c', '#0891b2', '#db2777', '#ca8a04'];
var LINE_PANES = {
  corridor: {
    name: 'rmms-corridor',
    zIndex: 350
  },
  zone: {
    name: 'rmms-zone',
    zIndex: 380
  },
  track: {
    name: 'rmms-track',
    zIndex: 450
  },
  biz: {
    name: 'rmms-biz',
    zIndex: 480
  }
};
var CORRIDOR_STYLE = (/* unused pure expression or super */ null && ({
  color: '#0f766e',
  weight: 10,
  opacity: 0.28,
  lineCap: 'round',
  lineJoin: 'round'
}));
var TRACK_LINE_DEFAULTS = {
  weight: 6,
  opacity: 0.95,
  lineCap: 'round',
  lineJoin: 'round'
};

/** Zoom khi focus 1 line isolate — chặt hơn overview, chưa street-level */
var FOCUS_FIT_MAX_ZOOM = 15;
function trackColor(id) {
  var hash = 0;
  var _iterator = _createForOfIteratorHelper(String(id)),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var char = _step.value;
      hash = hash * 31 + char.charCodeAt(0) >>> 0;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return TRACK_PALETTE[hash % TRACK_PALETTE.length];
}

/** Tạo pane z-index: corridor < zone < track < biz < marker(600) */
function ensureLinePanes(map) {
  ensureLinePaneStyles();
  if (!(map !== null && map !== void 0 && map.createPane) || !map.getPane) return false;
  Object.values(LINE_PANES).forEach(function (def) {
    if (!map.getPane(def.name)) {
      map.createPane(def.name);
      var pane = map.getPane(def.name);
      if (pane) {
        pane.style.zIndex = String(def.zIndex);
        pane.style.pointerEvents = 'auto';
      }
    }
  });
  return true;
}

/** Style tuyến master (underlay) — cấm opacity cao đè track */
function corridorStyle() {
  var overrides = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  return _objectSpread(_objectSpread({
    pane: LINE_PANES.corridor.name
  }, CORRIDOR_STYLE), overrides);
}

/** Style line nghiệp vụ (track / PCI) — luôn trên corridor */
function trackLineStyle(color) {
  var overrides = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return _objectSpread(_objectSpread({
    pane: LINE_PANES.track.name,
    color: color || TRACK_PALETTE[0]
  }, TRACK_LINE_DEFAULTS), overrides);
}
function fitPath(map, path, maxZoom) {
  var padding = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : [40, 40];
  if (!(path !== null && path !== void 0 && path.length)) return false;
  var minLat = path[0][0];
  var maxLat = path[0][0];
  var minLng = path[0][1];
  var maxLng = path[0][1];
  path.forEach(function (_ref) {
    var _ref2 = (0,slicedToArray/* default */.A)(_ref, 2),
      lat = _ref2[0],
      lng = _ref2[1];
    minLat = Math.min(minLat, lat);
    maxLat = Math.max(maxLat, lat);
    minLng = Math.min(minLng, lng);
    maxLng = Math.max(maxLng, lng);
  });
  try {
    map.fitBounds([[minLat, minLng], [maxLat, maxLng]], {
      padding: padding,
      maxZoom: maxZoom
    });
    return true;
  } catch (_unused) {
    return false;
  }
}

/**
 * Click line / legend isolate → auto Fit vào line (hoặc overview khi «Tất cả»).
 * GAP-MAP-LINE-FOCUS
 */
function fitIsolateSelection(_x) {
  return _fitIsolateSelection.apply(this, arguments);
}
function _fitIsolateSelection() {
  _fitIsolateSelection = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2(map) {
    var _opts$delayMs;
    var opts,
      delayMs,
      tracks,
      isolatedId,
      run,
      _args2 = arguments;
    return regenerator_default().wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          opts = _args2.length > 1 && _args2[1] !== undefined ? _args2[1] : {};
          if (map) {
            _context2.next = 1;
            break;
          }
          return _context2.abrupt("return", false);
        case 1:
          delayMs = (_opts$delayMs = opts.delayMs) !== null && _opts$delayMs !== void 0 ? _opts$delayMs : 140;
          tracks = opts.tracks || [];
          isolatedId = opts.isolatedId;
          run = /*#__PURE__*/function () {
            var _ref3 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
              var _map$invalidateSize;
              var _opts$cache, _path, track, path, overview, _t;
              return regenerator_default().wrap(function (_context) {
                while (1) switch (_context.prev = _context.next) {
                  case 0:
                    (_map$invalidateSize = map.invalidateSize) === null || _map$invalidateSize === void 0 || _map$invalidateSize.call(map, {
                      animate: false
                    });
                    if (!isolatedId) {
                      _context.next = 5;
                      break;
                    }
                    track = tracks.find(function (t) {
                      return t.id === isolatedId || t.code === isolatedId;
                    });
                    path = track === null || track === void 0 ? void 0 : track.path;
                    if (!(track !== null && track !== void 0 && track.path && (_opts$cache = opts.cache) !== null && _opts$cache !== void 0 && _opts$cache.get)) {
                      _context.next = 4;
                      break;
                    }
                    _context.prev = 1;
                    _context.next = 2;
                    return opts.cache.get(track.id || isolatedId, track.path);
                  case 2:
                    path = _context.sent;
                    _context.next = 4;
                    break;
                  case 3:
                    _context.prev = 3;
                    _t = _context["catch"](1);
                    path = track.path;
                  case 4:
                    if (!((_path = path) !== null && _path !== void 0 && _path.length)) {
                      _context.next = 5;
                      break;
                    }
                    return _context.abrupt("return", fitPath(map, path, FOCUS_FIT_MAX_ZOOM, [56, 56]));
                  case 5:
                    overview = opts.overviewPath && opts.overviewPath.length > 0 ? opts.overviewPath : tracks.flatMap(function (t) {
                      return Array.isArray(t.path) ? t.path : [];
                    });
                    if (overview.length) {
                      _context.next = 6;
                      break;
                    }
                    return _context.abrupt("return", false);
                  case 6:
                    return _context.abrupt("return", fitPath(map, overview, OVERVIEW_FIT_MAX_ZOOM));
                  case 7:
                  case "end":
                    return _context.stop();
                }
              }, _callee, null, [[1, 3]]);
            }));
            return function run() {
              return _ref3.apply(this, arguments);
            };
          }();
          if (!(delayMs <= 0)) {
            _context2.next = 2;
            break;
          }
          return _context2.abrupt("return", run());
        case 2:
          _context2.next = 3;
          return new Promise(function (r) {
            return setTimeout(r, delayMs);
          });
        case 3:
          return _context2.abrupt("return", run());
        case 4:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  }));
  return _fitIsolateSelection.apply(this, arguments);
}
// EXTERNAL MODULE: ./src/shared/map/osrmCenterline.ts
var osrmCenterline = __webpack_require__(5014);
// EXTERNAL MODULE: ./src/shared/map/osrmLineIndex.ts
var osrmLineIndex = __webpack_require__(6739);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(4726);
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(4848);
;// ./src/shared/map/MapPointDetailPanel.tsx
/* unused harmony import specifier */ var React;
/* unused harmony import specifier */ var MapPointDetailPanel_defaultDetailHtml;
/* unused harmony import specifier */ var ensureAssetIconStyles;
/* unused harmony import specifier */ var _jsx;
/**
 * Selection panel — detailHtml (HtmlComponent) hoặc ReactNode slot.
 */





var MapPointDetailPanel = function MapPointDetailPanel(_ref) {
  var point = _ref.point,
    className = _ref.className,
    children = _ref.children;
  React.useEffect(function () {
    ensureAssetIconStyles();
  }, []);
  if (children) {
    return /*#__PURE__*/_jsx("div", {
      className: className,
      children: children
    });
  }
  if (point !== null && point !== void 0 && point.detailContent) {
    return /*#__PURE__*/_jsx("div", {
      className: className,
      children: point.detailContent
    });
  }
  var html = (point === null || point === void 0 ? void 0 : point.detailHtml) || MapPointDetailPanel_defaultDetailHtml(point);
  return /*#__PURE__*/_jsx("div", {
    className: className,
    dangerouslySetInnerHTML: {
      __html: html
    }
  });
};
// EXTERNAL MODULE: ./node_modules/@linm-soft-org/linm-web-common-components/dist/index.js + 583 modules
var linm_web_common_components_dist = __webpack_require__(8755);
// EXTERNAL MODULE: ./src/shared/map/GisInspectImageGallery.tsx + 1 modules
var GisInspectImageGallery = __webpack_require__(567);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/typeof.js
var esm_typeof = __webpack_require__(2284);
;// ./src/shared/map/inspectFileIds.ts

function inspectFileIds_createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = inspectFileIds_unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function inspectFileIds_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return inspectFileIds_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? inspectFileIds_arrayLikeToArray(r, a) : void 0; } }
function inspectFileIds_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
var GUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** FileService ids only — cấm legacy local path (`p-na-*`). */
function asFileServiceGuids(raw) {
  if (Array.isArray(raw)) {
    return raw.map(function (x) {
      return String(x !== null && x !== void 0 ? x : '').trim();
    }).filter(function (x) {
      return x.length > 0 && GUID.test(x);
    });
  }
  if (typeof raw === 'string' && raw.trim()) {
    return raw.split(/[,;|\s]+/).map(function (x) {
      return x.trim();
    }).filter(function (x) {
      return x.length > 0 && GUID.test(x);
    });
  }
  return [];
}
function asIdList(raw) {
  return asFileServiceGuids(raw);
}
function fromDumpSpecs(dump, keys) {
  if (!dump) return [];
  var obj = null;
  if (typeof dump === 'string') {
    try {
      var parsed = JSON.parse(dump);
      if (parsed && (0,esm_typeof/* default */.A)(parsed) === 'object' && !Array.isArray(parsed)) {
        obj = parsed;
      }
    } catch (_unused) {
      return [];
    }
  } else if ((0,esm_typeof/* default */.A)(dump) === 'object' && !Array.isArray(dump)) {
    obj = dump;
  }
  if (!obj) return [];
  var _iterator = inspectFileIds_createForOfIteratorHelper(keys),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var k = _step.value;
      var list = asIdList(obj[k]);
      if (list.length) return list;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return [];
}
/** Bind photo.* / xsect from geojson props (+ dumpSpecs fallback). */
function extractInspectMediaIds(item) {
  var _props$dumpSpecs;
  var props = (item === null || item === void 0 ? void 0 : item.props) || {};
  var dump = (_props$dumpSpecs = props.dumpSpecs) !== null && _props$dumpSpecs !== void 0 ? _props$dumpSpecs : props.dump_specs;
  return {
    assetFileIds: asIdList(props.assetFileIds).length ? asIdList(props.assetFileIds) : fromDumpSpecs(dump, ['assetFileIds', 'photoAssetFileIds', 'imageFileIds', 'mediaIds']),
    patrolCheckFileIds: asIdList(props.patrolCheckFileIds).length ? asIdList(props.patrolCheckFileIds) : fromDumpSpecs(dump, ['patrolCheckFileIds', 'photoPatrolCheckFileIds', 'tuanKiemFileIds']),
    roadPatrolFileIds: asIdList(props.roadPatrolFileIds).length ? asIdList(props.roadPatrolFileIds) : fromDumpSpecs(dump, ['roadPatrolFileIds', 'photoRoadPatrolFileIds', 'tuanDuongFileIds']),
    xsectFileIds: asIdList(props.xsectFileIds).length ? asIdList(props.xsectFileIds) : fromDumpSpecs(dump, ['xsectFileIds', 'crossSectionFileIds', 'matCatFileIds'])
  };
}
function inspectRouteName(item) {
  if (!item) return '';
  var props = item.props || {};
  var keys = ['routeName', 'route', 'roadCode', 'routeNamed', 'routeNamedName'];
  for (var _i = 0, _keys = keys; _i < _keys.length; _i++) {
    var _props$k;
    var k = _keys[_i];
    var v = String((_props$k = props[k]) !== null && _props$k !== void 0 ? _props$k : '').trim();
    if (v) return v;
  }
  return '';
}
// EXTERNAL MODULE: ./src/services/api.ts
var api = __webpack_require__(8724);
;// ./src/services/gis/routeDesign.ts



/** GET gis/route-design — segment at the click pin. Soft-fail returns null. */
function fetchRouteDesign(_x, _x2, _x3) {
  return _fetchRouteDesign.apply(this, arguments);
}
function _fetchRouteDesign() {
  _fetchRouteDesign = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(lat, lng, route) {
    var _unwrap;
    var qs, code, res;
    return regenerator_default().wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          qs = new URLSearchParams();
          qs.set('lat', String(lat));
          qs.set('lng', String(lng));
          code = route.trim();
          if (code) qs.set('route', code);
          _context.next = 1;
          return api/* apiClient */.u.get("/gis/route-design?".concat(qs.toString()));
        case 1:
          res = _context.sent;
          return _context.abrupt("return", (_unwrap = (0,api/* unwrap */.o)(res)) !== null && _unwrap !== void 0 ? _unwrap : null);
        case 2:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _fetchRouteDesign.apply(this, arguments);
}
// EXTERNAL MODULE: ./src/services/gis/endpoint.ts
var endpoint = __webpack_require__(8125);
;// ./src/services/gis/inspectKpi.ts




function readTotal(data) {
  var _data$totalCount;
  if (!data) return 0;
  var n = (_data$totalCount = data.totalCount) !== null && _data$totalCount !== void 0 ? _data$totalCount : data.TotalCount;
  return typeof n === 'number' && Number.isFinite(n) ? n : 0;
}
/** Parallel KPI GETs — soft-fail per Stat (GAP-MAP-INSPECT-KPI-01). */
function fetchInspectRouteKpi(_x) {
  return _fetchInspectRouteKpi.apply(this, arguments);
}
function _fetchInspectRouteKpi() {
  _fetchInspectRouteKpi = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(routeName) {
    var route, out, incidentsP, repairsP, assetsP;
    return regenerator_default().wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          route = String(routeName || '').trim();
          out = {
            incidents: null,
            repairs: null,
            assetByType: null,
            errors: {}
          };
          if (route) {
            _context.next = 1;
            break;
          }
          return _context.abrupt("return", out);
        case 1:
          incidentsP = api/* apiClient */.u.get("/incident/incidents?routeName=".concat(encodeURIComponent(route), "&page=1&pageSize=1")).then(function (res) {
            out.incidents = readTotal((0,api/* unwrap */.o)(res));
          }).catch(function (err) {
            out.errors.incidents = err instanceof Error ? err.message : 'Không tải được KPI sự cố';
          });
          repairsP = api/* apiClient */.u.get("/maintenance/work-orders?routeName=".concat(encodeURIComponent(route), "&page=1&pageSize=1")).then(function (res) {
            out.repairs = readTotal((0,api/* unwrap */.o)(res));
          }).catch(function (err) {
            out.errors.repairs = err instanceof Error ? err.message : 'Không tải được KPI tu sửa';
          });
          assetsP = endpoint/* gisEndpoint */.b.getSummaryByType(route).then(function (data) {
            out.assetByType = data;
          }).catch(function (err) {
            out.errors.assetByType = err instanceof Error ? err.message : 'Không tải được KPI tài sản';
          });
          _context.next = 2;
          return Promise.all([incidentsP, repairsP, assetsP]);
        case 2:
          return _context.abrupt("return", out);
        case 3:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _fetchInspectRouteKpi.apply(this, arguments);
}
;// ./src/shared/map/GisAssetInspectPanel.tsx










function dash(s) {
  var t = String(s !== null && s !== void 0 ? s : '').trim();
  return t || '—';
}
function formatNum(n) {
  return n.toLocaleString('vi-VN', {
    maximumFractionDigits: 3
  });
}
function DesignRow(_ref) {
  var label = _ref.label,
    value = _ref.value;
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: "rmms-map-popup__row",
    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
      className: "rmms-map-popup__k",
      children: [label, ":"]
    }), ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
      className: "rmms-map-popup__v",
      children: dash(value)
    })]
  });
}
var PHOTO_TABS = [{
  id: 'asset',
  label: 'Tài sản'
}, {
  id: 'patrolCheck',
  label: 'Tuần kiểm'
}, {
  id: 'roadPatrol',
  label: 'Tuần đường'
}];
var GisAssetInspectPanel = function GisAssetInspectPanel(_ref2) {
  var _kpi$assetByType$item, _kpi$assetByType, _design$crossSectionF, _design$designImageFi;
  var model = _ref2.model,
    item = _ref2.item,
    pin = _ref2.pin,
    loading = _ref2.loading,
    className = _ref2.className,
    onMediaBound = _ref2.onMediaBound;
  var toast = (0,linm_web_common_components_dist/* useAppToast */.Sf6)();
  var _React$useState = external_react_["default"].useState('asset'),
    _React$useState2 = (0,slicedToArray/* default */.A)(_React$useState, 2),
    photoTab = _React$useState2[0],
    setPhotoTab = _React$useState2[1];
  var _React$useState3 = external_react_["default"].useState(null),
    _React$useState4 = (0,slicedToArray/* default */.A)(_React$useState3, 2),
    kpi = _React$useState4[0],
    setKpi = _React$useState4[1];
  var _React$useState5 = external_react_["default"].useState(false),
    _React$useState6 = (0,slicedToArray/* default */.A)(_React$useState5, 2),
    kpiLoading = _React$useState6[0],
    setKpiLoading = _React$useState6[1];
  var _React$useState7 = external_react_["default"].useState(null),
    _React$useState8 = (0,slicedToArray/* default */.A)(_React$useState7, 2),
    design = _React$useState8[0],
    setDesign = _React$useState8[1];
  var _React$useState9 = external_react_["default"].useState(false),
    _React$useState0 = (0,slicedToArray/* default */.A)(_React$useState9, 2),
    designLoading = _React$useState0[0],
    setDesignLoading = _React$useState0[1];
  var toastRef = external_react_["default"].useRef(toast);
  toastRef.current = toast;
  var media = external_react_["default"].useMemo(function () {
    return extractInspectMediaIds(item !== null && item !== void 0 ? item : null);
  }, [item]);
  var routeName = external_react_["default"].useMemo(function () {
    return inspectRouteName(item !== null && item !== void 0 ? item : null);
  }, [item]);
  external_react_["default"].useEffect(function () {
    (0,mapAssetIcons/* ensureAssetIconStyles */.sW)();
  }, []);
  external_react_["default"].useEffect(function () {
    var bound = media.assetFileIds.length + media.patrolCheckFileIds.length + media.roadPatrolFileIds.length + media.xsectFileIds.length > 0;
    onMediaBound === null || onMediaBound === void 0 || onMediaBound(bound || Boolean(routeName));
  }, [media, routeName, onMediaBound]);
  external_react_["default"].useEffect(function () {
    var cancelled = false;
    if (!routeName) {
      setKpi(null);
      setKpiLoading(false);
      return function () {
        cancelled = true;
      };
    }
    setKpiLoading(true);
    void fetchInspectRouteKpi(routeName).then(function (data) {
      if (cancelled) return;
      setKpi(data);
      var soft = [data.errors.incidents, data.errors.repairs, data.errors.assetByType].filter(Boolean);
      if (soft.length) {
        toastRef.current.warning(soft[0]);
      }
    }).finally(function () {
      if (!cancelled) setKpiLoading(false);
    });
    return function () {
      cancelled = true;
    };
  }, [routeName]);
  external_react_["default"].useEffect(function () {
    var cancelled = false;
    var lat = pin === null || pin === void 0 ? void 0 : pin.lat;
    var lng = pin === null || pin === void 0 ? void 0 : pin.lng;
    if (!routeName || lat == null || lng == null || !Number.isFinite(lat) || !Number.isFinite(lng)) {
      setDesign(null);
      setDesignLoading(false);
      return function () {
        cancelled = true;
      };
    }
    setDesignLoading(true);
    void fetchRouteDesign(lat, lng, routeName).then(function (data) {
      if (!cancelled) setDesign(data);
    }).catch(function (err) {
      if (cancelled) return;
      setDesign(null);
      toastRef.current.warning(err instanceof Error ? err.message : 'Không tải được thiết kế tuyến');
    }).finally(function () {
      if (!cancelled) setDesignLoading(false);
    });
    return function () {
      cancelled = true;
    };
  }, [routeName, pin === null || pin === void 0 ? void 0 : pin.lat, pin === null || pin === void 0 ? void 0 : pin.lng]);
  var onGalleryError = external_react_["default"].useCallback(function (message) {
    toastRef.current.warning(message || 'Không tải được ảnh');
  }, []);
  if (!model) {
    return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: className,
      children: /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
        className: "rmms-inspect__empty",
        children: "Ch\u1ECDn t\xE0i s\u1EA3n tr\xEAn b\u1EA3n \u0111\u1ED3."
      })
    });
  }
  var photoIds = photoTab === 'asset' ? media.assetFileIds : photoTab === 'patrolCheck' ? media.patrolCheckFileIds : media.roadPatrolFileIds;
  var typeChips = (_kpi$assetByType$item = kpi === null || kpi === void 0 || (_kpi$assetByType = kpi.assetByType) === null || _kpi$assetByType === void 0 ? void 0 : _kpi$assetByType.items) !== null && _kpi$assetByType$item !== void 0 ? _kpi$assetByType$item : [];
  return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    className: className,
    "data-testid": "gis-asset-inspect",
    children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: "rmms-map-popup rmms-inspect",
      children: [model.rows.map(function (row) {
        return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: "rmms-map-popup__row",
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
            className: "rmms-map-popup__k",
            children: row.label
          }), ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
            className: row.name ? 'rmms-map-popup__v rmms-map-popup__v--name' : 'rmms-map-popup__v',
            children: dash(row.value)
          })]
        }, row.label);
      }), model.specGroups.map(function (g) {
        return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: "rmms-inspect__group",
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
            className: "rmms-inspect__group-title",
            children: g.title
          }), g.rows.map(function (r) {
            return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "rmms-map-popup__row",
              children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                className: "rmms-map-popup__k",
                children: [r.label, ":"]
              }), ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: "rmms-map-popup__v",
                children: dash(r.value)
              })]
            }, r.key);
          })]
        }, g.title);
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-inspect__zone",
        "data-zone": "Z-PHOTO",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
          className: "rmms-inspect__group-title",
          children: "\u1EA2nh TS"
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: "rmms-inspect__tabs",
          role: "tablist",
          "aria-label": "\u1EA2nh t\xE0i s\u1EA3n",
          children: PHOTO_TABS.map(function (t) {
            return /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
              type: "button",
              role: "tab",
              "aria-selected": photoTab === t.id,
              className: photoTab === t.id ? 'rmms-inspect__tab rmms-inspect__tab--on' : 'rmms-inspect__tab',
              onClick: function onClick() {
                return setPhotoTab(t.id);
              },
              children: t.label
            }, t.id);
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(GisInspectImageGallery/* GisInspectImageGallery */.d, {
          fileIds: photoIds,
          emptyText: "Ch\u01B0a c\xF3 \u1EA3nh.",
          onError: onGalleryError
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-inspect__zone",
        "data-zone": "Z-DESIGN",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
          className: "rmms-inspect__group-title",
          children: "Thi\u1EBFt k\u1EBF \u0111o\u1EA1n"
        }), designLoading ? /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
          className: "rmms-inspect__kpi-loading",
          children: "\u0110ang t\u1EA3i thi\u1EBFt k\u1EBF\u2026"
        }) : design !== null && design !== void 0 && design.segmentCode ? /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "\u0110o\u1EA1n",
            value: design.segmentName || design.roadName || ''
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "L\xFD tr\xECnh",
            value: design.chainageLabel || ''
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "Km",
            value: design.kmFrom != null && design.kmTo != null ? "".concat(formatNum(design.kmFrom), " \u2013 ").concat(formatNum(design.kmTo)) : ''
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "C\u1EA5p \u0111\u01B0\u1EDDng",
            value: design.roadClass || ''
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "Lo\u1EA1i \u0111\u01B0\u1EDDng",
            value: design.roadType || ''
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "Lo\u1EA1i c\xF4ng tr\xECnh",
            value: design.structureType || ''
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "Lo\u1EA1i n\u1EC1n",
            value: design.subgradeType || ''
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "Chi\u1EC1u xe ch\u1EA1y",
            value: design.carriagewayDirection || ''
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "Chi\u1EC1u d\xE0i th\u1EF1c t\u1EBF (km)",
            value: design.lengthKm == null ? '' : formatNum(design.lengthKm)
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "Chi\u1EC1u d\xE0i theo c\u1ED9t km",
            value: design.postedLengthKm == null ? '' : formatNum(design.postedLengthKm)
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "B\u1EC1 r\u1ED9ng m\u1EB7t (m)",
            value: design.carriagewayWidthM == null ? '' : formatNum(design.carriagewayWidthM)
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "M\u1ED1c gi\u1EDBi",
            value: design.hasBoundaryMarker == null ? '' : design.hasBoundaryMarker ? 'Có' : 'Không'
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "T\u1ED1c \u0111\u1ED9 thi\u1EBFt k\u1EBF",
            value: design.designSpeedKmh == null ? '' : "".concat(formatNum(design.designSpeedKmh), " km/h")
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "T\u1ED1c \u0111\u1ED9 khai th\xE1c t\u1ED1i \u0111a",
            value: design.maxOperatingSpeedKmh == null ? '' : "".concat(formatNum(design.maxOperatingSpeedKmh), " km/h")
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "T\u1ED1c \u0111\u1ED9 khai th\xE1c t\u1ED1i thi\u1EC3u",
            value: design.minOperatingSpeedKmh == null ? '' : "".concat(formatNum(design.minOperatingSpeedKmh), " km/h")
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "S\u1ED1 l\xE0n",
            value: design.laneCount == null ? '' : String(design.laneCount)
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "Chi\u1EC1u r\u1ED9ng m\u1ED9t l\xE0n (m)",
            value: design.laneWidthM == null ? '' : formatNum(design.laneWidthM)
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "K\u1EBFt c\u1EA5u m\u1EB7t",
            value: design.pavementType || ''
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(DesignRow, {
            label: "Chi\u1EC1u d\xE0y m\u1EB7t (cm)",
            value: design.pavementThicknessCm == null ? '' : formatNum(design.pavementThicknessCm)
          })]
        }) : /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
          className: "rmms-inspect__kpi-loading",
          children: routeName && pin ? 'Chưa có thông số thiết kế tại lý trình này.' : 'Chọn một điểm trên tuyến.'
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-inspect__zone",
        "data-zone": "Z-XSECT",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
          className: "rmms-inspect__group-title",
          children: "M\u1EB7t c\u1EAFt ngang KT"
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(GisInspectImageGallery/* GisInspectImageGallery */.d, {
          fileIds: design !== null && design !== void 0 && (_design$crossSectionF = design.crossSectionFileIds) !== null && _design$crossSectionF !== void 0 && _design$crossSectionF.length ? design.crossSectionFileIds : media.xsectFileIds,
          emptyText: "Ch\u01B0a c\xF3 m\u1EB7t c\u1EAFt ngang.",
          onError: onGalleryError
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-inspect__zone",
        "data-zone": "Z-DESIGN-IMG",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
          className: "rmms-inspect__group-title",
          children: "H\xECnh \u1EA3nh thi\u1EBFt k\u1EBF tuy\u1EBFn"
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(GisInspectImageGallery/* GisInspectImageGallery */.d, {
          fileIds: (_design$designImageFi = design === null || design === void 0 ? void 0 : design.designImageFileIds) !== null && _design$designImageFi !== void 0 ? _design$designImageFi : [],
          emptyText: "Ch\u01B0a c\xF3 h\xECnh thi\u1EBFt k\u1EBF tuy\u1EBFn.",
          onError: onGalleryError
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-inspect__zone",
        "data-zone": "Z-KPI",
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("strong", {
          className: "rmms-inspect__group-title",
          children: ["KPI tuy\u1EBFn", routeName ? " \xB7 ".concat(routeName) : '']
        }), kpiLoading ? /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
          className: "rmms-inspect__kpi-loading",
          children: "\u0110ang t\u1EA3i KPI\u2026"
        }) : /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: "rmms-inspect__kpi",
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "rmms-inspect__kpi-stat",
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: "rmms-inspect__kpi-label",
              children: "S\u1EF1 c\u1ED1"
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: "rmms-inspect__kpi-val",
              children: (kpi === null || kpi === void 0 ? void 0 : kpi.incidents) == null ? '—' : kpi.incidents.toLocaleString('vi-VN')
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "rmms-inspect__kpi-stat",
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: "rmms-inspect__kpi-label",
              children: "Tu s\u1EEDa"
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: "rmms-inspect__kpi-val",
              children: (kpi === null || kpi === void 0 ? void 0 : kpi.repairs) == null ? '—' : kpi.repairs.toLocaleString('vi-VN')
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: "rmms-inspect__kpi-chips",
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: "rmms-inspect__kpi-label",
              children: "TS theo lo\u1EA1i"
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
              className: "rmms-inspect__chip-row",
              children: typeChips.length ? typeChips.slice(0, 12).map(function (t) {
                return /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                  className: "rmms-inspect__chip",
                  children: [(0,mapAssetIcons/* typeLabel */.Dd)(t.type), " \xB7 ", t.count.toLocaleString('vi-VN')]
                }, t.type);
              }) : /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: "rmms-inspect__chip rmms-inspect__chip--empty",
                children: routeName ? '0 loại' : 'Chọn TS có tuyến'
              })
            })]
          })]
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-map-popup__meta",
        children: [model.snapped === true ? 'snap tim đường' : 'raw', " \xB7 EPSG:4326", loading ? ' · đang tải hộ chiếu…' : '']
      })]
    })
  });
};
;// ./src/shared/map/GisPatrolInspectPanel.tsx







function GisPatrolInspectPanel_dash(s) {
  var t = String(s !== null && s !== void 0 ? s : '').trim();
  return t || '—';
}
function formatWhen(iso) {
  if (!iso) return '';
  var d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('vi-VN', {
    hour12: false
  });
}

/** MAP-POPUP-INSPECT + GALLERY-PATROL — FileService resign (`GAP-MAP-PATROL-PHOTO-01`). */
var GisPatrolInspectPanel = function GisPatrolInspectPanel(_ref) {
  var _model$employeeCode, _model$chainageLabel;
  var model = _ref.model,
    onClose = _ref.onClose,
    className = _ref.className;
  var toast = (0,linm_web_common_components_dist/* useAppToast */.Sf6)();
  var toastRef = external_react_["default"].useRef(toast);
  toastRef.current = toast;
  external_react_["default"].useEffect(function () {
    (0,mapAssetIcons/* ensureAssetIconStyles */.sW)();
  }, []);
  var fileIds = external_react_["default"].useMemo(function () {
    return asFileServiceGuids(model === null || model === void 0 ? void 0 : model.photoLocalIds);
  }, [model === null || model === void 0 ? void 0 : model.photoLocalIds]);
  var onGalleryError = external_react_["default"].useCallback(function (message) {
    toastRef.current.warning(message || 'Không tải được ảnh');
  }, []);
  if (!model) return null;
  var kind = checkInKindOf(model);
  var fill = CHECKIN_PIN[kind].fill;
  var when = formatWhen(model.checkedAt);
  var snap = model.snapped === true ? 'snap tuyến chính' : 'raw';
  return /*#__PURE__*/(0,jsx_runtime.jsx)("aside", {
    className: className,
    "data-testid": "rmms-patrol-inspect",
    "data-zone": "MAP-POPUP-INSPECT",
    "aria-label": "Chi ti\u1EBFt \u0111i\u1EC3m tu\u1EA7n",
    children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: "rmms-map-popup rmms-inspect",
      children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-map-popup__row",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__k",
          children: "H\u1ECD t\xEAn:"
        }), ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__v rmms-map-popup__v--name",
          children: GisPatrolInspectPanel_dash(model.personName)
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-map-popup__row",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__k",
          children: "M\xE3 NV:"
        }), ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__v",
          children: GisPatrolInspectPanel_dash((_model$employeeCode = model.employeeCode) !== null && _model$employeeCode !== void 0 ? _model$employeeCode : undefined)
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-map-popup__row",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__k",
          children: "Ch\u1EE9c v\u1EE5:"
        }), ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__v",
          children: GisPatrolInspectPanel_dash(model.jobTitle)
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-map-popup__row",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__k",
          children: "T\xEAn v\u1ECB tr\xED:"
        }), ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__v",
          children: GisPatrolInspectPanel_dash(model.placeName)
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-map-popup__row",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__k",
          children: "Tuy\u1EBFn \u0111\u01B0\u1EDDng:"
        }), ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__v",
          children: GisPatrolInspectPanel_dash(model.route)
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-map-popup__row",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__k",
          children: "L\xFD tr\xECnh:"
        }), ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__v",
          children: GisPatrolInspectPanel_dash((_model$chainageLabel = model.chainageLabel) !== null && _model$chainageLabel !== void 0 ? _model$chainageLabel : undefined)
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-map-popup__row",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__k",
          children: "GPS:"
        }), ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__v",
          children: Number.isFinite(model.lat) && Number.isFinite(model.lng) ? "".concat(model.lat.toFixed(6), ", ").concat(model.lng.toFixed(6)) : '—'
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-map-popup__row",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__k",
          children: "Gi\u1EDD:"
        }), ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__v",
          children: when || '—'
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-map-popup__row",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__k",
          children: "Tr\u1EA1ng th\xE1i:"
        }), ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__v",
          children: /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
            className: "rmms-map-popup__status",
            style: {
              background: fill
            },
            children: checkInStatusLabel(kind)
          })
        })]
      }), model.content ? /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-map-popup__row",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__k",
          children: "Ghi ch\xFA:"
        }), ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "rmms-map-popup__v",
          children: model.content
        })]
      }) : null, /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-inspect__zone",
        "data-zone": "GALLERY-PATROL",
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
          className: "rmms-inspect__group-title",
          children: "\u1EA2nh tu\u1EA7n \u0111\u01B0\u1EDDng"
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(GisInspectImageGallery/* GisInspectImageGallery */.d, {
          fileIds: fileIds,
          emptyText: "Ch\u01B0a c\xF3 \u1EA3nh",
          onError: onGalleryError
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: "rmms-map-popup__meta",
        children: [snap, " \xB7 EPSG:4326", /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
          type: "button",
          className: "rmms-inspect__close",
          "data-testid": "patrol-inspect-close",
          onClick: onClose,
          children: "\u0110\xF3ng"
        })]
      })]
    })
  });
};
;// ./src/shared/map/MapViewToggleIcon.tsx


/** GIS list SSOT — icon phóng full / thu dock (không chữ Dock/Full). */

var MapViewToggleIcon = function MapViewToggleIcon(_ref) {
  var expanded = _ref.expanded,
    className = _ref.className;
  return expanded ? /*#__PURE__*/(0,jsx_runtime.jsxs)("svg", {
    className: className,
    viewBox: "0 0 24 24",
    width: "18",
    height: "18",
    "aria-hidden": "true",
    focusable: "false",
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("rect", {
      x: "2.5",
      y: "2.5",
      width: "19",
      height: "19",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.7",
      rx: "0.5"
    }), /*#__PURE__*/(0,jsx_runtime.jsx)("rect", {
      x: "11.5",
      y: "4",
      width: "8.5",
      height: "8.5",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.4",
      strokeDasharray: "2.2 1.8"
    }), /*#__PURE__*/(0,jsx_runtime.jsx)("path", {
      d: "M18.2 5.8 L12.5 11.5",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.7",
      strokeLinecap: "round"
    }), /*#__PURE__*/(0,jsx_runtime.jsx)("path", {
      d: "M12.5 7.8 V11.5 H16.2",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })]
  }) : /*#__PURE__*/(0,jsx_runtime.jsxs)("svg", {
    className: className,
    viewBox: "0 0 24 24",
    width: "18",
    height: "18",
    "aria-hidden": "true",
    focusable: "false",
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("rect", {
      x: "2.5",
      y: "2.5",
      width: "19",
      height: "19",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.4",
      strokeDasharray: "2.2 1.8",
      rx: "0.5"
    }), /*#__PURE__*/(0,jsx_runtime.jsx)("rect", {
      x: "4",
      y: "11.5",
      width: "8.5",
      height: "8.5",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.7"
    }), /*#__PURE__*/(0,jsx_runtime.jsx)("path", {
      d: "M13.2 10.8 L18.5 5.5",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.7",
      strokeLinecap: "round"
    }), /*#__PURE__*/(0,jsx_runtime.jsx)("path", {
      d: "M14.2 5.5 H18.5 V9.8",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })]
  });
};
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./src/shared/map/GisMapSideTabs.module.css
var GisMapSideTabs_module = __webpack_require__(9685);
;// ./src/shared/map/GisMapSideTabs.module.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(GisMapSideTabs_module/* default */.A, options);




       /* harmony default export */ const map_GisMapSideTabs_module = (GisMapSideTabs_module/* default */.A && GisMapSideTabs_module/* default */.A.locals ? GisMapSideTabs_module/* default */.A.locals : undefined);

;// ./src/shared/map/GisMapSideTabs.tsx




var GIS_SIDE_TAB_ITEMS = [['layers', 'Lớp'], ['legend', 'Chú giải'], ['props', 'Thuộc tính'], ['results', 'Kết quả']];
function ChevronIcon(_ref) {
  var open = _ref.open;
  return /*#__PURE__*/(0,jsx_runtime.jsx)("svg", {
    className: map_GisMapSideTabs_module.ico,
    viewBox: "0 0 24 24",
    width: "18",
    height: "18",
    "aria-hidden": "true",
    focusable: "false",
    children: open ? /*#__PURE__*/(0,jsx_runtime.jsx)("path", {
      d: "M6 9.5 L12 15.5 L18 9.5",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }) : /*#__PURE__*/(0,jsx_runtime.jsx)("path", {
      d: "M6 14.5 L12 8.5 L18 14.5",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })
  });
}

/** Tab title row — stacked: height 44px + chevron ẩn/hiện nội dung (full map). */
var GisMapSideTabs = function GisMapSideTabs(_ref2) {
  var _ref2$tabs = _ref2.tabs,
    tabs = _ref2$tabs === void 0 ? GIS_SIDE_TAB_ITEMS : _ref2$tabs,
    active = _ref2.active,
    onSelect = _ref2.onSelect,
    stacked = _ref2.stacked,
    bodyOpen = _ref2.bodyOpen,
    onToggleBody = _ref2.onToggleBody,
    tabClassName = _ref2.tabClassName,
    tabOnClassName = _ref2.tabOnClassName;
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: "".concat(map_GisMapSideTabs_module.row, " ").concat(tabClassName !== null && tabClassName !== void 0 ? tabClassName : '').trim(),
    "data-gis-map-side-tabs": true,
    "data-testid": "gis-side-tabs",
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: map_GisMapSideTabs_module.tabs,
      role: "tablist",
      children: tabs.map(function (_ref3) {
        var _ref4 = (0,slicedToArray/* default */.A)(_ref3, 2),
          id = _ref4[0],
          label = _ref4[1];
        return /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
          type: "button",
          role: "tab",
          "aria-selected": active === id,
          "data-testid": "gis-side-tab-".concat(id),
          className: active === id ? tabOnClassName : undefined,
          onClick: function onClick() {
            return onSelect(id);
          },
          children: label
        }, id);
      })
    }), stacked ? /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
      type: "button",
      className: map_GisMapSideTabs_module.toggle,
      "data-testid": "gis-side-body-toggle",
      "data-action": "gis-side-body-toggle",
      title: bodyOpen ? 'Ẩn nội dung — hiện full bản đồ' : 'Hiện nội dung tab',
      "aria-label": bodyOpen ? 'Ẩn nội dung tab' : 'Hiện nội dung tab',
      "aria-expanded": bodyOpen,
      onClick: onToggleBody,
      children: /*#__PURE__*/(0,jsx_runtime.jsx)(ChevronIcon, {
        open: bodyOpen
      })
    }) : null]
  });
};
// EXTERNAL MODULE: ./src/config/gisMapRuntime.ts
var gisMapRuntime = __webpack_require__(8857);
;// ./src/shared/map/GisTileFetchToggle.tsx





var OPTIONS = [{
  id: 'real',
  label: 'Live',
  title: 'Tải tile BFF thật — bỏ HTTP cache (Network hiện .pbf khi zoom)'
}, {
  id: 'cache',
  label: 'Cache',
  title: 'Dùng HTTP cache trình duyệt (prod). Zoom có thể không request nếu ô đã cache.'
}];
function GisTileFetchToggle(_ref) {
  var clipLayerRef = _ref.clipLayerRef,
    clipStyle = _ref.clipStyle,
    groupClassName = _ref.groupClassName,
    activeClassName = _ref.activeClassName;
  var _useState = (0,external_react_.useState)(gisMapRuntime/* gisTileFetchMode */.rp),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    mode = _useState2[0],
    setMode = _useState2[1];
  return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    className: groupClassName,
    role: "group",
    "aria-label": "Ngu\u1ED3n tile n\u1EC1n",
    children: OPTIONS.map(function (opt) {
      return /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
        type: "button",
        className: mode === opt.id ? activeClassName : undefined,
        "data-gis-tiles": opt.id,
        title: opt.title,
        "aria-label": opt.title,
        "aria-pressed": mode === opt.id,
        onClick: function onClick() {
          if (mode === opt.id) return;
          (0,gisMapRuntime/* setGisTileFetchMode */.Zv)(opt.id);
          setMode(opt.id);
          var layer = clipLayerRef.current;
          if (layer) (0,clip/* applyClipBasemapStyle */.Vl)(layer, clipStyle);
        },
        children: opt.label
      }, opt.id);
    })
  });
}
// EXTERNAL MODULE: ./src/shared/map/gisMapPageFill.ts
var gisMapPageFill = __webpack_require__(5153);
;// ./src/shared/map/useGisSideDock.ts





/** Matches existing GIS `.app` stack — `max-width: 960px` (không invent breakpoint). */
var GIS_MAP_STACK_MQ = '(max-width: 960px)';
function useGisMapStacked() {
  var _useState = (0,external_react_.useState)(function () {
      return typeof window !== 'undefined' && window.matchMedia(GIS_MAP_STACK_MQ).matches;
    }),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    stacked = _useState2[0],
    setStacked = _useState2[1];
  (0,external_react_.useEffect)(function () {
    var mq = window.matchMedia(GIS_MAP_STACK_MQ);
    var sync = function sync() {
      return setStacked(mq.matches);
    };
    var timer = window.setTimeout(function () {
      sync();
      mq.addEventListener('change', sync);
    }, 0);
    return function () {
      window.clearTimeout(timer);
      mq.removeEventListener('change', sync);
    };
  }, []);
  return stacked;
}

/**
 * Side dock tabs — desktop: body always on.
 * Stacked (≤960): tab title 44px · body show/hide.
 * Mobile small: default hide body (full map).
 */
function useGisSideDock() {
  var initial = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'layers';
  var _useDeviceContentSize = (0,linm_web_common_components_dist/* useDeviceContentSize */._TE)(),
    isSmall = _useDeviceContentSize.isSmall;
  var stacked = useGisMapStacked();
  var _useState3 = (0,external_react_.useState)(initial),
    _useState4 = (0,slicedToArray/* default */.A)(_useState3, 2),
    sideTab = _useState4[0],
    setSideTabState = _useState4[1];
  var _useState5 = (0,external_react_.useState)(function () {
      return !isSmall;
    }),
    _useState6 = (0,slicedToArray/* default */.A)(_useState5, 2),
    sideBodyOpen = _useState6[0],
    setSideBodyOpen = _useState6[1];
  (0,external_react_.useEffect)(function () {
    var timer = window.setTimeout(function () {
      return (0,gisMapPageFill/* ensureGisMapPageFill */.U)();
    }, 0);
    return function () {
      return window.clearTimeout(timer);
    };
  }, []);
  var setSideTab = (0,external_react_.useCallback)(function (tab) {
    setSideTabState(tab);
    setSideBodyOpen(true);
  }, []);
  var onTabClick = (0,external_react_.useCallback)(function (tab) {
    if (stacked && tab === sideTab && sideBodyOpen) {
      setSideBodyOpen(false);
      return;
    }
    setSideTabState(tab);
    if (stacked) setSideBodyOpen(true);
  }, [stacked, sideTab, sideBodyOpen]);
  var toggleBody = (0,external_react_.useCallback)(function () {
    setSideBodyOpen(function (open) {
      return !open;
    });
  }, []);
  (0,external_react_.useEffect)(function () {
    var timer = window.setTimeout(function () {
      if (!stacked) setSideBodyOpen(true);
    }, 0);
    return function () {
      return window.clearTimeout(timer);
    };
  }, [stacked]);
  return {
    sideTab: sideTab,
    setSideTab: setSideTab,
    onTabClick: onTabClick,
    sideBodyOpen: sideBodyOpen,
    setSideBodyOpen: setSideBodyOpen,
    toggleBody: toggleBody,
    stacked: stacked,
    isSmall: isSmall
  };
}
;// ./src/shared/map/index.ts



















/***/ },

/***/ 5126
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   $1: () => (/* reexport safe */ _linm_soft_org_linm_web_map_components__WEBPACK_IMPORTED_MODULE_0__.$1),
/* harmony export */   C$: () => (/* reexport safe */ _linm_soft_org_linm_web_map_components__WEBPACK_IMPORTED_MODULE_0__.C$),
/* harmony export */   DL: () => (/* reexport safe */ _linm_soft_org_linm_web_map_components__WEBPACK_IMPORTED_MODULE_0__.DL),
/* harmony export */   sM: () => (/* reexport safe */ _linm_soft_org_linm_web_map_components__WEBPACK_IMPORTED_MODULE_0__.sM)
/* harmony export */ });
/* harmony import */ var _linm_soft_org_linm_web_map_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9368);


/***/ },

/***/ 4924
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Dd: () => (/* binding */ typeLabel),
/* harmony export */   Hg: () => (/* binding */ assetIconHtml),
/* harmony export */   L6: () => (/* binding */ formatClusterCount),
/* harmony export */   MA: () => (/* binding */ assetMeta),
/* harmony export */   Sr: () => (/* binding */ buildMapPopupHtml),
/* harmony export */   fj: () => (/* binding */ assetCodeForType),
/* harmony export */   lV: () => (/* binding */ createClusterLeafletIcon),
/* harmony export */   sB: () => (/* binding */ ASSET_DISPLAY_MARKER_OPTS),
/* harmony export */   sW: () => (/* binding */ ensureAssetIconStyles),
/* harmony export */   tu: () => (/* binding */ createAssetLeafletIcon),
/* harmony export */   yI: () => (/* binding */ bindAssetPopup)
/* harmony export */ });
/* unused harmony exports ASSET_CODE_META, ASSET_CODE_ORDER, USE_STATUS_META, MOCK_MAP_PINS, assetCodeFromId, TYPE_ASSET_CODE, TYPE_LABEL, assetIconBareHtml, ASSET_ICON_SIZE, ASSET_ICON_ANCHOR, ASSET_POPUP_ANCHOR, clusterIconSize, createTypeClusterLeafletIcon, buildAssetLegendHtml */
/* harmony import */ var _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6441);
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/**
 * Shared map REF — 32 mã tài sản đường.
 * Pictogram theo hình thực tế VN · QCVN 41:2019/2024/BGTVT.
 * Parity: Demo p/js/rmms-map-asset-icons.js
 */

;
var W = _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.bodyWhite;
var INK = _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.ink;
var ST = '#ffffff'; /* outline trên map */

var ASSET_CODE_META = {
  TD: {
    label: 'Tuyến đường',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.guideBlue,
    glyph: 'TD',
    note: 'Trục tuyến',
    geom: 'LineString',
    pict: 'corridor'
  },
  KM: {
    label: 'Cột Km',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.qlRed,
    glyph: 'Km',
    note: 'QCVN · đầu bán nguyệt đỏ (QL) · thân trắng · chữ đen · transparent',
    geom: 'Point',
    pict: 'km'
  },
  CH: {
    label: 'Cọc H',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.qlRed,
    glyph: 'H',
    note: 'QCVN · đỉnh đỏ · thân trắng · chữ H',
    geom: 'Point',
    pict: 'h'
  },
  DN: {
    label: 'Điểm đấu nối',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.nodeNeutral,
    glyph: 'DN',
    note: 'QCVN: gần W.205/W.207 · glyph chữ Y/T đen · không tím',
    geom: 'Point',
    pict: 'merge'
  },
  DQ: {
    label: 'Đinh phản quang',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.studAmber,
    glyph: 'DQ',
    note: 'Điều 61 · đinh PQ vàng/trắng',
    geom: 'Point',
    pict: 'stud'
  },
  TL: {
    label: 'Tà luy',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.earth,
    glyph: 'TL',
    note: 'Mái tà luy (công trình)',
    geom: 'Polygon',
    pict: 'slope'
  },
  VK: {
    label: 'Vạch kẻ đường',
    color: '#334155',
    glyph: 'VK',
    note: 'PL G · vạch trắng/vàng',
    geom: 'LineString',
    pict: 'marking'
  },
  GT: {
    label: 'Gờ giảm tốc',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.speedBumpYellow,
    glyph: 'GT',
    note: 'Module cao su · vàng/đen xen kẽ · vân chevron · QĐ 1578',
    geom: 'LineString',
    pict: 'hump'
  },
  TC: {
    label: 'Tường chắn',
    color: '#78716C',
    glyph: 'TC',
    note: 'Tường bê tông',
    geom: 'Polygon',
    pict: 'wall'
  },
  THC: {
    label: 'Cọc thủy chí',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.culvertConcrete,
    glyph: 'TH',
    note: 'Cọc đo mực nước',
    geom: 'Point',
    pict: 'gauge'
  },
  CAU: {
    label: 'Cầu',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark,
    glyph: 'CẦU',
    note: 'Kết cấu xám · không xanh dương · W.212 chỉ «cầu hẹp»',
    geom: 'Polygon',
    pict: 'bridge'
  },
  HAM: {
    label: 'Hầm',
    color: '#1e3a5f',
    glyph: 'HẦM',
    note: 'Hầm đường bộ · pict tunnel SSOT',
    geom: 'Point',
    pict: 'tunnel'
  },
  HL: {
    label: 'Hộ lan',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanize,
    glyph: 'HL',
    note: 'Ch.15 · W-beam mạ kẽm',
    geom: 'LineString',
    pict: 'guardrail'
  },
  BB: {
    label: 'Biển báo',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.warnYellow,
    glyph: 'BB',
    note: 'Default nhóm W · tam giác vàng viền đỏ',
    geom: 'Point',
    pict: 'sign'
  },
  CT: {
    label: 'Cọc tiêu',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.delineatorRed,
    glyph: 'CT',
    note: 'QCVN 41:2024 Điều 53 · thân trắng · đỉnh đỏ 10cm · không multi-sọc',
    geom: 'Point',
    pict: 'delineator'
  },
  CN: {
    label: 'Cống ngang',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.culvertConcrete,
    glyph: 'CN',
    note: 'Cống bê tông (ngoài PL biển)',
    geom: 'Point',
    pict: 'culvert'
  },
  MLG: {
    label: 'Mốc lộ giới',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.concrete,
    glyph: 'ML',
    note: 'Ch.13 · PL I Hình I.4 · bê tông · không xanh lá',
    geom: 'Point',
    pict: 'boundary'
  },
  RD: {
    label: 'Rãnh đỉnh',
    color: '#0E7490',
    glyph: 'RĐ',
    note: 'Rãnh đỉnh',
    geom: 'LineString',
    pict: 'ditch'
  },
  NL: {
    label: 'Nền / lề đường',
    color: '#57534E',
    glyph: 'NL',
    note: 'Nền · lề',
    geom: 'Polygon',
    pict: 'shoulder'
  },
  KC: {
    label: 'Kết cấu mặt đường',
    color: '#44403C',
    glyph: 'KC',
    note: 'Lớp mặt đường',
    geom: 'Polygon',
    pict: 'pavement'
  },
  RDOC: {
    label: 'Rãnh dọc',
    color: '#155E75',
    glyph: 'RDo',
    note: 'Rãnh dọc',
    geom: 'LineString',
    pict: 'ditch'
  },
  DD: {
    label: 'Đoạn đường',
    color: '#115E59',
    glyph: 'ĐĐ',
    note: 'Section',
    geom: 'LineString',
    pict: 'corridor'
  },
  CS: {
    label: 'Chiếu sáng',
    color: '#CA8A04',
    glyph: 'CS',
    note: 'Trụ đèn',
    geom: 'Point',
    pict: 'lamp'
  },
  CD: {
    label: 'Cống dọc',
    color: '#0284C7',
    glyph: 'CD',
    note: 'Cống dọc',
    geom: 'LineString',
    pict: 'ditch'
  },
  CC: {
    label: 'Cống chui',
    color: '#1E40AF',
    glyph: 'CC',
    note: 'Cống chui',
    geom: 'Point',
    pict: 'tunnel'
  },
  BUS: {
    label: 'Điểm dừng bus',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.guideBlue,
    glyph: 'BU',
    note: 'I.434a · biển chỉ dẫn xanh',
    geom: 'Point',
    pict: 'busstop'
  },
  BX: {
    label: 'Bến xe',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.guideBlue,
    glyph: 'BX',
    note: 'Bến xe · chỉ dẫn xanh',
    geom: 'Polygon',
    pict: 'depot'
  },
  KE: {
    label: 'Kè / tường chắn',
    color: '#B45309',
    glyph: 'KE',
    note: 'Kè đá (công trình)',
    geom: 'Polygon',
    pict: 'revetment'
  },
  MD: {
    label: 'Mái dốc',
    color: '#92400E',
    glyph: 'MD',
    note: 'Mái dốc',
    geom: 'Polygon',
    pict: 'slope'
  },
  HT: {
    label: 'Công trình HTKT',
    color: '#475569',
    glyph: 'HT',
    note: 'Nắp hố / tủ',
    geom: 'Point',
    pict: 'utility'
  },
  GPC: {
    label: 'Giải phân cách',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark,
    glyph: 'GP',
    note: 'Ch.15 · barrier xám · mũi đảo vạch 8.1',
    geom: 'LineString',
    pict: 'median'
  },
  NH: {
    label: 'Nhà hạt',
    color: '#0F172A',
    glyph: 'NH',
    note: 'Nhà hạt QLĐB',
    geom: 'Polygon',
    pict: 'station'
  },
  NG: {
    label: 'Nút giao',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.warnYellow,
    glyph: 'NG',
    note: 'W.205 giao nhau · vàng/đen · không tím',
    geom: 'Point',
    pict: 'cross'
  },
  CAM: {
    label: 'Camera ITS',
    color: '#0EA5E9',
    glyph: 'CAM',
    note: 'ITS camera · Online xanh / Offline xám',
    geom: 'Point',
    pict: 'pin'
  },
  GC: {
    label: 'Gương cầu',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanize,
    glyph: 'GC',
    note: 'Gương cầu lồi',
    geom: 'Point',
    pict: 'stud'
  },
  SPW: {
    label: 'Đường tràn',
    color: '#0284C7',
    glyph: 'ĐT',
    note: 'Đường tràn / spillway',
    geom: 'Point',
    pict: 'culvert'
  },
  PON: {
    label: 'Cầu phao',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark,
    glyph: 'CP',
    note: 'Cầu phao',
    geom: 'Polygon',
    pict: 'bridge'
  },
  FER: {
    label: 'Bến phà',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.guideBlue,
    glyph: 'PHÀ',
    note: 'Bến phà',
    geom: 'Point',
    pict: 'depot'
  },
  TFP: {
    label: 'Trạm thu phí',
    color: '#0F172A',
    glyph: 'TP',
    note: 'Trạm thu phí / trạm cân',
    geom: 'Point',
    pict: 'station'
  },
  TDN: {
    label: 'Trạm dừng nghỉ',
    color: _rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.guideBlue,
    glyph: 'TN',
    note: 'Trạm dừng nghỉ / bãi đỗ',
    geom: 'Polygon',
    pict: 'depot'
  },
  TS: {
    label: 'Tài sản',
    color: '#475569',
    glyph: 'TS',
    note: 'Fallback',
    geom: 'Point',
    pict: 'pin'
  }
};
var ASSET_CODE_ORDER = Object.keys(ASSET_CODE_META).filter(function (c) {
  return c !== 'TS';
});
var USE_STATUS_META = {
  ok: {
    label: 'Đang dùng',
    ring: '#047857',
    badge: '✓'
  },
  broken: {
    label: 'Lỗi / hỏng',
    ring: '#B91C1C',
    badge: '!'
  }
};

/** Mock points — show full icon set trên map confirm */
var MOCK_MAP_PINS = ASSET_CODE_ORDER.map(function (code, i) {
  var col = i % 8;
  var row = Math.floor(i / 8);
  return {
    id: "MOCK-".concat(code),
    assetCode: code,
    code: "".concat(code, "-").concat(String(i + 1).padStart(3, '0')),
    name: ASSET_CODE_META[code].label,
    lat: 18.74 - row * 0.012,
    lng: 105.7 + col * 0.014,
    status: i % 5 === 0 ? 'broken' : 'ok'
  };
});
function assetCodeFromId(id) {
  var s = String(id || '');
  var mid = /-([A-Z]{2,4})-/i.exec(s);
  if (mid && ASSET_CODE_META[mid[1].toUpperCase()]) return mid[1].toUpperCase();
  var tail = /(?:^|-)([A-Z]{2,4})(?:-\d+)?$/i.exec(s);
  if (tail && ASSET_CODE_META[tail[1].toUpperCase()]) return tail[1].toUpperCase();
  if (/bien|bb/i.test(s)) return 'BB';
  if (/cot.?km|\bkm\b/i.test(s)) return 'KM';
  if (/ho.?lan|hl/i.test(s)) return 'HL';
  if (/cau|bridge/i.test(s)) return 'CAU';
  if (/ham|tunnel/i.test(s)) return 'HAM';
  return 'TS';
}
function assetMeta(code) {
  return ASSET_CODE_META[String(code || '').toUpperCase()] || ASSET_CODE_META.TS;
}

/** DB `type` (gov-vn) → mã icon QCVN. Khớp BE AssetCodeForType. */
var TYPE_ASSET_CODE = {
  KM_POST: 'KM',
  DELINEATOR: 'CT',
  TRAFFIC_SIGN: 'BB',
  CONVEX_MIRROR: 'GC',
  GANTRY_SIGN: 'BB',
  GUARDRAIL: 'HL',
  NOISE_BARRIER: 'TC',
  DITCH: 'CD',
  CULVERT_L: 'CD',
  CULVERT_X: 'CN',
  SPILLWAY: 'SPW',
  RETAINING: 'KE',
  SLOPE_PROTECT: 'MD',
  INTERCHANGE: 'NG',
  MEDIAN: 'GPC',
  LIGHTING: 'CS',
  BRIDGE: 'CAU',
  PONTOON: 'PON',
  FERRY: 'FER',
  TUNNEL: 'HAM',
  UNDERPASS: 'CC',
  BUS_STOP: 'BUS',
  BUS_STATION: 'BX',
  STATION_HOUSE: 'NH',
  TOLL: 'TFP',
  WEIGH_STATION: 'TFP',
  PARKING: 'TDN',
  REST_AREA: 'TDN',
  RAIL_CROSS: 'NG',
  ROW_UTIL: 'HT',
  LAND_ROW: 'HT',
  ITS_CAMERA: 'CAM',
  PAVEMENT: 'KC',
  ROAD_MARKING: 'VK',
  ROAD_STUD: 'DQ',
  BOUNDARY: 'MLG',
  SHOULDER: 'NL',
  COUNT_STATION: 'THC'
};
function assetCodeForType(type) {
  var key = String(type || '').trim().toUpperCase();
  return TYPE_ASSET_CODE[key] || 'TS';
}

/** DB `type` → tên loại tài sản (catalog KCHT). Không gộp theo 9 bucket vẽ. */
var TYPE_LABEL = {
  PAVEMENT: 'Mặt đường',
  BRIDGE: 'Cầu',
  TUNNEL: 'Hầm',
  CULVERT_X: 'Cống thoát nước ngang',
  CULVERT_L: 'Cống dọc',
  UNDERPASS: 'Hầm chui dân sinh',
  TRAFFIC_SIGN: 'Biển báo',
  DELINEATOR: 'Cọc tiêu / cọc H',
  KM_POST: 'Cột Km',
  MEDIAN: 'Dải phân cách giữa',
  ANTI_GLARE: 'Tấm chống chói',
  TRAFFIC_ISLAND: 'Đảo giao thông',
  ROAD_STUD: 'Đinh phản quang',
  GUARDRAIL: 'Hộ lan / tôn sóng',
  ROAD_MARKING: 'Vạch sơn',
  CRASH_CUSHION: 'Thùng giảm chấn',
  CONVEX_MIRROR: 'Gương cầu',
  TRAFFIC_SIGNAL: 'Đèn tín hiệu',
  BOUNDARY: 'Mốc lộ giới / GPMB',
  DITCH: 'Rãnh / cống dọc',
  RETAINING: 'Kè / tường chắn',
  SHOULDER: 'Lề đường / hàng rào',
  SLOPE_PROTECT: 'Bảo vệ mái dốc',
  LIGHTING: 'Chiếu sáng đường',
  GREEN: 'Cây xanh / thảm cỏ',
  INTERCHANGE: 'Nút giao đường bộ',
  GANTRY_SIGN: 'Giá long môn / cột cần',
  ROW_UTIL: 'CT HTKT trong HLATĐB',
  STATION_HOUSE: 'Nhà hạt QLĐB',
  BUS_STATION: 'Bến xe buýt / khách',
  BUS_STOP: 'Điểm đỗ / dừng xe',
  RAIL_CROSS: 'Giao bằng đường sắt',
  LAND_ROW: 'Đất thuộc TS hạ tầng',
  EMS_POST: 'Trạm trực cấp cứu',
  TOLL: 'Trạm thu phí',
  FERRY: 'Bến phà',
  REST_AREA: 'Trạm dừng nghỉ',
  PARKING: 'Bãi đỗ xe',
  WEIGH_STATION: 'Trạm cân',
  COUNT_STATION: 'Trạm đếm xe',
  RESCUE_STATION: 'Trạm cứu nạn',
  ITS_CAMERA: 'Camera ITS',
  NOISE_BARRIER: 'Tường chống ồn',
  PONTOON: 'Cầu phao',
  RESCUE_VEHICLE: 'Xe cứu hộ',
  SPILLWAY: 'Tràn'
};
function typeLabel(type) {
  var key = String(type || '').trim().toUpperCase();
  if (TYPE_LABEL[key]) return TYPE_LABEL[key];
  var ac = assetCodeForType(key);
  if (ac !== 'TS') return assetMeta(ac).label;
  return key.replace(/_/g, ' ');
}
function wrap(body) {
  return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"28\" height=\"34\" viewBox=\"0 0 28 34\" fill=\"none\" aria-hidden=\"true\">".concat(body, "</svg>");
}

/** Pictogram — KHÔNG fill nền viewBox */
function pictogramSvg(code) {
  var pict = assetMeta(code).pict || 'pin';
  switch (pict) {
    case 'km':
      return wrap("\n        <rect x=\"7\" y=\"11\" width=\"14\" height=\"16\" rx=\"1\" fill=\"".concat(W, "\" stroke=\"").concat(ST, "\" stroke-width=\"1.4\"/>\n        <path d=\"M7 11 A7 7 0 0 1 21 11 Z\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.qlRed, "\" stroke=\"").concat(ST, "\" stroke-width=\"1\"/>\n        <text x=\"14\" y=\"23\" text-anchor=\"middle\" fill=\"").concat(INK, "\" font-size=\"7\" font-weight=\"800\" font-family=\"system-ui,sans-serif\">Km</text>\n        <rect x=\"12.5\" y=\"27\" width=\"3\" height=\"5\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke=\"").concat(ST, "\" stroke-width=\"0.6\"/>"));
    case 'h':
      return wrap("\n        <rect x=\"10\" y=\"4\" width=\"8\" height=\"22\" rx=\"1\" fill=\"".concat(W, "\" stroke=\"").concat(ST, "\" stroke-width=\"1.3\"/>\n        <rect x=\"10\" y=\"4\" width=\"8\" height=\"5\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.qlRed, "\"/>\n        <text x=\"14\" y=\"22\" text-anchor=\"middle\" fill=\"").concat(INK, "\" font-size=\"9\" font-weight=\"800\" font-family=\"system-ui,sans-serif\">H</text>\n        <rect x=\"11.5\" y=\"26\" width=\"5\" height=\"5\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke=\"").concat(ST, "\" stroke-width=\"0.5\"/>"));
    case 'sign':
      return wrap("\n        <polygon points=\"14,2 25.5,23.5 2.5,23.5\" fill=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.warnYellow, "\" stroke=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.warnBorder, "\" stroke-width=\"2\"/>\n        <polygon points=\"14,2 25.5,23.5 2.5,23.5\" fill=\"none\" stroke=\"").concat(ST, "\" stroke-width=\"0.8\" opacity=\"0.9\"/>\n        <text x=\"14\" y=\"18\" text-anchor=\"middle\" fill=\"").concat(INK, "\" font-size=\"11\" font-weight=\"900\" font-family=\"system-ui,sans-serif\">!</text>\n        <rect x=\"12.5\" y=\"24\" width=\"3\" height=\"8\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke=\"").concat(ST, "\" stroke-width=\"0.5\"/>"));
    case 'delineator':
      /* QCVN 41:2024 Điều 53 — thân sáng + viền tối để đọc được trên OSM/PCI */
      return wrap("\n        <ellipse cx=\"14\" cy=\"31\" rx=\"5.5\" ry=\"2\" fill=\"#334155\" stroke=\"#0F172A\" stroke-width=\"0.8\"/>\n        <rect x=\"10\" y=\"3\" width=\"8\" height=\"26\" rx=\"1.5\" fill=\"#F1F5F9\" stroke=\"#0F172A\" stroke-width=\"1.6\"/>\n        <rect x=\"10\" y=\"3\" width=\"8\" height=\"6\" fill=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.delineatorRed, "\" stroke=\"#0F172A\" stroke-width=\"1.2\"/>\n        <rect x=\"11.5\" y=\"11\" width=\"5\" height=\"2\" fill=\"#CBD5E1\"/>\n        <rect x=\"11.5\" y=\"16\" width=\"5\" height=\"2\" fill=\"#CBD5E1\"/>"));
    case 'guardrail':
      return wrap("\n        <path d=\"M2 11 Q8 4 14 11 Q20 18 26 11\" fill=\"none\" stroke=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanize, "\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n        <path d=\"M2 11 Q8 4 14 11 Q20 18 26 11\" fill=\"none\" stroke=\"").concat(ST, "\" stroke-width=\"1\" opacity=\"0.7\"/>\n        <path d=\"M2 17 Q8 10 14 17 Q20 24 26 17\" fill=\"none\" stroke=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n        <rect x=\"6\" y=\"17\" width=\"2.2\" height=\"12\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke=\"").concat(ST, "\" stroke-width=\"0.5\"/>\n        <rect x=\"19.8\" y=\"17\" width=\"2.2\" height=\"12\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke=\"").concat(ST, "\" stroke-width=\"0.5\"/>"));
    case 'stud':
      return wrap("\n        <ellipse cx=\"14\" cy=\"18\" rx=\"9\" ry=\"6.5\" fill=\"#1E293B\" stroke=\"".concat(ST, "\" stroke-width=\"1.2\"/>\n        <ellipse cx=\"14\" cy=\"16.5\" rx=\"6.5\" ry=\"4.5\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.studAmber, "\" stroke=\"#F59E0B\" stroke-width=\"1\"/>\n        <ellipse cx=\"12\" cy=\"14.5\" rx=\"2.2\" ry=\"1.3\" fill=\"#FEF9C3\" opacity=\"0.9\"/>"));
    case 'lamp':
      return wrap("\n        <rect x=\"12.5\" y=\"13\" width=\"3\" height=\"17\" fill=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke=\"").concat(ST, "\" stroke-width=\"0.7\"/>\n        <path d=\"M14 13 C14 13 6.5 11 5.5 7 C8 5 14 6 14 6\" fill=\"none\" stroke=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n        <ellipse cx=\"6\" cy=\"6.5\" rx=\"4\" ry=\"3\" fill=\"#FDE68A\" stroke=\"#CA8A04\" stroke-width=\"1\"/>\n        <ellipse cx=\"5\" cy=\"5.8\" rx=\"1.4\" ry=\"0.9\" fill=\"#FFFBEB\" opacity=\"0.85\"/>"));
    case 'bridge':
      /* Tài sản cầu: kết cấu xám — không xanh dương */
      return wrap("\n        <path d=\"M2 24 L6 16 L22 16 L26 24\" fill=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.concrete, "\" stroke=\"").concat(ST, "\" stroke-width=\"1\"/>\n        <rect x=\"4\" y=\"14\" width=\"20\" height=\"3\" rx=\"0.5\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke=\"").concat(ST, "\" stroke-width=\"0.9\"/>\n        <path d=\"M8 14 Q14 7 20 14\" fill=\"none\" stroke=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanize, "\" stroke-width=\"1.6\"/>\n        <rect x=\"7\" y=\"24\" width=\"3\" height=\"7\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke=\"").concat(ST, "\" stroke-width=\"0.5\"/>\n        <rect x=\"18\" y=\"24\" width=\"3\" height=\"7\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke=\"").concat(ST, "\" stroke-width=\"0.5\"/>"));
    case 'culvert':
      return wrap("\n        <rect x=\"3\" y=\"19\" width=\"22\" height=\"9\" fill=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.culvertConcrete, "\" stroke=\"").concat(ST, "\" stroke-width=\"0.8\"/>\n        <ellipse cx=\"14\" cy=\"19\" rx=\"9\" ry=\"7.5\" fill=\"#57534E\" stroke=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke-width=\"1.4\"/>\n        <ellipse cx=\"14\" cy=\"19\" rx=\"5\" ry=\"4.2\" fill=\"#292524\"/>"));
    case 'boundary':
      /* PL I Hình I.4 — mốc bê tông · chữ LG */
      return wrap("\n        <path d=\"M8 6 L20 6 L22 28 L6 28 Z\" fill=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.concrete, "\" stroke=\"").concat(ST, "\" stroke-width=\"1.3\"/>\n        <rect x=\"9\" y=\"8\" width=\"10\" height=\"8\" fill=\"").concat(W, "\" stroke=\"").concat(INK, "\" stroke-width=\"0.8\"/>\n        <text x=\"14\" y=\"14\" text-anchor=\"middle\" fill=\"").concat(INK, "\" font-size=\"6\" font-weight=\"800\" font-family=\"system-ui,sans-serif\">LG</text>"));
    case 'gauge':
      return wrap("\n        <rect x=\"11\" y=\"2\" width=\"6\" height=\"27\" rx=\"1\" fill=\"#E0F2FE\" stroke=\"#0369A1\" stroke-width=\"1.2\"/>\n        <line x1=\"11\" y1=\"8\" x2=\"17\" y2=\"8\" stroke=\"#0284C7\" stroke-width=\"1\"/>\n        <line x1=\"11\" y1=\"14\" x2=\"17\" y2=\"14\" stroke=\"#0284C7\" stroke-width=\"1\"/>\n        <line x1=\"11\" y1=\"20\" x2=\"17\" y2=\"20\" stroke=\"#0284C7\" stroke-width=\"1\"/>\n        <rect x=\"11\" y=\"22\" width=\"6\" height=\"7\" fill=\"#0369A1\" opacity=\"0.4\"/>\n        <rect x=\"9.5\" y=\"29\" width=\"9\" height=\"3\" fill=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke=\"").concat(ST, "\" stroke-width=\"0.5\"/>"));
    case 'hump':
      /* Ảnh thực tế: module cao su · vàng/đen xen kẽ · vân chevron · lỗ vít */
      return wrap("\n        <ellipse cx=\"14\" cy=\"29.5\" rx=\"11\" ry=\"2.2\" fill=\"#334155\" opacity=\"0.45\"/>\n        <rect x=\"1.5\" y=\"10\" width=\"25\" height=\"17\" rx=\"2.5\" fill=\"#0F172A\" stroke=\"".concat(ST, "\" stroke-width=\"1.3\"/>\n        <rect x=\"2\" y=\"10.5\" width=\"5.8\" height=\"16\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.speedBumpYellow, "\"/>\n        <rect x=\"13.6\" y=\"10.5\" width=\"5.8\" height=\"16\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.speedBumpYellow, "\"/>\n        <path d=\"M3.2 14.2 L5 17 L6.8 14.2 M3.2 18.5 L5 21.3 L6.8 18.5 M3.2 22.8 L5 25.2 L6.8 22.8\" fill=\"none\" stroke=\"#854D0E\" stroke-width=\"0.95\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M9 14.2 L11 17 L13 14.2 M9 18.5 L11 21.3 L13 18.5 M9 22.8 L11 25.2 L13 22.8\" fill=\"none\" stroke=\"#94A3B8\" stroke-width=\"0.95\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M14.8 14.2 L16.6 17 L18.4 14.2 M14.8 18.5 L16.6 21.3 L18.4 18.5 M14.8 22.8 L16.6 25.2 L18.4 22.8\" fill=\"none\" stroke=\"#854D0E\" stroke-width=\"0.95\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M20.2 14.2 L22.2 17 L24.2 14.2 M20.2 18.5 L22.2 21.3 L24.2 18.5 M20.2 22.8 L22.2 25.2 L24.2 22.8\" fill=\"none\" stroke=\"#94A3B8\" stroke-width=\"0.95\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <circle cx=\"4.9\" cy=\"13.2\" r=\"1.15\" fill=\"#1E293B\" stroke=\"#64748B\" stroke-width=\"0.4\"/>\n        <circle cx=\"4.9\" cy=\"24\" r=\"1.15\" fill=\"#1E293B\" stroke=\"#64748B\" stroke-width=\"0.4\"/>\n        <circle cx=\"16.5\" cy=\"13.2\" r=\"1.15\" fill=\"#1E293B\" stroke=\"#64748B\" stroke-width=\"0.4\"/>\n        <circle cx=\"16.5\" cy=\"24\" r=\"1.15\" fill=\"#1E293B\" stroke=\"#64748B\" stroke-width=\"0.4\"/>"));
    case 'marking':
      return wrap("\n        <rect x=\"3\" y=\"10\" width=\"22\" height=\"14\" rx=\"1.5\" fill=\"#334155\" stroke=\"".concat(ST, "\" stroke-width=\"1\"/>\n        <rect x=\"5\" y=\"15\" width=\"4.5\" height=\"2.5\" fill=\"").concat(W, "\"/>\n        <rect x=\"12\" y=\"15\" width=\"4.5\" height=\"2.5\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.warnYellow, "\"/>\n        <rect x=\"19\" y=\"15\" width=\"4\" height=\"2.5\" fill=\"").concat(W, "\"/>"));
    case 'wall':
      return wrap("\n        <rect x=\"3\" y=\"10\" width=\"22\" height=\"16\" fill=\"#A8A29E\" stroke=\"".concat(ST, "\" stroke-width=\"1\"/>\n        <path d=\"M3 18 H25 M10 10 V26 M17 10 V26\" stroke=\"#78716C\" stroke-width=\"1.2\"/>"));
    case 'slope':
      return wrap("\n        <path d=\"M2 28 L2 17 L26 8 L26 28 Z\" fill=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.earth, "\" stroke=\"").concat(ST, "\" stroke-width=\"1.2\"/>\n        <path d=\"M2 17 L26 8 L26 11 L2 20 Z\" fill=\"#D6D3D1\" opacity=\"0.45\"/>"));
    case 'ditch':
      return wrap("\n        <path d=\"M2 12 L8 22 L20 22 L26 12\" fill=\"none\" stroke=\"#0E7490\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n        <path d=\"M2 12 L8 22 L20 22 L26 12\" fill=\"none\" stroke=\"".concat(ST, "\" stroke-width=\"0.7\" opacity=\"0.6\"/>\n        <path d=\"M8 22 L20 22 L18 28 L10 28 Z\" fill=\"#155E75\"/>\n        <path d=\"M10 24 L18 24\" stroke=\"#67E8F9\" stroke-width=\"1.4\" opacity=\"0.75\"/>"));
    case 'shoulder':
      return wrap("\n        <rect x=\"2\" y=\"14\" width=\"14\" height=\"12\" fill=\"#57534E\" stroke=\"".concat(ST, "\" stroke-width=\"0.8\"/>\n        <rect x=\"16\" y=\"14\" width=\"10\" height=\"12\" fill=\"#A8A29E\" stroke=\"").concat(ST, "\" stroke-width=\"0.8\"/>\n        <path d=\"M16 14 V26\" stroke=\"").concat(W, "\" stroke-width=\"1.4\" stroke-dasharray=\"2 2\"/>"));
    case 'pavement':
      return wrap("\n        <rect x=\"4\" y=\"8\" width=\"20\" height=\"5\" fill=\"#1E293B\" stroke=\"".concat(ST, "\" stroke-width=\"0.6\"/>\n        <rect x=\"4\" y=\"13\" width=\"20\" height=\"5\" fill=\"#57534E\" stroke=\"").concat(ST, "\" stroke-width=\"0.6\"/>\n        <rect x=\"4\" y=\"18\" width=\"20\" height=\"5\" fill=\"#A8A29E\" stroke=\"").concat(ST, "\" stroke-width=\"0.6\"/>\n        <rect x=\"4\" y=\"23\" width=\"20\" height=\"4\" fill=\"#D6D3D1\" stroke=\"").concat(ST, "\" stroke-width=\"0.6\"/>"));
    case 'corridor':
      return wrap("\n        <rect x=\"2\" y=\"12\" width=\"24\" height=\"11\" rx=\"2\" fill=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.guideBlue, "\" stroke=\"").concat(ST, "\" stroke-width=\"1.2\"/>\n        <path d=\"M6 17.5 H22\" stroke=\"#DBEAFE\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\"/>"));
    case 'merge':
      /* W.205e-ish / đấu nối: chữ Y đen · hoặc mini biển W */
      return wrap("\n        <polygon points=\"14,2 25.5,23.5 2.5,23.5\" fill=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.warnYellow, "\" stroke=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.warnBorder, "\" stroke-width=\"1.8\"/>\n        <path d=\"M14 9 L14 18 M14 18 L9 22 M14 18 L19 22\" fill=\"none\" stroke=\"").concat(INK, "\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"12.5\" y=\"24\" width=\"3\" height=\"8\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke=\"").concat(ST, "\" stroke-width=\"0.5\"/>"));
    case 'cross':
      /* W.205a đường giao nhau */
      return wrap("\n        <polygon points=\"14,2 25.5,23.5 2.5,23.5\" fill=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.warnYellow, "\" stroke=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.warnBorder, "\" stroke-width=\"1.8\"/>\n        <path d=\"M14 9 V19 M9 14 H19\" fill=\"none\" stroke=\"").concat(INK, "\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n        <rect x=\"12.5\" y=\"24\" width=\"3\" height=\"8\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke=\"").concat(ST, "\" stroke-width=\"0.5\"/>"));
    case 'tunnel':
      return wrap("\n        <path d=\"M4 28 V14 A10 10 0 0 1 24 14 V28 Z\" fill=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke=\"").concat(ST, "\" stroke-width=\"1.2\"/>\n        <path d=\"M8 28 V16 A6 6 0 0 1 20 16 V28 Z\" fill=\"#0F172A\"/>\n        <rect x=\"2\" y=\"27\" width=\"24\" height=\"4\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.concrete, "\" stroke=\"").concat(ST, "\" stroke-width=\"0.5\"/>"));
    case 'busstop':
      return wrap("\n        <rect x=\"6\" y=\"2\" width=\"16\" height=\"19\" rx=\"2\" fill=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.guideBlue, "\" stroke=\"").concat(ST, "\" stroke-width=\"1.3\"/>\n        <rect x=\"8\" y=\"5.5\" width=\"12\" height=\"8\" rx=\"1\" fill=\"").concat(W, "\"/>\n        <circle cx=\"10.5\" cy=\"12\" r=\"1.4\" fill=\"").concat(INK, "\"/>\n        <circle cx=\"17.5\" cy=\"12\" r=\"1.4\" fill=\"").concat(INK, "\"/>\n        <rect x=\"9\" y=\"6.5\" width=\"10\" height=\"3\" fill=\"#93C5FD\"/>\n        <rect x=\"12.5\" y=\"21\" width=\"3\" height=\"10\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke=\"").concat(ST, "\" stroke-width=\"0.5\"/>"));
    case 'depot':
      return wrap("\n        <path d=\"M2 15 L14 5 L26 15 Z\" fill=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.guideBlue, "\" stroke=\"").concat(ST, "\" stroke-width=\"1\"/>\n        <rect x=\"3\" y=\"15\" width=\"22\" height=\"14\" fill=\"#1E40AF\" stroke=\"").concat(ST, "\" stroke-width=\"1\"/>\n        <rect x=\"10\" y=\"19\" width=\"8\" height=\"10\" fill=\"").concat(W, "\"/>\n        <rect x=\"5\" y=\"17\" width=\"4\" height=\"4\" fill=\"#93C5FD\"/>\n        <rect x=\"19\" y=\"17\" width=\"4\" height=\"4\" fill=\"#93C5FD\"/>"));
    case 'revetment':
      return wrap("\n        <path d=\"M2 28 L8 10 L26 10 L26 28 Z\" fill=\"#B45309\" stroke=\"".concat(ST, "\" stroke-width=\"1.2\"/>\n        <circle cx=\"11\" cy=\"20\" r=\"2.2\" fill=\"#78350F\"/>\n        <circle cx=\"17\" cy=\"22\" r=\"2.6\" fill=\"#92400E\"/>\n        <circle cx=\"22\" cy=\"18\" r=\"1.9\" fill=\"#78350F\"/>"));
    case 'utility':
      return wrap("\n        <rect x=\"5\" y=\"8\" width=\"18\" height=\"18\" rx=\"2\" fill=\"#475569\" stroke=\"".concat(ST, "\" stroke-width=\"1.3\"/>\n        <circle cx=\"14\" cy=\"17\" r=\"5.5\" fill=\"none\" stroke=\"#94A3B8\" stroke-width=\"1.4\"/>\n        <path d=\"M14 11.5 V22.5 M8.5 17 H19.5\" stroke=\"#94A3B8\" stroke-width=\"1.1\"/>"));
    case 'median':
      /* Barrier xám + mũi đảo sọc vàng-đen (vạch 8.1) */
      return wrap("\n        <path d=\"M7 28 L9 10 L19 10 L21 28 Z\" fill=\"".concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanize, "\" stroke=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\" stroke-width=\"1.1\"/>\n        <path d=\"M9 8 L19 8 L17 4 L11 4 Z\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.warnYellow, "\" stroke=\"").concat(INK, "\" stroke-width=\"0.8\"/>\n        <path d=\"M11 7 L15 5 M13 8 L17 6\" stroke=\"").concat(INK, "\" stroke-width=\"1\"/>"));
    case 'station':
      return wrap("\n        <path d=\"M3 15 L14 5 L25 15 Z\" fill=\"#0F172A\" stroke=\"".concat(ST, "\" stroke-width=\"1\"/>\n        <rect x=\"4\" y=\"15\" width=\"20\" height=\"14\" fill=\"#334155\" stroke=\"").concat(ST, "\" stroke-width=\"1\"/>\n        <rect x=\"11\" y=\"19\" width=\"6\" height=\"10\" fill=\"").concat(W, "\"/>\n        <rect x=\"6\" y=\"17\" width=\"3.5\" height=\"3.5\" fill=\"#38BDF8\"/>\n        <rect x=\"18.5\" y=\"17\" width=\"3.5\" height=\"3.5\" fill=\"#38BDF8\"/>\n        <rect x=\"20\" y=\"6\" width=\"1.5\" height=\"8\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.galvanizeDark, "\"/>\n        <path d=\"M21.5 6 L26 8 L21.5 10 Z\" fill=\"").concat(_rmmsAssetColorSsot__WEBPACK_IMPORTED_MODULE_0__/* .ASSET_COLOR_SSOT */ .vz.qlRed, "\"/>"));
    default:
      return wrap("\n        <path d=\"M14 1 C7.5 1 2.5 6.2 2.5 12.8 C2.5 21 14 33 14 33 S25.5 21 25.5 12.8 C25.5 6.2 20.5 1 14 1Z\" fill=\"#475569\" stroke=\"".concat(ST, "\" stroke-width=\"1.4\"/>\n        <circle cx=\"14\" cy=\"13\" r=\"5.5\" fill=\"").concat(W, "\"/>\n        <text x=\"14\" y=\"15.5\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"7\" font-weight=\"800\" font-family=\"system-ui,sans-serif\">TS</text>"));
  }
}
function assetIconHtml(code) {
  var status = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'ok';
  var meta = assetMeta(code);
  var st = USE_STATUS_META[status] || USE_STATUS_META.ok;
  var broken = status === 'broken';
  var svg = pictogramSvg(code);
  return "<span class=\"rmms-pin-wrap ".concat(broken ? 'is-broken' : 'is-ok', "\" title=\"").concat(meta.label, " \xB7 ").concat(st.label, "\" style=\"--ring:").concat(st.ring, "\">").concat(svg, "<span class=\"rmms-pin-badge\">").concat(st.badge, "</span></span>");
}

/** Icon only — không badge (dùng checkerboard confirm) */
function assetIconBareHtml(code) {
  return pictogramSvg(code);
}
function popupDash(s) {
  var t = String(s !== null && s !== void 0 ? s : '').trim();
  return t || '—';
}
function popupRow(label, value, opts) {
  var nameCls = opts !== null && opts !== void 0 && opts.name ? ' rmms-map-popup__v--name' : '';
  return "<div class=\"rmms-map-popup__row\"><span class=\"rmms-map-popup__k\">".concat(escapeHtml(label), "</span> <span class=\"rmms-map-popup__v").concat(nameCls, "\">").concat(escapeHtml(value), "</span></div>");
}
function popupGps(lat, lng) {
  var a = Number(lat);
  var b = Number(lng);
  return Number.isFinite(a) && Number.isFinite(b) ? "".concat(a.toFixed(5), ", ").concat(b.toFixed(5)) : '—';
}

/** Popup click tài sản — nhãn Tên / Mã TS / KM / GPS / Tuyến (catalog gov). */
function buildMapPopupHtml(opts) {
  var _opts$action;
  var snap = opts.snapped === true ? 'snap tim đường' : 'raw';
  var extra = String(opts.extra || '').trim();
  var extraRows = (opts.extraRows || []).map(function (r) {
    return popupRow(r.label, popupDash(r.value));
  }).join('');
  return "\n<div class=\"rmms-map-popup\">\n  ".concat(popupRow('Tên:', popupDash(opts.name), {
    name: true
  }), "\n  ").concat(popupRow('Mã TS:', popupDash(opts.code)), "\n  ").concat(popupRow('KM:', popupDash(opts.km)), "\n  ").concat(popupRow('GPS:', popupGps(opts.lat, opts.lng)), "\n  ").concat(popupRow('Tuyến:', popupDash(opts.route)), "\n  ").concat(extraRows, "\n  ").concat(extra ? "<div class=\"rmms-map-popup__extra\">".concat(escapeHtml(extra), "</div>") : '', "\n  ").concat((_opts$action = opts.action) !== null && _opts$action !== void 0 && _opts$action.dataCamDetail ? "<button type=\"button\" class=\"rmms-map-popup__btn\" data-cam-detail=\"".concat(escapeHtml(opts.action.dataCamDetail), "\">").concat(escapeHtml(opts.action.label || 'Xem chi tiết'), "</button>") : '', "\n  <div class=\"rmms-map-popup__meta\">").concat(snap, " \xB7 EPSG:4326</div>\n</div>").trim();
}
function escapeHtml(s) {
  return String(s !== null && s !== void 0 ? s : '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** SVG pictogram QCVN + badge — trùng legend (`assetIconHtml`). Cấm vòng trắng bọc glyph. */
function markerSvg(code, status) {
  var broken = status === 'broken';
  var ring = broken ? '#B91C1C' : '#047857';
  var body = pictogramSvg(code).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  /* Badge = path (không text Unicode) — SVG-as-<img> ổn định hơn */
  var badgeGlyph = broken ? "<path d=\"M23.5 31.2 L28.5 36.2 M28.5 31.2 L23.5 36.2\" stroke=\"#fff\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>" : "<path d=\"M22.8 34.2 L25.2 36.6 L29.4 31.8\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>";
  return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"40\" viewBox=\"0 0 32 40\">\n  <ellipse cx=\"16\" cy=\"37\" rx=\"8\" ry=\"2.4\" fill=\"rgba(15,23,42,0.32)\"/>\n  <g transform=\"translate(2,0)\">".concat(body, "</g>\n  <circle cx=\"26\" cy=\"34\" r=\"7\" fill=\"").concat(ring, "\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  ").concat(badgeGlyph, "\n</svg>");
}
function svgDataUrl(svg) {
  /* base64 — tránh edge-case encodeURIComponent + #/Unicode trong một số Chromium */
  if (typeof btoa === 'function') {
    try {
      return "data:image/svg+xml;base64,".concat(btoa(unescape(encodeURIComponent(svg))));
    } catch (_unused) {
      /* fall through */
    }
  }
  return "data:image/svg+xml;charset=UTF-8,".concat(encodeURIComponent(svg));
}
var leafletIconCache = new Map();
var stylesInjected = false;
function cachedLeafletIcon(L, key, make) {
  var hit = leafletIconCache.get(key);
  if (hit) return hit;
  var icon = make();
  leafletIconCache.set(key, icon);
  return icon;
}

/**
 * Chỉ style popup + legend. Icon map = L.icon data-URI — không filter / DivIcon HTML.
 * (filter + Leaflet marker transform → Chrome đôi khi không paint glyph)
 */
var POPUP_AND_PIN_CSS = "\n/* \xC9p img marker \u2014 tr\xE1nh CSS global img{max-width:100%} l\xE0m icon 0px */\n.leaflet-container .leaflet-marker-icon.rmms-asset-icon,\n.leaflet-marker-pane img.rmms-asset-icon{\n  background:transparent!important;border:0!important;\n  width:32px!important;height:40px!important;\n  min-width:32px!important;min-height:40px!important;\n  max-width:none!important;max-height:none!important;\n  opacity:1!important;visibility:visible!important;\n  display:block!important;\n}\n/* LOD0 bubble \u2014 c\u1EA5m DivIcon; c\u1EA5m inherit pin 32\xD740 (k\xE9o th\xE0nh gai) */\n.leaflet-container img.leaflet-marker-icon.rmms-cluster-icon,\n.leaflet-marker-pane img.rmms-cluster-icon{\n  background:transparent!important;border:0!important;\n  max-width:none!important;max-height:none!important;\n  aspect-ratio:1/1!important;\n  object-fit:fill!important;\n  opacity:1!important;visibility:visible!important;\n  display:block!important;\n}\n/* Lo\u1EA1i l\u1EDBn: pin QCVN + chip \u0111\u1EBFm \u2014 kh\xF4ng \xE9p 1/1 */\n.leaflet-container img.leaflet-marker-icon.rmms-type-cluster-icon,\n.leaflet-marker-pane img.rmms-type-cluster-icon{\n  background:transparent!important;border:0!important;\n  width:40px!important;height:52px!important;\n  min-width:40px!important;min-height:52px!important;\n  max-width:none!important;max-height:none!important;\n  aspect-ratio:auto!important;\n  object-fit:fill!important;\n  opacity:1!important;visibility:visible!important;\n  display:block!important;\n}\n/* Hold c\u1EE5m khi zoom detail \u2014 c\u1EA5m animate transform (Leaflet position). */\n.leaflet-marker-pane img.rmms-cluster-loading,\n.leaflet-container img.leaflet-marker-icon.rmms-cluster-loading{\n  filter:brightness(1.15);\n  animation:rmms-cluster-load 0.85s ease-in-out infinite;\n}\n@keyframes rmms-cluster-load{\n  50%{filter:brightness(0.65)}\n}\n.rmms-pin-wrap{\n  position:relative;display:inline-block;line-height:0;\n  background:transparent!important;\n}\n.rmms-pin-wrap svg{display:block;background:transparent;overflow:visible}\n.rmms-pin-wrap .rmms-pin-badge{\n  position:absolute;right:-2px;bottom:-2px;width:14px;height:14px;border-radius:50%;\n  background:var(--ring,#047857);color:#fff;font-size:9px;font-weight:900;\n  display:flex;align-items:center;justify-content:center;border:1.5px solid #fff;\n  line-height:1;font-family:system-ui,sans-serif;z-index:2;\n}\n.rmms-pin-wrap.is-broken .rmms-pin-badge{background:#b91c1c}\n.leaflet-popup.rmms-map-popup-wrap{min-width:240px!important}\n.leaflet-popup.rmms-map-popup-wrap .leaflet-popup-content-wrapper{\n  min-width:240px!important;max-width:340px!important;border-radius:10px;\n  box-shadow:0 8px 24px rgba(15,23,42,.18);background:#fff;color:#0f172a;\n}\n.leaflet-popup.rmms-map-popup-wrap .leaflet-popup-content{\n  margin:12px 28px 12px 14px!important;min-width:200px!important;width:auto!important;\n  line-height:1.45;font-size:13px;color:#0f172a;\n}\n.leaflet-popup.rmms-map-popup-wrap a.leaflet-popup-close-button{\n  position:absolute!important;top:2px!important;right:4px!important;left:auto!important;\n  width:24px!important;height:24px!important;padding:0!important;text-align:center;\n  font:16px/24px Tahoma,Verdana,sans-serif;color:#64748b;text-decoration:none;\n  background:transparent;border:0;z-index:3;\n}\n.rmms-map-popup{display:block;min-width:200px;max-width:300px;font-family:system-ui,sans-serif;text-align:left}\n.rmms-map-popup__row{margin:2px 0;font-size:13px;color:#0f172a;line-height:1.45}\n.rmms-map-popup__k{color:#64748b;font-weight:500}\n.rmms-map-popup__v{font-weight:400;word-break:break-word}\n.rmms-map-popup__v--name{font-weight:800;color:#0f172a}\n.rmms-map-popup__extra{margin:6px 0 0;color:#475569;font-size:12px}\n.rmms-map-popup__meta{margin-top:6px;font-size:11px;color:#0f766e;font-weight:600}\n.rmms-map-popup__btn{\n  display:block;width:100%;margin:8px 0 0;padding:7px 10px;border:0;border-radius:6px;\n  background:#0f766e;color:#fff;font:700 12px/1.2 system-ui,sans-serif;cursor:pointer;\n}\n.rmms-map-popup__btn:hover{background:#0d9488}\n.rmms-map-popup__status{display:inline-block;font:700 11px/1.2 system-ui,sans-serif;color:#fff;padding:2px 8px;border-radius:999px;vertical-align:middle}\n.rmms-map-popup__when{margin-left:6px;color:#475569;font-size:12px;font-weight:500}\n.legend-icon{display:inline-flex;align-items:center;gap:8px;margin:6px 12px 6px 0;vertical-align:middle;min-width:140px}\n.legend-icon .rmms-pin-wrap{transform:scale(.9)}\n.rmms-checker{\n  background:\n    linear-gradient(45deg,#e2e8f0 25%,transparent 25%),\n    linear-gradient(-45deg,#e2e8f0 25%,transparent 25%),\n    linear-gradient(45deg,transparent 75%,#e2e8f0 75%),\n    linear-gradient(-45deg,transparent 75%,#e2e8f0 75%);\n  background-size:16px 16px;\n  background-position:0 0,0 8px,8px -8px,-8px 0;\n  background-color:#f8fafc;\n}\n";

/** Marker image size (data-URI) — neo đáy-giữa */
var ASSET_ICON_SIZE = [32, 40];
var ASSET_ICON_ANCHOR = [16, 40];
var ASSET_POPUP_ANCHOR = [0, -40];

/** Pin / cụm tài sản — chỉ xem. Cấm Leaflet drag / Draw edit. */
var ASSET_DISPLAY_MARKER_OPTS = {
  draggable: false
};
var CLUSTER_FILL = '#0f766e';

/** Overview (z≤8): bubble size theo COUNT(*) cell — neo tâm (centroid). */
function clusterIconSize(count) {
  if (count >= 50000) return 52;
  if (count >= 10000) return 46;
  if (count >= 1000) return 40;
  return 34;
}

/** Compact label trên bubble — cấm `7.410` (vi-VN) vì dọc chữ trên icon hẹp. */
function formatClusterCount(n) {
  if (!Number.isFinite(n) || n < 0) return '0';
  if (n >= 1000000) {
    var v = n / 1000000;
    return "".concat(v >= 10 ? Math.round(v) : v.toFixed(1).replace(/\.0$/, ''), "tr");
  }
  if (n >= 1000) {
    var _v = n / 1000;
    return "".concat(n >= 10000 ? Math.round(_v) : _v.toFixed(1).replace(/\.0$/, ''), "k");
  }
  return String(Math.round(n));
}
function escapeXml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function clusterBubbleSvg(label, size) {
  var r = size / 2;
  var font = size >= 46 ? 14 : size >= 40 ? 12 : 11;
  return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"".concat(size, "\" height=\"").concat(size, "\" viewBox=\"0 0 ").concat(size, " ").concat(size, "\">\n  <circle cx=\"").concat(r, "\" cy=\"").concat(r, "\" r=\"").concat(r - 2.2, "\" fill=\"").concat(CLUSTER_FILL, "\" stroke=\"#ffffff\" stroke-width=\"2.2\"/>\n  <text x=\"").concat(r, "\" y=\"").concat(r, "\" dy=\"0.38em\" text-anchor=\"middle\" fill=\"#ffffff\"\n    font-size=\"").concat(font, "\" font-weight=\"700\" font-family=\"system-ui,Segoe UI,sans-serif\">").concat(escapeXml(label), "</text>\n</svg>");
}
function typeClusterSvg(assetCode, count) {
  var body = pictogramSvg(assetCode).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  var label = formatClusterCount(count);
  var color = assetMeta(assetCode).color;
  var chipW = Math.max(22, 10 + label.length * 6.5);
  var chipX = 40 - chipW;
  return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"40\" height=\"52\" viewBox=\"0 0 40 52\">\n  <ellipse cx=\"16\" cy=\"49\" rx=\"8\" ry=\"2.2\" fill=\"rgba(15,23,42,0.32)\"/>\n  <g transform=\"translate(2,4)\">".concat(body, "</g>\n  <rect x=\"").concat(chipX, "\" y=\"0\" width=\"").concat(chipW, "\" height=\"16\" rx=\"8\" fill=\"").concat(color, "\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <text x=\"").concat(chipX + chipW / 2, "\" y=\"12\" text-anchor=\"middle\" fill=\"#ffffff\"\n    font-size=\"10\" font-weight=\"700\" font-family=\"system-ui,Segoe UI,sans-serif\">").concat(escapeXml(label), "</text>\n</svg>");
}

/** Loại lớn — pin QCVN + đếm vùng (không DivIcon). */
function createTypeClusterLeafletIcon(L, count, assetCode) {
  if (!(L !== null && L !== void 0 && L.icon)) return null;
  ensureAssetIconStyles();
  var key = "type:".concat(assetCode || 'TS', ":").concat(formatClusterCount(count));
  return cachedLeafletIcon(L, key, function () {
    var url = svgDataUrl(typeClusterSvg(assetCode || 'TS', count));
    return L.icon({
      iconUrl: url,
      iconRetinaUrl: url,
      iconSize: [40, 52],
      // Mũi pin pictogram (translate 2,4 + đáy y=32) — neo đúng GPS mẫu, không bóng cy=49.
      iconAnchor: [16, 36],
      popupAnchor: [0, -36],
      className: 'rmms-type-cluster-icon'
    });
  });
}

/** LOD0 cluster — L.icon data-URI tròn (fallback khi chưa có assetCode). */
function createClusterLeafletIcon(L, count, assetCode) {
  if (assetCode) return createTypeClusterLeafletIcon(L, count, assetCode);
  if (!(L !== null && L !== void 0 && L.icon)) return null;
  ensureAssetIconStyles();
  var size = clusterIconSize(count);
  var key = "bubble:".concat(size, ":").concat(formatClusterCount(count));
  return cachedLeafletIcon(L, key, function () {
    var url = svgDataUrl(clusterBubbleSvg(formatClusterCount(count), size));
    return L.icon({
      iconUrl: url,
      iconRetinaUrl: url,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      popupAnchor: [0, -size / 2],
      className: 'rmms-cluster-icon'
    });
  });
}
function ensureAssetIconStyles() {
  if (typeof document === 'undefined') return;
  var el = document.getElementById('rmms-asset-icon-css');
  if (el) {
    el.textContent = POPUP_AND_PIN_CSS;
    stylesInjected = true;
    return;
  }
  if (stylesInjected) return;
  var style = document.createElement('style');
  style.id = 'rmms-asset-icon-css';
  style.textContent = POPUP_AND_PIN_CSS;
  document.head.appendChild(style);
  stylesInjected = true;
}
function createAssetLeafletIcon(L, code) {
  var status = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'ok';
  var opts = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
  if (!L) return null;
  ensureAssetIconStyles();
  if (opts.iconUrl) {
    var size = opts.iconSize || ASSET_ICON_SIZE;
    return L.icon({
      iconUrl: opts.iconUrl,
      iconRetinaUrl: opts.iconUrl,
      iconSize: size,
      iconAnchor: [size[0] / 2, size[1]],
      popupAnchor: [0, -size[1]],
      className: 'rmms-asset-icon'
    });
  }
  var cacheKey = "pin:".concat(String(code || 'TS').toUpperCase(), ":").concat(status);
  return cachedLeafletIcon(L, cacheKey, function () {
    var url = svgDataUrl(markerSvg(code, status));
    return L.icon({
      iconUrl: url,
      iconRetinaUrl: url,
      iconSize: ASSET_ICON_SIZE,
      iconAnchor: ASSET_ICON_ANCHOR,
      popupAnchor: ASSET_POPUP_ANCHOR,
      className: 'rmms-asset-icon'
    });
  });
}
function bindAssetPopup(layer, html, L) {
  if (typeof layer.bindPopup !== 'function') return;
  ensureAssetIconStyles();
  var opts = {
    maxWidth: 340,
    minWidth: 240,
    className: 'rmms-map-popup-wrap',
    autoPan: true,
    closeButton: true
  };
  if (L !== null && L !== void 0 && L.popup) {
    layer.bindPopup(L.popup(opts).setContent(html));
    return;
  }
  layer.bindPopup(html, opts);
}
function buildAssetLegendHtml(entries) {
  ensureAssetIconStyles();
  var seen = new Set();
  var parts = [];
  var _iterator = _createForOfIteratorHelper(entries || []),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var e = _step.value;
      var code = e.assetCode || e.code || 'TS';
      var status = e.status === 'broken' ? 'broken' : 'ok';
      var key = "".concat(code, ":").concat(status);
      if (seen.has(key)) continue;
      seen.add(key);
      var meta = assetMeta(code);
      var st = USE_STATUS_META[status];
      parts.push("<span class=\"legend-icon\">".concat(assetIconHtml(code, status), "<span>").concat(meta.label, " \xB7 ").concat(st.label, "</span></span>"));
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return parts.join('');
}

/***/ },

/***/ 5014
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   $o: () => (/* binding */ isSparseGpsChord),
/* harmony export */   FW: () => (/* binding */ splitPathOnJump),
/* harmony export */   HT: () => (/* binding */ walkPathThroughStops),
/* harmony export */   Qh: () => (/* binding */ concatPathSegments),
/* harmony export */   Ql: () => (/* binding */ projectToPath),
/* harmony export */   Vt: () => (/* binding */ routeKmChainAlongHighway),
/* harmony export */   eJ: () => (/* binding */ isPublicOsrmBase),
/* harmony export */   kH: () => (/* binding */ projectToNearestPath),
/* harmony export */   lQ: () => (/* binding */ routeAlongStreets),
/* harmony export */   oC: () => (/* binding */ longestOpenPath),
/* harmony export */   uq: () => (/* binding */ routeHighwayLegs)
/* harmony export */ });
/* unused harmony exports osrmBaseUrl, OSRM_MATCH_THIN, OSRM_MATCH_RADIUS_M, OSRM_JUMP_SPLIT_KM, OSRM_DRAW_JUMP_KM, OSRM_CHAIN_THIN, decodePolyline, gridTurnRatio, thinWaypoints, projectToPathHit, osmHighwayRefRegex, osmHighwayNameRegex, osmNameMatchesRoute, routeDrivingTrack, slicePathBetweenStops, snapPointToStreet, snapPointsToStreet */
/* unused harmony import specifier */ var _defineProperty;
/* unused harmony import specifier */ var _toConsumableArray;
/* unused harmony import specifier */ var _asyncToGenerator;
/* unused harmony import specifier */ var _slicedToArray;
/* unused harmony import specifier */ var _regeneratorRuntime;
/* harmony import */ var _babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5458);
/* harmony import */ var _babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(467);
/* harmony import */ var _babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(296);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4756);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3__);




function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/**
 * OSRM route + nearest — port Demo `_shared/osrm-route` + `snap-to-street`.
 * GAP-MAP-OSRM-ROUTE · GAP-MAP-OSRM-SNAP
 *
 * Inventory km-chain: `/route` seed thưa (routeKmChainAlongHighway).
 * OSM `ref` chỉ khi `VITE_OVERPASS_URL` (self-host). Cấm Overpass public từ browser.
 * Draw CREATED / non-QL: `/route`; `/match` 100m không dùng cho chuỗi km lưới.
 */

/** OSRM: `VITE_OSRM_URL` self-host khi có. Trống / loopback → public demo đến khi user đổi. */
var OSRM_PUBLIC = 'https://router.project-osrm.org';
function resolveOsrmBase() {
  var raw = String( false || '').trim().replace(/\/$/, '');
  if (!raw || /^(https?:\/\/)?(127\.0\.0\.1|localhost)(:\d+)?$/i.test(raw)) {
    return OSRM_PUBLIC;
  }
  return raw;
}
var OSRM_BASE = resolveOsrmBase();
function osrmBaseUrl() {
  return OSRM_BASE;
}

/** Public demo OSRM hay trả 400 trên km-chain — cấm live /route khi zoom. */
function isPublicOsrmBase() {
  var url = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : OSRM_BASE;
  return /router\.project-osrm\.org/i.test(url);
}
var OSRM_ROUTE = "".concat(OSRM_BASE, "/route/v1/driving");
var OSRM_MATCH = "".concat(OSRM_BASE, "/match/v1/driving");
var OSRM_NEAREST = "".concat(OSRM_BASE, "/nearest/v1/driving");
var MAX_WAYPOINTS = 40;
/** Seed trước match — dày hơn 12 điểm/150 km (tránh OSRM nhảy QL song song). */
var OSRM_MATCH_THIN = 40;
var OSRM_MATCH_RADIUS_M = 100;
var MIN_MATCH_CONFIDENCE = 0.2;
/** Jump lớn hơn khoảng cách sample km-chain QL.1 (~87 km) — cắt chord xuyên tỉnh. */
var OSRM_JUMP_SPLIT_KM = 150;
/** Cạnh stitch / khép vòng (7→1) — OSRM `overview=full` không nhảy vài km một đỉnh. */
var OSRM_DRAW_JUMP_KM = 3;
/** Km-chain inventory: /route giữa seed thưa — /match 100m bám đường làng cạnh lưới 2 số thập phân. */
var OSRM_CHAIN_THIN = 12;
/** Via trên QL sau khi ghim — quá dày thì OSRM đi từng khối phố (bậc thang). */
var OSRM_HIGHWAY_VIA = 6;
/** ~150 m — không nhét 2 pin cùng ngã tư. */
var MIN_PIN_SPACING_DEG2 = Math.pow(0.0014, 2);
var HIGHWAY_SNAP_RADIUS_M = 40;
var GRID_RIGHT_ANGLE_RATIO = 0.38;
var EARTH_KM = 6371;
function haversineKm(a, b) {
  var toRad = function toRad(d) {
    return d * Math.PI / 180;
  };
  var dLat = toRad(b[0] - a[0]);
  var dLng = toRad(b[1] - a[1]);
  var h = Math.pow(Math.sin(dLat / 2), 2) + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.pow(Math.sin(dLng / 2), 2);
  return 2 * EARTH_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Tách LineString khi hai điểm liên tiếp nhảy > maxJumpKm (km-chain lẫn tuyến). */
function splitPathOnJump(latLngs) {
  var maxJumpKm = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : OSRM_JUMP_SPLIT_KM;
  if (latLngs.length < 2) return [];
  var segs = [];
  var cur = [latLngs[0]];
  for (var i = 1; i < latLngs.length; i += 1) {
    var next = latLngs[i];
    var prev = cur[cur.length - 1];
    if (haversineKm(prev, next) > maxJumpKm) {
      if (cur.length >= 2) segs.push(cur);
      cur = [next];
    } else {
      cur.push(next);
    }
  }
  if (cur.length >= 2) segs.push(cur);
  return segs;
}

/** Bỏ ring đóng + cạnh nhảy (chord 7→1). Giữ đoạn dày dài nhất. */
function longestOpenPath(path) {
  var maxJumpKm = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : OSRM_DRAW_JUMP_KM;
  if (!path || path.length < 2) return [];
  var opened = path.slice();
  if (opened.length >= 3 && haversineKm(opened[0], opened[opened.length - 1]) < 0.08) {
    opened.pop();
  }
  var segs = splitPathOnJump(opened, maxJumpKm);
  if (!segs.length) return [];
  segs.sort(function (a, b) {
    return pathLengthKm(b) - pathLengthKm(a) || b.length - a.length;
  });
  return segs[0];
}
function decodePolyline(str) {
  var precision = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 5;
  var index = 0;
  var len = str.length;
  var lat = 0;
  var lng = 0;
  var coordinates = [];
  var factor = Math.pow(10, precision !== null && precision !== void 0 ? precision : 5);
  while (index < len) {
    var result = 0;
    var shift = 0;
    var b = void 0;
    do {
      b = str.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    var dlat = result & 1 ? ~(result >> 1) : result >> 1;
    lat += dlat;
    result = 0;
    shift = 0;
    do {
      b = str.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    var dlng = result & 1 ? ~(result >> 1) : result >> 1;
    lng += dlng;
    coordinates.push([lat / factor, lng / factor]);
  }
  return coordinates;
}
function toLngLatPairs(latLngs) {
  return latLngs.map(function (_ref) {
    var _ref2 = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)(_ref, 2),
      lat = _ref2[0],
      lng = _ref2[1];
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
    return "".concat(lng, ",").concat(lat);
  }).filter(Boolean);
}
function fetchOsrmJson(_x) {
  return _fetchOsrmJson.apply(this, arguments);
}
function _fetchOsrmJson() {
  _fetchOsrmJson = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().mark(function _callee(url) {
    var res, data;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.next = 1;
          return fetch(url);
        case 1:
          res = _context.sent;
          _context.next = 2;
          return res.json().catch(function () {
            return {};
          });
        case 2:
          data = _context.sent;
          return _context.abrupt("return", {
            status: res.status,
            data: data
          });
        case 3:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _fetchOsrmJson.apply(this, arguments);
}
function pathLengthKm(pts) {
  var n = 0;
  for (var i = 1; i < pts.length; i += 1) n += haversineKm(pts[i - 1], pts[i]);
  return n;
}

/** GPS thưa / chord cắt map — OSRM tim đường luôn dày vertex. */
function isSparseGpsChord(path) {
  if (path.length < 2) return true;
  var km = pathLengthKm(path);
  if (km < 0.15) return false;
  return path.length / km < 8;
}

/** Tỉ lệ rẽ ~90° — lưới phố / đường tránh cầu, không phải tim QL. */
function gridTurnRatio(path) {
  if (path.length < 8) return 0;
  var turns = 0;
  var right = 0;
  for (var i = 1; i < path.length - 1; i += 1) {
    var a = path[i - 1];
    var b = path[i];
    var c = path[i + 1];
    var d1 = haversineKm(a, b);
    var d2 = haversineKm(b, c);
    if (d1 < 0.012 || d2 < 0.012) continue;
    var h1 = Math.atan2(b[1] - a[1], b[0] - a[0]);
    var h2 = Math.atan2(c[1] - b[1], c[0] - b[0]);
    var d = Math.abs(h2 - h1);
    if (d > Math.PI) d = 2 * Math.PI - d;
    if (d < 0.18) continue;
    turns += 1;
    if (Math.abs(d - Math.PI / 2) < 0.32) right += 1;
  }
  return turns < 5 ? 0 : right / turns;
}
function isGridWalk(path) {
  return gridTurnRatio(path) >= GRID_RIGHT_ANGLE_RATIO;
}
function highwayRouteScore(path, seedKm) {
  var grid = gridTurnRatio(path);
  var len = pathLengthKm(path);
  var detour = seedKm > 0.3 ? len / seedKm : 1;
  return grid * 6 + Math.max(0, detour - 1.12) * 2;
}
function fetchOsrmHighwaySegment(_x2) {
  return _fetchOsrmHighwaySegment.apply(this, arguments);
}
function _fetchOsrmHighwaySegment() {
  _fetchOsrmHighwaySegment = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().mark(function _callee2(latLngs) {
    var coords, radiuses, url, _yield$fetchOsrmJson, status, data, routes, paths, seedKm, best;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          coords = toLngLatPairs(latLngs);
          if (!(coords.length < 2)) {
            _context2.next = 1;
            break;
          }
          return _context2.abrupt("return", latLngs);
        case 1:
          radiuses = coords.map(function () {
            return String(HIGHWAY_SNAP_RADIUS_M);
          }).join(';');
          url = "".concat(OSRM_ROUTE, "/").concat(coords.join(';'), "?overview=full&geometries=polyline") + "&continue_straight=true&alternatives=true&radiuses=".concat(radiuses);
          _context2.next = 2;
          return fetchOsrmJson(url);
        case 2:
          _yield$fetchOsrmJson = _context2.sent;
          status = _yield$fetchOsrmJson.status;
          data = _yield$fetchOsrmJson.data;
          if (!(status < 200 || status >= 300)) {
            _context2.next = 3;
            break;
          }
          throw new Error("OSRM route HTTP ".concat(status));
        case 3:
          routes = data.routes;
          if (!(data.code !== 'Ok' || !(routes !== null && routes !== void 0 && routes.length))) {
            _context2.next = 4;
            break;
          }
          throw new Error('OSRM không trả được tuyến đường');
        case 4:
          paths = routes.map(function (r) {
            return r.geometry ? decodePolyline(r.geometry) : [];
          }).filter(function (p) {
            return p.length >= 2;
          });
          if (paths.length) {
            _context2.next = 5;
            break;
          }
          throw new Error('OSRM không trả được tuyến đường');
        case 5:
          seedKm = pathLengthKm(latLngs);
          paths.sort(function (a, b) {
            return highwayRouteScore(a, seedKm) - highwayRouteScore(b, seedKm);
          });
          best = paths[0];
          if (!isGridWalk(best)) {
            _context2.next = 6;
            break;
          }
          throw new Error('OSRM đi lưới phố / nhánh cầu');
        case 6:
          if (!(seedKm > 1 && pathLengthKm(best) > seedKm * 2.2)) {
            _context2.next = 7;
            break;
          }
          throw new Error('OSRM detour khỏi quốc lộ');
        case 7:
          return _context2.abrupt("return", best);
        case 8:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  }));
  return _fetchOsrmHighwaySegment.apply(this, arguments);
}
function fetchOsrmRouteSegment(_x3) {
  return _fetchOsrmRouteSegment.apply(this, arguments);
}
function _fetchOsrmRouteSegment() {
  _fetchOsrmRouteSegment = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().mark(function _callee3(latLngs) {
    var _routes$;
    var coords, url, _yield$fetchOsrmJson2, status, data, routes;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          coords = toLngLatPairs(latLngs);
          if (!(coords.length < 2)) {
            _context3.next = 1;
            break;
          }
          return _context3.abrupt("return", latLngs);
        case 1:
          url = "".concat(OSRM_ROUTE, "/").concat(coords.join(';'), "?overview=full&geometries=polyline&continue_straight=true");
          _context3.next = 2;
          return fetchOsrmJson(url);
        case 2:
          _yield$fetchOsrmJson2 = _context3.sent;
          status = _yield$fetchOsrmJson2.status;
          data = _yield$fetchOsrmJson2.data;
          if (!(status < 200 || status >= 300)) {
            _context3.next = 3;
            break;
          }
          throw new Error("OSRM route HTTP ".concat(status));
        case 3:
          routes = data.routes;
          if (!(data.code !== 'Ok' || !(routes !== null && routes !== void 0 && (_routes$ = routes[0]) !== null && _routes$ !== void 0 && _routes$.geometry))) {
            _context3.next = 4;
            break;
          }
          throw new Error('OSRM không trả được tuyến đường');
        case 4:
          return _context3.abrupt("return", decodePolyline(routes[0].geometry));
        case 5:
        case "end":
          return _context3.stop();
      }
    }, _callee3);
  }));
  return _fetchOsrmRouteSegment.apply(this, arguments);
}
function fetchOsrmMatchSegment(_x4) {
  return _fetchOsrmMatchSegment.apply(this, arguments);
}
function _fetchOsrmMatchSegment() {
  _fetchOsrmMatchSegment = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().mark(function _callee4(latLngs) {
    var coords, radiuses, url, _yield$fetchOsrmJson3, status, data, matchings, bestConf, parts, _iterator4, _step4, m, geom, _t;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().wrap(function (_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          coords = toLngLatPairs(latLngs);
          if (!(coords.length < 2)) {
            _context4.next = 1;
            break;
          }
          return _context4.abrupt("return", latLngs);
        case 1:
          radiuses = coords.map(function () {
            return String(OSRM_MATCH_RADIUS_M);
          }).join(';');
          url = "".concat(OSRM_MATCH, "/").concat(coords.join(';'), "?overview=full&geometries=polyline&radiuses=").concat(radiuses, "&gaps=split&tidy=true");
          _context4.next = 2;
          return fetchOsrmJson(url);
        case 2:
          _yield$fetchOsrmJson3 = _context4.sent;
          status = _yield$fetchOsrmJson3.status;
          data = _yield$fetchOsrmJson3.data;
          if (!(status < 200 || status >= 300)) {
            _context4.next = 3;
            break;
          }
          throw new Error("OSRM match HTTP ".concat(status));
        case 3:
          if (!(data.code !== 'Ok')) {
            _context4.next = 4;
            break;
          }
          throw new Error(String(data.code || 'OSRM match thất bại'));
        case 4:
          matchings = data.matchings;
          if (matchings !== null && matchings !== void 0 && matchings.length) {
            _context4.next = 5;
            break;
          }
          throw new Error('OSRM match trống');
        case 5:
          bestConf = Math.max.apply(Math, (0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(matchings.map(function (m) {
            return Number(m.confidence) || 0;
          })));
          if (!(bestConf > 0 && bestConf < MIN_MATCH_CONFIDENCE)) {
            _context4.next = 6;
            break;
          }
          throw new Error('OSRM match confidence thấp');
        case 6:
          parts = [];
          _iterator4 = _createForOfIteratorHelper(matchings);
          _context4.prev = 7;
          _iterator4.s();
        case 8:
          if ((_step4 = _iterator4.n()).done) {
            _context4.next = 11;
            break;
          }
          m = _step4.value;
          if (m.geometry) {
            _context4.next = 9;
            break;
          }
          return _context4.abrupt("continue", 10);
        case 9:
          geom = decodePolyline(m.geometry);
          if (!parts.length) parts.push.apply(parts, (0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(geom));else parts.push.apply(parts, (0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(geom.slice(1)));
        case 10:
          _context4.next = 8;
          break;
        case 11:
          _context4.next = 13;
          break;
        case 12:
          _context4.prev = 12;
          _t = _context4["catch"](7);
          _iterator4.e(_t);
        case 13:
          _context4.prev = 13;
          _iterator4.f();
          return _context4.finish(13);
        case 14:
          if (!(parts.length < 2)) {
            _context4.next = 15;
            break;
          }
          throw new Error('OSRM match geometry ngắn');
        case 15:
          return _context4.abrupt("return", parts);
        case 16:
        case "end":
          return _context4.stop();
      }
    }, _callee4, null, [[7, 12, 13, 14]]);
  }));
  return _fetchOsrmMatchSegment.apply(this, arguments);
}
function chunkWaypoints(latLngs, size) {
  if (latLngs.length <= size) return [latLngs];
  var chunks = [];
  var i = 0;
  while (i < latLngs.length - 1) {
    var end = Math.min(i + size, latLngs.length);
    chunks.push(latLngs.slice(i, end));
    if (end >= latLngs.length) break;
    i = end - 1;
  }
  return chunks;
}
var routeCache = new Map();
function cacheKey(prefix, latLngs) {
  return "".concat(prefix, ":").concat(latLngs.map(function (p) {
    return "".concat((+p[0]).toFixed(5), ",").concat((+p[1]).toFixed(5));
  }).join(';'));
}

/** Giảm waypoint theo quãng đường — giữ đầu/cuối, sample đều km. */
function thinWaypoints(latLngs) {
  var max = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : OSRM_MATCH_THIN;
  if (latLngs.length <= max) return latLngs;
  if (max < 2) return [latLngs[0], latLngs[latLngs.length - 1]];
  var dist = [0];
  for (var i = 1; i < latLngs.length; i += 1) {
    dist.push(dist[i - 1] + haversineKm(latLngs[i - 1], latLngs[i]));
  }
  var total = dist[dist.length - 1];
  if (total < 1e-6) return [latLngs[0], latLngs[latLngs.length - 1]];
  var out = [latLngs[0]];
  var nextIdx = 1;
  var step = total / (max - 1);
  for (var _i = 1; _i < latLngs.length - 1; _i += 1) {
    if (dist[_i] + 1e-9 < nextIdx * step) continue;
    out.push(latLngs[_i]);
    nextIdx += 1;
    if (out.length >= max - 1) break;
  }
  out.push(latLngs[latLngs.length - 1]);
  return out;
}
function routeChunks(_x5, _x6) {
  return _routeChunks.apply(this, arguments);
}
function _routeChunks() {
  _routeChunks = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().mark(function _callee5(waypoints, fetchSeg) {
    var chunks, parts, c, geom;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().wrap(function (_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          chunks = chunkWaypoints(waypoints, MAX_WAYPOINTS);
          parts = [];
          c = 0;
        case 1:
          if (!(c < chunks.length)) {
            _context5.next = 4;
            break;
          }
          _context5.next = 2;
          return fetchSeg(chunks[c]);
        case 2:
          geom = _context5.sent;
          if (c === 0) parts.push.apply(parts, (0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(geom));else parts.push.apply(parts, (0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(geom.slice(1)));
        case 3:
          c += 1;
          _context5.next = 1;
          break;
        case 4:
          return _context5.abrupt("return", parts);
        case 5:
        case "end":
          return _context5.stop();
      }
    }, _callee5);
  }));
  return _routeChunks.apply(this, arguments);
}
/** Ghim điểm lên polyline đã OSRM — trả segment + t (cùng phép với nét vẽ). */
function projectToPathHit(lat, lng, path) {
  if (!path.length) return {
    seg: 0,
    t: 0,
    point: [lat, lng]
  };
  if (path.length === 1) return {
    seg: 0,
    t: 0,
    point: path[0]
  };
  var best = {
    seg: 0,
    t: 0,
    point: path[0]
  };
  var bestD = Infinity;
  for (var i = 1; i < path.length; i += 1) {
    var a = path[i - 1];
    var b = path[i];
    var dx = b[1] - a[1];
    var dy = b[0] - a[0];
    var len2 = dx * dx + dy * dy;
    var t = len2 < 1e-18 ? 0 : Math.max(0, Math.min(1, ((lng - a[1]) * dx + (lat - a[0]) * dy) / len2));
    var pLat = a[0] + t * dy;
    var pLng = a[1] + t * dx;
    var d = Math.pow(pLat - lat, 2) + Math.pow(pLng - lng, 2);
    if (d < bestD) {
      bestD = d;
      best = {
        seg: i - 1,
        t: t,
        point: [pLat, pLng]
      };
    }
  }
  return best;
}

/** Ghim điểm lên polyline đã OSRM (không gọi nearest 90 lần). */
function projectToPath(lat, lng, path) {
  return projectToPathHit(lat, lng, path).point;
}

/**
 * Ghim lên hành lang gần nhất. Bỏ qua path lệch quá maxDistDeg (cấm kéo pin Tam Kỳ lên tuyến Hà Nội).
 */
function projectToNearestPath(lat, lng, paths) {
  var maxDistDeg = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0.04;
  var maxD = maxDistDeg * maxDistDeg;
  var best = [lat, lng];
  var bestD = maxD;
  var hit = false;
  var _iterator = _createForOfIteratorHelper(paths),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var path = _step.value;
      if (!path || path.length < 2) continue;
      var p = projectToPath(lat, lng, path);
      var d = Math.pow(p[0] - lat, 2) + Math.pow(p[1] - lng, 2);
      if (d <= bestD) {
        bestD = d;
        best = p;
        hit = true;
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return hit ? best : [lat, lng];
}

/** Polyline bám tim đường — match OSM way; fail → route. */
function routeAlongStreets(_x7) {
  return _routeAlongStreets.apply(this, arguments);
}

/**
 * Self-host Overpass only (`VITE_OVERPASS_URL`). Empty = skip.
 * Cấm overpass-api.de / kumi.systems từ browser — 429 + CORS 500.
 */
function _routeAlongStreets() {
  _routeAlongStreets = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().mark(function _callee6(points) {
    var latLngs, jumpSegs, routedSegs, _iterator5, _step5, seg, waypoints, key, matched, routed, _t2, _t3, _t4;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().wrap(function (_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          latLngs = (points || []).map(function (p) {
            if (Array.isArray(p)) return [Number(p[0]), Number(p[1])];
            return [Number(p.lat), Number(p.lng)];
          }).filter(function (p) {
            return Number.isFinite(p[0]) && Number.isFinite(p[1]);
          });
          if (!(latLngs.length < 2)) {
            _context6.next = 1;
            break;
          }
          return _context6.abrupt("return", latLngs);
        case 1:
          jumpSegs = splitPathOnJump(latLngs);
          if (!(jumpSegs.length === 0)) {
            _context6.next = 2;
            break;
          }
          throw new Error('OSRM skip jump-only chain');
        case 2:
          if (!(jumpSegs.length > 1)) {
            _context6.next = 11;
            break;
          }
          routedSegs = [];
          _iterator5 = _createForOfIteratorHelper(jumpSegs);
          _context6.prev = 3;
          _iterator5.s();
        case 4:
          if ((_step5 = _iterator5.n()).done) {
            _context6.next = 7;
            break;
          }
          seg = _step5.value;
          _t2 = routedSegs;
          _context6.next = 5;
          return routeAlongStreets(seg);
        case 5:
          _t2.push.call(_t2, _context6.sent);
        case 6:
          _context6.next = 4;
          break;
        case 7:
          _context6.next = 9;
          break;
        case 8:
          _context6.prev = 8;
          _t3 = _context6["catch"](3);
          _iterator5.e(_t3);
        case 9:
          _context6.prev = 9;
          _iterator5.f();
          return _context6.finish(9);
        case 10:
          routedSegs.sort(function (a, b) {
            return b.length - a.length;
          });
          return _context6.abrupt("return", routedSegs[0] || latLngs);
        case 11:
          waypoints = thinWaypoints(jumpSegs[0], OSRM_MATCH_THIN);
          key = cacheKey("m".concat(OSRM_MATCH_THIN, "r").concat(OSRM_MATCH_RADIUS_M), waypoints);
          if (!routeCache.has(key)) {
            _context6.next = 12;
            break;
          }
          return _context6.abrupt("return", routeCache.get(key));
        case 12:
          _context6.prev = 12;
          _context6.next = 13;
          return routeChunks(waypoints, fetchOsrmMatchSegment);
        case 13:
          matched = _context6.sent;
          routeCache.set(key, matched);
          return _context6.abrupt("return", matched);
        case 14:
          _context6.prev = 14;
          _t4 = _context6["catch"](12);
          _context6.next = 15;
          return routeChunks(waypoints, fetchOsrmRouteSegment);
        case 15:
          routed = _context6.sent;
          routeCache.set(key, routed);
          return _context6.abrupt("return", routed);
        case 16:
        case "end":
          return _context6.stop();
      }
    }, _callee6, null, [[3, 8, 9, 10], [12, 14]]);
  }));
  return _routeAlongStreets.apply(this, arguments);
}
function overpassEndpoints() {
  var raw = String( false || '').trim();
  if (!raw) return [];
  return raw.split(',').map(function (s) {
    return s.trim().replace(/\/$/, '');
  }).filter(Boolean);
}
var osmWayCache = new Map();
function normalizeRouteKey(raw) {
  return String(raw || '').trim().toUpperCase().replace(/[Đđ]/g, 'D').replace(/[^A-Z0-9]/g, '');
}
function namedHighwayId(routeKey) {
  var k = normalizeRouteKey(routeKey);
  if (k === 'QLTSDONG' || k.includes('TRUONGSON')) return 'QLTSDONG';
  if (k === 'QLHCM' || k.includes('HOCHIMINH')) return 'QLHCM';
  return '';
}
function isNationalHighwayKey(routeKey) {
  var k = normalizeRouteKey(routeKey);
  return /^QL\d/.test(k) || Boolean(namedHighwayId(routeKey));
}

/** Overpass POSIX: QL.1 / QL.1;AH1 — cấm khớp QL.14. Named QL: không dùng ref số. */
function osmHighwayRefRegex(routeKey) {
  if (namedHighwayId(routeKey)) return '';
  var k = normalizeRouteKey(routeKey);
  var m = /^QL(\d+)([A-Z]?)$/.exec(k);
  if (!m) return '';
  var n = m[1];
  var suf = m[2] || '';
  if (suf) return "QL[.]?".concat(n).concat(suf);
  return "QL[.]?".concat(n, "([^0-9]|$)");
}

/** Overpass `name` cho tuyến named (Trường Sơn Đông · Hồ Chí Minh). */
function osmHighwayNameRegex(routeKey) {
  var id = namedHighwayId(routeKey);
  if (id === 'QLTSDONG') return 'Trường Sơn Đông|Truong Son Dong';
  if (id === 'QLHCM') return 'Hồ Chí Minh|Ho Chi Minh';
  return '';
}
function foldOsmName(raw) {
  return String(raw || '').normalize('NFD').replace(/(?:[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3C\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0CF3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D81-\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ADD\u1AE0-\u1AEB\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA82C\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]|\uD800[\uDDFD\uDEE0\uDF76-\uDF7A]|\uD802[\uDE01-\uDE03\uDE05\uDE06\uDE0C-\uDE0F\uDE38-\uDE3A\uDE3F\uDEE5\uDEE6]|\uD803[\uDD24-\uDD27\uDD69-\uDD6D\uDEAB\uDEAC\uDEFA-\uDEFF\uDF46-\uDF50\uDF82-\uDF85]|\uD804[\uDC00-\uDC02\uDC38-\uDC46\uDC70\uDC73\uDC74\uDC7F-\uDC82\uDCB0-\uDCBA\uDCC2\uDD00-\uDD02\uDD27-\uDD34\uDD45\uDD46\uDD73\uDD80-\uDD82\uDDB3-\uDDC0\uDDC9-\uDDCC\uDDCE\uDDCF\uDE2C-\uDE37\uDE3E\uDE41\uDEDF-\uDEEA\uDF00-\uDF03\uDF3B\uDF3C\uDF3E-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF57\uDF62\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDFB8-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD0\uDFD2\uDFE1\uDFE2]|\uD805[\uDC35-\uDC46\uDC5E\uDCB0-\uDCC3\uDDAF-\uDDB5\uDDB8-\uDDC0\uDDDC\uDDDD\uDE30-\uDE40\uDEAB-\uDEB7\uDF1D-\uDF2B]|\uD806[\uDC2C-\uDC3A\uDD30-\uDD35\uDD37\uDD38\uDD3B-\uDD3E\uDD40\uDD42\uDD43\uDDD1-\uDDD7\uDDDA-\uDDE0\uDDE4\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE3E\uDE47\uDE51-\uDE5B\uDE8A-\uDE99\uDF60-\uDF67]|\uD807[\uDC2F-\uDC36\uDC38-\uDC3F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD31-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD45\uDD47\uDD8A-\uDD8E\uDD90\uDD91\uDD93-\uDD97\uDEF3-\uDEF6\uDF00\uDF01\uDF03\uDF34-\uDF3A\uDF3E-\uDF42\uDF5A]|\uD80D[\uDC40\uDC47-\uDC55]|\uD818[\uDD1E-\uDD2F]|\uD81A[\uDEF0-\uDEF4\uDF30-\uDF36]|\uD81B[\uDF4F\uDF51-\uDF87\uDF8F-\uDF92\uDFE4\uDFF0\uDFF1]|\uD82F[\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC8F\uDD30-\uDD36\uDEAE\uDEEC-\uDEEF]|\uD839[\uDCEC-\uDCEF\uDDEE\uDDEF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5]|\uD83A[\uDCD0-\uDCD6\uDD44-\uDD4A]|\uDB40[\uDD00-\uDDEF])/g, '').replace(/[Đđ]/g, 'D').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();
}

/** OSM `name` «Quốc lộ 20» / «QL.20» / «Đường Trường Sơn Đông». Fold NFD. */
function osmNameMatchesRoute(name, routeKey) {
  var folded = foldOsmName(name);
  if (folded.length < 3) return false;
  if (isSpurRoadName(folded, routeKey)) return false;
  var named = namedHighwayId(routeKey);
  if (named === 'QLTSDONG') {
    if (/TRUONG\s*SON\s*TAY/.test(folded)) return false;
    return /TRUONG\s*SON(\s*DONG)?/.test(folded);
  }
  if (named === 'QLHCM') return /HO\s*CHI\s*MINH/.test(folded);
  var k = normalizeRouteKey(routeKey);
  var m = /^QL(\d+)([A-Z]?)$/.exec(k);
  if (!m) return false;
  var n = m[1];
  var suf = m[2] || '';
  var padded = " ".concat(folded, " ");
  var sufPat = suf ? "\\s*".concat(suf) : '';
  var ql = new RegExp("(?:^| )QL\\s*".concat(n).concat(sufPat, "(?: |$)"));
  var quoc = new RegExp("(?:^| )QUOC\\s*LO\\s*".concat(n).concat(sufPat, "(?: |$)"));
  if (ql.test(padded) || quoc.test(padded)) return true;
  return n === '1' && !suf && /(?:^| )AH\s*1(?: |$)/.test(padded);
}

/** Đường tránh cầu / nhánh / hẻm / ĐT — đi qua cầu trên trục, không vào nhánh. */
function isSpurRoadName(folded, routeKey) {
  var f = folded;
  var rk = normalizeRouteKey(routeKey);
  if (/TRANH\s*CAU|DUONG\s*TRANH/.test(f)) return true;
  if (/\bNHANH\b/.test(f)) return true;
  if (/\bHEM\b|\bNGO\b|\bKIET\b/.test(f)) return true;
  if (/DUONG\s*VAO|DUONG\s*LANG|NGO\s*XOM/.test(f)) return true;
  if (!rk.startsWith('DT') && (/\bDT\s*\d/.test(f) || /DUONG\s*TINH/.test(f))) return true;
  return false;
}
function highwayNameRank(name, routeKey) {
  var f = foldOsmName(name);
  if (!osmNameMatchesRoute(name, routeKey)) return -1;
  var s = 1;
  if (/QUOC\s*LO|QL\s*\d/.test(f)) s += 3;
  if (/TRUONG\s*SON\s*DONG/.test(f)) s += 3;else if (/TRUONG\s*SON/.test(f)) s += 1;
  return s;
}
function dist2(a, b) {
  var dLat = a[0] - b[0];
  var dLng = a[1] - b[1];
  return dLat * dLat + dLng * dLng;
}
function stitchWaysAlongSeeds(ways, seeds) {
  if (!ways.length || seeds.length < 2) return [];
  var ordered = ways.map(function (w) {
    var mid = w[Math.floor(w.length / 2)] || w[0];
    var bestI = 0;
    var best = Infinity;
    seeds.forEach(function (s, i) {
      var d = dist2(s, mid);
      if (d < best) {
        best = d;
        bestI = i;
      }
    });
    return {
      w: w.slice(),
      bestI: bestI
    };
  }).sort(function (a, b) {
    return a.bestI - b.bestI;
  });
  var out = [];
  var pieces = [];
  var _iterator2 = _createForOfIteratorHelper(ordered),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var rawW = _step2.value.w;
      if (rawW.length < 2) continue;
      var w = rawW.slice();
      if (!out.length) {
        out.push.apply(out, (0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(w));
        continue;
      }
      var last = out[out.length - 1];
      if (dist2(last, w[w.length - 1]) < dist2(last, w[0])) w.reverse();
      if (haversineKm(last, w[0]) > OSRM_DRAW_JUMP_KM) {
        if (out.length >= 2) pieces.push(out.slice());
        out.length = 0;
        out.push.apply(out, (0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(w));
        continue;
      }
      out.push.apply(out, (0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(w.slice(1)));
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  if (out.length >= 2) pieces.push(out);
  if (!pieces.length) return [];
  pieces.sort(function (a, b) {
    return pathLengthKm(b) - pathLengthKm(a) || b.length - a.length;
  });
  return pieces[0];
}
function fetchOsmRefWays(_x8, _x9) {
  return _fetchOsmRefWays.apply(this, arguments);
}
function _fetchOsmRefWays() {
  _fetchOsmRefWays = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().mark(function _callee7(routeKey, pts) {
    var endpoints, re, nameRe, lats, lngs, pad, south, north, west, east, ck, filter, query, body, _iterator6, _step6, url, res, data, ways, _iterator7, _step7, el, geom, _t5, _t6;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().wrap(function (_context7) {
      while (1) switch (_context7.prev = _context7.next) {
        case 0:
          endpoints = overpassEndpoints();
          re = osmHighwayRefRegex(routeKey);
          nameRe = osmHighwayNameRegex(routeKey);
          if (!(!endpoints.length || pts.length < 1)) {
            _context7.next = 1;
            break;
          }
          return _context7.abrupt("return", []);
        case 1:
          if (!(!re && !nameRe)) {
            _context7.next = 2;
            break;
          }
          return _context7.abrupt("return", []);
        case 2:
          lats = pts.map(function (p) {
            return p[0];
          });
          lngs = pts.map(function (p) {
            return p[1];
          });
          pad = 0.02;
          south = Math.min.apply(Math, (0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(lats)) - pad;
          north = Math.max.apply(Math, (0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(lats)) + pad;
          west = Math.min.apply(Math, (0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(lngs)) - pad;
          east = Math.max.apply(Math, (0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(lngs)) + pad;
          ck = "osm:".concat(normalizeRouteKey(routeKey), ":").concat(south.toFixed(3), ":").concat(west.toFixed(3), ":").concat(north.toFixed(3), ":").concat(east.toFixed(3));
          if (!osmWayCache.has(ck)) {
            _context7.next = 3;
            break;
          }
          return _context7.abrupt("return", osmWayCache.get(ck));
        case 3:
          filter = re ? "[\"ref\"~\"".concat(re, "\"]") : "[\"name\"~\"".concat(nameRe, "\",i]");
          query = "[out:json][timeout:20];way[\"highway\"~\"^(motorway|trunk|primary)$\"]".concat(filter) + "(".concat(south.toFixed(5), ",").concat(west.toFixed(5), ",").concat(north.toFixed(5), ",").concat(east.toFixed(5), ");out geom;");
          body = "data=".concat(encodeURIComponent(query));
          _iterator6 = _createForOfIteratorHelper(endpoints);
          _context7.prev = 4;
          _iterator6.s();
        case 5:
          if ((_step6 = _iterator6.n()).done) {
            _context7.next = 12;
            break;
          }
          url = _step6.value;
          _context7.prev = 6;
          _context7.next = 7;
          return fetch(url, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
            },
            body: body
          });
        case 7:
          res = _context7.sent;
          if (res.ok) {
            _context7.next = 8;
            break;
          }
          return _context7.abrupt("continue", 11);
        case 8:
          _context7.next = 9;
          return res.json();
        case 9:
          data = _context7.sent;
          ways = [];
          _iterator7 = _createForOfIteratorHelper(data.elements || []);
          try {
            for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
              el = _step7.value;
              geom = (el.geometry || []).map(function (n) {
                return [Number(n.lat), Number(n.lon)];
              }).filter(function (p) {
                return Number.isFinite(p[0]) && Number.isFinite(p[1]);
              });
              if (geom.length >= 2) ways.push(geom);
            }
          } catch (err) {
            _iterator7.e(err);
          } finally {
            _iterator7.f();
          }
          osmWayCache.set(ck, ways);
          return _context7.abrupt("return", ways);
        case 10:
          _context7.prev = 10;
          _t5 = _context7["catch"](6);
        case 11:
          _context7.next = 5;
          break;
        case 12:
          _context7.next = 14;
          break;
        case 13:
          _context7.prev = 13;
          _t6 = _context7["catch"](4);
          _iterator6.e(_t6);
        case 14:
          _context7.prev = 14;
          _iterator6.f();
          return _context7.finish(14);
        case 15:
          osmWayCache.set(ck, []);
          return _context7.abrupt("return", []);
        case 16:
        case "end":
          return _context7.stop();
      }
    }, _callee7, null, [[4, 13, 14, 15], [6, 10]]);
  }));
  return _fetchOsmRefWays.apply(this, arguments);
}
function snapPointToNamedHighway(_x0, _x1, _x10) {
  return _snapPointToNamedHighway.apply(this, arguments);
}
function _snapPointToNamedHighway() {
  _snapPointToNamedHighway = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().mark(function _callee8(lat, lng, routeKey) {
    var url, _yield$fetchOsrmJson4, status, data, wps, hits, loc;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().wrap(function (_context8) {
      while (1) switch (_context8.prev = _context8.next) {
        case 0:
          if (isNationalHighwayKey(routeKey)) {
            _context8.next = 1;
            break;
          }
          return _context8.abrupt("return", null);
        case 1:
          url = "".concat(OSRM_NEAREST, "/").concat(lng, ",").concat(lat, "?number=30");
          _context8.next = 2;
          return fetchOsrmJson(url);
        case 2:
          _yield$fetchOsrmJson4 = _context8.sent;
          status = _yield$fetchOsrmJson4.status;
          data = _yield$fetchOsrmJson4.data;
          if (!(status < 200 || status >= 300 || data.code !== 'Ok')) {
            _context8.next = 3;
            break;
          }
          return _context8.abrupt("return", null);
        case 3:
          wps = data.waypoints;
          hits = (wps || []).map(function (w) {
            return {
              w: w,
              rank: highwayNameRank(String(w.name || ''), routeKey)
            };
          }).filter(function (x) {
            return x.w.location && x.w.location.length >= 2 && x.rank > 0 && (x.w.distance || 0) <= 1500;
          });
          if (hits.length) {
            _context8.next = 4;
            break;
          }
          return _context8.abrupt("return", null);
        case 4:
          hits.sort(function (a, b) {
            return b.rank - a.rank || (a.w.distance || 0) - (b.w.distance || 0);
          });
          loc = hits[0].w.location;
          return _context8.abrupt("return", [loc[1], loc[0]]);
        case 5:
        case "end":
          return _context8.stop();
      }
    }, _callee8);
  }));
  return _snapPointToNamedHighway.apply(this, arguments);
}
function pinSeedsToHighway(_x11, _x12, _x13) {
  return _pinSeedsToHighway.apply(this, arguments);
}
function _pinSeedsToHighway() {
  _pinSeedsToHighway = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().mark(function _callee9(seeds, routeKey, osmWays) {
    var pinned, _iterator8, _step8, _step8$value, lat, lng, hit, p, prev, _t7;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().wrap(function (_context9) {
      while (1) switch (_context9.prev = _context9.next) {
        case 0:
          pinned = [];
          _iterator8 = _createForOfIteratorHelper(seeds);
          _context9.prev = 1;
          _iterator8.s();
        case 2:
          if ((_step8 = _iterator8.n()).done) {
            _context9.next = 8;
            break;
          }
          _step8$value = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A)(_step8.value, 2), lat = _step8$value[0], lng = _step8$value[1];
          hit = null;
          if (osmWays.length) {
            p = projectToNearestPath(lat, lng, osmWays, 0.025);
            if (p[0] !== lat || p[1] !== lng) hit = p;
          }
          if (!(!hit && routeKey)) {
            _context9.next = 4;
            break;
          }
          _context9.next = 3;
          return snapPointToNamedHighway(lat, lng, routeKey);
        case 3:
          hit = _context9.sent;
        case 4:
          if (hit) {
            _context9.next = 5;
            break;
          }
          return _context9.abrupt("continue", 7);
        case 5:
          prev = pinned[pinned.length - 1];
          if (!(prev && dist2(prev, hit) < MIN_PIN_SPACING_DEG2)) {
            _context9.next = 6;
            break;
          }
          return _context9.abrupt("continue", 7);
        case 6:
          pinned.push(hit);
        case 7:
          _context9.next = 2;
          break;
        case 8:
          _context9.next = 10;
          break;
        case 9:
          _context9.prev = 9;
          _t7 = _context9["catch"](1);
          _iterator8.e(_t7);
        case 10:
          _context9.prev = 10;
          _iterator8.f();
          return _context9.finish(10);
        case 11:
          return _context9.abrupt("return", pinned);
        case 12:
        case "end":
          return _context9.stop();
      }
    }, _callee9, null, [[1, 9, 10, 11]]);
  }));
  return _pinSeedsToHighway.apply(this, arguments);
}
/**
 * Tuyến inventory (chuỗi cột km lưới Vidagis).
 * Ghim seed lên OSM `ref` = mã tuyến rồi `/route`. Cấm `/match` 100m / nearest=1 (đường làng song song QL).
 */
function routeKmChainAlongHighway(_x14) {
  return _routeKmChainAlongHighway.apply(this, arguments);
}
function _routeKmChainAlongHighway() {
  _routeKmChainAlongHighway = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().mark(function _callee0(points) {
    var routeKey,
      latLngs,
      empty,
      jumpSegs,
      _best$path,
      routedSegs,
      _iterator9,
      _step9,
      seg,
      best,
      waypoints,
      osmWays,
      pinned,
      seeds,
      ck,
      stitched,
      viaSets,
      lastErr,
      _i3,
      _viaSets,
      via,
      routed,
      seedKm,
      routeKm,
      _args0 = arguments,
      _t8,
      _t9,
      _t0,
      _t1,
      _t10;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().wrap(function (_context0) {
      while (1) switch (_context0.prev = _context0.next) {
        case 0:
          routeKey = _args0.length > 1 && _args0[1] !== undefined ? _args0[1] : '';
          latLngs = (points || []).map(function (p) {
            if (Array.isArray(p)) return [Number(p[0]), Number(p[1])];
            return [Number(p.lat), Number(p.lng)];
          }).filter(function (p) {
            return Number.isFinite(p[0]) && Number.isFinite(p[1]);
          });
          empty = {
            path: latLngs,
            refWays: []
          };
          if (!(latLngs.length < 2)) {
            _context0.next = 1;
            break;
          }
          return _context0.abrupt("return", empty);
        case 1:
          jumpSegs = splitPathOnJump(latLngs);
          if (!(jumpSegs.length === 0)) {
            _context0.next = 2;
            break;
          }
          throw new Error('OSRM skip jump-only chain');
        case 2:
          if (!(jumpSegs.length > 1)) {
            _context0.next = 11;
            break;
          }
          routedSegs = [];
          _iterator9 = _createForOfIteratorHelper(jumpSegs);
          _context0.prev = 3;
          _iterator9.s();
        case 4:
          if ((_step9 = _iterator9.n()).done) {
            _context0.next = 7;
            break;
          }
          seg = _step9.value;
          _t8 = routedSegs;
          _context0.next = 5;
          return routeKmChainAlongHighway(seg, routeKey);
        case 5:
          _t8.push.call(_t8, _context0.sent);
        case 6:
          _context0.next = 4;
          break;
        case 7:
          _context0.next = 9;
          break;
        case 8:
          _context0.prev = 8;
          _t9 = _context0["catch"](3);
          _iterator9.e(_t9);
        case 9:
          _context0.prev = 9;
          _iterator9.f();
          return _context0.finish(9);
        case 10:
          routedSegs.sort(function (a, b) {
            return b.path.length - a.path.length;
          });
          best = routedSegs[0];
          return _context0.abrupt("return", {
            path: best !== null && best !== void 0 && (_best$path = best.path) !== null && _best$path !== void 0 && _best$path.length ? best.path : latLngs,
            refWays: routedSegs.flatMap(function (r) {
              return r.refWays;
            })
          });
        case 11:
          waypoints = thinWaypoints(jumpSegs[0], OSRM_CHAIN_THIN);
          if (!routeKey) {
            _context0.next = 13;
            break;
          }
          _context0.next = 12;
          return fetchOsmRefWays(routeKey, waypoints);
        case 12:
          _t0 = _context0.sent;
          _context0.next = 14;
          break;
        case 13:
          _t0 = [];
        case 14:
          osmWays = _t0;
          if (!routeKey) {
            _context0.next = 16;
            break;
          }
          _context0.next = 15;
          return pinSeedsToHighway(waypoints, routeKey, osmWays);
        case 15:
          _t1 = _context0.sent;
          _context0.next = 17;
          break;
        case 16:
          _t1 = waypoints;
        case 17:
          pinned = _t1;
          if (!(pinned.length < 2)) {
            _context0.next = 18;
            break;
          }
          if (!isNationalHighwayKey(routeKey)) {
            _context0.next = 18;
            break;
          }
          throw new Error('OSRM không ghim được seed lên quốc lộ');
        case 18:
          seeds = pinned.length >= 2 ? pinned : waypoints;
          ck = cacheKey("hwyG".concat(OSRM_HIGHWAY_VIA, ":").concat(normalizeRouteKey(routeKey)), seeds);
          if (!routeCache.has(ck)) {
            _context0.next = 19;
            break;
          }
          return _context0.abrupt("return", {
            path: routeCache.get(ck),
            refWays: osmWays
          });
        case 19:
          stitched = stitchWaysAlongSeeds(osmWays, seeds);
          if (!(stitched.length >= 2 && !isGridWalk(stitched))) {
            _context0.next = 20;
            break;
          }
          routeCache.set(ck, stitched);
          return _context0.abrupt("return", {
            path: stitched,
            refWays: osmWays
          });
        case 20:
          viaSets = [thinWaypoints(seeds, OSRM_HIGHWAY_VIA), thinWaypoints(seeds, 3), [seeds[0], seeds[seeds.length - 1]]];
          lastErr = null;
          _i3 = 0, _viaSets = viaSets;
        case 21:
          if (!(_i3 < _viaSets.length)) {
            _context0.next = 28;
            break;
          }
          via = _viaSets[_i3];
          if (!(via.length < 2)) {
            _context0.next = 22;
            break;
          }
          return _context0.abrupt("continue", 27);
        case 22:
          _context0.prev = 22;
          _context0.next = 23;
          return routeChunks(via, fetchOsrmHighwaySegment);
        case 23:
          routed = _context0.sent;
          if (!(routed.length < 2 || isGridWalk(routed))) {
            _context0.next = 24;
            break;
          }
          throw new Error('OSRM đi lưới phố / nhánh cầu');
        case 24:
          seedKm = pathLengthKm(via);
          routeKm = pathLengthKm(routed);
          if (!(seedKm > 1 && routeKm > seedKm * 2.2)) {
            _context0.next = 25;
            break;
          }
          throw new Error('OSRM detour khỏi quốc lộ');
        case 25:
          routeCache.set(ck, routed);
          return _context0.abrupt("return", {
            path: routed,
            refWays: osmWays
          });
        case 26:
          _context0.prev = 26;
          _t10 = _context0["catch"](22);
          lastErr = _t10 instanceof Error ? _t10 : new Error(String(_t10));
        case 27:
          _i3++;
          _context0.next = 21;
          break;
        case 28:
          throw lastErr || new Error('OSRM không bám quốc lộ');
        case 29:
        case "end":
          return _context0.stop();
      }
    }, _callee0, null, [[3, 8, 9, 10], [22, 26]]);
  }));
  return _routeKmChainAlongHighway.apply(this, arguments);
}
function toLatLngs(points) {
  return (points || []).map(function (p) {
    if (Array.isArray(p)) return [Number(p[0]), Number(p[1])];
    return [Number(p.lat), Number(p.lng)];
  }).filter(function (p) {
    return Number.isFinite(p[0]) && Number.isFinite(p[1]);
  });
}

/**
 * Track tuần / overlay — cùng stack `{LiveGis}`:
 * 1) `routeKmChainAlongHighway` (OSM `ref` + `/route`)
 * 2) `/route` `continue_straight` (cấm `/match` 100m)
 * 3) throw → caller nét đứt (cấm im lặng chord)
 */
function routeDrivingTrack(_x15) {
  return _routeDrivingTrack.apply(this, arguments);
}

/** Cắt hành lang giữa stop đầu–cuối (pin ghim đúng đoạn tuần). */
function _routeDrivingTrack() {
  _routeDrivingTrack = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime.mark(function _callee1(points) {
    var routeKey,
      latLngs,
      hwy,
      via,
      _args1 = arguments,
      _t11;
    return _regeneratorRuntime.wrap(function (_context1) {
      while (1) switch (_context1.prev = _context1.next) {
        case 0:
          routeKey = _args1.length > 1 && _args1[1] !== undefined ? _args1[1] : '';
          latLngs = toLatLngs(points);
          if (!(latLngs.length < 2)) {
            _context1.next = 1;
            break;
          }
          return _context1.abrupt("return", latLngs);
        case 1:
          _context1.prev = 1;
          _context1.next = 2;
          return routeKmChainAlongHighway(latLngs, routeKey);
        case 2:
          hwy = _context1.sent;
          if (!(hwy.path.length >= 2)) {
            _context1.next = 3;
            break;
          }
          return _context1.abrupt("return", hwy.path);
        case 3:
          _context1.next = 5;
          break;
        case 4:
          _context1.prev = 4;
          _t11 = _context1["catch"](1);
        case 5:
          via = thinWaypoints(latLngs, Math.min(OSRM_HIGHWAY_VIA, latLngs.length));
          return _context1.abrupt("return", routeChunks(via.length >= 2 ? via : latLngs, fetchOsrmRouteSegment));
        case 6:
        case "end":
          return _context1.stop();
      }
    }, _callee1, null, [[1, 4]]);
  }));
  return _routeDrivingTrack.apply(this, arguments);
}
function slicePathBetweenStops(path, stops) {
  if (path.length < 2) return path;
  if (stops.length < 2) return path;
  var idxs = stops.map(function (s) {
    var p = projectToPath(s[0], s[1], path);
    var bestI = 0;
    var bestD = Infinity;
    for (var i = 0; i < path.length; i += 1) {
      var d = Math.pow(path[i][0] - p[0], 2) + Math.pow(path[i][1] - p[1], 2);
      if (d < bestD) {
        bestD = d;
        bestI = i;
      }
    }
    return bestI;
  });
  var a = Math.max(0, Math.min.apply(Math, _toConsumableArray(idxs)));
  var b = Math.min(path.length - 1, Math.max.apply(Math, _toConsumableArray(idxs)));
  var slice = path.slice(a, b + 1);
  return slice.length >= 2 ? slice : path;
}
function sameLatLng(a, b) {
  return Math.abs(a[0] - b[0]) < 1e-12 && Math.abs(a[1] - b[1]) < 1e-12;
}
function pushLatLng(out, p) {
  if (!out.length || !sameLatLng(out[out.length - 1], p)) out.push(p);
}
function appendWalkHits(out, path, from, to) {
  if (from.seg === to.seg) {
    pushLatLng(out, to.point);
    return;
  }
  if (from.seg < to.seg) {
    for (var i = from.seg + 1; i <= to.seg; i += 1) pushLatLng(out, path[i]);
    pushLatLng(out, to.point);
    return;
  }
  for (var _i2 = from.seg; _i2 > to.seg; _i2 -= 1) pushLatLng(out, path[_i2]);
  pushLatLng(out, to.point);
}
function orientPathToStops(path, stops) {
  if (path.length < 2 || stops.length < 2) return path;
  var a = projectToPathHit(stops[0][0], stops[0][1], path);
  var b = projectToPathHit(stops[stops.length - 1][0], stops[stops.length - 1][1], path);
  if (a.seg > b.seg) return path.slice().reverse();
  return path;
}

/** Đi bộ polyline theo thứ tự pin 1→2→…→n — không khép vòng, không chord 7→1. */
function walkPathThroughStops(path, stops) {
  var open = longestOpenPath(path);
  if (open.length < 2) return [];
  if (stops.length < 2) return open;
  var oriented = orientPathToStops(open, stops);
  var hits = stops.map(function (s) {
    return projectToPathHit(s[0], s[1], oriented);
  });
  var out = [hits[0].point];
  for (var k = 0; k < hits.length - 1; k += 1) {
    var from = hits[k];
    var to = hits[k + 1];
    if (to.seg < from.seg || to.seg === from.seg && to.t + 1e-9 < from.t) {
      continue;
    }
    var at = out.length;
    appendWalkHits(out, oriented, from, to);
    var piece = out.slice(Math.max(0, at - 1));
    if (isSparseGpsChord(piece)) out.length = at;
  }
  return out.length >= 2 ? out : [];
}

/** Ghép đoạn 1–2, 2–3, … thành một polyline (không trùng đỉnh nối). */
function concatPathSegments(segments) {
  var out = [];
  var _iterator3 = _createForOfIteratorHelper(segments),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var seg = _step3.value;
      if (seg.length < 2 || isSparseGpsChord(seg)) continue;
      var skipFirst = out.length > 0 && sameLatLng(out[out.length - 1], seg[0]);
      for (var i = skipFirst ? 1 : 0; i < seg.length; i += 1) pushLatLng(out, seg[i]);
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  return out;
}

/**
 * Nối từng cặp stop bằng `{OsrmRoute}` (đi cầu / đường, không chord).
 * Cấm `/match` 100m. Highway 40m fail → `/route` `continue_straight`.
 * Không `isGridWalk` cả chuỗi (QL trong phố luôn nhiều rẽ).
 */
function routeHighwayLegs(_x16) {
  return _routeHighwayLegs.apply(this, arguments);
}

/** Snap 1 điểm thô → tim đường */
function _routeHighwayLegs() {
  _routeHighwayLegs = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().mark(function _callee10(stops) {
    var segs, i, pair, routed, out, _t12;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_3___default().wrap(function (_context10) {
      while (1) switch (_context10.prev = _context10.next) {
        case 0:
          if (!(stops.length < 2)) {
            _context10.next = 1;
            break;
          }
          return _context10.abrupt("return", stops);
        case 1:
          segs = [];
          i = 0;
        case 2:
          if (!(i < stops.length - 1)) {
            _context10.next = 10;
            break;
          }
          pair = [stops[i], stops[i + 1]];
          routed = [];
          _context10.prev = 3;
          _context10.next = 4;
          return fetchOsrmHighwaySegment(pair);
        case 4:
          routed = _context10.sent;
          _context10.next = 7;
          break;
        case 5:
          _context10.prev = 5;
          _t12 = _context10["catch"](3);
          _context10.next = 6;
          return fetchOsrmRouteSegment(pair);
        case 6:
          routed = _context10.sent;
        case 7:
          if (!(routed.length < 2 || isSparseGpsChord(routed))) {
            _context10.next = 8;
            break;
          }
          throw new Error('OSRM không bám đường giữa hai điểm tuần');
        case 8:
          segs.push(routed);
        case 9:
          i += 1;
          _context10.next = 2;
          break;
        case 10:
          out = concatPathSegments(segs);
          if (!(out.length < 2 || isSparseGpsChord(out))) {
            _context10.next = 11;
            break;
          }
          throw new Error('OSRM không bám tuyến giữa các điểm tuần');
        case 11:
          return _context10.abrupt("return", out);
        case 12:
        case "end":
          return _context10.stop();
      }
    }, _callee10, null, [[3, 5]]);
  }));
  return _routeHighwayLegs.apply(this, arguments);
}
function snapPointToStreet(_x17, _x18) {
  return _snapPointToStreet.apply(this, arguments);
}
function _snapPointToStreet() {
  _snapPointToStreet = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime.mark(function _callee11(lat, lng) {
    var url, _yield$fetchOsrmJson5, status, data, waypoints, wp;
    return _regeneratorRuntime.wrap(function (_context11) {
      while (1) switch (_context11.prev = _context11.next) {
        case 0:
          if (!(!Number.isFinite(lat) || !Number.isFinite(lng))) {
            _context11.next = 1;
            break;
          }
          throw new Error('Tọa độ không hợp lệ');
        case 1:
          url = "".concat(OSRM_NEAREST, "/").concat(lng, ",").concat(lat, "?number=1");
          _context11.next = 2;
          return fetchOsrmJson(url);
        case 2:
          _yield$fetchOsrmJson5 = _context11.sent;
          status = _yield$fetchOsrmJson5.status;
          data = _yield$fetchOsrmJson5.data;
          if (!(status < 200 || status >= 300)) {
            _context11.next = 3;
            break;
          }
          throw new Error("OSRM nearest HTTP ".concat(status));
        case 3:
          waypoints = data.waypoints;
          wp = data.code === 'Ok' ? waypoints === null || waypoints === void 0 ? void 0 : waypoints[0] : undefined;
          if (!(!(wp !== null && wp !== void 0 && wp.location) || wp.location.length < 2)) {
            _context11.next = 4;
            break;
          }
          throw new Error('Không tìm thấy đường gần vị trí này');
        case 4:
          return _context11.abrupt("return", [wp.location[1], wp.location[0]]);
        case 5:
        case "end":
          return _context11.stop();
      }
    }, _callee11);
  }));
  return _snapPointToStreet.apply(this, arguments);
}
function snapPointsToStreet(_x19) {
  return _snapPointsToStreet.apply(this, arguments);
}
function _snapPointsToStreet() {
  _snapPointsToStreet = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime.mark(function _callee12(points) {
    var out, _iterator0, _step0, p, _yield$snapPointToStr, _yield$snapPointToStr2, sLat, sLng, _t13, _t14;
    return _regeneratorRuntime.wrap(function (_context12) {
      while (1) switch (_context12.prev = _context12.next) {
        case 0:
          out = [];
          _iterator0 = _createForOfIteratorHelper(points || []);
          _context12.prev = 1;
          _iterator0.s();
        case 2:
          if ((_step0 = _iterator0.n()).done) {
            _context12.next = 7;
            break;
          }
          p = _step0.value;
          _context12.prev = 3;
          _context12.next = 4;
          return snapPointToStreet(p.lat, p.lng);
        case 4:
          _yield$snapPointToStr = _context12.sent;
          _yield$snapPointToStr2 = _slicedToArray(_yield$snapPointToStr, 2);
          sLat = _yield$snapPointToStr2[0];
          sLng = _yield$snapPointToStr2[1];
          out.push(_objectSpread(_objectSpread({}, p), {}, {
            lat: sLat,
            lng: sLng,
            snapped: true,
            rawLat: p.lat,
            rawLng: p.lng
          }));
          _context12.next = 6;
          break;
        case 5:
          _context12.prev = 5;
          _t13 = _context12["catch"](3);
          out.push(_objectSpread(_objectSpread({}, p), {}, {
            snapped: false
          }));
        case 6:
          _context12.next = 2;
          break;
        case 7:
          _context12.next = 9;
          break;
        case 8:
          _context12.prev = 8;
          _t14 = _context12["catch"](1);
          _iterator0.e(_t14);
        case 9:
          _context12.prev = 9;
          _iterator0.f();
          return _context12.finish(9);
        case 10:
          return _context12.abrupt("return", out);
        case 11:
        case "end":
          return _context12.stop();
      }
    }, _callee12, null, [[1, 8, 9, 10], [3, 5]]);
  }));
  return _snapPointsToStreet.apply(this, arguments);
}

/***/ },

/***/ 6739
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   KU: () => (/* binding */ rememberOsrmIndexedLine),
/* harmony export */   L0: () => (/* binding */ lookupOsrmIndexedLine),
/* harmony export */   sU: () => (/* binding */ ensureOsrmLineIndex),
/* harmony export */   se: () => (/* binding */ lineGeomKey),
/* harmony export */   zp: () => (/* binding */ lookupOsrmPathsByRouteKey)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(467);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4756);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_1__);


function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/**
 * Index nét tuyến đã OSRM — show/hide theo Lớp, không route lại cả nước.
 * Memory + IndexedDB. z≤8 chỉ paint từ index (cấm live OSRM).
 */

var DB_NAME = 'rmms-osrm-line-index';
var DB_VER = 1;
var STORE = 'lines';
var mem = new Map();
var boot = null;
function recKey(id, geomKey) {
  return "".concat(id, "|").concat(geomKey);
}

/** Fingerprint km-chain dump — đổi tọa độ → miss → OSRM lại. */
function lineGeomKey(path) {
  if (path.length < 2) return '';
  var a = path[0];
  var b = path[path.length - 1];
  var mid = path[Math.floor(path.length / 2)];
  return [path.length, a[0].toFixed(5), a[1].toFixed(5), mid[0].toFixed(5), mid[1].toFixed(5), b[0].toFixed(5), b[1].toFixed(5)].join(':');
}
function openDb() {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise(function (resolve) {
    try {
      var req = indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(STORE)) {
          var store = db.createObjectStore(STORE, {
            keyPath: 'id'
          });
          store.createIndex('geomKey', 'geomKey', {
            unique: false
          });
        }
      };
      req.onsuccess = function () {
        return resolve(req.result);
      };
      req.onerror = function () {
        return resolve(null);
      };
    } catch (_unused) {
      resolve(null);
    }
  });
}
function loadAllFromDb(db) {
  return new Promise(function (resolve) {
    try {
      var tx = db.transaction(STORE, 'readonly');
      var req = tx.objectStore(STORE).getAll();
      req.onsuccess = function () {
        return resolve(req.result || []);
      };
      req.onerror = function () {
        return resolve([]);
      };
    } catch (_unused2) {
      resolve([]);
    }
  });
}
function ensureOsrmLineIndex() {
  if (boot) return boot;
  boot = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_1___default().mark(function _callee() {
    var db, rows, _iterator, _step, rec, _t;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_1___default().wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.next = 1;
          return openDb();
        case 1:
          db = _context.sent;
          if (db) {
            _context.next = 2;
            break;
          }
          return _context.abrupt("return");
        case 2:
          _context.next = 3;
          return loadAllFromDb(db);
        case 3:
          rows = _context.sent;
          db.close();
          _iterator = _createForOfIteratorHelper(rows);
          _context.prev = 4;
          _iterator.s();
        case 5:
          if ((_step = _iterator.n()).done) {
            _context.next = 8;
            break;
          }
          rec = _step.value;
          if (!(!(rec !== null && rec !== void 0 && rec.id) || !rec.geomKey || !Array.isArray(rec.path) || rec.path.length < 2)) {
            _context.next = 6;
            break;
          }
          return _context.abrupt("continue", 7);
        case 6:
          mem.set(recKey(rec.id, rec.geomKey), rec);
        case 7:
          _context.next = 5;
          break;
        case 8:
          _context.next = 10;
          break;
        case 9:
          _context.prev = 9;
          _t = _context["catch"](4);
          _iterator.e(_t);
        case 10:
          _context.prev = 10;
          _iterator.f();
          return _context.finish(10);
        case 11:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[4, 9, 10, 11]]);
  }))();
  return boot;
}
function lookupOsrmIndexedLine(id, geomKey) {
  if (!id) return undefined;
  if (geomKey) {
    var hit = mem.get(recKey(id, geomKey));
    if (hit) return hit;
  }
  var _iterator2 = _createForOfIteratorHelper(mem.values()),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var rec = _step2.value;
      if (rec.id === id && rec.path.length >= 2) return rec;
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return undefined;
}
function putDb(rec) {
  void (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_1___default().mark(function _callee2() {
    var db, tx;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_1___default().wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.next = 1;
          return openDb();
        case 1:
          db = _context2.sent;
          if (db) {
            _context2.next = 2;
            break;
          }
          return _context2.abrupt("return");
        case 2:
          try {
            tx = db.transaction(STORE, 'readwrite');
            tx.objectStore(STORE).put(rec);
            tx.oncomplete = function () {
              return db.close();
            };
            tx.onerror = function () {
              return db.close();
            };
          } catch (_unused3) {
            try {
              db.close();
            } catch (_unused4) {
              /* ignore */
            }
          }
        case 3:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  }))();
}
function rememberOsrmIndexedLine(rec) {
  if (!rec.id || !rec.geomKey || rec.path.length < 2) return;
  mem.set(recKey(rec.id, rec.geomKey), rec);
  putDb(rec);
}
function foldRouteKey(raw) {
  return String(raw || '').trim().toUpperCase().replace(/[Đđ]/g, 'D').replace(/[^A-Z0-9]/g, '');
}

/** Canon nhẹ — khớp `canonRouteKey` FE (QL.49-Huế ≡ QL49). */
function routeCore(raw) {
  var s = foldRouteKey(raw);
  if (!s) return '';
  if (s.includes('HOCHIMINH') || s.includes('QLHCM')) return 'QLHCM';
  if (s.includes('TRUONGSONDONG') || s.includes('TRUONGSON') && s.includes('DONG')) {
    return 'QLTSDONG';
  }
  var ql = s.match(/QL(\d{1,3})([A-Z])?/);
  if (ql) {
    var suf = ql[2] || '';
    var after = s.slice(ql.index + ql[0].length);
    if (suf.length === 1 && after.length > 0 && /[A-Z]/.test(after[0])) suf = '';
    return "QL".concat(ql[1]).concat(suf);
  }
  var dt = s.match(/DT(\d{1,3})([A-Z])?/);
  if (dt) {
    var _suf = dt[2] || '';
    var _after = s.slice(dt.index + dt[0].length);
    if (_suf.length === 1 && _after.length > 0 && /[A-Z]/.test(_after[0])) _suf = '';
    return "DT".concat(dt[1]).concat(_suf);
  }
  return s;
}

/** Hành lang đã bake/index theo mã tuyến — cùng `{LiveGis}` `byRoute`. */
function lookupOsrmPathsByRouteKey(routeKey) {
  var want = routeCore(routeKey);
  if (!want) return [];
  var out = [];
  var _iterator3 = _createForOfIteratorHelper(mem.values()),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var rec = _step3.value;
      if (rec.path.length < 2) continue;
      var got = routeCore(rec.routeKey);
      if (got && got === want) out.push(rec.path);
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  return out;
}

/***/ },

/***/ 6441
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   vz: () => (/* binding */ ASSET_COLOR_SSOT)
/* harmony export */ });
/* unused harmony exports KM_HEAD_BY_ROAD, QCVN_CITE */
/**
 * Color SSOT — QCVN 41:2019/2024 + QĐ 1578 (gờ giảm tốc).
 * Parity: Demo p/js/rmms-asset-color-ssot.js
 */

var ASSET_COLOR_SSOT = {
  qlRed: '#DC2626',
  bodyWhite: '#F8FAFC',
  ink: '#0F172A',
  warnYellow: '#FACC15',
  warnBorder: '#DC2626',
  guideBlue: '#2563EB',
  /** Overlay lớp Tuyến đường — casing đậm hơn fill (cấm peach OSM `#fcd6a4`). */
  routeBlueCase: '#1D4ED8',
  galvanize: '#94A3B8',
  galvanizeDark: '#64748B',
  concrete: '#A8A29E',
  studAmber: '#FBBF24',
  studWhite: '#F8FAFC',
  delineatorRed: '#DC2626',
  delineatorWhite: '#F8FAFC',
  speedBumpYellow: '#EAB308',
  routeTeal: '#0F766E',
  pciOk: '#22C55E',
  pciWarn: '#EAB308',
  pciBad: '#EF4444',
  culvertConcrete: '#78716C',
  earth: '#A16207',
  nodeNeutral: '#334155',
  signalRed: '#DC2626',
  signalYellow: '#EAB308',
  signalGreen: '#16A34A'
};
var KM_HEAD_BY_ROAD = (/* unused pure expression or super */ null && ({
  national: '#DC2626',
  provincial: '#2563EB',
  district: '#92400E',
  special: '#CA8A04'
}));
var QCVN_CITE = (/* unused pure expression or super */ null && ({
  KM: 'QCVN 41 Ch.12 · PL I',
  CH: 'QCVN 41 Ch.12 · PL I',
  BB: 'QCVN 41 Điều 15.3 · nhóm W',
  CT: 'QCVN 41:2024 Điều 53 · thân trắng đỉnh đỏ 10cm',
  GT: 'QĐ 1578 · module cao su vàng/đen · W.221b',
  DN: 'Gần W.205/W.207 · không mã «đấu nối»',
  CAU: 'Tài sản cầu xám · W.212 chỉ khi «cầu hẹp»',
  NG: 'W.205 giao nhau · không tím',
  MLG: 'QCVN 41 · mốc lộ giới (PL I)',
  BUS: 'I.434a biển chỉ dẫn xanh',
  HL: 'Ch.11 tường bảo vệ / hộ lan',
  VK: 'Phụ lục G · trắng/vàng',
  DQ: 'QCVN 41 · đinh phản quang'
}));

/***/ },

/***/ 7715
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* GIS stacked chrome — import AFTER page CSS module so height:auto beats .side{height:100%}. */

@media (max-width: 960px) {
  [data-gis-map-page] {
    overflow: hidden;
  }

  [data-gis-map-page] [data-gis-map-app] {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;
  }

  [data-gis-map-page] [data-gis-map-main] {
    order: 1;
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  [data-gis-map-page] [data-gis-map-side] {
    order: 2;
    height: auto;
    max-height: 40%;
    flex: 0 0 auto;
    border-right: none;
    border-top: 1px solid #e2e8f0;
  }

  [data-gis-map-page] [data-gis-map-side][data-collapsed='true'] {
    max-height: 44px;
    flex: 0 0 44px;
  }

  [data-gis-map-page] [data-gis-map-side-body] {
    flex: 1 1 auto;
    min-height: 0;
    overflow: auto;
  }

  [data-gis-map-page] [data-gis-map-side][data-collapsed='true'] [data-gis-map-side-body] {
    display: none;
  }
}
`, "",{"version":3,"sources":["webpack://./src/shared/map/gisMapStack.css"],"names":[],"mappings":"AAAA,+FAA+F;;AAE/F;EACE;IACE,gBAAgB;EAClB;;EAEA;IACE,aAAa;IACb,sBAAsB;IACtB,YAAY;IACZ,aAAa;EACf;;EAEA;IACE,QAAQ;IACR,cAAc;IACd,aAAa;IACb,aAAa;IACb,sBAAsB;EACxB;;EAEA;IACE,QAAQ;IACR,YAAY;IACZ,eAAe;IACf,cAAc;IACd,kBAAkB;IAClB,6BAA6B;EAC/B;;EAEA;IACE,gBAAgB;IAChB,cAAc;EAChB;;EAEA;IACE,cAAc;IACd,aAAa;IACb,cAAc;EAChB;;EAEA;IACE,aAAa;EACf;AACF","sourcesContent":["/* GIS stacked chrome — import AFTER page CSS module so height:auto beats .side{height:100%}. */\n\n@media (max-width: 960px) {\n  [data-gis-map-page] {\n    overflow: hidden;\n  }\n\n  [data-gis-map-page] [data-gis-map-app] {\n    display: flex;\n    flex-direction: column;\n    height: 100%;\n    min-height: 0;\n  }\n\n  [data-gis-map-page] [data-gis-map-main] {\n    order: 1;\n    flex: 1 1 auto;\n    min-height: 0;\n    display: flex;\n    flex-direction: column;\n  }\n\n  [data-gis-map-page] [data-gis-map-side] {\n    order: 2;\n    height: auto;\n    max-height: 40%;\n    flex: 0 0 auto;\n    border-right: none;\n    border-top: 1px solid #e2e8f0;\n  }\n\n  [data-gis-map-page] [data-gis-map-side][data-collapsed='true'] {\n    max-height: 44px;\n    flex: 0 0 44px;\n  }\n\n  [data-gis-map-page] [data-gis-map-side-body] {\n    flex: 1 1 auto;\n    min-height: 0;\n    overflow: auto;\n  }\n\n  [data-gis-map-page] [data-gis-map-side][data-collapsed='true'] [data-gis-map-side-body] {\n    display: none;\n  }\n}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ },

/***/ 6038
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.page___sNogG {
  --primary: #0f766e;
  --bg: #f1f5f9;
  --card: #fff;
  --border: #e2e8f0;
  --txt: #0f172a;
  --muted: #64748b;
  --radius: 10px;
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  height: 100%;
  min-height: 0;
  background: var(--bg);
  color: var(--txt);
}

.app____6szr {
  display: grid;
  grid-template-columns: 260px 1fr;
  flex: 1 1 auto;
  min-height: 0;
  height: 100%;
}

.side___eWGgP {
  background: var(--card);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  min-height: 0;
  height: 100%;
  overflow: hidden;
}

.sideTabs___hLM3w {
  display: flex;
  border-bottom: 1px solid var(--border);
  flex-wrap: wrap;
}

.sideTabs___hLM3w [role='tab'] {
  flex: 1;
  min-width: 25%;
  padding: 10px 4px;
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--muted);
  border: none;
  background: transparent;
  border-bottom: 2px solid transparent;
  cursor: pointer;
}

.tabOn___xQahh {
  color: var(--primary) !important;
  border-bottom-color: var(--primary) !important;
  background: #f8fafc !important;
}

.sideBody___dBhGy {
  padding: 12px;
  overflow: auto;
  flex: 1;
  font-size: 0.8rem;
}

.layerItem___UnTwk {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  margin: 0 -8px;
  border-radius: 8px;
}

.layerSkeleton___oqT0s {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  margin: 0 -8px;
}

.layerSkeletonIcon___liLY5,
.layerSkeletonText___gZY9r {
  background: #e2e8f0;
  animation: layerSkel___cV8rF 1.2s ease-in-out infinite;
}

.layerSkeletonIcon___liLY5 {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  flex-shrink: 0;
}

.layerSkeletonText___gZY9r {
  height: 12px;
  flex: 1;
  border-radius: 4px;
}

@keyframes layerSkel___cV8rF {
  50% {
    opacity: 0.42;
  }
}

.layerTarget___k7Wn8 {
  background: #f0fdfa;
  font-weight: 700;
}

.legendRow___VjlVR {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.78rem;
  margin: 6px 0;
  color: var(--muted);
}

.sw___eR91y {
  width: 14px;
  height: 14px;
  border-radius: 3px;
  display: inline-block;
}

.swOk___AcIjR {
  background: #22c55e;
}
.swWarn___SDSkt {
  background: #eab308;
}
.swBad___RNjiN {
  background: #ef4444;
}

.main___zftxI {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  height: 100%;
  overflow: hidden;
}

.head___TAgnH {
  padding: 12px 16px;
  background: var(--card);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.head___TAgnH h1 {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  flex: 1;
}

.devLink___hBzlK {
  color: var(--primary);
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 600;
}

.badge___W5xmo {
  font-size: 0.65rem;
  background: #134e4a;
  color: #5eead4;
  padding: 2px 8px;
  border-radius: 999px;
  font-weight: 800;
}

.badgeP2___ITNi5 {
  background: #e0e7ff;
  color: #3730a3;
}

.toolbar___LTSwF,
.filter___EwW9I,
.statusRow___VsBxQ {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
  padding: 10px 16px;
  border-bottom: 1px solid var(--border);
  background: #f8fafc;
}

.filter___EwW9I {
  background: #fff;
  align-items: flex-end;
}

.statusRow___VsBxQ {
  font-size: 0.72rem;
  color: var(--muted);
  background: #fff;
  padding: 8px 16px;
}

.btn___IBh_G {
  border: 1px solid var(--border);
  background: #fff;
  border-radius: 8px;
  padding: 7px 10px;
  font-size: 0.78rem;
  cursor: pointer;
  font-weight: 600;
  color: var(--txt);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.btn___IBh_G:hover {
  background: #f0fdfa;
}

.btnPrimary___aipPG {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}

.btnPrimary___aipPG:hover {
  background: #0d9488;
}

.btnOn___hJISl {
  background: #ccfbf1;
  border-color: #99f6e4;
  color: #115e59;
}

.field___Tg7iL {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.7rem;
  color: var(--muted);
}

.field___Tg7iL input,
.field___Tg7iL select,
.statusRow___VsBxQ input {
  padding: 7px 10px;
  border: 1px solid var(--border);
  border-radius: 6px;
  font-size: 0.82rem;
  font-family: inherit;
  color: var(--txt);
}

.statusRow___VsBxQ input {
  padding: 4px 8px;
  font-size: 0.72rem;
  min-width: 140px;
}

.mapShell___wrtRO {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
}

/* ── Full: map fills viewport · bar+legend = footer (không để khoảng trắng) ─ */
.page___sNogG.full___LDkYe {
  overflow: hidden;
}

.page___sNogG.full___LDkYe .dockOnly___X38yL {
  display: none !important;
}

.page___sNogG.full___LDkYe .app____6szr {
  display: flex;
  flex-direction: column;
  grid-template-columns: unset;
  height: 100%;
  min-height: 0;
}

.page___sNogG.full___LDkYe .main___zftxI {
  flex: 1 1 auto;
  min-height: 0;
  height: 100%;
  overflow: hidden;
}

.page___sNogG.full___LDkYe .head___TAgnH {
  flex-shrink: 0;
}

.page___sNogG.full___LDkYe .mapShell___wrtRO {
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}

.page___sNogG.full___LDkYe .mapHost___tIFne {
  flex: 1 1 auto !important;
  height: auto !important;
  min-height: 0 !important;
  max-height: none !important;
}

.page___sNogG.full___LDkYe .mapBar___u4995 {
  flex-shrink: 0;
}

/* Dock — map fills remaining (sidebar + status + map-bar). No cap NNvh. */
.page___sNogG.dock___MTgTj .mapHost___tIFne {
  flex: 1 1 auto;
  height: auto;
  min-height: 0;
  max-height: none;
}

.page___sNogG.dock___MTgTj .main___zftxI {
  overflow: hidden;
}

.page___sNogG.dock___MTgTj .mapShell___wrtRO {
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}

.mapHost___tIFne {
  position: relative;
  background: #cbd5e1;
  /* visible — popup Leaflet không bị cắt tip/wrapper */
  overflow: visible;
  border-bottom: 0;
}

/* Chỉ +/- zoom. Cấm Leaflet.draw toolbar (vẽ / sửa / xóa). */
.mapHost___tIFne .leaflet-draw {
  display: none !important;
}

.mapEl___k5IvQ {
  position: absolute;
  inset: 0;
  z-index: 1;
  height: 100%;
  width: 100%;
  overflow: visible;
  background: #aad3df;
}

.mapEl___k5IvQ .leaflet-container {
  background: #aad3df;
  width: 100%;
  height: 100%;
}

/* GAP-MAP-LINE-LEVEL: Linm reset svg{max-width:100%} ẩn polyline custom pane */
.mapEl___k5IvQ .leaflet-pane > svg,
.mapEl___k5IvQ .leaflet-pane > canvas,
.mapEl___k5IvQ svg.leaflet-zoom-animated,
.mapEl___k5IvQ .leaflet-gl-layer,
.mapEl___k5IvQ .maplibregl-map,
.mapEl___k5IvQ .maplibregl-canvas-container {
  max-width: none !important;
  max-height: none !important;
}

.mapEl___k5IvQ canvas.maplibregl-canvas {
  max-width: none !important;
  max-height: none !important;
}

.mapLoading___rAIN5,
.mapError___MNqNL {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(241, 245, 249, 0.85);
  font-size: 0.85rem;
  color: var(--muted);
  font-weight: 600;
}

.mapError___MNqNL {
  color: #b91c1c;
}

.mapSyncChip___ejTsZ {
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1100;
  pointer-events: none;
  background: rgba(15, 23, 42, 0.85);
  color: #fff;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  white-space: nowrap;
}

.routeSearch___LF1QP {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0 0 10px;
}

.routeSearch___LF1QP span {
  font-size: 0.72rem;
  font-weight: 700;
  color: #334155;
}

.routeSearch___LF1QP select {
  width: 100%;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: #fff;
  padding: 6px 8px;
  font-size: 0.78rem;
  color: #0f172a;
}

/* Map toolbar — parity demo map-design.css (segmented teal · Fit · icon expand) */
.mapBar___u4995 {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
  padding: 10px 12px;
  background: #f8fafc;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.mapBasemaps___MUpWk {
  display: inline-flex;
  gap: 0;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
}

.mapBasemaps___MUpWk button {
  border: none;
  border-radius: 0;
  border-right: 1px solid #e2e8f0;
  margin: 0;
  padding: 7px 12px;
  background: #fff;
  color: #0f172a;
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
  line-height: 1.2;
}

.mapBasemaps___MUpWk button:last-child {
  border-right: none;
}

.mapBasemaps___MUpWk button:hover {
  background: #f1f5f9;
}

.mapBasemaps___MUpWk button.isActive___fn8cy {
  background: #0f766e;
  color: #fff;
}

.fitBtn___DUnZg {
  padding: 7px 12px;
  font-size: 0.72rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: #fff;
  font-weight: 600;
  cursor: pointer;
  color: #0f172a;
  line-height: 1.2;
}

.fitBtn___DUnZg:hover {
  background: #f1f5f9;
}

.fitBtn___DUnZg:disabled {
  opacity: 0.65;
  cursor: wait;
}

.btnMapView___EVhnM {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  min-width: 32px;
  height: 32px;
  padding: 0;
  line-height: 0;
  color: #1e293b;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
}

.btnMapView___EVhnM:hover {
  color: #0f766e;
  background: #f1f5f9;
}

.mapViewIco___ohi0o {
  display: block;
  flex-shrink: 0;
}

.mapMeta___j6Ytg {
  font-size: 0.72rem;
  color: var(--muted);
  margin-left: auto;
  line-height: 1.35;
  min-width: 120px;
}

.mapLegend___aNvnP {
  display: block;
  font-size: 0.72rem;
  color: var(--muted);
  padding: 10px 12px;
  background: #f8fafc;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.legendSection___TSjWE {
  padding: 7px 0;
  border-top: 1px solid var(--border);
}

.legendSection___TSjWE:first-child {
  padding-top: 0;
  border-top: 0;
}

.legendTitle___ngw61 {
  display: block;
  font-weight: 700;
  color: var(--txt);
  margin-bottom: 5px;
}

.legendIcons___kmG80 {
  display: flex;
  gap: 8px 14px;
  align-items: center;
  flex-wrap: wrap;
}

.legendChip___jWAi9 {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 6px;
  border-radius: 6px;
  color: var(--muted);
  font-size: 0.72rem;
}

.routeSwatch___CTBmB {
  width: 24px;
  height: 6px;
  border-radius: 999px;
  background: #0f766e;
  flex: 0 0 auto;
}

.legendAction___uEBte {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: #fff;
  color: var(--txt);
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
}

.legendAction___uEBte:hover {
  border-color: #99f6e4;
  background: #f0fdfa;
}

.legendActionOn___OYAUo {
  border-color: var(--primary);
  background: #ccfbf1;
  color: #115e59;
}

.trackSwatch___upBk7 {
  width: 16px;
  height: 6px;
  border-radius: 999px;
  background: var(--track-color, #2563eb);
  flex: 0 0 auto;
}

.trackAll___cC7Lf {
  background: linear-gradient(90deg, #2563eb, #16a34a, #ea580c);
}

.gridWrap___OgPuN {
  overflow: auto;
  max-height: 200px;
  background: #fff;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.8rem;
}

th,
td {
  padding: 8px 10px;
  border-bottom: 1px solid var(--border);
  text-align: left;
  white-space: nowrap;
}

th {
  background: #f8fafc;
  color: var(--muted);
  font-weight: 600;
  font-size: 0.72rem;
  position: sticky;
  top: 0;
}

tr:hover td {
  background: #f0fdfa;
}

tr.sel___yUI9L td {
  background: #ccfbf1;
}

.st___YSxA3 {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 999px;
}

.stOk___Akm4N {
  background: #ecfdf5;
  color: #047857;
}
.stWarn___bZazG {
  background: #fffbeb;
  color: #b45309;
}
.stBad___s0ysn {
  background: #fef2f2;
  color: #b91c1c;
}

.detail___mbLlo {
  border-top: 1px solid var(--border);
  background: #fff;
  padding: 12px 16px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 10px;
  font-size: 0.8rem;
}

.detail___mbLlo label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.7rem;
  color: var(--muted);
}

.detail___mbLlo input {
  padding: 7px 10px;
  border: 1px solid var(--border);
  border-radius: 6px;
  font-size: 0.82rem;
  background: #f8fafc;
}

.mapDetail___U39yP {
  font-size: 0.82rem;
  line-height: 1.45;
  min-width: 200px;
  max-width: 320px;
  white-space: normal;
  word-break: normal;
}

.mapDetail___U39yP .rmms-map-popup {
  min-width: 200px;
}

.layerItem___UnTwk small {
  color: var(--muted);
  font-size: 0.7rem;
}

.layerCount____gWAQ {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
  color: var(--muted);
  font-size: 0.7rem;
  font-weight: 700;
}

.layerSpin___pINyW {
  width: 12px;
  height: 12px;
  border: 2px solid var(--border);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: layerSpin___pINyW 0.7s linear infinite;
  flex-shrink: 0;
}

@keyframes layerSpin___pINyW {
  to {
    transform: rotate(360deg);
  }
}

.inspect___zhshY .rmms-inspect__empty {
  margin: 0;
  color: var(--muted);
}

.inspect___zhshY .rmms-map-popup {
  min-width: 0;
  max-width: none;
}

.inspect___zhshY .rmms-inspect__group {
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--border);
}

.inspect___zhshY .rmms-inspect__group-title {
  display: block;
  font-size: 0.72rem;
  color: var(--muted);
  margin-bottom: 4px;
}

.inspect___zhshY .rmms-inspect__zone {
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--border);
}

.inspect___zhshY .rmms-inspect__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin: 4px 0 8px;
}

.inspect___zhshY .rmms-inspect__tab {
  border: 1px solid var(--border);
  background: transparent;
  color: var(--muted);
  font-size: 0.72rem;
  padding: 2px 8px;
  border-radius: 4px;
  cursor: pointer;
}

.inspect___zhshY .rmms-inspect__tab--on {
  color: var(--text, #0f172a);
  border-color: #2563eb;
  background: rgba(37, 99, 235, 0.08);
}

.inspect___zhshY .rmms-inspect__gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
  gap: 6px;
}

.inspect___zhshY .rmms-inspect__gallery-item {
  aspect-ratio: 1;
  border-radius: 4px;
  overflow: hidden;
  background: rgba(15, 23, 42, 0.06);
  display: flex;
  align-items: center;
  justify-content: center;
}

.inspect___zhshY .rmms-inspect__gallery-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.inspect___zhshY .rmms-inspect__gallery-skel {
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, #e2e8f0, #f8fafc, #e2e8f0);
  background-size: 200% 100%;
  animation: layerSpin___pINyW 1.2s linear infinite;
}

.inspect___zhshY .rmms-inspect__gallery-empty,
.inspect___zhshY .rmms-inspect__gallery-err,
.inspect___zhshY .rmms-inspect__kpi-loading {
  margin: 0;
  font-size: 0.72rem;
  color: var(--muted);
}

.inspect___zhshY .rmms-inspect__kpi {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.inspect___zhshY .rmms-inspect__kpi-stat {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.8rem;
}

.inspect___zhshY .rmms-inspect__kpi-label {
  color: var(--muted);
}

.inspect___zhshY .rmms-inspect__kpi-val {
  font-weight: 600;
}

.inspect___zhshY .rmms-inspect__chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 4px;
}

.inspect___zhshY .rmms-inspect__chip {
  font-size: 0.68rem;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(37, 99, 235, 0.1);
  color: #1d4ed8;
}

.inspect___zhshY .rmms-inspect__chip--empty {
  background: transparent;
  color: var(--muted);
}

.props___YrqZ7 {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.props___YrqZ7 label {
  display: block;
  font-size: 0.72rem;
  color: var(--muted);
  margin: 6px 0 3px;
}

.props___YrqZ7 input,
.props___YrqZ7 textarea {
  width: 100%;
  padding: 7px 8px;
  border: 1px solid var(--border);
  border-radius: 6px;
  font-size: 0.82rem;
  box-sizing: border-box;
  font-family: inherit;
}

.props___YrqZ7 textarea {
  min-height: 48px;
  font-family: ui-monospace, monospace;
}

.btnRow___CK9Sb {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}

.saveBtn___KWWUP {
  flex: 1;
  padding: 8px;
  border: none;
  border-radius: 6px;
  background: var(--primary);
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

.clearBtn___sHPKi {
  padding: 8px 10px;
  border: 1px solid var(--border);
  border-radius: 6px;
  cursor: pointer;
  background: #fff;
}

.msg___fSQUJ {
  font-size: 0.75rem;
  color: var(--primary);
  margin-top: 8px;
  min-height: 1.2em;
}

.measure___RIeTW {
  font-size: 0.72rem;
  color: var(--muted);
  margin: 6px 0 0;
}

.list___FUwXr {
  font-size: 0.78rem;
}

.list___FUwXr ul {
  margin: 8px 0 0;
  padding-left: 18px;
}

.list___FUwXr li {
  margin: 4px 0;
  color: var(--muted);
}

.resultBtn___ZK6FU {
  border: none;
  background: none;
  padding: 0;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.resultBtn___ZK6FU:hover {
  color: var(--primary);
}

.note___r21i9 {
  font-size: 0.72rem;
  color: var(--muted);
  padding: 8px 0;
  line-height: 1.4;
}

/* LOD0 cluster = L.icon.rmms-cluster-icon in mapAssetIcons — không DivIcon */

/* view mobile SSOT — view-mobile-layout.md */
@media (hover: none) and (pointer: coarse) {
  .sideTabs___hLM3w [role='tab'] {
    min-height: 44px;
  }
}
`, "",{"version":3,"sources":["webpack://./src/pages/GisDrawLivePage/GisDrawLivePage.module.css"],"names":[],"mappings":"AAAA;EACE,kBAAkB;EAClB,aAAa;EACb,YAAY;EACZ,iBAAiB;EACjB,cAAc;EACd,gBAAgB;EAChB,cAAc;EACd,aAAa;EACb,sBAAsB;EACtB,cAAc;EACd,YAAY;EACZ,aAAa;EACb,qBAAqB;EACrB,iBAAiB;AACnB;;AAEA;EACE,aAAa;EACb,gCAAgC;EAChC,cAAc;EACd,aAAa;EACb,YAAY;AACd;;AAEA;EACE,uBAAuB;EACvB,qCAAqC;EACrC,aAAa;EACb,sBAAsB;EACtB,aAAa;EACb,YAAY;EACZ,gBAAgB;AAClB;;AAEA;EACE,aAAa;EACb,sCAAsC;EACtC,eAAe;AACjB;;AAEA;EACE,OAAO;EACP,cAAc;EACd,iBAAiB;EACjB,iBAAiB;EACjB,gBAAgB;EAChB,mBAAmB;EACnB,YAAY;EACZ,uBAAuB;EACvB,oCAAoC;EACpC,eAAe;AACjB;;AAEA;EACE,gCAAgC;EAChC,8CAA8C;EAC9C,8BAA8B;AAChC;;AAEA;EACE,aAAa;EACb,cAAc;EACd,OAAO;EACP,iBAAiB;AACnB;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,QAAQ;EACR,gBAAgB;EAChB,cAAc;EACd,kBAAkB;AACpB;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,QAAQ;EACR,gBAAgB;EAChB,cAAc;AAChB;;AAEA;;EAEE,mBAAmB;EACnB,sDAA8C;AAChD;;AAEA;EACE,WAAW;EACX,YAAY;EACZ,kBAAkB;EAClB,cAAc;AAChB;;AAEA;EACE,YAAY;EACZ,OAAO;EACP,kBAAkB;AACpB;;AAEA;EACE;IACE,aAAa;EACf;AACF;;AAEA;EACE,mBAAmB;EACnB,gBAAgB;AAClB;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,QAAQ;EACR,kBAAkB;EAClB,aAAa;EACb,mBAAmB;AACrB;;AAEA;EACE,WAAW;EACX,YAAY;EACZ,kBAAkB;EAClB,qBAAqB;AACvB;;AAEA;EACE,mBAAmB;AACrB;AACA;EACE,mBAAmB;AACrB;AACA;EACE,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,YAAY;EACZ,aAAa;EACb,YAAY;EACZ,gBAAgB;AAClB;;AAEA;EACE,kBAAkB;EAClB,uBAAuB;EACvB,sCAAsC;EACtC,aAAa;EACb,mBAAmB;EACnB,SAAS;EACT,eAAe;AACjB;;AAEA;EACE,SAAS;EACT,kBAAkB;EAClB,gBAAgB;EAChB,OAAO;AACT;;AAEA;EACE,qBAAqB;EACrB,qBAAqB;EACrB,iBAAiB;EACjB,gBAAgB;AAClB;;AAEA;EACE,kBAAkB;EAClB,mBAAmB;EACnB,cAAc;EACd,gBAAgB;EAChB,oBAAoB;EACpB,gBAAgB;AAClB;;AAEA;EACE,mBAAmB;EACnB,cAAc;AAChB;;AAEA;;;EAGE,aAAa;EACb,QAAQ;EACR,eAAe;EACf,mBAAmB;EACnB,kBAAkB;EAClB,sCAAsC;EACtC,mBAAmB;AACrB;;AAEA;EACE,gBAAgB;EAChB,qBAAqB;AACvB;;AAEA;EACE,kBAAkB;EAClB,mBAAmB;EACnB,gBAAgB;EAChB,iBAAiB;AACnB;;AAEA;EACE,+BAA+B;EAC/B,gBAAgB;EAChB,kBAAkB;EAClB,iBAAiB;EACjB,kBAAkB;EAClB,eAAe;EACf,gBAAgB;EAChB,iBAAiB;EACjB,qBAAqB;EACrB,oBAAoB;EACpB,mBAAmB;EACnB,QAAQ;AACV;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,0BAA0B;EAC1B,WAAW;EACX,4BAA4B;AAC9B;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,mBAAmB;EACnB,qBAAqB;EACrB,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;EACR,iBAAiB;EACjB,mBAAmB;AACrB;;AAEA;;;EAGE,iBAAiB;EACjB,+BAA+B;EAC/B,kBAAkB;EAClB,kBAAkB;EAClB,oBAAoB;EACpB,iBAAiB;AACnB;;AAEA;EACE,gBAAgB;EAChB,kBAAkB;EAClB,gBAAgB;AAClB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,cAAc;EACd,aAAa;AACf;;AAEA,gFAAgF;AAChF;EACE,gBAAgB;AAClB;;AAEA;EACE,wBAAwB;AAC1B;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,4BAA4B;EAC5B,YAAY;EACZ,aAAa;AACf;;AAEA;EACE,cAAc;EACd,aAAa;EACb,YAAY;EACZ,gBAAgB;AAClB;;AAEA;EACE,cAAc;AAChB;;AAEA;EACE,cAAc;EACd,aAAa;EACb,gBAAgB;AAClB;;AAEA;EACE,yBAAyB;EACzB,uBAAuB;EACvB,wBAAwB;EACxB,2BAA2B;AAC7B;;AAEA;EACE,cAAc;AAChB;;AAEA,0EAA0E;AAC1E;EACE,cAAc;EACd,YAAY;EACZ,aAAa;EACb,gBAAgB;AAClB;;AAEA;EACE,gBAAgB;AAClB;;AAEA;EACE,cAAc;EACd,aAAa;EACb,gBAAgB;AAClB;;AAEA;EACE,kBAAkB;EAClB,mBAAmB;EACnB,qDAAqD;EACrD,iBAAiB;EACjB,gBAAgB;AAClB;;AAEA,6DAA6D;AAC7D;EACE,wBAAwB;AAC1B;;AAEA;EACE,kBAAkB;EAClB,QAAQ;EACR,UAAU;EACV,YAAY;EACZ,WAAW;EACX,iBAAiB;EACjB,mBAAmB;AACrB;;AAEA;EACE,mBAAmB;EACnB,WAAW;EACX,YAAY;AACd;;AAEA,+EAA+E;AAC/E;;;;;;EAME,0BAA0B;EAC1B,2BAA2B;AAC7B;;AAEA;EACE,0BAA0B;EAC1B,2BAA2B;AAC7B;;AAEA;;EAEE,kBAAkB;EAClB,QAAQ;EACR,UAAU;EACV,aAAa;EACb,mBAAmB;EACnB,uBAAuB;EACvB,qCAAqC;EACrC,kBAAkB;EAClB,mBAAmB;EACnB,gBAAgB;AAClB;;AAEA;EACE,cAAc;AAChB;;AAEA;EACE,kBAAkB;EAClB,SAAS;EACT,SAAS;EACT,2BAA2B;EAC3B,aAAa;EACb,oBAAoB;EACpB,kCAAkC;EAClC,WAAW;EACX,iBAAiB;EACjB,oBAAoB;EACpB,kBAAkB;EAClB,gBAAgB;EAChB,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;EACR,gBAAgB;AAClB;;AAEA;EACE,kBAAkB;EAClB,gBAAgB;EAChB,cAAc;AAChB;;AAEA;EACE,WAAW;EACX,yBAAyB;EACzB,kBAAkB;EAClB,gBAAgB;EAChB,gBAAgB;EAChB,kBAAkB;EAClB,cAAc;AAChB;;AAEA,kFAAkF;AAClF;EACE,aAAa;EACb,QAAQ;EACR,eAAe;EACf,mBAAmB;EACnB,kBAAkB;EAClB,mBAAmB;EACnB,mCAAmC;EACnC,sCAAsC;EACtC,cAAc;AAChB;;AAEA;EACE,oBAAoB;EACpB,MAAM;EACN,yBAAyB;EACzB,kBAAkB;EAClB,gBAAgB;EAChB,gBAAgB;AAClB;;AAEA;EACE,YAAY;EACZ,gBAAgB;EAChB,+BAA+B;EAC/B,SAAS;EACT,iBAAiB;EACjB,gBAAgB;EAChB,cAAc;EACd,kBAAkB;EAClB,gBAAgB;EAChB,eAAe;EACf,gBAAgB;AAClB;;AAEA;EACE,kBAAkB;AACpB;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,mBAAmB;EACnB,WAAW;AACb;;AAEA;EACE,iBAAiB;EACjB,kBAAkB;EAClB,yBAAyB;EACzB,kBAAkB;EAClB,gBAAgB;EAChB,gBAAgB;EAChB,eAAe;EACf,cAAc;EACd,gBAAgB;AAClB;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,YAAY;AACd;;AAEA;EACE,oBAAoB;EACpB,mBAAmB;EACnB,uBAAuB;EACvB,WAAW;EACX,eAAe;EACf,YAAY;EACZ,UAAU;EACV,cAAc;EACd,cAAc;EACd,yBAAyB;EACzB,kBAAkB;EAClB,gBAAgB;EAChB,eAAe;AACjB;;AAEA;EACE,cAAc;EACd,mBAAmB;AACrB;;AAEA;EACE,cAAc;EACd,cAAc;AAChB;;AAEA;EACE,kBAAkB;EAClB,mBAAmB;EACnB,iBAAiB;EACjB,iBAAiB;EACjB,gBAAgB;AAClB;;AAEA;EACE,cAAc;EACd,kBAAkB;EAClB,mBAAmB;EACnB,kBAAkB;EAClB,mBAAmB;EACnB,sCAAsC;EACtC,cAAc;AAChB;;AAEA;EACE,cAAc;EACd,mCAAmC;AACrC;;AAEA;EACE,cAAc;EACd,aAAa;AACf;;AAEA;EACE,cAAc;EACd,gBAAgB;EAChB,iBAAiB;EACjB,kBAAkB;AACpB;;AAEA;EACE,aAAa;EACb,aAAa;EACb,mBAAmB;EACnB,eAAe;AACjB;;AAEA;EACE,oBAAoB;EACpB,mBAAmB;EACnB,QAAQ;EACR,gBAAgB;EAChB,kBAAkB;EAClB,mBAAmB;EACnB,kBAAkB;AACpB;;AAEA;EACE,WAAW;EACX,WAAW;EACX,oBAAoB;EACpB,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,oBAAoB;EACpB,mBAAmB;EACnB,QAAQ;EACR,gBAAgB;EAChB,kBAAkB;EAClB,+BAA+B;EAC/B,gBAAgB;EAChB,iBAAiB;EACjB,kBAAkB;EAClB,gBAAgB;EAChB,eAAe;AACjB;;AAEA;EACE,qBAAqB;EACrB,mBAAmB;AACrB;;AAEA;EACE,4BAA4B;EAC5B,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,WAAW;EACX,WAAW;EACX,oBAAoB;EACpB,uCAAuC;EACvC,cAAc;AAChB;;AAEA;EACE,6DAA6D;AAC/D;;AAEA;EACE,cAAc;EACd,iBAAiB;EACjB,gBAAgB;AAClB;;AAEA;EACE,WAAW;EACX,yBAAyB;EACzB,iBAAiB;AACnB;;AAEA;;EAEE,iBAAiB;EACjB,sCAAsC;EACtC,gBAAgB;EAChB,mBAAmB;AACrB;;AAEA;EACE,mBAAmB;EACnB,mBAAmB;EACnB,gBAAgB;EAChB,kBAAkB;EAClB,gBAAgB;EAChB,MAAM;AACR;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,kBAAkB;EAClB,gBAAgB;EAChB,gBAAgB;EAChB,oBAAoB;AACtB;;AAEA;EACE,mBAAmB;EACnB,cAAc;AAChB;AACA;EACE,mBAAmB;EACnB,cAAc;AAChB;AACA;EACE,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,mCAAmC;EACnC,gBAAgB;EAChB,kBAAkB;EAClB,aAAa;EACb,4DAA4D;EAC5D,SAAS;EACT,iBAAiB;AACnB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;EACR,iBAAiB;EACjB,mBAAmB;AACrB;;AAEA;EACE,iBAAiB;EACjB,+BAA+B;EAC/B,kBAAkB;EAClB,kBAAkB;EAClB,mBAAmB;AACrB;;AAEA;EACE,kBAAkB;EAClB,iBAAiB;EACjB,gBAAgB;EAChB,gBAAgB;EAChB,mBAAmB;EACnB,kBAAkB;AACpB;;AAEA;EACE,gBAAgB;AAClB;;AAEA;EACE,mBAAmB;EACnB,iBAAiB;AACnB;;AAEA;EACE,iBAAiB;EACjB,kCAAkC;EAClC,mBAAmB;EACnB,iBAAiB;EACjB,gBAAgB;AAClB;;AAEA;EACE,WAAW;EACX,YAAY;EACZ,+BAA+B;EAC/B,gCAAgC;EAChC,kBAAkB;EAClB,iDAAyC;EACzC,cAAc;AAChB;;AAEA;EACE;IACE,yBAAyB;EAC3B;AACF;;AAEA;EACE,SAAS;EACT,mBAAmB;AACrB;;AAEA;EACE,YAAY;EACZ,eAAe;AACjB;;AAEA;EACE,gBAAgB;EAChB,gBAAgB;EAChB,mCAAmC;AACrC;;AAEA;EACE,cAAc;EACd,kBAAkB;EAClB,mBAAmB;EACnB,kBAAkB;AACpB;;AAEA;EACE,gBAAgB;EAChB,gBAAgB;EAChB,mCAAmC;AACrC;;AAEA;EACE,aAAa;EACb,eAAe;EACf,QAAQ;EACR,iBAAiB;AACnB;;AAEA;EACE,+BAA+B;EAC/B,uBAAuB;EACvB,mBAAmB;EACnB,kBAAkB;EAClB,gBAAgB;EAChB,kBAAkB;EAClB,eAAe;AACjB;;AAEA;EACE,2BAA2B;EAC3B,qBAAqB;EACrB,mCAAmC;AACrC;;AAEA;EACE,aAAa;EACb,2DAA2D;EAC3D,QAAQ;AACV;;AAEA;EACE,eAAe;EACf,kBAAkB;EAClB,gBAAgB;EAChB,kCAAkC;EAClC,aAAa;EACb,mBAAmB;EACnB,uBAAuB;AACzB;;AAEA;EACE,WAAW;EACX,YAAY;EACZ,iBAAiB;EACjB,cAAc;AAChB;;AAEA;EACE,WAAW;EACX,YAAY;EACZ,6DAA6D;EAC7D,0BAA0B;EAC1B,iDAAyC;AAC3C;;AAEA;;;EAGE,SAAS;EACT,kBAAkB;EAClB,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;AACV;;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,QAAQ;EACR,iBAAiB;AACnB;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,gBAAgB;AAClB;;AAEA;EACE,aAAa;EACb,eAAe;EACf,QAAQ;EACR,eAAe;AACjB;;AAEA;EACE,kBAAkB;EAClB,gBAAgB;EAChB,kBAAkB;EAClB,kCAAkC;EAClC,cAAc;AAChB;;AAEA;EACE,uBAAuB;EACvB,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;AACV;;AAEA;EACE,cAAc;EACd,kBAAkB;EAClB,mBAAmB;EACnB,iBAAiB;AACnB;;AAEA;;EAEE,WAAW;EACX,gBAAgB;EAChB,+BAA+B;EAC/B,kBAAkB;EAClB,kBAAkB;EAClB,sBAAsB;EACtB,oBAAoB;AACtB;;AAEA;EACE,gBAAgB;EAChB,oCAAoC;AACtC;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,gBAAgB;AAClB;;AAEA;EACE,OAAO;EACP,YAAY;EACZ,YAAY;EACZ,kBAAkB;EAClB,0BAA0B;EAC1B,WAAW;EACX,gBAAgB;EAChB,eAAe;AACjB;;AAEA;EACE,iBAAiB;EACjB,+BAA+B;EAC/B,kBAAkB;EAClB,eAAe;EACf,gBAAgB;AAClB;;AAEA;EACE,kBAAkB;EAClB,qBAAqB;EACrB,eAAe;EACf,iBAAiB;AACnB;;AAEA;EACE,kBAAkB;EAClB,mBAAmB;EACnB,eAAe;AACjB;;AAEA;EACE,kBAAkB;AACpB;;AAEA;EACE,eAAe;EACf,kBAAkB;AACpB;;AAEA;EACE,aAAa;EACb,mBAAmB;AACrB;;AAEA;EACE,YAAY;EACZ,gBAAgB;EAChB,UAAU;EACV,cAAc;EACd,aAAa;EACb,gBAAgB;EAChB,eAAe;AACjB;;AAEA;EACE,qBAAqB;AACvB;;AAEA;EACE,kBAAkB;EAClB,mBAAmB;EACnB,cAAc;EACd,gBAAgB;AAClB;;AAEA,6EAA6E;;AAE7E,6CAA6C;AAC7C;EACE;IACE,gBAAgB;EAClB;AACF","sourcesContent":[".page {\n  --primary: #0f766e;\n  --bg: #f1f5f9;\n  --card: #fff;\n  --border: #e2e8f0;\n  --txt: #0f172a;\n  --muted: #64748b;\n  --radius: 10px;\n  display: flex;\n  flex-direction: column;\n  flex: 1 1 auto;\n  height: 100%;\n  min-height: 0;\n  background: var(--bg);\n  color: var(--txt);\n}\n\n.app {\n  display: grid;\n  grid-template-columns: 260px 1fr;\n  flex: 1 1 auto;\n  min-height: 0;\n  height: 100%;\n}\n\n.side {\n  background: var(--card);\n  border-right: 1px solid var(--border);\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  height: 100%;\n  overflow: hidden;\n}\n\n.sideTabs {\n  display: flex;\n  border-bottom: 1px solid var(--border);\n  flex-wrap: wrap;\n}\n\n.sideTabs [role='tab'] {\n  flex: 1;\n  min-width: 25%;\n  padding: 10px 4px;\n  font-size: 0.7rem;\n  font-weight: 700;\n  color: var(--muted);\n  border: none;\n  background: transparent;\n  border-bottom: 2px solid transparent;\n  cursor: pointer;\n}\n\n.tabOn {\n  color: var(--primary) !important;\n  border-bottom-color: var(--primary) !important;\n  background: #f8fafc !important;\n}\n\n.sideBody {\n  padding: 12px;\n  overflow: auto;\n  flex: 1;\n  font-size: 0.8rem;\n}\n\n.layerItem {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 8px;\n  margin: 0 -8px;\n  border-radius: 8px;\n}\n\n.layerSkeleton {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 8px;\n  margin: 0 -8px;\n}\n\n.layerSkeletonIcon,\n.layerSkeletonText {\n  background: #e2e8f0;\n  animation: layerSkel 1.2s ease-in-out infinite;\n}\n\n.layerSkeletonIcon {\n  width: 28px;\n  height: 28px;\n  border-radius: 6px;\n  flex-shrink: 0;\n}\n\n.layerSkeletonText {\n  height: 12px;\n  flex: 1;\n  border-radius: 4px;\n}\n\n@keyframes layerSkel {\n  50% {\n    opacity: 0.42;\n  }\n}\n\n.layerTarget {\n  background: #f0fdfa;\n  font-weight: 700;\n}\n\n.legendRow {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.78rem;\n  margin: 6px 0;\n  color: var(--muted);\n}\n\n.sw {\n  width: 14px;\n  height: 14px;\n  border-radius: 3px;\n  display: inline-block;\n}\n\n.swOk {\n  background: #22c55e;\n}\n.swWarn {\n  background: #eab308;\n}\n.swBad {\n  background: #ef4444;\n}\n\n.main {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  height: 100%;\n  overflow: hidden;\n}\n\n.head {\n  padding: 12px 16px;\n  background: var(--card);\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n\n.head h1 {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 700;\n  flex: 1;\n}\n\n.devLink {\n  color: var(--primary);\n  text-decoration: none;\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n\n.badge {\n  font-size: 0.65rem;\n  background: #134e4a;\n  color: #5eead4;\n  padding: 2px 8px;\n  border-radius: 999px;\n  font-weight: 800;\n}\n\n.badgeP2 {\n  background: #e0e7ff;\n  color: #3730a3;\n}\n\n.toolbar,\n.filter,\n.statusRow {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  align-items: center;\n  padding: 10px 16px;\n  border-bottom: 1px solid var(--border);\n  background: #f8fafc;\n}\n\n.filter {\n  background: #fff;\n  align-items: flex-end;\n}\n\n.statusRow {\n  font-size: 0.72rem;\n  color: var(--muted);\n  background: #fff;\n  padding: 8px 16px;\n}\n\n.btn {\n  border: 1px solid var(--border);\n  background: #fff;\n  border-radius: 8px;\n  padding: 7px 10px;\n  font-size: 0.78rem;\n  cursor: pointer;\n  font-weight: 600;\n  color: var(--txt);\n  text-decoration: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n\n.btn:hover {\n  background: #f0fdfa;\n}\n\n.btnPrimary {\n  background: var(--primary);\n  color: #fff;\n  border-color: var(--primary);\n}\n\n.btnPrimary:hover {\n  background: #0d9488;\n}\n\n.btnOn {\n  background: #ccfbf1;\n  border-color: #99f6e4;\n  color: #115e59;\n}\n\n.field {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 0.7rem;\n  color: var(--muted);\n}\n\n.field input,\n.field select,\n.statusRow input {\n  padding: 7px 10px;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  font-size: 0.82rem;\n  font-family: inherit;\n  color: var(--txt);\n}\n\n.statusRow input {\n  padding: 4px 8px;\n  font-size: 0.72rem;\n  min-width: 140px;\n}\n\n.mapShell {\n  display: flex;\n  flex-direction: column;\n  flex: 1 1 auto;\n  min-height: 0;\n}\n\n/* ── Full: map fills viewport · bar+legend = footer (không để khoảng trắng) ─ */\n.page.full {\n  overflow: hidden;\n}\n\n.page.full .dockOnly {\n  display: none !important;\n}\n\n.page.full .app {\n  display: flex;\n  flex-direction: column;\n  grid-template-columns: unset;\n  height: 100%;\n  min-height: 0;\n}\n\n.page.full .main {\n  flex: 1 1 auto;\n  min-height: 0;\n  height: 100%;\n  overflow: hidden;\n}\n\n.page.full .head {\n  flex-shrink: 0;\n}\n\n.page.full .mapShell {\n  flex: 1 1 auto;\n  min-height: 0;\n  overflow: hidden;\n}\n\n.page.full .mapHost {\n  flex: 1 1 auto !important;\n  height: auto !important;\n  min-height: 0 !important;\n  max-height: none !important;\n}\n\n.page.full .mapBar {\n  flex-shrink: 0;\n}\n\n/* Dock — map fills remaining (sidebar + status + map-bar). No cap NNvh. */\n.page.dock .mapHost {\n  flex: 1 1 auto;\n  height: auto;\n  min-height: 0;\n  max-height: none;\n}\n\n.page.dock .main {\n  overflow: hidden;\n}\n\n.page.dock .mapShell {\n  flex: 1 1 auto;\n  min-height: 0;\n  overflow: hidden;\n}\n\n.mapHost {\n  position: relative;\n  background: #cbd5e1;\n  /* visible — popup Leaflet không bị cắt tip/wrapper */\n  overflow: visible;\n  border-bottom: 0;\n}\n\n/* Chỉ +/- zoom. Cấm Leaflet.draw toolbar (vẽ / sửa / xóa). */\n.mapHost :global(.leaflet-draw) {\n  display: none !important;\n}\n\n.mapEl {\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n  height: 100%;\n  width: 100%;\n  overflow: visible;\n  background: #aad3df;\n}\n\n.mapEl :global(.leaflet-container) {\n  background: #aad3df;\n  width: 100%;\n  height: 100%;\n}\n\n/* GAP-MAP-LINE-LEVEL: Linm reset svg{max-width:100%} ẩn polyline custom pane */\n.mapEl :global(.leaflet-pane) > :global(svg),\n.mapEl :global(.leaflet-pane) > :global(canvas),\n.mapEl :global(svg.leaflet-zoom-animated),\n.mapEl :global(.leaflet-gl-layer),\n.mapEl :global(.maplibregl-map),\n.mapEl :global(.maplibregl-canvas-container) {\n  max-width: none !important;\n  max-height: none !important;\n}\n\n.mapEl :global(canvas.maplibregl-canvas) {\n  max-width: none !important;\n  max-height: none !important;\n}\n\n.mapLoading,\n.mapError {\n  position: absolute;\n  inset: 0;\n  z-index: 2;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(241, 245, 249, 0.85);\n  font-size: 0.85rem;\n  color: var(--muted);\n  font-weight: 600;\n}\n\n.mapError {\n  color: #b91c1c;\n}\n\n.mapSyncChip {\n  position: absolute;\n  top: 10px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 1100;\n  pointer-events: none;\n  background: rgba(15, 23, 42, 0.85);\n  color: #fff;\n  padding: 4px 12px;\n  border-radius: 999px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  white-space: nowrap;\n}\n\n.routeSearch {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin: 0 0 10px;\n}\n\n.routeSearch span {\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: #334155;\n}\n\n.routeSearch select {\n  width: 100%;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  background: #fff;\n  padding: 6px 8px;\n  font-size: 0.78rem;\n  color: #0f172a;\n}\n\n/* Map toolbar — parity demo map-design.css (segmented teal · Fit · icon expand) */\n.mapBar {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  align-items: center;\n  padding: 10px 12px;\n  background: #f8fafc;\n  border-top: 1px solid var(--border);\n  border-bottom: 1px solid var(--border);\n  flex-shrink: 0;\n}\n\n.mapBasemaps {\n  display: inline-flex;\n  gap: 0;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  overflow: hidden;\n  background: #fff;\n}\n\n.mapBasemaps button {\n  border: none;\n  border-radius: 0;\n  border-right: 1px solid #e2e8f0;\n  margin: 0;\n  padding: 7px 12px;\n  background: #fff;\n  color: #0f172a;\n  font-size: 0.72rem;\n  font-weight: 700;\n  cursor: pointer;\n  line-height: 1.2;\n}\n\n.mapBasemaps button:last-child {\n  border-right: none;\n}\n\n.mapBasemaps button:hover {\n  background: #f1f5f9;\n}\n\n.mapBasemaps button.isActive {\n  background: #0f766e;\n  color: #fff;\n}\n\n.fitBtn {\n  padding: 7px 12px;\n  font-size: 0.72rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  background: #fff;\n  font-weight: 600;\n  cursor: pointer;\n  color: #0f172a;\n  line-height: 1.2;\n}\n\n.fitBtn:hover {\n  background: #f1f5f9;\n}\n\n.fitBtn:disabled {\n  opacity: 0.65;\n  cursor: wait;\n}\n\n.btnMapView {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 32px;\n  min-width: 32px;\n  height: 32px;\n  padding: 0;\n  line-height: 0;\n  color: #1e293b;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  background: #fff;\n  cursor: pointer;\n}\n\n.btnMapView:hover {\n  color: #0f766e;\n  background: #f1f5f9;\n}\n\n.mapViewIco {\n  display: block;\n  flex-shrink: 0;\n}\n\n.mapMeta {\n  font-size: 0.72rem;\n  color: var(--muted);\n  margin-left: auto;\n  line-height: 1.35;\n  min-width: 120px;\n}\n\n.mapLegend {\n  display: block;\n  font-size: 0.72rem;\n  color: var(--muted);\n  padding: 10px 12px;\n  background: #f8fafc;\n  border-bottom: 1px solid var(--border);\n  flex-shrink: 0;\n}\n\n.legendSection {\n  padding: 7px 0;\n  border-top: 1px solid var(--border);\n}\n\n.legendSection:first-child {\n  padding-top: 0;\n  border-top: 0;\n}\n\n.legendTitle {\n  display: block;\n  font-weight: 700;\n  color: var(--txt);\n  margin-bottom: 5px;\n}\n\n.legendIcons {\n  display: flex;\n  gap: 8px 14px;\n  align-items: center;\n  flex-wrap: wrap;\n}\n\n.legendChip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 6px;\n  border-radius: 6px;\n  color: var(--muted);\n  font-size: 0.72rem;\n}\n\n.routeSwatch {\n  width: 24px;\n  height: 6px;\n  border-radius: 999px;\n  background: #0f766e;\n  flex: 0 0 auto;\n}\n\n.legendAction {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 8px;\n  border-radius: 6px;\n  border: 1px solid var(--border);\n  background: #fff;\n  color: var(--txt);\n  font-size: 0.72rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.legendAction:hover {\n  border-color: #99f6e4;\n  background: #f0fdfa;\n}\n\n.legendActionOn {\n  border-color: var(--primary);\n  background: #ccfbf1;\n  color: #115e59;\n}\n\n.trackSwatch {\n  width: 16px;\n  height: 6px;\n  border-radius: 999px;\n  background: var(--track-color, #2563eb);\n  flex: 0 0 auto;\n}\n\n.trackAll {\n  background: linear-gradient(90deg, #2563eb, #16a34a, #ea580c);\n}\n\n.gridWrap {\n  overflow: auto;\n  max-height: 200px;\n  background: #fff;\n}\n\ntable {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.8rem;\n}\n\nth,\ntd {\n  padding: 8px 10px;\n  border-bottom: 1px solid var(--border);\n  text-align: left;\n  white-space: nowrap;\n}\n\nth {\n  background: #f8fafc;\n  color: var(--muted);\n  font-weight: 600;\n  font-size: 0.72rem;\n  position: sticky;\n  top: 0;\n}\n\ntr:hover td {\n  background: #f0fdfa;\n}\n\ntr.sel td {\n  background: #ccfbf1;\n}\n\n.st {\n  font-size: 0.72rem;\n  font-weight: 700;\n  padding: 2px 6px;\n  border-radius: 999px;\n}\n\n.stOk {\n  background: #ecfdf5;\n  color: #047857;\n}\n.stWarn {\n  background: #fffbeb;\n  color: #b45309;\n}\n.stBad {\n  background: #fef2f2;\n  color: #b91c1c;\n}\n\n.detail {\n  border-top: 1px solid var(--border);\n  background: #fff;\n  padding: 12px 16px;\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));\n  gap: 10px;\n  font-size: 0.8rem;\n}\n\n.detail label {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 0.7rem;\n  color: var(--muted);\n}\n\n.detail input {\n  padding: 7px 10px;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  font-size: 0.82rem;\n  background: #f8fafc;\n}\n\n.mapDetail {\n  font-size: 0.82rem;\n  line-height: 1.45;\n  min-width: 200px;\n  max-width: 320px;\n  white-space: normal;\n  word-break: normal;\n}\n\n.mapDetail :global(.rmms-map-popup) {\n  min-width: 200px;\n}\n\n.layerItem small {\n  color: var(--muted);\n  font-size: 0.7rem;\n}\n\n.layerCount {\n  margin-left: auto;\n  font-variant-numeric: tabular-nums;\n  color: var(--muted);\n  font-size: 0.7rem;\n  font-weight: 700;\n}\n\n.layerSpin {\n  width: 12px;\n  height: 12px;\n  border: 2px solid var(--border);\n  border-top-color: var(--primary);\n  border-radius: 50%;\n  animation: layerSpin 0.7s linear infinite;\n  flex-shrink: 0;\n}\n\n@keyframes layerSpin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n\n.inspect :global(.rmms-inspect__empty) {\n  margin: 0;\n  color: var(--muted);\n}\n\n.inspect :global(.rmms-map-popup) {\n  min-width: 0;\n  max-width: none;\n}\n\n.inspect :global(.rmms-inspect__group) {\n  margin-top: 10px;\n  padding-top: 8px;\n  border-top: 1px solid var(--border);\n}\n\n.inspect :global(.rmms-inspect__group-title) {\n  display: block;\n  font-size: 0.72rem;\n  color: var(--muted);\n  margin-bottom: 4px;\n}\n\n.inspect :global(.rmms-inspect__zone) {\n  margin-top: 10px;\n  padding-top: 8px;\n  border-top: 1px solid var(--border);\n}\n\n.inspect :global(.rmms-inspect__tabs) {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n  margin: 4px 0 8px;\n}\n\n.inspect :global(.rmms-inspect__tab) {\n  border: 1px solid var(--border);\n  background: transparent;\n  color: var(--muted);\n  font-size: 0.72rem;\n  padding: 2px 8px;\n  border-radius: 4px;\n  cursor: pointer;\n}\n\n.inspect :global(.rmms-inspect__tab--on) {\n  color: var(--text, #0f172a);\n  border-color: #2563eb;\n  background: rgba(37, 99, 235, 0.08);\n}\n\n.inspect :global(.rmms-inspect__gallery) {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));\n  gap: 6px;\n}\n\n.inspect :global(.rmms-inspect__gallery-item) {\n  aspect-ratio: 1;\n  border-radius: 4px;\n  overflow: hidden;\n  background: rgba(15, 23, 42, 0.06);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.inspect :global(.rmms-inspect__gallery-img) {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n.inspect :global(.rmms-inspect__gallery-skel) {\n  width: 100%;\n  height: 100%;\n  background: linear-gradient(90deg, #e2e8f0, #f8fafc, #e2e8f0);\n  background-size: 200% 100%;\n  animation: layerSpin 1.2s linear infinite;\n}\n\n.inspect :global(.rmms-inspect__gallery-empty),\n.inspect :global(.rmms-inspect__gallery-err),\n.inspect :global(.rmms-inspect__kpi-loading) {\n  margin: 0;\n  font-size: 0.72rem;\n  color: var(--muted);\n}\n\n.inspect :global(.rmms-inspect__kpi) {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.inspect :global(.rmms-inspect__kpi-stat) {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n  font-size: 0.8rem;\n}\n\n.inspect :global(.rmms-inspect__kpi-label) {\n  color: var(--muted);\n}\n\n.inspect :global(.rmms-inspect__kpi-val) {\n  font-weight: 600;\n}\n\n.inspect :global(.rmms-inspect__chip-row) {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n  margin-top: 4px;\n}\n\n.inspect :global(.rmms-inspect__chip) {\n  font-size: 0.68rem;\n  padding: 2px 6px;\n  border-radius: 4px;\n  background: rgba(37, 99, 235, 0.1);\n  color: #1d4ed8;\n}\n\n.inspect :global(.rmms-inspect__chip--empty) {\n  background: transparent;\n  color: var(--muted);\n}\n\n.props {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n\n.props label {\n  display: block;\n  font-size: 0.72rem;\n  color: var(--muted);\n  margin: 6px 0 3px;\n}\n\n.props input,\n.props textarea {\n  width: 100%;\n  padding: 7px 8px;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  font-size: 0.82rem;\n  box-sizing: border-box;\n  font-family: inherit;\n}\n\n.props textarea {\n  min-height: 48px;\n  font-family: ui-monospace, monospace;\n}\n\n.btnRow {\n  display: flex;\n  gap: 8px;\n  margin-top: 10px;\n}\n\n.saveBtn {\n  flex: 1;\n  padding: 8px;\n  border: none;\n  border-radius: 6px;\n  background: var(--primary);\n  color: #fff;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.clearBtn {\n  padding: 8px 10px;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  cursor: pointer;\n  background: #fff;\n}\n\n.msg {\n  font-size: 0.75rem;\n  color: var(--primary);\n  margin-top: 8px;\n  min-height: 1.2em;\n}\n\n.measure {\n  font-size: 0.72rem;\n  color: var(--muted);\n  margin: 6px 0 0;\n}\n\n.list {\n  font-size: 0.78rem;\n}\n\n.list ul {\n  margin: 8px 0 0;\n  padding-left: 18px;\n}\n\n.list li {\n  margin: 4px 0;\n  color: var(--muted);\n}\n\n.resultBtn {\n  border: none;\n  background: none;\n  padding: 0;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n\n.resultBtn:hover {\n  color: var(--primary);\n}\n\n.note {\n  font-size: 0.72rem;\n  color: var(--muted);\n  padding: 8px 0;\n  line-height: 1.4;\n}\n\n/* LOD0 cluster = L.icon.rmms-cluster-icon in mapAssetIcons — không DivIcon */\n\n/* view mobile SSOT — view-mobile-layout.md */\n@media (hover: none) and (pointer: coarse) {\n  .sideTabs [role='tab'] {\n    min-height: 44px;\n  }\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"page": `page___sNogG`,
	"app": `app____6szr`,
	"side": `side___eWGgP`,
	"sideTabs": `sideTabs___hLM3w`,
	"tabOn": `tabOn___xQahh`,
	"sideBody": `sideBody___dBhGy`,
	"layerItem": `layerItem___UnTwk`,
	"layerSkeleton": `layerSkeleton___oqT0s`,
	"layerSkeletonIcon": `layerSkeletonIcon___liLY5`,
	"layerSkeletonText": `layerSkeletonText___gZY9r`,
	"layerSkel": `layerSkel___cV8rF`,
	"layerTarget": `layerTarget___k7Wn8`,
	"legendRow": `legendRow___VjlVR`,
	"sw": `sw___eR91y`,
	"swOk": `swOk___AcIjR`,
	"swWarn": `swWarn___SDSkt`,
	"swBad": `swBad___RNjiN`,
	"main": `main___zftxI`,
	"head": `head___TAgnH`,
	"devLink": `devLink___hBzlK`,
	"badge": `badge___W5xmo`,
	"badgeP2": `badgeP2___ITNi5`,
	"toolbar": `toolbar___LTSwF`,
	"filter": `filter___EwW9I`,
	"statusRow": `statusRow___VsBxQ`,
	"btn": `btn___IBh_G`,
	"btnPrimary": `btnPrimary___aipPG`,
	"btnOn": `btnOn___hJISl`,
	"field": `field___Tg7iL`,
	"mapShell": `mapShell___wrtRO`,
	"full": `full___LDkYe`,
	"dockOnly": `dockOnly___X38yL`,
	"mapHost": `mapHost___tIFne`,
	"mapBar": `mapBar___u4995`,
	"dock": `dock___MTgTj`,
	"mapEl": `mapEl___k5IvQ`,
	"mapLoading": `mapLoading___rAIN5`,
	"mapError": `mapError___MNqNL`,
	"mapSyncChip": `mapSyncChip___ejTsZ`,
	"routeSearch": `routeSearch___LF1QP`,
	"mapBasemaps": `mapBasemaps___MUpWk`,
	"isActive": `isActive___fn8cy`,
	"fitBtn": `fitBtn___DUnZg`,
	"btnMapView": `btnMapView___EVhnM`,
	"mapViewIco": `mapViewIco___ohi0o`,
	"mapMeta": `mapMeta___j6Ytg`,
	"mapLegend": `mapLegend___aNvnP`,
	"legendSection": `legendSection___TSjWE`,
	"legendTitle": `legendTitle___ngw61`,
	"legendIcons": `legendIcons___kmG80`,
	"legendChip": `legendChip___jWAi9`,
	"routeSwatch": `routeSwatch___CTBmB`,
	"legendAction": `legendAction___uEBte`,
	"legendActionOn": `legendActionOn___OYAUo`,
	"trackSwatch": `trackSwatch___upBk7`,
	"trackAll": `trackAll___cC7Lf`,
	"gridWrap": `gridWrap___OgPuN`,
	"sel": `sel___yUI9L`,
	"st": `st___YSxA3`,
	"stOk": `stOk___Akm4N`,
	"stWarn": `stWarn___bZazG`,
	"stBad": `stBad___s0ysn`,
	"detail": `detail___mbLlo`,
	"mapDetail": `mapDetail___U39yP`,
	"layerCount": `layerCount____gWAQ`,
	"layerSpin": `layerSpin___pINyW`,
	"inspect": `inspect___zhshY`,
	"props": `props___YrqZ7`,
	"btnRow": `btnRow___CK9Sb`,
	"saveBtn": `saveBtn___KWWUP`,
	"clearBtn": `clearBtn___sHPKi`,
	"msg": `msg___fSQUJ`,
	"measure": `measure___RIeTW`,
	"list": `list___FUwXr`,
	"resultBtn": `resultBtn___ZK6FU`,
	"note": `note___r21i9`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ },

/***/ 9685
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.row___K8prw {
  display: flex;
  align-items: stretch;
  flex-wrap: wrap;
  flex-shrink: 0;
}

.tabs___Tw72W {
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  flex-wrap: wrap;
}

.toggle___pbYtK {
  display: none;
  flex: 0 0 44px;
  width: 44px;
  min-width: 44px;
  height: 44px;
  max-height: 44px;
  padding: 0;
  border: none;
  border-left: 1px solid #e2e8f0;
  background: #f8fafc;
  color: #0f172a;
  cursor: pointer;
  align-items: center;
  justify-content: center;
}

.toggle___pbYtK:hover {
  background: #f0fdfa;
  color: #0f766e;
}

.ico___qeUIN {
  display: block;
  flex-shrink: 0;
}

/* Existing GIS stack breakpoint — page \`.app\` @ 960px */
@media (max-width: 960px) {
  .row___K8prw {
    flex-wrap: nowrap;
    height: 44px;
    max-height: 44px;
    min-height: 44px;
    overflow: hidden;
  }

  .tabs___Tw72W {
    flex-wrap: nowrap;
    overflow-x: auto;
    overflow-y: hidden;
    -webkit-overflow-scrolling: touch;
  }

  .toggle___pbYtK {
    display: inline-flex;
  }
}

/* view mobile SSOT — view-mobile-layout.md */
@media (hover: none) and (pointer: coarse) {
  .toggle___pbYtK {
    min-height: 44px;
  }
}
`, "",{"version":3,"sources":["webpack://./src/shared/map/GisMapSideTabs.module.css"],"names":[],"mappings":"AAAA;EACE,aAAa;EACb,oBAAoB;EACpB,eAAe;EACf,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,cAAc;EACd,YAAY;EACZ,eAAe;AACjB;;AAEA;EACE,aAAa;EACb,cAAc;EACd,WAAW;EACX,eAAe;EACf,YAAY;EACZ,gBAAgB;EAChB,UAAU;EACV,YAAY;EACZ,8BAA8B;EAC9B,mBAAmB;EACnB,cAAc;EACd,eAAe;EACf,mBAAmB;EACnB,uBAAuB;AACzB;;AAEA;EACE,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,cAAc;EACd,cAAc;AAChB;;AAEA,wDAAwD;AACxD;EACE;IACE,iBAAiB;IACjB,YAAY;IACZ,gBAAgB;IAChB,gBAAgB;IAChB,gBAAgB;EAClB;;EAEA;IACE,iBAAiB;IACjB,gBAAgB;IAChB,kBAAkB;IAClB,iCAAiC;EACnC;;EAEA;IACE,oBAAoB;EACtB;AACF;;AAEA,6CAA6C;AAC7C;EACE;IACE,gBAAgB;EAClB;AACF","sourcesContent":[".row {\n  display: flex;\n  align-items: stretch;\n  flex-wrap: wrap;\n  flex-shrink: 0;\n}\n\n.tabs {\n  display: flex;\n  flex: 1 1 auto;\n  min-width: 0;\n  flex-wrap: wrap;\n}\n\n.toggle {\n  display: none;\n  flex: 0 0 44px;\n  width: 44px;\n  min-width: 44px;\n  height: 44px;\n  max-height: 44px;\n  padding: 0;\n  border: none;\n  border-left: 1px solid #e2e8f0;\n  background: #f8fafc;\n  color: #0f172a;\n  cursor: pointer;\n  align-items: center;\n  justify-content: center;\n}\n\n.toggle:hover {\n  background: #f0fdfa;\n  color: #0f766e;\n}\n\n.ico {\n  display: block;\n  flex-shrink: 0;\n}\n\n/* Existing GIS stack breakpoint — page `.app` @ 960px */\n@media (max-width: 960px) {\n  .row {\n    flex-wrap: nowrap;\n    height: 44px;\n    max-height: 44px;\n    min-height: 44px;\n    overflow: hidden;\n  }\n\n  .tabs {\n    flex-wrap: nowrap;\n    overflow-x: auto;\n    overflow-y: hidden;\n    -webkit-overflow-scrolling: touch;\n  }\n\n  .toggle {\n    display: inline-flex;\n  }\n}\n\n/* view mobile SSOT — view-mobile-layout.md */\n@media (hover: none) and (pointer: coarse) {\n  .toggle {\n    min-height: 44px;\n  }\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"row": `row___K8prw`,
	"tabs": `tabs___Tw72W`,
	"toggle": `toggle___pbYtK`,
	"ico": `ico___qeUIN`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ },

/***/ 8030
(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5072);
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7825);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7659);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(5056);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(540);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(1113);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_gisMapStack_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(7715);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_gisMapStack_css__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A, options);




       /* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_gisMapStack_css__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A && _node_modules_css_loader_dist_cjs_js_gisMapStack_css__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A.locals ? _node_modules_css_loader_dist_cjs_js_gisMapStack_css__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A.locals : undefined);


/***/ },

/***/ 4859
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5072);
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7825);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7659);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(5056);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(540);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(1113);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_5_use_1_GisDrawLivePage_module_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(6038);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_5_use_1_GisDrawLivePage_module_css__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A, options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_5_use_1_GisDrawLivePage_module_css__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_5_use_1_GisDrawLivePage_module_css__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A.locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_5_use_1_GisDrawLivePage_module_css__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A.locals : undefined);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ }

}]);
//# sourceMappingURL=241.347b5d11.linm-rmms-gis.js.map