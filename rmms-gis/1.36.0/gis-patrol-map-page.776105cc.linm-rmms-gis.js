"use strict";
(self["webpackChunkrmms_gis"] = self["webpackChunkrmms_gis"] || []).push([[920],{

/***/ 4521
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport */ GisPatrolMapPage_GisPatrolMapPage)
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/defineProperty.js
var defineProperty = __webpack_require__(4467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js + 3 modules
var slicedToArray = __webpack_require__(296);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js + 3 modules
var toConsumableArray = __webpack_require__(5458);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js
var asyncToGenerator = __webpack_require__(467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/regenerator/index.js
var regenerator = __webpack_require__(4756);
var regenerator_default = /*#__PURE__*/__webpack_require__.n(regenerator);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(4726);
// EXTERNAL MODULE: ./src/demo/useLeaflet.ts + 2 modules
var useLeaflet = __webpack_require__(8522);
// EXTERNAL MODULE: ./src/services/gis/gisService.ts + 1 modules
var gisService = __webpack_require__(3422);
// EXTERNAL MODULE: ./src/services/api.ts
var api = __webpack_require__(8724);
;// ./src/services/patrol/endpoint.ts



/** Relative to VITE_API_URL (`web-bff/api/v1`). SSOT Field: `/patrol/sessions`. */
var BASE = '/patrol/sessions';
function normalizePaged(raw) {
  var _raw$items, _raw$totalCount, _raw$page, _raw$pageSize, _raw$totalPages;
  if (Array.isArray(raw)) {
    return {
      items: raw,
      totalCount: raw.length,
      page: 1,
      pageSize: raw.length || 50,
      totalPages: 1
    };
  }
  var items = (_raw$items = raw === null || raw === void 0 ? void 0 : raw.items) !== null && _raw$items !== void 0 ? _raw$items : [];
  var totalCount = (_raw$totalCount = raw === null || raw === void 0 ? void 0 : raw.totalCount) !== null && _raw$totalCount !== void 0 ? _raw$totalCount : items.length;
  var page = (_raw$page = raw === null || raw === void 0 ? void 0 : raw.page) !== null && _raw$page !== void 0 ? _raw$page : 1;
  var pageSize = (_raw$pageSize = raw === null || raw === void 0 ? void 0 : raw.pageSize) !== null && _raw$pageSize !== void 0 ? _raw$pageSize : 50;
  var totalPages = (_raw$totalPages = raw === null || raw === void 0 ? void 0 : raw.totalPages) !== null && _raw$totalPages !== void 0 ? _raw$totalPages : Math.max(1, Math.ceil(totalCount / Math.max(pageSize, 1)));
  return {
    items: items,
    totalCount: totalCount,
    page: page,
    pageSize: pageSize,
    totalPages: totalPages
  };
}
var patrolEndpoint = {
  getList: function () {
    var _getList = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(params) {
      var _params$page, _params$pageSize;
      var qs, res;
      return regenerator_default().wrap(function (_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            qs = new URLSearchParams();
            qs.set('page', String((_params$page = params === null || params === void 0 ? void 0 : params.page) !== null && _params$page !== void 0 ? _params$page : 1));
            qs.set('pageSize', String((_params$pageSize = params === null || params === void 0 ? void 0 : params.pageSize) !== null && _params$pageSize !== void 0 ? _params$pageSize : 200));
            _context.next = 1;
            return api/* apiClient */.u.get("".concat(BASE, "?").concat(qs));
          case 1:
            res = _context.sent;
            return _context.abrupt("return", normalizePaged((0,api/* unwrap */.o)(res)));
          case 2:
          case "end":
            return _context.stop();
        }
      }, _callee);
    }));
    function getList(_x) {
      return _getList.apply(this, arguments);
    }
    return getList;
  }(),
  getCheckIns: function () {
    var _getCheckIns = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2(sessionId) {
      var _unwrap;
      var res;
      return regenerator_default().wrap(function (_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            _context2.next = 1;
            return api/* apiClient */.u.get("".concat(BASE, "/").concat(sessionId, "/check-ins"));
          case 1:
            res = _context2.sent;
            return _context2.abrupt("return", (_unwrap = (0,api/* unwrap */.o)(res)) !== null && _unwrap !== void 0 ? _unwrap : []);
          case 2:
          case "end":
            return _context2.stop();
        }
      }, _callee2);
    }));
    function getCheckIns(_x2) {
      return _getCheckIns.apply(this, arguments);
    }
    return getCheckIns;
  }(),
  getKmPosts: function () {
    var _getKmPosts = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3(route, kmFrom, kmTo) {
      var _unwrap2;
      var qs, res;
      return regenerator_default().wrap(function (_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            qs = new URLSearchParams();
            qs.set('route', route);
            qs.set('kmFrom', String(kmFrom));
            qs.set('kmTo', String(kmTo));
            _context3.next = 1;
            return api/* apiClient */.u.get("".concat(BASE, "/km-posts?").concat(qs.toString()));
          case 1:
            res = _context3.sent;
            return _context3.abrupt("return", (_unwrap2 = (0,api/* unwrap */.o)(res)) !== null && _unwrap2 !== void 0 ? _unwrap2 : []);
          case 2:
          case "end":
            return _context3.stop();
        }
      }, _callee3);
    }));
    function getKmPosts(_x3, _x4, _x5) {
      return _getKmPosts.apply(this, arguments);
    }
    return getKmPosts;
  }(),
  getRoster: function () {
    var _getRoster = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4() {
      var _raw$items2;
      var res, raw;
      return regenerator_default().wrap(function (_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            _context4.next = 1;
            return api/* apiClient */.u.get("".concat(BASE, "/roster"));
          case 1:
            res = _context4.sent;
            raw = (0,api/* unwrap */.o)(res);
            if (!Array.isArray(raw)) {
              _context4.next = 2;
              break;
            }
            return _context4.abrupt("return", raw);
          case 2:
            return _context4.abrupt("return", (_raw$items2 = raw === null || raw === void 0 ? void 0 : raw.items) !== null && _raw$items2 !== void 0 ? _raw$items2 : []);
          case 3:
          case "end":
            return _context4.stop();
        }
      }, _callee4);
    }));
    function getRoster() {
      return _getRoster.apply(this, arguments);
    }
    return getRoster;
  }()
};
;// ./src/services/patrol/patrolService.ts

var patrolService = {
  getList: function getList(params) {
    return patrolEndpoint.getList(params);
  },
  getCheckIns: function getCheckIns(sessionId) {
    return patrolEndpoint.getCheckIns(sessionId);
  },
  getRoster: function getRoster() {
    return patrolEndpoint.getRoster();
  },
  getKmPosts: function getKmPosts(route, kmFrom, kmTo) {
    return patrolEndpoint.getKmPosts(route, kmFrom, kmTo);
  }
};
;// ./src/pages/GisPatrolMapPage/khTdTk.ts

function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function segmentKey(seg) {
  return "".concat(seg.routeCode, "|").concat(seg.kmFrom, "|").concat(seg.kmTo);
}
function kmText(km) {
  return km.toFixed(3).replace(/\.?0+$/, '');
}

/** Route code plus a stored km span. 0–0 means the row has no km. */
function segmentHasKm(seg) {
  var _seg$routeCode;
  if (!((_seg$routeCode = seg.routeCode) !== null && _seg$routeCode !== void 0 && _seg$routeCode.trim())) return false;
  var from = Number(seg.kmFrom);
  var to = Number(seg.kmTo);
  return Number.isFinite(from) && Number.isFinite(to) && !(from === 0 && to === 0);
}

/** `{tuyến} - KM {from} - {to}`. Empty route → null (caller shows Chưa có tuyến). */
function formatSegmentLine(seg) {
  var _seg$routeCode2;
  var route = (_seg$routeCode2 = seg.routeCode) === null || _seg$routeCode2 === void 0 ? void 0 : _seg$routeCode2.trim();
  if (!route) return null;
  if (!segmentHasKm(seg)) return route;
  var from = Number(seg.kmFrom);
  var to = Number(seg.kmTo);
  var lo = Math.min(from, to);
  var hi = Math.max(from, to);
  return "".concat(route, " - KM ").concat(kmText(lo), " - ").concat(kmText(hi));
}

/**
 * Assigned km is ready when each whole kilometre in the span has a cột km asset.
 * A span shorter than 1 km is ready when any post sits inside it.
 */
/** Every km span on the person is covered. No span counts as chưa có. */
function personHasKmPosts(segs) {
  var spans = segs.filter(function (seg) {
    return segmentHasKm(seg);
  });
  return spans.length > 0 && spans.every(function (seg) {
    return seg.kmPostReady === true;
  });
}
function kmPostsCoverSpan(seg, posts) {
  var from = Number(seg.kmFrom);
  var to = Number(seg.kmTo);
  var lo = Math.min(from, to);
  var hi = Math.max(from, to);
  var inRange = posts.filter(function (post) {
    return post.km >= lo - 0.05 && post.km <= hi + 0.05;
  });
  var start = Math.ceil(lo - 1e-6);
  var end = Math.floor(hi + 1e-6);
  if (end < start) return inRange.length > 0;
  var _loop = function _loop(km) {
      if (!inRange.some(function (post) {
        return Math.abs(post.km - km) <= 0.05;
      })) return {
        v: false
      };
    },
    _ret;
  for (var km = start; km <= end; km += 1) {
    _ret = _loop(km);
    if (_ret) return _ret.v;
  }
  return true;
}

/** Under 1000 m: integer metres. From 1000 m: kilometres with one decimal. */
function formatRouteDistance(meters) {
  if (meters == null || !Number.isFinite(meters)) return '';
  if (meters < 1000) return "".concat(Math.round(meters), " m");
  var text = (meters / 1000).toFixed(1);
  var number = text.endsWith('.0') ? text.slice(0, -2) : text;
  return "".concat(number, " km");
}
function metersBetween(lat1, lng1, lat2, lng2) {
  var earth = 6371000;
  var dLat = (lat2 - lat1) * Math.PI / 180;
  var dLng = (lng2 - lng1) * Math.PI / 180;
  var s1 = Math.sin(dLat / 2);
  var s2 = Math.sin(dLng / 2);
  var h = s1 * s1 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * s2 * s2;
  return 2 * earth * Math.asin(Math.min(1, Math.sqrt(h)));
}
function nearestKmPosts(lat, lng, posts) {
  var take = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 5;
  return posts.map(function (post) {
    return _objectSpread(_objectSpread({}, post), {}, {
      distanceM: metersBetween(lat, lng, post.lat, post.lng)
    });
  }).sort(function (a, b) {
    return a.distanceM - b.distanceM;
  }).slice(0, take);
}
function routeMatchLabel(match) {
  if (match === 'ok') return 'Đúng tuyến';
  if (match === 'wrong') return 'Nhầm tuyến';
  return 'Chưa xác định';
}
// EXTERNAL MODULE: ./src/shared/map/index.ts + 16 modules
var shared_map = __webpack_require__(645);
// EXTERNAL MODULE: ./src/shared/map/locateUserOnMap.ts
var locateUserOnMap = __webpack_require__(5126);
;// ./src/pages/GisPatrolMapPage/animateAlongPath.ts
/** Interpolate along snapped path — cùng nét L.Polyline, không nearest toàn cục. */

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
function pathLengthKm(path) {
  var n = 0;
  for (var i = 1; i < path.length; i += 1) n += haversineKm(path[i - 1], path[i]);
  return n;
}
function cumKm(path) {
  var d = [0];
  for (var i = 1; i < path.length; i += 1) {
    d.push(d[i - 1] + haversineKm(path[i - 1], path[i]));
  }
  return d;
}
function interpolatePath(path, t) {
  if (path.length === 0) return [0, 0];
  if (path.length === 1 || t <= 0) return path[0];
  if (t >= 1) return path[path.length - 1];
  var dist = cumKm(path);
  var total = dist[dist.length - 1];
  if (total < 1e-9) return path[0];
  var target = t * total;
  var i = 1;
  while (i < dist.length && dist[i] < target) i += 1;
  var a = path[i - 1];
  var b = path[i] || a;
  var span = dist[i] - dist[i - 1];
  var f = span < 1e-12 ? 0 : (target - dist[i - 1]) / span;
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}
function asMapProjector(map) {
  var m = map;
  if (typeof m.latLngToLayerPoint !== 'function' || typeof m.layerPointToLatLng !== 'function') {
    return null;
  }
  return m;
}
function hypot(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}
function lerpPt(a, b, f) {
  return {
    x: a.x + (b.x - a.x) * f,
    y: a.y + (b.y - a.y) * f
  };
}

/** Điểm pixel trên nét vẽ (cùng phép với SVG polyline). */
function interpolateLayerPoint(proj, path, t) {
  var pts = path.map(function (ll) {
    return proj.latLngToLayerPoint(ll);
  });
  if (!pts.length) return {
    x: 0,
    y: 0
  };
  if (pts.length === 1 || t <= 0) return pts[0];
  if (t >= 1) return pts[pts.length - 1];
  var dist = [0];
  for (var _i = 1; _i < pts.length; _i += 1) dist.push(dist[_i - 1] + hypot(pts[_i - 1], pts[_i]));
  var total = dist[dist.length - 1];
  if (total < 1e-6) return pts[0];
  var target = t * total;
  var i = 1;
  while (i < dist.length && dist[i] < target) i += 1;
  var span = dist[i] - dist[i - 1];
  var f = span < 1e-9 ? 0 : (target - dist[i - 1]) / span;
  return lerpPt(pts[i - 1], pts[i], f);
}
function headingDegOnLayer(proj, path, t) {
  if (path.length < 2) return 0;
  var look = 0.003;
  var a = interpolateLayerPoint(proj, path, Math.max(0, t - look));
  var b = interpolateLayerPoint(proj, path, Math.min(1, t + look));
  return Math.atan2(b.x - a.x, -(b.y - a.y)) * 180 / Math.PI;
}
function headingDeg(path, t) {
  if (path.length < 2) return 0;
  var look = 0.004;
  var a = interpolatePath(path, Math.max(0, t - look));
  var b = interpolatePath(path, Math.min(1, t + look));
  return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
}

/** Duration ms — ~8s/km, clamp 14–42s. */
function animDurationMs(path) {
  var km = pathLengthKm(path);
  return Math.min(42000, Math.max(14000, km * 8000));
}
;// ./src/pages/GisPatrolMapPage/vinhPatrolSeed.ts

function vinhPatrolSeed_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function vinhPatrolSeed_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? vinhPatrolSeed_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : vinhPatrolSeed_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function kmSortKey(label) {
  var plus = String(label).match(/(\d+)\+(\d+)/);
  if (plus) return Number(plus[1]) * 1000 + Number(plus[2]);
  var km = String(label).match(/Km\s*(\d+)/i);
  return km ? Number(km[1]) * 1000 : 0;
}

/** Check-in GPS only. Không ghép điểm kế hoạch demo. */
function mergePatrolStops(checks) {
  var out = (checks || []).filter(function (c) {
    return Number.isFinite(c.lat) && Number.isFinite(c.lng);
  }).map(function (c) {
    var _c$photoLocalIds, _c$content, _c$chainageKm, _c$chainageLabel;
    return {
      id: c.id,
      planPointLabel: c.planPointLabel,
      route: c.route,
      lat: c.lat,
      lng: c.lng,
      createdAt: c.createdAt,
      pending: false,
      photoLocalIds: (_c$photoLocalIds = c.photoLocalIds) !== null && _c$photoLocalIds !== void 0 ? _c$photoLocalIds : [],
      content: (_c$content = c.content) !== null && _c$content !== void 0 ? _c$content : null,
      chainageKm: (_c$chainageKm = c.chainageKm) !== null && _c$chainageKm !== void 0 ? _c$chainageKm : null,
      chainageLabel: (_c$chainageLabel = c.chainageLabel) !== null && _c$chainageLabel !== void 0 ? _c$chainageLabel : null
    };
  });
  out.sort(function (a, b) {
    return kmSortKey(a.planPointLabel) - kmSortKey(b.planPointLabel);
  });
  return annotateStopKinds(out);
}
function annotateStopKinds(stops) {
  var lastDone = stops.reduce(function (acc, s, i) {
    return s.pending ? acc : i;
  }, -1);
  return stops.map(function (s, i) {
    if (!s.pending) return vinhPatrolSeed_objectSpread(vinhPatrolSeed_objectSpread({}, s), {}, {
      kind: 'done'
    });
    if (lastDone > i) return vinhPatrolSeed_objectSpread(vinhPatrolSeed_objectSpread({}, s), {}, {
      kind: 'skipped'
    });
    return vinhPatrolSeed_objectSpread(vinhPatrolSeed_objectSpread({}, s), {}, {
      kind: 'pending'
    });
  });
}

/** Index pin đã check-in cuối (−1 nếu chưa có). */
function lastCompletedStopIndex(stops) {
  var last = -1;
  for (var i = 0; i < stops.length; i += 1) {
    if (!stops[i].pending) last = i;
  }
  return last;
}

/** Real GPS only. */
function pathFromStops(stops) {
  return stops.filter(function (s) {
    return Number.isFinite(s.lat) && Number.isFinite(s.lng) && !(s.lat === 0 && s.lng === 0);
  }).map(function (s) {
    return [s.lat, s.lng];
  });
}
function pathFromCheckIns(items) {
  return pathFromStops((items || []).map(function (c) {
    return {
      id: c.id,
      planPointLabel: c.planPointLabel,
      route: c.route,
      lat: c.lat,
      lng: c.lng,
      createdAt: c.createdAt,
      pending: false
    };
  }));
}
;// ./src/pages/GisPatrolMapPage/assignedLayers.ts
/* unused harmony import specifier */ var _asyncToGenerator;
/* unused harmony import specifier */ var _toConsumableArray;
/* unused harmony import specifier */ var _regeneratorRuntime;
/* unused harmony import specifier */ var assignedLayers_gisService;
/* unused harmony import specifier */ var assignedLayers_segmentKey;



function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
;



/** KM_EMPTY-01 — empty ok · cấm bịa. */
function formatKmFromTo(segs) {
  if (!(segs !== null && segs !== void 0 && segs.length)) return '';
  var parts = [];
  var _iterator = _createForOfIteratorHelper(segs),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var s = _step.value;
      var from = Number(s.kmFrom);
      var to = Number(s.kmTo);
      if (!Number.isFinite(from) || !Number.isFinite(to)) continue;
      if (from === 0 && to === 0) {
        parts.push(s.routeCode || '—');
        continue;
      }
      var a = from.toFixed(3).replace(/\.?0+$/, '');
      var b = to.toFixed(3).replace(/\.?0+$/, '');
      parts.push("".concat(s.routeCode || '—', " Km ").concat(a, "\u2013").concat(b));
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return parts.join(' · ');
}
function parseFeatureKm(f) {
  var _ref, _ref2, _p$kmFrom;
  var p = f.properties || {};
  var raw = (_ref = (_ref2 = (_p$kmFrom = p.kmFrom) !== null && _p$kmFrom !== void 0 ? _p$kmFrom : p.km) !== null && _ref2 !== void 0 ? _ref2 : p.chainageKm) !== null && _ref !== void 0 ? _ref : p.name;
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw;
  var text = String(raw !== null && raw !== void 0 ? raw : '');
  var m = text.match(/(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : null;
}
function featureLatLng(f) {
  var g = f.geometry;
  if (!g) return null;
  if (g.type === 'Point' && Array.isArray(g.coordinates) && g.coordinates.length >= 2) {
    return [g.coordinates[1], g.coordinates[0]];
  }
  return null;
}

/** Clamp bake path to assigned km using KM_POST pins when span is partial. */
function slicePathByKm(path, posts, kmFrom, kmTo) {
  if (path.length < 2) return [];
  if (kmFrom === 0 && kmTo === 0 || !posts.length) return path;
  var lo = Math.min(kmFrom, kmTo);
  var hi = Math.max(kmFrom, kmTo);
  var inRange = posts.filter(function (p) {
    return p.km >= lo - 0.05 && p.km <= hi + 0.05;
  });
  if (inRange.length < 1) return path;
  var sorted = (0,toConsumableArray/* default */.A)(inRange).sort(function (a, b) {
    return a.km - b.km;
  });
  var a = (0,shared_map/* projectToPath */.Ql)(sorted[0].lat, sorted[0].lng, path);
  var b = (0,shared_map/* projectToPath */.Ql)(sorted[sorted.length - 1].lat, sorted[sorted.length - 1].lng, path);
  var i0 = 0;
  var i1 = path.length - 1;
  var best0 = Number.POSITIVE_INFINITY;
  var best1 = Number.POSITIVE_INFINITY;
  path.forEach(function (pt, i) {
    var d0 = Math.pow(pt[0] - a[0], 2) + Math.pow(pt[1] - a[1], 2);
    var d1 = Math.pow(pt[0] - b[0], 2) + Math.pow(pt[1] - b[1], 2);
    if (d0 < best0) {
      best0 = d0;
      i0 = i;
    }
    if (d1 < best1) {
      best1 = d1;
      i1 = i;
    }
  });
  if (i0 > i1) {
    var t = i0;
    i0 = i1;
    i1 = t;
  }
  var slice = path.slice(i0, i1 + 1);
  return slice.length >= 2 ? slice : path;
}
var PAGE_TAKE = 100;
function postsFromFeatures(features) {
  return (features || []).map(function (f) {
    var _f$properties, _f$properties2;
    var ll = featureLatLng(f);
    var km = parseFeatureKm(f);
    if (!ll || km == null) return null;
    var label = String(((_f$properties = f.properties) === null || _f$properties === void 0 ? void 0 : _f$properties.name) || ((_f$properties2 = f.properties) === null || _f$properties2 === void 0 ? void 0 : _f$properties2.kmFrom) || "Km ".concat(km));
    return {
      km: km,
      lat: ll[0],
      lng: ll[1],
      label: label
    };
  }).filter(function (x) {
    return !!x;
  });
}

/** All cột km assets on one route. Pages past the 100-row cap, ordered by km. */
function loadRouteKmPosts(_x) {
  return _loadRouteKmPosts.apply(this, arguments);
}
function _loadRouteKmPosts() {
  _loadRouteKmPosts = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime.mark(function _callee(routeKey) {
    var posts, skip, page, _fc$features$length, _fc$features, fc, batch, got;
    return _regeneratorRuntime.wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          posts = [];
          skip = 0;
          page = 0;
        case 1:
          if (!(page < 20)) {
            _context.next = 5;
            break;
          }
          _context.next = 2;
          return assignedLayers_gisService.getGeoJson('cot-km', {
            route: routeKey,
            skip: skip,
            take: PAGE_TAKE
          });
        case 2:
          fc = _context.sent;
          batch = postsFromFeatures(fc === null || fc === void 0 ? void 0 : fc.features);
          posts.push.apply(posts, _toConsumableArray(batch));
          got = (_fc$features$length = fc === null || fc === void 0 || (_fc$features = fc.features) === null || _fc$features === void 0 ? void 0 : _fc$features.length) !== null && _fc$features$length !== void 0 ? _fc$features$length : 0;
          if (!(got === 0 || (fc === null || fc === void 0 ? void 0 : fc.hasMore) === false || got < PAGE_TAKE)) {
            _context.next = 3;
            break;
          }
          return _context.abrupt("continue", 5);
        case 3:
          skip += got;
        case 4:
          page += 1;
          _context.next = 1;
          break;
        case 5:
          return _context.abrupt("return", posts);
        case 6:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _loadRouteKmPosts.apply(this, arguments);
}
function postsInSpan(seg, posts) {
  var from = Number(seg.kmFrom);
  var to = Number(seg.kmTo);
  if (!Number.isFinite(from) || !Number.isFinite(to) || from === 0 && to === 0) return posts;
  var lo = Math.min(from, to);
  var hi = Math.max(from, to);
  return posts.filter(function (post) {
    return post.km >= lo - 0.05 && post.km <= hi + 0.05;
  });
}

/** Cột km assets clipped to each assigned span. One route is fetched once. */
function loadKmPostsBySegment(_x2) {
  return _loadKmPostsBySegment.apply(this, arguments);
}
function _loadKmPostsBySegment() {
  _loadKmPostsBySegment = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime.mark(function _callee2(segs) {
    var byRoute, out, _iterator2, _step2, _seg$routeCode, seg, routeKey, key, pending, posts, _t, _t2, _t3;
    return _regeneratorRuntime.wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          byRoute = new Map();
          out = [];
          _iterator2 = _createForOfIteratorHelper(segs);
          _context2.prev = 1;
          _iterator2.s();
        case 2:
          if ((_step2 = _iterator2.n()).done) {
            _context2.next = 6;
            break;
          }
          seg = _step2.value;
          routeKey = ((_seg$routeCode = seg.routeCode) === null || _seg$routeCode === void 0 ? void 0 : _seg$routeCode.trim()) || '';
          key = assignedLayers_segmentKey(seg);
          if (routeKey) {
            _context2.next = 3;
            break;
          }
          out.push({
            key: key,
            posts: []
          });
          return _context2.abrupt("continue", 5);
        case 3:
          pending = byRoute.get(routeKey);
          if (!pending) {
            pending = loadRouteKmPosts(routeKey).catch(function () {
              return [];
            });
            byRoute.set(routeKey, pending);
          }
          _t = postsInSpan;
          _t2 = seg;
          _context2.next = 4;
          return pending;
        case 4:
          posts = _t(_t2, _context2.sent);
          out.push({
            key: key,
            posts: posts
          });
        case 5:
          _context2.next = 2;
          break;
        case 6:
          _context2.next = 8;
          break;
        case 7:
          _context2.prev = 7;
          _t3 = _context2["catch"](1);
          _iterator2.e(_t3);
        case 8:
          _context2.prev = 8;
          _iterator2.f();
          return _context2.finish(8);
        case 9:
          return _context2.abrupt("return", out);
        case 10:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[1, 7, 8, 9]]);
  }));
  return _loadKmPostsBySegment.apply(this, arguments);
}
function fetchRoutePosts(_x3) {
  return _fetchRoutePosts.apply(this, arguments);
}
/** LAYER-ASSIGNED + LAYER-KMPOST — bake OSRM index. Pass posts to skip the cot-km geojson. */
function _fetchRoutePosts() {
  _fetchRoutePosts = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3(routeKey) {
    var fc, _t4;
    return regenerator_default().wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _context3.next = 1;
          return gisService/* gisService */.f.getGeoJson('cot-km', {
            route: routeKey,
            take: PAGE_TAKE
          });
        case 1:
          fc = _context3.sent;
          return _context3.abrupt("return", postsFromFeatures(fc === null || fc === void 0 ? void 0 : fc.features));
        case 2:
          _context3.prev = 2;
          _t4 = _context3["catch"](0);
          return _context3.abrupt("return", []);
        case 3:
        case "end":
          return _context3.stop();
      }
    }, _callee3, null, [[0, 2]]);
  }));
  return _fetchRoutePosts.apply(this, arguments);
}
function loadAssignedLayerPack(_x4, _x5) {
  return _loadAssignedLayerPack.apply(this, arguments);
}
function _loadAssignedLayerPack() {
  _loadAssignedLayerPack = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4(segs, knownPosts) {
    var paths, kmPosts, _iterator3, _step3, _loop, _t6;
    return regenerator_default().wrap(function (_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          paths = [];
          kmPosts = [];
          if (segs.length) {
            _context5.next = 1;
            break;
          }
          return _context5.abrupt("return", {
            paths: paths,
            kmPosts: kmPosts
          });
        case 1:
          _context5.next = 2;
          return (0,shared_map/* ensureOsrmLineIndex */.sU)();
        case 2:
          _iterator3 = _createForOfIteratorHelper(segs);
          _context5.prev = 3;
          _loop = /*#__PURE__*/regenerator_default().mark(function _loop() {
            var seg, routeKey, corridors, posts, from, to, lo, hi, whole, clampedPosts, _iterator4, _step4, p, _iterator5, _step5, full, sliced, _t5;
            return regenerator_default().wrap(function (_context4) {
              while (1) switch (_context4.prev = _context4.next) {
                case 0:
                  seg = _step3.value;
                  routeKey = seg.routeCode || '';
                  if (routeKey) {
                    _context4.next = 1;
                    break;
                  }
                  return _context4.abrupt("return", 1);
                case 1:
                  corridors = (0,shared_map/* lookupOsrmPathsByRouteKey */.zp)(routeKey);
                  if (!(knownPosts !== null && knownPosts !== void 0)) {
                    _context4.next = 2;
                    break;
                  }
                  _t5 = knownPosts;
                  _context4.next = 4;
                  break;
                case 2:
                  _context4.next = 3;
                  return fetchRoutePosts(routeKey);
                case 3:
                  _t5 = _context4.sent;
                case 4:
                  posts = _t5;
                  from = Number(seg.kmFrom);
                  to = Number(seg.kmTo);
                  lo = Math.min(from, to);
                  hi = Math.max(from, to);
                  whole = from === 0 && to === 0;
                  clampedPosts = whole ? posts : posts.filter(function (p) {
                    return p.km >= lo - 0.05 && p.km <= hi + 0.05;
                  });
                  _iterator4 = _createForOfIteratorHelper(clampedPosts);
                  try {
                    for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
                      p = _step4.value;
                      kmPosts.push(p);
                    }
                  } catch (err) {
                    _iterator4.e(err);
                  } finally {
                    _iterator4.f();
                  }
                  _iterator5 = _createForOfIteratorHelper(corridors);
                  try {
                    for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
                      full = _step5.value;
                      sliced = whole ? full : slicePathByKm(full, posts, from, to);
                      if (sliced.length >= 2) paths.push(sliced);
                    }
                  } catch (err) {
                    _iterator5.e(err);
                  } finally {
                    _iterator5.f();
                  }
                case 5:
                case "end":
                  return _context4.stop();
              }
            }, _loop);
          });
          _iterator3.s();
        case 4:
          if ((_step3 = _iterator3.n()).done) {
            _context5.next = 7;
            break;
          }
          return _context5.delegateYield(_loop(), "t0", 5);
        case 5:
          if (!_context5.t0) {
            _context5.next = 6;
            break;
          }
          return _context5.abrupt("continue", 6);
        case 6:
          _context5.next = 4;
          break;
        case 7:
          _context5.next = 9;
          break;
        case 8:
          _context5.prev = 8;
          _t6 = _context5["catch"](3);
          _iterator3.e(_t6);
        case 9:
          _context5.prev = 9;
          _iterator3.f();
          return _context5.finish(9);
        case 10:
          return _context5.abrupt("return", {
            paths: paths,
            kmPosts: kmPosts
          });
        case 11:
        case "end":
          return _context5.stop();
      }
    }, _callee4, null, [[3, 8, 9, 10]]);
  }));
  return _loadAssignedLayerPack.apply(this, arguments);
}
;// ./node_modules/@babel/runtime/helpers/esm/classCallCheck.js
function _classCallCheck(a, n) {
  if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/toPropertyKey.js + 1 modules
var toPropertyKey = __webpack_require__(816);
;// ./node_modules/@babel/runtime/helpers/esm/createClass.js

function _defineProperties(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, (0,toPropertyKey/* default */.A)(o.key), o);
  }
}
function _createClass(e, r, t) {
  return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
    writable: !1
  }), e;
}

// EXTERNAL MODULE: ./src/pages/GisDrawGoogleDemoPage/gisDrawHelpers.ts + 1 modules
var gisDrawHelpers = __webpack_require__(5992);
;// ./src/pages/GisPatrolMapPage/kmMarkLayer.ts





function kmMarkLayer_createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = kmMarkLayer_unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function kmMarkLayer_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return kmMarkLayer_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? kmMarkLayer_arrayLikeToArray(r, a) : void 0; } }
function kmMarkLayer_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
;

/** Marks (dots + labels) from this zoom; below it only segment outlines. */
var KM_MARK_MIN_ZOOM = 12;
/** Pan / zoom debounce before a viewport call. */
var KM_MARK_DEBOUNCE_MS = 400;
/** Cache grid (degrees). One viewport at zoom 12 ≈ 3×2 tiles. */
var KM_TILE_DEG = 0.1;
/** Too many tiles → viewport too wide, skip the call. */
var KM_TILE_MAX = 48;
var KM_TILE_CACHE_MAX = 600;
/** Same margin as the API scope (+1 km both ends). */
var KM_MARGIN = 1;
function kmMarkKey(m) {
  return "".concat((0,gisDrawHelpers/* canonRouteKey */.WQ)(m.routeCode), "|").concat(m.km);
}
/** Tiles (KM_TILE_DEG grid) covering the viewport. Null when the viewport is too wide. */
function tilesForView(view) {
  var _view = (0,slicedToArray/* default */.A)(view, 4),
    w = _view[0],
    s = _view[1],
    e = _view[2],
    n = _view[3];
  var x0 = Math.floor(w / KM_TILE_DEG);
  var x1 = Math.floor(e / KM_TILE_DEG);
  var y0 = Math.floor(s / KM_TILE_DEG);
  var y1 = Math.floor(n / KM_TILE_DEG);
  if ((x1 - x0 + 1) * (y1 - y0 + 1) > KM_TILE_MAX) return null;
  var out = [];
  for (var x = x0; x <= x1; x += 1) {
    for (var y = y0; y <= y1; y += 1) {
      out.push({
        key: "".concat(x, ":").concat(y),
        bbox: [x * KM_TILE_DEG, y * KM_TILE_DEG, (x + 1) * KM_TILE_DEG, (y + 1) * KM_TILE_DEG]
      });
    }
  }
  return out;
}
function unionBbox(boxes) {
  if (!boxes.length) return null;
  return [Math.min.apply(Math, (0,toConsumableArray/* default */.A)(boxes.map(function (b) {
    return b[0];
  }))), Math.min.apply(Math, (0,toConsumableArray/* default */.A)(boxes.map(function (b) {
    return b[1];
  }))), Math.max.apply(Math, (0,toConsumableArray/* default */.A)(boxes.map(function (b) {
    return b[2];
  }))), Math.max.apply(Math, (0,toConsumableArray/* default */.A)(boxes.map(function (b) {
    return b[3];
  })))];
}
function bboxParam(b) {
  return b.map(function (v) {
    return Number(v.toFixed(5));
  }).join(',');
}
function inBox(m, b) {
  return m.lng >= b[0] && m.lng < b[2] && m.lat >= b[1] && m.lat < b[3];
}

/** Viewport cache: marks per tile. Only complete (not truncated) answers are stored. */
var KmTileCache = /*#__PURE__*/function () {
  function KmTileCache() {
    _classCallCheck(this, KmTileCache);
    (0,defineProperty/* default */.A)(this, "tiles", new Map());
  }
  return _createClass(KmTileCache, [{
    key: "missing",
    value: function missing(tiles) {
      var _this = this;
      return tiles.filter(function (t) {
        return !_this.tiles.has(t.key);
      });
    }
  }, {
    key: "store",
    value: function store(tiles, marks) {
      var _this2 = this;
      if (this.tiles.size + tiles.length > KM_TILE_CACHE_MAX) this.tiles.clear();
      var _iterator = kmMarkLayer_createForOfIteratorHelper(tiles),
        _step;
      try {
        var _loop = function _loop() {
          var t = _step.value;
          _this2.tiles.set(t.key, marks.filter(function (m) {
            return inBox(m, t.bbox);
          }));
        };
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          _loop();
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
  }, {
    key: "marks",
    value: function marks(tiles) {
      var _this3 = this;
      return tiles.flatMap(function (t) {
        var _this3$tiles$get;
        return (_this3$tiles$get = _this3.tiles.get(t.key)) !== null && _this3$tiles$get !== void 0 ? _this3$tiles$get : [];
      });
    }
  }, {
    key: "clear",
    value: function clear() {
      this.tiles.clear();
    }
  }]);
}();
function mergeMarks() {
  var map = new Map();
  for (var _len = arguments.length, lists = new Array(_len), _key = 0; _key < _len; _key++) {
    lists[_key] = arguments[_key];
  }
  for (var _i = 0, _lists = lists; _i < _lists.length; _i++) {
    var list = _lists[_i];
    var _iterator2 = kmMarkLayer_createForOfIteratorHelper(list),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var m = _step2.value;
        map.set(kmMarkKey(m), m);
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
  }
  return (0,toConsumableArray/* default */.A)(map.values());
}
function spanCovers(seg, km) {
  var from = Number(seg.kmFrom) || 0;
  var to = Number(seg.kmTo) || 0;
  if (from <= 0 && to <= 0) return true;
  return km >= Math.min(from, to) - KM_MARGIN && km <= Math.max(from, to) + KM_MARGIN;
}

/** Marks of one segment (same route canon, km in span ±1), sorted by km. */
function marksOfSegment(marks, seg) {
  var canon = (0,gisDrawHelpers/* canonRouteKey */.WQ)(seg.routeCode);
  if (!canon) return [];
  return marks.filter(function (m) {
    return (0,gisDrawHelpers/* canonRouteKey */.WQ)(m.routeCode) === canon && spanCovers(seg, m.km);
  }).sort(function (a, b) {
    return a.km - b.km;
  });
}

/** Bbox of the marks of these segments (person / session focus). */
function bboxOfSegments(marks, segs) {
  var pts = segs.flatMap(function (seg) {
    return marksOfSegment(marks, seg);
  });
  if (!pts.length) return null;
  return [Math.min.apply(Math, (0,toConsumableArray/* default */.A)(pts.map(function (p) {
    return p.lng;
  }))), Math.min.apply(Math, (0,toConsumableArray/* default */.A)(pts.map(function (p) {
    return p.lat;
  }))), Math.max.apply(Math, (0,toConsumableArray/* default */.A)(pts.map(function (p) {
    return p.lng;
  }))), Math.max.apply(Math, (0,toConsumableArray/* default */.A)(pts.map(function (p) {
    return p.lat;
  })))];
}

/** Segment outline: polylines through its marks, split where marks are missing (gap > 2 km). */
function segmentOutlines(marks, seg) {
  var own = marksOfSegment(marks, seg);
  var parts = [];
  var cur = [];
  var prevKm = null;
  var _iterator3 = kmMarkLayer_createForOfIteratorHelper(own),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var m = _step3.value;
      if (prevKm != null && m.km - prevKm > 2) {
        if (cur.length >= 2) parts.push(cur);
        cur = [];
      }
      cur.push([m.lat, m.lng]);
      prevKm = m.km;
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  if (cur.length >= 2) parts.push(cur);
  return parts;
}
function escapeHtml(s) {
  return s.replace(/[&<>"']/g, function (c) {
    return "&#".concat(c.charCodeAt(0), ";");
  });
}
function kmMarkIconHtml(m) {
  return "<span class=\"km-mark__dot\"></span><span class=\"km-mark__label\">".concat(escapeHtml(m.label || "Km ".concat(m.km)), "</span>");
}
function ensureKmMarkStyles() {
  if (typeof document === 'undefined') return;
  var id = 'rmms-km-mark-v1';
  if (document.getElementById(id)) return;
  var el = document.createElement('style');
  el.id = id;
  el.textContent = "\n.leaflet-div-icon.km-mark {\n  background: transparent !important;\n  border: 0 !important;\n  overflow: visible !important;\n  white-space: nowrap;\n  pointer-events: none;\n}\n.km-mark .km-mark__dot {\n  position: absolute;\n  left: 0; top: 0;\n  width: 8px; height: 8px;\n  border-radius: 50%;\n  background: #fff;\n  border: 2px solid #b45309;\n  box-sizing: border-box;\n}\n.km-mark .km-mark__label {\n  position: absolute;\n  left: 10px; top: -4px;\n  font: 600 10px/14px system-ui, sans-serif;\n  color: #78350f;\n  background: rgba(255, 255, 255, 0.85);\n  border-radius: 3px;\n  padding: 0 3px;\n}\n.km-mark.km-mark--approx .km-mark__dot { border-color: #d6a35c; }\n.km-mark.km-mark--approx .km-mark__label { color: #a8875e; font-weight: 500; background: rgba(255, 255, 255, 0.65); }\n";
  document.head.appendChild(el);
}
// EXTERNAL MODULE: ./src/shared/map/GisInspectImageGallery.tsx + 1 modules
var GisInspectImageGallery = __webpack_require__(567);
// EXTERNAL MODULE: ./src/pages/GisDrawLivePage/GisDrawLivePage.module.css
var GisDrawLivePage_module = __webpack_require__(4859);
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./src/pages/GisPatrolMapPage/GisPatrolMapPage.module.css
var GisPatrolMapPage_module = __webpack_require__(8912);
;// ./src/pages/GisPatrolMapPage/GisPatrolMapPage.module.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(GisPatrolMapPage_module/* default */.A, options);




       /* harmony default export */ const GisPatrolMapPage_GisPatrolMapPage_module = (GisPatrolMapPage_module/* default */.A && GisPatrolMapPage_module/* default */.A.locals ? GisPatrolMapPage_module/* default */.A.locals : undefined);

// EXTERNAL MODULE: ./src/shared/map/gisMapStack.css
var gisMapStack = __webpack_require__(8030);
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(4848);
;// ./src/pages/GisPatrolMapPage/GisPatrolMapPage.tsx





function GisPatrolMapPage_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function GisPatrolMapPage_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? GisPatrolMapPage_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : GisPatrolMapPage_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function GisPatrolMapPage_createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = GisPatrolMapPage_unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function GisPatrolMapPage_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return GisPatrolMapPage_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? GisPatrolMapPage_arrayLikeToArray(r, a) : void 0; } }
function GisPatrolMapPage_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
;















var PATROL_TABS = [['tuan-duong', 'Tuần đường'], ['tuan-kiem', 'Tuần kiểm'], ['chi-tiet', 'Chi tiết']];
var COLOR_TD = '#0C84C0';
var COLOR_TK = '#c2410c';
function personLabelOf(s) {
  var _s$userDisplayName;
  return ((_s$userDisplayName = s.userDisplayName) === null || _s$userDisplayName === void 0 ? void 0 : _s$userDisplayName.trim()) || s.userName;
}
function jobTitleOf(s) {
  var _s$jobTitle;
  var t = (_s$jobTitle = s.jobTitle) === null || _s$jobTitle === void 0 ? void 0 : _s$jobTitle.trim();
  if (t) return t;
  return s.patrolType === 'Tuần kiểm' ? 'Cán bộ tuần kiểm' : 'Cán bộ tuần đường';
}
function collectSegments(items) {
  var seen = new Set();
  var out = [];
  var _iterator = GisPatrolMapPage_createForOfIteratorHelper(items),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _s$assignedSegments;
      var s = _step.value;
      var _iterator2 = GisPatrolMapPage_createForOfIteratorHelper((_s$assignedSegments = s.assignedSegments) !== null && _s$assignedSegments !== void 0 ? _s$assignedSegments : []),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var seg = _step2.value;
          var key = "".concat(seg.routeCode, "|").concat(seg.kmFrom, "|").concat(seg.kmTo);
          if (seen.has(key)) continue;
          seen.add(key);
          out.push(seg);
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return out;
}
function personLineColor(userName, patrolType) {
  if (userName.includes('Thị B')) return '#0f766e';
  if (userName.includes('Tuấn')) return '#7c3aed';
  return patrolType === 'Tuần kiểm' ? COLOR_TK : COLOR_TD;
}
function riderIconHtml(color, selected) {
  var size = selected ? 36 : 28;
  return "<div data-rider style=\"width:".concat(size, "px;height:").concat(size, "px;line-height:0\">\n    <svg viewBox=\"0 0 32 32\" width=\"").concat(size, "\" height=\"").concat(size, "\" aria-hidden=\"true\" style=\"display:block\">\n      <circle cx=\"16\" cy=\"16\" r=\"14\" fill=\"").concat(color, "\" opacity=\"").concat(selected ? 0.95 : 0.82, "\" stroke=\"#fff\" stroke-width=\"2\"/>\n      <circle cx=\"16\" cy=\"11\" r=\"4\" fill=\"#fff\"/>\n      <path d=\"M10 22 C12 16 20 16 22 22\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n    </svg>\n  </div>");
}
function riderDivIcon(L, color, selected) {
  var size = selected ? 36 : 28;
  var half = size / 2;
  return L.divIcon({
    className: 'leaflet-div-icon ci-rider-icon',
    html: riderIconHtml(color, selected),
    iconSize: [size, size],
    iconAnchor: [half, half]
  });
}
function ensurePatrolPinStyles() {
  if (typeof document === 'undefined') return;
  var id = 'rmms-patrol-rider-v1';
  var el = document.getElementById(id);
  if (!el) {
    el = document.createElement('style');
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = "\n.leaflet-marker-icon.ci-rider-icon,\n.leaflet-div-icon.ci-rider-icon {\n  background: transparent !important;\n  border: 0 !important;\n  padding: 0 !important;\n  line-height: 0 !important;\n  overflow: visible !important;\n  box-sizing: border-box !important;\n}\n.leaflet-marker-icon.ci-rider-icon [data-rider],\n.leaflet-marker-icon.ci-rider-icon svg {\n  display: block !important;\n  line-height: 0 !important;\n}\n";
}
function pickIndexedPath(paths, raw) {
  var seed = raw[0];
  if (!seed) return null;
  var best = null;
  var bestD = 0.05 * 0.05;
  var _iterator3 = GisPatrolMapPage_createForOfIteratorHelper(paths),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var path = _step3.value;
      if (path.length < 2) continue;
      var p = (0,shared_map/* projectToPath */.Ql)(seed[0], seed[1], path);
      var d = Math.pow(p[0] - seed[0], 2) + Math.pow(p[1] - seed[1], 2);
      if (d < bestD) {
        bestD = d;
        best = path;
      }
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  return best;
}
function snapPatrolTrack(_x, _x2) {
  return _snapPatrolTrack.apply(this, arguments);
}
function _snapPatrolTrack() {
  _snapPatrolTrack = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee6(raw, routeKey) {
    var accept, indexed, fromIdx, hwy, fromHwy, tryLegs, fromAll, fromEnds, _t1;
    return regenerator_default().wrap(function (_context8) {
      while (1) switch (_context8.prev = _context8.next) {
        case 0:
          if (!(raw.length < 2)) {
            _context8.next = 1;
            break;
          }
          return _context8.abrupt("return", {
            path: [],
            dashed: true
          });
        case 1:
          accept = function accept(corridor) {
            if (!corridor || corridor.length < 2 || (0,shared_map/* isSparseGpsChord */.$o)(corridor)) return null;
            var open = (0,shared_map/* longestOpenPath */.oC)(corridor);
            if (open.length < 2 || (0,shared_map/* isSparseGpsChord */.$o)(open)) return null;
            var pinned = raw.map(function (_ref18) {
              var _ref19 = (0,slicedToArray/* default */.A)(_ref18, 2),
                lat = _ref19[0],
                lng = _ref19[1];
              return (0,shared_map/* projectToPath */.Ql)(lat, lng, open);
            });
            var walked = (0,shared_map/* walkPathThroughStops */.HT)(open, pinned);
            if (walked.length >= 2 && !(0,shared_map/* isSparseGpsChord */.$o)(walked)) return walked;
            return open.length > raw.length * 4 ? open : null;
          };
          _context8.next = 2;
          return (0,shared_map/* ensureOsrmLineIndex */.sU)();
        case 2:
          indexed = pickIndexedPath((0,shared_map/* lookupOsrmPathsByRouteKey */.zp)(routeKey), raw);
          fromIdx = accept(indexed);
          if (!fromIdx) {
            _context8.next = 3;
            break;
          }
          return _context8.abrupt("return", {
            path: fromIdx,
            dashed: false
          });
        case 3:
          _context8.prev = 3;
          _context8.next = 4;
          return (0,shared_map/* routeKmChainAlongHighway */.Vt)(raw, routeKey);
        case 4:
          hwy = _context8.sent;
          fromHwy = accept(hwy.path);
          if (!fromHwy) {
            _context8.next = 5;
            break;
          }
          return _context8.abrupt("return", {
            path: fromHwy,
            dashed: false
          });
        case 5:
          _context8.next = 7;
          break;
        case 6:
          _context8.prev = 6;
          _t1 = _context8["catch"](3);
        case 7:
          tryLegs = /*#__PURE__*/function () {
            var _ref20 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee5(pts) {
              var legs, _t0;
              return regenerator_default().wrap(function (_context7) {
                while (1) switch (_context7.prev = _context7.next) {
                  case 0:
                    if (!(pts.length < 2)) {
                      _context7.next = 1;
                      break;
                    }
                    return _context7.abrupt("return", null);
                  case 1:
                    _context7.prev = 1;
                    _context7.next = 2;
                    return (0,shared_map/* routeHighwayLegs */.uq)(pts);
                  case 2:
                    legs = _context7.sent;
                    return _context7.abrupt("return", accept(legs) || (!(0,shared_map/* isSparseGpsChord */.$o)(legs) ? legs : null));
                  case 3:
                    _context7.prev = 3;
                    _t0 = _context7["catch"](1);
                    return _context7.abrupt("return", null);
                  case 4:
                  case "end":
                    return _context7.stop();
                }
              }, _callee5, null, [[1, 3]]);
            }));
            return function tryLegs(_x4) {
              return _ref20.apply(this, arguments);
            };
          }();
          _context8.next = 8;
          return tryLegs(raw);
        case 8:
          fromAll = _context8.sent;
          if (!fromAll) {
            _context8.next = 9;
            break;
          }
          return _context8.abrupt("return", {
            path: fromAll,
            dashed: false
          });
        case 9:
          _context8.next = 10;
          return tryLegs([raw[0], raw[raw.length - 1]]);
        case 10:
          fromEnds = _context8.sent;
          if (!fromEnds) {
            _context8.next = 11;
            break;
          }
          return _context8.abrupt("return", {
            path: fromEnds,
            dashed: false
          });
        case 11:
          return _context8.abrupt("return", {
            path: [],
            dashed: true
          });
        case 12:
        case "end":
          return _context8.stop();
      }
    }, _callee6, null, [[3, 6]]);
  }));
  return _snapPatrolTrack.apply(this, arguments);
}
function formatWhen(iso) {
  var d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('vi-VN', {
    hour12: false
  });
}
function groupPeople(sessions, patrolType) {
  var map = new Map();
  var _iterator4 = GisPatrolMapPage_createForOfIteratorHelper(sessions),
    _step4;
  try {
    for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
      var _map$get;
      var s = _step4.value;
      if (s.patrolType !== patrolType) continue;
      var arr = (_map$get = map.get(s.userName)) !== null && _map$get !== void 0 ? _map$get : [];
      arr.push(s);
      map.set(s.userName, arr);
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  return (0,toConsumableArray/* default */.A)(map.entries()).map(function (_ref) {
    var _items$, _items$2, _ref3, _items$find$status, _items$find, _items$3;
    var _ref2 = (0,slicedToArray/* default */.A)(_ref, 2),
      userName = _ref2[0],
      items = _ref2[1];
    var segs = collectSegments(items);
    return {
      userName: userName,
      userDisplayName: (_items$ = items[0]) === null || _items$ === void 0 ? void 0 : _items$.userDisplayName,
      employeeCode: ((_items$2 = items[0]) === null || _items$2 === void 0 || (_items$2 = _items$2.employeeCode) === null || _items$2 === void 0 ? void 0 : _items$2.trim()) || '',
      jobTitle: jobTitleOf(items[0]),
      patrolType: patrolType,
      sessions: items,
      routes: (0,toConsumableArray/* default */.A)(new Set(items.map(function (i) {
        return i.route;
      }))),
      assignedSegments: segs,
      kmFromTo: formatKmFromTo(segs),
      status: (_ref3 = (_items$find$status = (_items$find = items.find(function (i) {
        return i.status === 'Đang tuần';
      })) === null || _items$find === void 0 ? void 0 : _items$find.status) !== null && _items$find$status !== void 0 ? _items$find$status : (_items$3 = items[0]) === null || _items$3 === void 0 ? void 0 : _items$3.status) !== null && _ref3 !== void 0 ? _ref3 : '',
      coverage: Math.max.apply(Math, [0].concat((0,toConsumableArray/* default */.A)(items.map(function (i) {
        return i.coveragePercent;
      })))),
      orgCode: '',
      orgName: '',
      sourceUnit: ''
    };
  });
}
function rowFromRoster(user, sessions, patrolType) {
  var _user$assignedSegment, _user$employeeCode, _mine$, _user$jobTitle, _ref4, _mine$find$status, _mine$find, _mine$2, _user$orgCode, _user$orgName, _user$orgCode2, _user$sourceUnit;
  var mine = sessions.filter(function (session) {
    return session.userName.localeCompare(user.userName, undefined, {
      sensitivity: 'accent'
    }) === 0 && session.patrolType === patrolType;
  });
  var segs = (_user$assignedSegment = user.assignedSegments) !== null && _user$assignedSegment !== void 0 ? _user$assignedSegment : [];
  var routes = (0,toConsumableArray/* default */.A)(new Set([].concat((0,toConsumableArray/* default */.A)(segs.map(function (seg) {
    return seg.routeCode;
  }).filter(Boolean)), (0,toConsumableArray/* default */.A)(mine.map(function (session) {
    return session.route;
  }).filter(Boolean)))));
  return {
    userName: user.userName,
    userDisplayName: user.userDisplayName,
    employeeCode: ((_user$employeeCode = user.employeeCode) === null || _user$employeeCode === void 0 ? void 0 : _user$employeeCode.trim()) || ((_mine$ = mine[0]) === null || _mine$ === void 0 || (_mine$ = _mine$.employeeCode) === null || _mine$ === void 0 ? void 0 : _mine$.trim()) || '',
    jobTitle: ((_user$jobTitle = user.jobTitle) === null || _user$jobTitle === void 0 ? void 0 : _user$jobTitle.trim()) || (mine[0] ? jobTitleOf(mine[0]) : patrolType === 'Tuần kiểm' ? 'Cán bộ tuần kiểm' : 'Cán bộ tuần đường'),
    patrolType: patrolType,
    sessions: mine,
    routes: routes,
    assignedSegments: segs,
    kmFromTo: formatKmFromTo(segs),
    status: (_ref4 = (_mine$find$status = (_mine$find = mine.find(function (session) {
      return session.status === 'Đang tuần';
    })) === null || _mine$find === void 0 ? void 0 : _mine$find.status) !== null && _mine$find$status !== void 0 ? _mine$find$status : (_mine$2 = mine[0]) === null || _mine$2 === void 0 ? void 0 : _mine$2.status) !== null && _ref4 !== void 0 ? _ref4 : '',
    coverage: mine.length ? Math.max.apply(Math, [0].concat((0,toConsumableArray/* default */.A)(mine.map(function (session) {
      return session.coveragePercent;
    })))) : 0,
    orgCode: ((_user$orgCode = user.orgCode) === null || _user$orgCode === void 0 ? void 0 : _user$orgCode.trim()) || '',
    orgName: ((_user$orgName = user.orgName) === null || _user$orgName === void 0 ? void 0 : _user$orgName.trim()) || ((_user$orgCode2 = user.orgCode) === null || _user$orgCode2 === void 0 ? void 0 : _user$orgCode2.trim()) || '',
    sourceUnit: ((_user$sourceUnit = user.sourceUnit) === null || _user$sourceUnit === void 0 ? void 0 : _user$sourceUnit.trim()) || ''
  };
}
function peopleForTab(roster, sessions, patrolType) {
  var fromSessions = groupPeople(sessions, patrolType);
  var map = new Map();
  var _iterator5 = GisPatrolMapPage_createForOfIteratorHelper(fromSessions),
    _step5;
  try {
    for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
      var row = _step5.value;
      map.set(row.userName.toLowerCase(), row);
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  var _iterator6 = GisPatrolMapPage_createForOfIteratorHelper(roster),
    _step6;
  try {
    var _loop = function _loop() {
        var user = _step6.value;
        var mine = sessions.some(function (session) {
          return session.userName.localeCompare(user.userName, undefined, {
            sensitivity: 'accent'
          }) === 0 && session.patrolType === patrolType;
        });
        if (user.patrolType !== patrolType && !mine) return 0; // continue
        var key = user.userName.toLowerCase();
        var built = rowFromRoster(user, sessions, patrolType);
        var prev = map.get(key);
        if (!prev) {
          map.set(key, built);
          return 0; // continue
        }
        var segs = built.assignedSegments.length ? built.assignedSegments : prev.assignedSegments;
        map.set(key, GisPatrolMapPage_objectSpread(GisPatrolMapPage_objectSpread(GisPatrolMapPage_objectSpread({}, prev), built), {}, {
          sessions: prev.sessions.length ? prev.sessions : built.sessions,
          assignedSegments: segs,
          routes: (0,toConsumableArray/* default */.A)(new Set([].concat((0,toConsumableArray/* default */.A)(built.routes), (0,toConsumableArray/* default */.A)(prev.routes)))),
          kmFromTo: formatKmFromTo(segs) || prev.kmFromTo,
          employeeCode: built.employeeCode || prev.employeeCode,
          jobTitle: built.jobTitle || prev.jobTitle,
          userDisplayName: built.userDisplayName || prev.userDisplayName,
          orgCode: built.orgCode || prev.orgCode,
          orgName: built.orgName || prev.orgName,
          sourceUnit: built.sourceUnit || prev.sourceUnit,
          status: prev.status || built.status,
          coverage: Math.max(prev.coverage, built.coverage)
        }));
      },
      _ret;
    for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
      _ret = _loop();
      if (_ret === 0) continue;
    }
  } catch (err) {
    _iterator6.e(err);
  } finally {
    _iterator6.f();
  }
  return (0,toConsumableArray/* default */.A)(map.values()).sort(function (a, b) {
    return personLabelOf(a).localeCompare(personLabelOf(b), 'vi');
  });
}
function nearestStopIndex(lat, lng, points) {
  var best = 0;
  var bestD = Number.POSITIVE_INFINITY;
  points.forEach(function (p, i) {
    var d = Math.pow(p[0] - lat, 2) + Math.pow(p[1] - lng, 2);
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  });
  return best;
}
function activeSession(row) {
  var _row$sessions$find;
  return (_row$sessions$find = row.sessions.find(function (s) {
    return s.status === 'Đang tuần';
  })) !== null && _row$sessions$find !== void 0 ? _row$sessions$find : row.sessions[0];
}
var GisPatrolMapPage = function GisPatrolMapPage(_ref5) {
  var _activeSegments$;
  var _ref5$planOnly = _ref5.planOnly,
    planOnly = _ref5$planOnly === void 0 ? false : _ref5$planOnly;
  var _useLeaflet = (0,useLeaflet/* useLeaflet */.j)(),
    ready = _useLeaflet.ready,
    leafletError = _useLeaflet.error;
  var mapRef = (0,external_react_.useRef)(null);
  var mapInstanceRef = (0,external_react_.useRef)(null);
  var clipLayerRef = (0,external_react_.useRef)(null);
  var trackLayerRef = (0,external_react_.useRef)(null);
  var assignedLayerRef = (0,external_react_.useRef)(null);
  var kmPostLayerRef = (0,external_react_.useRef)(null);
  var peopleLayerRef = (0,external_react_.useRef)(null);
  var pinLayerRef = (0,external_react_.useRef)(null);
  var kmSegLayerRef = (0,external_react_.useRef)(null);
  var kmMarkLayerRef = (0,external_react_.useRef)(null);
  var kmCacheRef = (0,external_react_.useRef)(new KmTileCache());
  /** Initial fit came from the km-marks bbox: the track effect must not refit an unselected view. */
  var kmFitRef = (0,external_react_.useRef)(false);
  var selectedKeyRef = (0,external_react_.useRef)(null);
  var riderRef = (0,external_react_.useRef)(null);
  var rafRef = (0,external_react_.useRef)(0);
  var myLocationHoldRef = (0,external_react_.useRef)({
    group: null
  });
  var checkInsRef = (0,external_react_.useRef)({});
  var snappedBySessionRef = (0,external_react_.useRef)({});
  var _useState = (0,external_react_.useState)(false),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    viewFull = _useState2[0],
    setViewFull = _useState2[1];
  var _useState3 = (0,external_react_.useState)('default'),
    _useState4 = (0,slicedToArray/* default */.A)(_useState3, 2),
    clipStyle = _useState4[0],
    setClipStyle = _useState4[1];
  var _useState5 = (0,external_react_.useState)(false),
    _useState6 = (0,slicedToArray/* default */.A)(_useState5, 2),
    locating = _useState6[0],
    setLocating = _useState6[1];
  var _useState7 = (0,external_react_.useState)('idle'),
    _useState8 = (0,slicedToArray/* default */.A)(_useState7, 2),
    overlayStatus = _useState8[0],
    setOverlayStatus = _useState8[1];
  var _useGisSideDock = (0,shared_map/* useGisSideDock */.x0)('tuan-duong'),
    sideTab = _useGisSideDock.sideTab,
    setSideTab = _useGisSideDock.setSideTab,
    onTabClick = _useGisSideDock.onTabClick,
    sideBodyOpen = _useGisSideDock.sideBodyOpen,
    toggleBody = _useGisSideDock.toggleBody,
    stacked = _useGisSideDock.stacked;
  var _useState9 = (0,external_react_.useState)([]),
    _useState0 = (0,slicedToArray/* default */.A)(_useState9, 2),
    sessions = _useState0[0],
    setSessions = _useState0[1];
  var _useState1 = (0,external_react_.useState)([]),
    _useState10 = (0,slicedToArray/* default */.A)(_useState1, 2),
    roster = _useState10[0],
    setRoster = _useState10[1];
  var _useState11 = (0,external_react_.useState)({}),
    _useState12 = (0,slicedToArray/* default */.A)(_useState11, 2),
    checkIns = _useState12[0],
    setCheckIns = _useState12[1];
  var _useState13 = (0,external_react_.useState)(''),
    _useState14 = (0,slicedToArray/* default */.A)(_useState13, 2),
    filterOffice = _useState14[0],
    setFilterOffice = _useState14[1];
  var _useState15 = (0,external_react_.useState)(''),
    _useState16 = (0,slicedToArray/* default */.A)(_useState15, 2),
    filterZone = _useState16[0],
    setFilterZone = _useState16[1];
  var _useState17 = (0,external_react_.useState)(''),
    _useState18 = (0,slicedToArray/* default */.A)(_useState17, 2),
    filterUnit = _useState18[0],
    setFilterUnit = _useState18[1];
  var _useState19 = (0,external_react_.useState)(''),
    _useState20 = (0,slicedToArray/* default */.A)(_useState19, 2),
    filterRoute = _useState20[0],
    setFilterRoute = _useState20[1];
  var _useState21 = (0,external_react_.useState)(''),
    _useState22 = (0,slicedToArray/* default */.A)(_useState21, 2),
    filterKm = _useState22[0],
    setFilterKm = _useState22[1];
  var _useState23 = (0,external_react_.useState)(null),
    _useState24 = (0,slicedToArray/* default */.A)(_useState23, 2),
    selectedKey = _useState24[0],
    setSelectedKey = _useState24[1];
  var _useState25 = (0,external_react_.useState)(null),
    _useState26 = (0,slicedToArray/* default */.A)(_useState25, 2),
    selectedSessionId = _useState26[0],
    setSelectedSessionId = _useState26[1];
  var _useState27 = (0,external_react_.useState)(null),
    _useState28 = (0,slicedToArray/* default */.A)(_useState27, 2),
    selectedSegmentKey = _useState28[0],
    setSelectedSegmentKey = _useState28[1];
  var _useState29 = (0,external_react_.useState)({}),
    _useState30 = (0,slicedToArray/* default */.A)(_useState29, 2),
    postsBySeg = _useState30[0],
    setPostsBySeg = _useState30[1];
  var _useState31 = (0,external_react_.useState)('idle'),
    _useState32 = (0,slicedToArray/* default */.A)(_useState31, 2),
    kmListState = _useState32[0],
    setKmListState = _useState32[1];
  var _useState33 = (0,external_react_.useState)(false),
    _useState34 = (0,slicedToArray/* default */.A)(_useState33, 2),
    pinTest = _useState34[0],
    setPinTest = _useState34[1];
  var _useState35 = (0,external_react_.useState)(false),
    _useState36 = (0,slicedToArray/* default */.A)(_useState35, 2),
    pinBusy = _useState36[0],
    setPinBusy = _useState36[1];
  var _useState37 = (0,external_react_.useState)(null),
    _useState38 = (0,slicedToArray/* default */.A)(_useState37, 2),
    pinPreview = _useState38[0],
    setPinPreview = _useState38[1];
  var _useState39 = (0,external_react_.useState)(0),
    _useState40 = (0,slicedToArray/* default */.A)(_useState39, 2),
    mapEpoch = _useState40[0],
    setMapEpoch = _useState40[1];
  var _useState41 = (0,external_react_.useState)(null),
    _useState42 = (0,slicedToArray/* default */.A)(_useState41, 2),
    inspect = _useState42[0],
    setInspect = _useState42[1];
  var _useState43 = (0,external_react_.useState)(true),
    _useState44 = (0,slicedToArray/* default */.A)(_useState43, 2),
    kmOn = _useState44[0],
    setKmOn = _useState44[1];
  var _useState45 = (0,external_react_.useState)(null),
    _useState46 = (0,slicedToArray/* default */.A)(_useState45, 2),
    kmBase = _useState46[0],
    setKmBase = _useState46[1];
  var _useState47 = (0,external_react_.useState)([]),
    _useState48 = (0,slicedToArray/* default */.A)(_useState47, 2),
    kmView = _useState48[0],
    setKmView = _useState48[1];
  var _useState49 = (0,external_react_.useState)(false),
    _useState50 = (0,slicedToArray/* default */.A)(_useState49, 2),
    kmZoomOk = _useState50[0],
    setKmZoomOk = _useState50[1];
  checkInsRef.current = checkIns;
  selectedKeyRef.current = selectedKey;
  var officeOptions = (0,external_react_.useMemo)(function () {
    var m = new Map();
    var _iterator7 = GisPatrolMapPage_createForOfIteratorHelper(sessions),
      _step7;
    try {
      for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
        var _s$vpOrgCode, _s$vpOrgName;
        var s = _step7.value;
        var code = (_s$vpOrgCode = s.vpOrgCode) === null || _s$vpOrgCode === void 0 ? void 0 : _s$vpOrgCode.trim();
        if (!code) continue;
        m.set(code, ((_s$vpOrgName = s.vpOrgName) === null || _s$vpOrgName === void 0 ? void 0 : _s$vpOrgName.trim()) || code);
      }
    } catch (err) {
      _iterator7.e(err);
    } finally {
      _iterator7.f();
    }
    return (0,toConsumableArray/* default */.A)(m.entries()).sort(function (a, b) {
      return a[1].localeCompare(b[1], 'vi');
    });
  }, [sessions]);
  var listType = sideTab === 'tuan-kiem' ? 'Tuần kiểm' : 'Tuần đường';
  var planSessions = (0,external_react_.useMemo)(function () {
    return planOnly ? [] : sessions;
  }, [planOnly, sessions]);
  var tabPeople = (0,external_react_.useMemo)(function () {
    return peopleForTab(roster, planSessions, listType);
  }, [roster, planSessions, listType]);
  var zoneOptions = (0,external_react_.useMemo)(function () {
    var m = new Map();
    var _iterator8 = GisPatrolMapPage_createForOfIteratorHelper(tabPeople),
      _step8;
    try {
      for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
        var row = _step8.value;
        var code = row.orgCode.trim();
        if (!code) continue;
        m.set(code, row.orgName.trim() || code);
      }
    } catch (err) {
      _iterator8.e(err);
    } finally {
      _iterator8.f();
    }
    return (0,toConsumableArray/* default */.A)(m.entries()).sort(function (a, b) {
      return a[1].localeCompare(b[1], 'vi');
    });
  }, [tabPeople]);
  var unitOptions = (0,external_react_.useMemo)(function () {
    var set = new Set();
    var _iterator9 = GisPatrolMapPage_createForOfIteratorHelper(tabPeople),
      _step9;
    try {
      for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
        var row = _step9.value;
        var unit = row.sourceUnit.trim();
        if (unit) set.add(unit);
      }
    } catch (err) {
      _iterator9.e(err);
    } finally {
      _iterator9.f();
    }
    return (0,toConsumableArray/* default */.A)(set).sort(function (a, b) {
      return a.localeCompare(b, 'vi');
    });
  }, [tabPeople]);
  var routeOptions = (0,external_react_.useMemo)(function () {
    var set = new Set();
    var _iterator0 = GisPatrolMapPage_createForOfIteratorHelper(tabPeople),
      _step0;
    try {
      for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
        var row = _step0.value;
        var _iterator10 = GisPatrolMapPage_createForOfIteratorHelper(row.routes),
          _step10;
        try {
          for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
            var route = _step10.value;
            if (route.trim()) set.add(route.trim());
          }
        } catch (err) {
          _iterator10.e(err);
        } finally {
          _iterator10.f();
        }
      }
    } catch (err) {
      _iterator0.e(err);
    } finally {
      _iterator0.f();
    }
    if (!planOnly) {
      var _iterator1 = GisPatrolMapPage_createForOfIteratorHelper(sessions),
        _step1;
      try {
        for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
          var _session$route;
          var session = _step1.value;
          if ((_session$route = session.route) !== null && _session$route !== void 0 && _session$route.trim()) set.add(session.route.trim());
        }
      } catch (err) {
        _iterator1.e(err);
      } finally {
        _iterator1.f();
      }
    }
    return (0,toConsumableArray/* default */.A)(set).sort(function (a, b) {
      return a.localeCompare(b, 'vi');
    });
  }, [tabPeople, sessions, planOnly]);
  var people = (0,external_react_.useMemo)(function () {
    return tabPeople.filter(function (row) {
      if (filterZone && row.orgCode.trim() !== filterZone) return false;
      if (filterUnit && row.sourceUnit.trim() !== filterUnit) return false;
      if (filterOffice) {
        var hit = row.sessions.some(function (session) {
          var _session$vpOrgCode;
          return (((_session$vpOrgCode = session.vpOrgCode) === null || _session$vpOrgCode === void 0 ? void 0 : _session$vpOrgCode.trim()) || '') === filterOffice;
        });
        if (!hit) return false;
      }
      if (filterRoute && !row.routes.includes(filterRoute)) return false;
      if (filterKm === 'yes' && !personHasKmPosts(row.assignedSegments)) return false;
      if (filterKm === 'no' && personHasKmPosts(row.assignedSegments)) return false;
      return true;
    });
  }, [tabPeople, filterZone, filterUnit, filterOffice, filterRoute, filterKm]);
  var selected = (0,external_react_.useMemo)(function () {
    var _all$find;
    var all = [].concat((0,toConsumableArray/* default */.A)(peopleForTab(roster, planSessions, 'Tuần đường')), (0,toConsumableArray/* default */.A)(peopleForTab(roster, planSessions, 'Tuần kiểm')));
    return (_all$find = all.find(function (p) {
      return "".concat(p.patrolType, "|").concat(p.userName) === selectedKey;
    })) !== null && _all$find !== void 0 ? _all$find : null;
  }, [roster, planSessions, selectedKey]);
  var activeSegments = (0,external_react_.useMemo)(function () {
    var _selected$assignedSeg;
    var segs = (_selected$assignedSeg = selected === null || selected === void 0 ? void 0 : selected.assignedSegments) !== null && _selected$assignedSeg !== void 0 ? _selected$assignedSeg : [];
    if (!selectedSegmentKey) return segs;
    var hit = segs.filter(function (seg) {
      return segmentKey(seg) === selectedSegmentKey;
    });
    return hit.length ? hit : segs;
  }, [selected, selectedSegmentKey]);
  var pinRoute = ((_activeSegments$ = activeSegments[0]) === null || _activeSegments$ === void 0 ? void 0 : _activeSegments$.routeCode) || (selected === null || selected === void 0 ? void 0 : selected.routes[0]) || '';
  var kmPosts = (0,external_react_.useMemo)(function () {
    var keys = new Set(activeSegments.map(function (seg) {
      return segmentKey(seg);
    }));
    return Object.entries(postsBySeg).filter(function (_ref6) {
      var _ref7 = (0,slicedToArray/* default */.A)(_ref6, 1),
        key = _ref7[0];
      return keys.has(key);
    }).flatMap(function (_ref8) {
      var _ref9 = (0,slicedToArray/* default */.A)(_ref8, 2),
        posts = _ref9[1];
      return posts;
    }).sort(function (a, b) {
      return a.km - b.km;
    });
  }, [postsBySeg, activeSegments]);
  var locateMe = (0,external_react_.useCallback)(function () {
    var map = mapInstanceRef.current;
    var Lf = window.L;
    if (!map || !Lf) return;
    setLocating(true);
    setOverlayStatus('Đang lấy vị trí…');
    void (0,locateUserOnMap/* locateUserOnMap */.$1)(map, Lf, myLocationHoldRef.current).catch(function (err) {
      setOverlayStatus(err instanceof Error ? err.message : 'Không lấy được vị trí');
    }).finally(function () {
      return setLocating(false);
    });
  }, []);
  var selectPerson = (0,external_react_.useCallback)(function (row) {
    var _ref0, _activeSession$id, _activeSession, _row$sessions$;
    setSelectedKey("".concat(row.patrolType, "|").concat(row.userName));
    setSelectedSessionId((_ref0 = (_activeSession$id = (_activeSession = activeSession(row)) === null || _activeSession === void 0 ? void 0 : _activeSession.id) !== null && _activeSession$id !== void 0 ? _activeSession$id : (_row$sessions$ = row.sessions[0]) === null || _row$sessions$ === void 0 ? void 0 : _row$sessions$.id) !== null && _ref0 !== void 0 ? _ref0 : null);
    var first = row.assignedSegments[0];
    setSelectedSegmentKey(first ? segmentKey(first) : null);
    setSideTab('chi-tiet');
    setInspect(null);
    setPinPreview(null);
  }, [setSideTab]);
  var selectSession = (0,external_react_.useCallback)(function (row, sessionId) {
    setSelectedKey("".concat(row.patrolType, "|").concat(row.userName));
    setSelectedSessionId(sessionId);
    setInspect(null);
  }, []);
  var openInspect = (0,external_react_.useCallback)(function (model) {
    setInspect(model);
  }, []);
  var closeInspect = (0,external_react_.useCallback)(function () {
    setInspect(null);
  }, []);
  (0,external_react_.useEffect)(function () {
    var t = window.setTimeout(function () {
      var host = document.querySelector('[data-gis-map-page]');
      if (host) window.dispatchEvent(new Event('resize'));
    }, 0);
    return function () {
      return window.clearTimeout(t);
    };
  }, [viewFull, sideBodyOpen, stacked]);
  (0,external_react_.useEffect)(function () {
    var timer = window.setTimeout(function () {
      void (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2() {
        var _page$items, imported, page, items, next, _t2;
        return regenerator_default().wrap(function (_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              _context2.prev = 0;
              _context2.next = 1;
              return patrolService.getRoster().catch(function () {
                return [];
              });
            case 1:
              imported = _context2.sent;
              setRoster(imported);
              if (!planOnly) {
                _context2.next = 2;
                break;
              }
              setSessions([]);
              setCheckIns({});
              setOverlayStatus(imported.length ? "".concat(imported.length, " ng\u01B0\u1EDDi trong k\u1EBF ho\u1EA1ch") : 'Chưa có kế hoạch');
              return _context2.abrupt("return");
            case 2:
              _context2.next = 3;
              return patrolService.getList({
                page: 1,
                pageSize: 200
              });
            case 3:
              page = _context2.sent;
              items = (_page$items = page.items) !== null && _page$items !== void 0 ? _page$items : [];
              setSessions(items);
              next = {};
              _context2.next = 4;
              return Promise.all(items.map(/*#__PURE__*/function () {
                var _ref10 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(s) {
                  var _t;
                  return regenerator_default().wrap(function (_context) {
                    while (1) switch (_context.prev = _context.next) {
                      case 0:
                        _context.prev = 0;
                        _context.next = 1;
                        return patrolService.getCheckIns(s.id);
                      case 1:
                        next[s.id] = _context.sent;
                        _context.next = 3;
                        break;
                      case 2:
                        _context.prev = 2;
                        _t = _context["catch"](0);
                        next[s.id] = [];
                      case 3:
                      case "end":
                        return _context.stop();
                    }
                  }, _callee, null, [[0, 2]]);
                }));
                return function (_x3) {
                  return _ref10.apply(this, arguments);
                };
              }()));
            case 4:
              setCheckIns(next);
              setOverlayStatus(items.length ? "".concat(items.length, " phi\xEAn tu\u1EA7n") : 'Chưa có phiên tuần');
              _context2.next = 6;
              break;
            case 5:
              _context2.prev = 5;
              _t2 = _context2["catch"](0);
              setSessions([]);
              setRoster([]);
              setCheckIns({});
              setOverlayStatus(planOnly ? 'Không tải được kế hoạch' : 'Không tải được phiên tuần');
            case 6:
            case "end":
              return _context2.stop();
          }
        }, _callee2, null, [[0, 5]]);
      }))();
    }, 0);
    return function () {
      return window.clearTimeout(timer);
    };
  }, [planOnly]);
  (0,external_react_.useEffect)(function () {
    if (!ready || !mapRef.current) return undefined;
    var L = window.L;
    if (!(L !== null && L !== void 0 && L.map)) return undefined;
    var el = mapRef.current;
    var map = null;
    var timer = window.setTimeout(function () {
      var _map$setMinZoom, _map;
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove();
        } catch (_unused3) {
          /* HMR */
        }
        mapInstanceRef.current = null;
      }
      ;(0,useLeaflet/* resetLeafletContainer */.K)(el);
      try {
        map = L.map(el, (0,shared_map/* vnLeafletMapOptions */.AE)({
          center: [16.05, 108.2],
          zoom: 6
        }));
      } catch (_unused4) {
        ;(0,useLeaflet/* resetLeafletContainer */.K)(el);
        map = L.map(el, (0,shared_map/* vnLeafletMapOptions */.AE)({
          center: [16.05, 108.2],
          zoom: 6
        }));
      }
      try {
        clipLayerRef.current = (0,shared_map/* attachVnClipBasemap */.l9)(map, clipStyle);
      } catch (clipErr) {
        setOverlayStatus(clipErr instanceof Error ? clipErr.message : 'Không gắn nền clip BFF');
        return;
      }
      ;(0,shared_map/* ensureLinePanes */.u_)(map);
      trackLayerRef.current = new L.FeatureGroup().addTo(map);
      assignedLayerRef.current = new L.FeatureGroup().addTo(map);
      kmPostLayerRef.current = new L.FeatureGroup().addTo(map);
      peopleLayerRef.current = new L.FeatureGroup().addTo(map);
      pinLayerRef.current = new L.FeatureGroup().addTo(map);
      kmSegLayerRef.current = new L.FeatureGroup().addTo(map);
      kmMarkLayerRef.current = new L.FeatureGroup().addTo(map);
      mapInstanceRef.current = map;
      (0,shared_map/* fitVnClipMap */.QP)(map);
      (_map$setMinZoom = (_map = map).setMinZoom) === null || _map$setMinZoom === void 0 || _map$setMinZoom.call(_map, shared_map/* VN_CLIP_MIN_ZOOM */.DA);
      setMapEpoch(function (n) {
        return n + 1;
      });
    }, 0);
    return function () {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(rafRef.current);
      try {
        var _map2;
        (_map2 = map) === null || _map2 === void 0 || _map2.remove();
      } catch (_unused5) {
        /* gone */
      }
      mapInstanceRef.current = null;
      clipLayerRef.current = null;
      trackLayerRef.current = null;
      assignedLayerRef.current = null;
      kmPostLayerRef.current = null;
      peopleLayerRef.current = null;
      pinLayerRef.current = null;
      kmSegLayerRef.current = null;
      kmMarkLayerRef.current = null;
      riderRef.current = null;
      myLocationHoldRef.current.group = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- init once when Leaflet ready
  }, [ready]);
  (0,external_react_.useEffect)(function () {
    var map = mapInstanceRef.current;
    var L = window.L;
    var tracks = trackLayerRef.current;
    var assignedLayer = assignedLayerRef.current;
    var kmPostLayer = kmPostLayerRef.current;
    var peopleLayer = peopleLayerRef.current;
    if (!map || !L || !tracks || !assignedLayer || !kmPostLayer || !peopleLayer) return undefined;
    var cancelled = false;
    window.cancelAnimationFrame(rafRef.current);
    tracks.clearLayers();
    assignedLayer.clearLayers();
    kmPostLayer.clearLayers();
    peopleLayer.clearLayers();
    riderRef.current = null;
    ensurePatrolPinStyles();
    var rows = sideTab === 'chi-tiet' && selected ? [selected] : people;
    var timer = window.setTimeout(function () {
      void (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3() {
        var _ref12, _snappedFor$find, _focusPack$ridePath;
        var focusRow, assignedPts, focusSegs, pack, assignPane, _iterator11, _step11, path, _iterator12, _step12, _kmMarker$bindTooltip, post, kmMarker, snappedFor, _iterator13, _step13, row, _iterator14, _step14, _loop2, _ret2, trackPane, _loop3, _i, _snappedFor, focusPack, ridePath, marker, duration, start, endPt, _tick, trackPts, allPts, keepKmFit, lats, lngs, dashedAny, _t4, _t5, _t6, _t7, _t8;
        return regenerator_default().wrap(function (_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              setOverlayStatus('Đang gắn nét tuyến chính…');

              // LAYER-ASSIGNED + LAYER-KMPOST (FIT-01 prefers assigned bounds)
              focusRow = (_ref12 = selected !== null && selected !== void 0 ? selected : selectedKey ? rows.find(function (r) {
                return "".concat(r.patrolType, "|").concat(r.userName) === selectedKey;
              }) : null) !== null && _ref12 !== void 0 ? _ref12 : rows.length === 1 ? rows[0] : null;
              assignedPts = [];
              focusSegs = function (_focusRow$assignedSeg) {
                var segs = (_focusRow$assignedSeg = focusRow === null || focusRow === void 0 ? void 0 : focusRow.assignedSegments) !== null && _focusRow$assignedSeg !== void 0 ? _focusRow$assignedSeg : [];
                if (!selectedSegmentKey) return segs;
                var hit = segs.filter(function (seg) {
                  return segmentKey(seg) === selectedSegmentKey;
                });
                return hit.length ? hit : segs;
              }();
              if (!focusSegs.length) {
                _context5.next = 21;
                break;
              }
              _context5.prev = 1;
              _context5.next = 2;
              return loadAssignedLayerPack(focusSegs, planOnly ? kmPosts : undefined);
            case 2:
              pack = _context5.sent;
              if (!cancelled) {
                _context5.next = 3;
                break;
              }
              return _context5.abrupt("return");
            case 3:
              assignPane = shared_map/* LINE_PANES */.tZ.track.name;
              _iterator11 = GisPatrolMapPage_createForOfIteratorHelper(pack.paths);
              _context5.prev = 4;
              _iterator11.s();
            case 5:
              if ((_step11 = _iterator11.n()).done) {
                _context5.next = 8;
                break;
              }
              path = _step11.value;
              if (!(path.length < 2)) {
                _context5.next = 6;
                break;
              }
              return _context5.abrupt("continue", 7);
            case 6:
              assignedLayer.addLayer(L.polyline(path, {
                color: '#64748b',
                weight: 6,
                opacity: 0.55,
                pane: assignPane,
                lineJoin: 'round',
                lineCap: 'round',
                dashArray: '2 8',
                interactive: false,
                className: 'layer-assigned'
              }));
              assignedPts = assignedPts.concat(path);
            case 7:
              _context5.next = 5;
              break;
            case 8:
              _context5.next = 10;
              break;
            case 9:
              _context5.prev = 9;
              _t4 = _context5["catch"](4);
              _iterator11.e(_t4);
            case 10:
              _context5.prev = 10;
              _iterator11.f();
              return _context5.finish(10);
            case 11:
              _iterator12 = GisPatrolMapPage_createForOfIteratorHelper(pack.kmPosts);
              _context5.prev = 12;
              _iterator12.s();
            case 13:
              if ((_step12 = _iterator12.n()).done) {
                _context5.next = 16;
                break;
              }
              post = _step12.value;
              if (!(!Number.isFinite(post.lat) || !Number.isFinite(post.lng) || post.lat === 0 && post.lng === 0)) {
                _context5.next = 14;
                break;
              }
              return _context5.abrupt("continue", 15);
            case 14:
              kmMarker = L.circleMarker([post.lat, post.lng], {
                radius: 4,
                color: '#334155',
                fillColor: '#f8fafc',
                fillOpacity: 0.95,
                weight: 1.5,
                pane: assignPane,
                interactive: false,
                className: 'layer-kmpost'
              });
              (_kmMarker$bindTooltip = kmMarker.bindTooltip) === null || _kmMarker$bindTooltip === void 0 || _kmMarker$bindTooltip.call(kmMarker, post.label, {
                direction: 'top',
                opacity: 0.85
              });
              kmPostLayer.addLayer(kmMarker);
              assignedPts.push([post.lat, post.lng]);
            case 15:
              _context5.next = 13;
              break;
            case 16:
              _context5.next = 18;
              break;
            case 17:
              _context5.prev = 17;
              _t5 = _context5["catch"](12);
              _iterator12.e(_t5);
            case 18:
              _context5.prev = 18;
              _iterator12.f();
              return _context5.finish(18);
            case 19:
              _context5.next = 21;
              break;
            case 20:
              _context5.prev = 20;
              _t6 = _context5["catch"](1);
            case 21:
              snappedFor = [];
              if (planOnly) {
                _context5.next = 35;
                break;
              }
              _iterator13 = GisPatrolMapPage_createForOfIteratorHelper(rows);
              _context5.prev = 22;
              _iterator13.s();
            case 23:
              if ((_step13 = _iterator13.n()).done) {
                _context5.next = 32;
                break;
              }
              row = _step13.value;
              _iterator14 = GisPatrolMapPage_createForOfIteratorHelper(row.sessions);
              _context5.prev = 24;
              _loop2 = /*#__PURE__*/regenerator_default().mark(function _loop2() {
                var _checkInsRef$current$;
                var sess, checks, stops, raw, cacheKey, packed, corridor, pinLL, lastRide, segs, drawPins, i, seg, track, ridePath, _t3;
                return regenerator_default().wrap(function (_context3) {
                  while (1) switch (_context3.prev = _context3.next) {
                    case 0:
                      sess = _step14.value;
                      checks = (_checkInsRef$current$ = checkInsRef.current[sess.id]) !== null && _checkInsRef$current$ !== void 0 ? _checkInsRef$current$ : [];
                      stops = mergePatrolStops(checks);
                      raw = pathFromStops(stops);
                      cacheKey = "hwy4:".concat(sess.route, ":").concat(sess.id, ":").concat(raw.length, ":").concat(raw.map(function (p) {
                        return "".concat(p[0].toFixed(5), ",").concat(p[1].toFixed(5));
                      }).join(';'));
                      packed = snappedBySessionRef.current[cacheKey];
                      if (packed) {
                        _context3.next = 4;
                        break;
                      }
                      if (!(raw.length >= 2)) {
                        _context3.next = 2;
                        break;
                      }
                      _context3.next = 1;
                      return snapPatrolTrack(raw, sess.route);
                    case 1:
                      _t3 = _context3.sent;
                      _context3.next = 3;
                      break;
                    case 2:
                      _t3 = {
                        path: [],
                        dashed: false
                      };
                    case 3:
                      packed = _t3;
                      snappedBySessionRef.current[cacheKey] = packed;
                    case 4:
                      if (!cancelled) {
                        _context3.next = 5;
                        break;
                      }
                      return _context3.abrupt("return", {
                        v: void 0
                      });
                    case 5:
                      corridor = packed.path.length >= 2 ? packed.path : [];
                      pinLL = stops.map(function (s) {
                        return corridor.length >= 2 ? (0,shared_map/* projectToPath */.Ql)(s.lat, s.lng, corridor) : [s.lat, s.lng];
                      });
                      lastRide = lastCompletedStopIndex(stops);
                      segs = [];
                      drawPins = lastRide >= 0 ? pinLL.slice(0, lastRide + 1) : [];
                      if (corridor.length >= 2 && drawPins.length >= 2) {
                        for (i = 0; i < drawPins.length - 1; i += 1) {
                          seg = (0,shared_map/* walkPathThroughStops */.HT)(corridor, [drawPins[i], drawPins[i + 1]]);
                          if (seg.length >= 2 && !(0,shared_map/* isSparseGpsChord */.$o)(seg)) segs.push(seg);
                        }
                      }
                      track = (0,shared_map/* longestOpenPath */.oC)(segs.length ? (0,shared_map/* concatPathSegments */.Qh)(segs) : []); // Paint và animate cùng một mảng — cấm walk lần hai trên corridor (nhảy đường tránh).
                      ridePath = track.length >= 2 ? track : drawPins.slice(-1);
                      snappedFor.push({
                        row: row,
                        sess: sess,
                        path: track,
                        ridePath: ridePath,
                        stops: stops,
                        pinLL: pinLL,
                        dashed: packed.dashed
                      });
                    case 6:
                    case "end":
                      return _context3.stop();
                  }
                }, _loop2);
              });
              _iterator14.s();
            case 25:
              if ((_step14 = _iterator14.n()).done) {
                _context5.next = 28;
                break;
              }
              return _context5.delegateYield(_loop2(), "t0", 26);
            case 26:
              _ret2 = _context5.t0;
              if (!_ret2) {
                _context5.next = 27;
                break;
              }
              return _context5.abrupt("return", _ret2.v);
            case 27:
              _context5.next = 25;
              break;
            case 28:
              _context5.next = 30;
              break;
            case 29:
              _context5.prev = 29;
              _t7 = _context5["catch"](24);
              _iterator14.e(_t7);
            case 30:
              _context5.prev = 30;
              _iterator14.f();
              return _context5.finish(30);
            case 31:
              _context5.next = 23;
              break;
            case 32:
              _context5.next = 34;
              break;
            case 33:
              _context5.prev = 33;
              _t8 = _context5["catch"](22);
              _iterator13.e(_t8);
            case 34:
              _context5.prev = 34;
              _iterator13.f();
              return _context5.finish(34);
            case 35:
              if (!cancelled) {
                _context5.next = 36;
                break;
              }
              return _context5.abrupt("return");
            case 36:
              trackPane = shared_map/* LINE_PANES */.tZ.track.name;
              _loop3 = /*#__PURE__*/regenerator_default().mark(function _loop3() {
                var _snappedFor$_i, row, sess, path, ridePath, stops, pinLL, dashed, isSel, rowColor, openStopAt, _hit$on, halo, line, hit, lastRide, endPt, _rider$on, startPt, rider, _pinR$on, pinR;
                return regenerator_default().wrap(function (_context4) {
                  while (1) switch (_context4.prev = _context4.next) {
                    case 0:
                      _snappedFor$_i = _snappedFor[_i], row = _snappedFor$_i.row, sess = _snappedFor$_i.sess, path = _snappedFor$_i.path, ridePath = _snappedFor$_i.ridePath, stops = _snappedFor$_i.stops, pinLL = _snappedFor$_i.pinLL, dashed = _snappedFor$_i.dashed;
                      isSel = selectedSessionId ? selectedSessionId === sess.id : selectedKey === "".concat(row.patrolType, "|").concat(row.userName);
                      rowColor = personLineColor(row.userName, row.patrolType);
                      openStopAt = function openStopAt(lat, lng) {
                        var pts = pinLL.length === stops.length ? pinLL : stops.map(function (s) {
                          return [s.lat, s.lng];
                        });
                        if (!pts.length) return;
                        var stop = stops[nearestStopIndex(lat, lng, pts)];
                        if (!stop) return;
                        var kind = (0,shared_map/* checkInKindOf */.tx)(stop);
                        openInspect({
                          personName: personLabelOf(row),
                          employeeCode: row.employeeCode,
                          jobTitle: row.jobTitle,
                          placeName: stop.planPointLabel,
                          route: stop.route || sess.route,
                          chainageLabel: stop.chainageLabel,
                          lat: stop.lat,
                          lng: stop.lng,
                          snapped: !dashed,
                          checkedAt: stop.createdAt,
                          kind: kind,
                          photoLocalIds: stop.photoLocalIds,
                          content: stop.content
                        });
                      };
                      if (path.length >= 2) {
                        halo = L.polyline(path, {
                          color: '#0f172a',
                          weight: isSel ? 8 : 6,
                          opacity: 0.22,
                          pane: trackPane,
                          lineJoin: 'round',
                          lineCap: 'round',
                          smoothFactor: 0,
                          interactive: false
                        });
                        line = L.polyline(path, {
                          color: rowColor,
                          weight: isSel ? 5 : 3.5,
                          opacity: isSel ? 0.95 : 0.7,
                          pane: trackPane,
                          lineJoin: 'round',
                          lineCap: 'round',
                          smoothFactor: 0,
                          dashArray: dashed ? '8 10' : undefined,
                          interactive: false
                        });
                        hit = L.polyline(path, {
                          color: rowColor,
                          weight: 16,
                          opacity: 0,
                          pane: trackPane,
                          lineJoin: 'round',
                          lineCap: 'round',
                          smoothFactor: 0
                        });
                        (_hit$on = hit.on) === null || _hit$on === void 0 || _hit$on.call(hit, 'click', function (ev) {
                          var _ev$latlng, _ev$latlng2;
                          var lat = ev === null || ev === void 0 || (_ev$latlng = ev.latlng) === null || _ev$latlng === void 0 ? void 0 : _ev$latlng.lat;
                          var lng = ev === null || ev === void 0 || (_ev$latlng2 = ev.latlng) === null || _ev$latlng2 === void 0 ? void 0 : _ev$latlng2.lng;
                          if (lat == null || lng == null) return;
                          openStopAt(lat, lng);
                        });
                        tracks.addLayer(halo);
                        tracks.addLayer(line);
                        tracks.addLayer(hit);
                      }
                      stops.forEach(function (stop, i) {
                        var kind = (0,shared_map/* checkInKindOf */.tx)(stop);
                        var latlng = pinLL[i] || [stop.lat, stop.lng];
                        (0,shared_map/* addCheckInMarker */.HB)(L, peopleLayer, {
                          n: i + 1,
                          kind: kind,
                          latlng: latlng,
                          personName: personLabelOf(row),
                          jobTitle: row.jobTitle,
                          placeName: stop.planPointLabel,
                          route: stop.route || sess.route,
                          lat: stop.lat,
                          lng: stop.lng,
                          snapped: !dashed,
                          checkedAt: stop.createdAt,
                          onSelect: function onSelect() {
                            openInspect({
                              personName: personLabelOf(row),
                              employeeCode: row.employeeCode,
                              jobTitle: row.jobTitle,
                              placeName: stop.planPointLabel,
                              route: stop.route || sess.route,
                              chainageLabel: stop.chainageLabel,
                              lat: stop.lat,
                              lng: stop.lng,
                              snapped: !dashed,
                              checkedAt: stop.createdAt,
                              kind: kind,
                              photoLocalIds: stop.photoLocalIds,
                              content: stop.content
                            });
                          }
                        });
                      });
                      lastRide = lastCompletedStopIndex(stops);
                      endPt = ridePath[ridePath.length - 1] || (lastRide >= 0 ? pinLL[lastRide] : undefined) || path[0];
                      if (endPt) {
                        _context4.next = 1;
                        break;
                      }
                      return _context4.abrupt("return", 1);
                    case 1:
                      if (isSel || snappedFor.length === 1 && ridePath.length) {
                        startPt = ridePath[0] || endPt;
                        rider = L.marker(startPt, {
                          icon: riderDivIcon(L, rowColor, true),
                          zIndexOffset: 900,
                          keyboard: false
                        });
                        peopleLayer.addLayer(rider);
                        (_rider$on = rider.on) === null || _rider$on === void 0 || _rider$on.call(rider, 'click', function () {
                          return selectPerson(row);
                        });
                        riderRef.current = rider;
                      } else {
                        pinR = L.marker(endPt, {
                          icon: riderDivIcon(L, rowColor, false),
                          zIndexOffset: 700,
                          keyboard: false
                        });
                        peopleLayer.addLayer(pinR);
                        (_pinR$on = pinR.on) === null || _pinR$on === void 0 || _pinR$on.call(pinR, 'click', function () {
                          return selectPerson(row);
                        });
                      }
                    case 2:
                    case "end":
                      return _context4.stop();
                  }
                }, _loop3);
              });
              _i = 0, _snappedFor = snappedFor;
            case 37:
              if (!(_i < _snappedFor.length)) {
                _context5.next = 40;
                break;
              }
              return _context5.delegateYield(_loop3(), "t1", 38);
            case 38:
              if (!_context5.t1) {
                _context5.next = 39;
                break;
              }
              return _context5.abrupt("continue", 39);
            case 39:
              _i++;
              _context5.next = 37;
              break;
            case 40:
              focusPack = planOnly ? null : selectedSessionId ? (_snappedFor$find = snappedFor.find(function (x) {
                return x.sess.id === selectedSessionId;
              })) !== null && _snappedFor$find !== void 0 ? _snappedFor$find : null : snappedFor.length === 1 ? snappedFor[0] : null;
              ridePath = (_focusPack$ridePath = focusPack === null || focusPack === void 0 ? void 0 : focusPack.ridePath) !== null && _focusPack$ridePath !== void 0 ? _focusPack$ridePath : [];
              marker = riderRef.current;
              if (focusPack && marker && ridePath.length >= 2) {
                duration = animDurationMs(ridePath);
                start = performance.now();
                endPt = ridePath[ridePath.length - 1];
                _tick = function tick(now) {
                  if (cancelled) return;
                  var t = Math.min(1, (now - start) / duration);
                  marker.setLatLng(interpolatePath(ridePath, t));
                  if (t >= 1) {
                    marker.setLatLng(endPt);
                    return;
                  }
                  rafRef.current = window.requestAnimationFrame(_tick);
                };
                rafRef.current = window.requestAnimationFrame(_tick);
              } else if (focusPack && marker && ridePath.length === 1) {
                marker.setLatLng(ridePath[0]);
              }
              trackPts = focusPack && (focusPack.path.length >= 2 || focusPack.pinLL.length) ? focusPack.path.length >= 2 ? focusPack.path : focusPack.pinLL : snappedFor.flatMap(function (x) {
                return x.path.length >= 2 ? x.path : x.pinLL;
              }); // FIT-01: ưu tiên nét giao assigned; fallback track/pins
              allPts = assignedPts.length >= 2 ? assignedPts : trackPts; // KM-FIT: nothing selected and the km-marks bbox already framed the caller's scope.
              keepKmFit = kmFitRef.current && !focusRow && !focusPack;
              if (keepKmFit) {
                setOverlayStatus('Cột Km · phạm vi của bạn');
              } else if (allPts.length >= 2) {
                lats = allPts.map(function (p) {
                  return p[0];
                });
                lngs = allPts.map(function (p) {
                  return p[1];
                });
                map.fitBounds([[Math.min.apply(Math, (0,toConsumableArray/* default */.A)(lats)), Math.min.apply(Math, (0,toConsumableArray/* default */.A)(lngs))], [Math.max.apply(Math, (0,toConsumableArray/* default */.A)(lats)), Math.max.apply(Math, (0,toConsumableArray/* default */.A)(lngs))]], {
                  padding: [40, 40],
                  maxZoom: 14
                });
                dashedAny = snappedFor.some(function (x) {
                  return x.path.length >= 2 && x.dashed;
                });
                setOverlayStatus(dashedAny ? 'OSRM fallback · nét đứt' : assignedPts.length >= 2 ? 'Nét giao · OSRM bake' : 'OSRM · bám tuyến chính');
              } else if (allPts.length === 1) {
                map.setView(allPts[0], 14);
                setOverlayStatus('1 điểm GPS');
              } else if (rows.length) {
                setOverlayStatus('Chưa đủ điểm GPS để vẽ nét');
              }
            case 41:
            case "end":
              return _context5.stop();
          }
        }, _callee3, null, [[1, 20], [4, 9, 10, 11], [12, 17, 18, 19], [22, 33, 34, 35], [24, 29, 30, 31]]);
      }))();
    }, 0);
    return function () {
      cancelled = true;
      window.clearTimeout(timer);
      window.cancelAnimationFrame(rafRef.current);
    };
  }, [people, selected, selectedKey, selectedSessionId, selectedSegmentKey, sideTab, listType, checkIns, selectPerson, openInspect, mapEpoch, planOnly, kmPosts]);
  var kmQueryKey = activeSegments.filter(function (seg) {
    return segmentHasKm(seg);
  }).map(function (seg) {
    return "".concat(seg.routeCode, "|").concat(seg.kmFrom, "|").concat(seg.kmTo);
  }).join(';');
  (0,external_react_.useEffect)(function () {
    var seg = activeSegments.find(function (item) {
      return segmentHasKm(item);
    });
    if (!seg) {
      setPostsBySeg({});
      setKmListState('idle');
      return undefined;
    }
    var key = segmentKey(seg);
    var cancelled = false;
    var timer = window.setTimeout(function () {
      setKmListState('loading');
      void patrolService.getKmPosts(seg.routeCode, Number(seg.kmFrom), Number(seg.kmTo)).then(function (rows) {
        if (cancelled) return;
        setPostsBySeg((0,defineProperty/* default */.A)({}, key, rows.map(function (post) {
          var _post$label;
          return {
            km: post.km,
            lat: post.lat,
            lng: post.lng,
            label: ((_post$label = post.label) === null || _post$label === void 0 ? void 0 : _post$label.trim()) || "Km ".concat(post.km)
          };
        })));
        setKmListState('ready');
      }).catch(function () {
        if (cancelled) return;
        setPostsBySeg({});
        setKmListState('error');
      });
    }, 0);
    return function () {
      cancelled = true;
      window.clearTimeout(timer);
    };
    // kmQueryKey is the stable span identity. activeSegments is a new array whenever the person object is rebuilt.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- keyed by kmQueryKey
  }, [kmQueryKey]);

  // KM-01: open → call without bbox (caller's scope) → fit bbox once when nothing is selected.
  (0,external_react_.useEffect)(function () {
    if (!mapEpoch) return undefined;
    var cancelled = false;
    var timer = window.setTimeout(function () {
      void gisService/* gisService */.f.getKmMarks().then(function (res) {
        if (cancelled) return;
        setKmBase(res);
        var map = mapInstanceRef.current;
        var box = res === null || res === void 0 ? void 0 : res.bbox;
        if (!map || !box || selectedKeyRef.current) return;
        kmFitRef.current = true;
        map.fitBounds([[box[1], box[0]], [box[3], box[2]]], {
          padding: [40, 40],
          maxZoom: 14
        });
      });
    }, 0);
    return function () {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [mapEpoch]);

  // KM-02: pan / zoom → debounced viewport call (zoom ≥ 12), cached per tile.
  (0,external_react_.useEffect)(function () {
    var map = mapInstanceRef.current;
    if (!map || !kmOn) return undefined;
    var cancelled = false;
    var debounce = 0;
    var load = /*#__PURE__*/function () {
      var _ref13 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4() {
        var _map$getZoom, _map$getZoom2, _map$getBounds;
        var zoom, bounds, tiles, cache, missing, box, res, _t9;
        return regenerator_default().wrap(function (_context6) {
          while (1) switch (_context6.prev = _context6.next) {
            case 0:
              zoom = (_map$getZoom = (_map$getZoom2 = map.getZoom) === null || _map$getZoom2 === void 0 ? void 0 : _map$getZoom2.call(map)) !== null && _map$getZoom !== void 0 ? _map$getZoom : 0;
              bounds = (_map$getBounds = map.getBounds) === null || _map$getBounds === void 0 ? void 0 : _map$getBounds.call(map);
              if (!(zoom < KM_MARK_MIN_ZOOM || !bounds)) {
                _context6.next = 1;
                break;
              }
              return _context6.abrupt("return");
            case 1:
              tiles = tilesForView([bounds.getWest(), bounds.getSouth(), bounds.getEast(), bounds.getNorth()]);
              if (tiles) {
                _context6.next = 2;
                break;
              }
              return _context6.abrupt("return");
            case 2:
              cache = kmCacheRef.current;
              missing = cache.missing(tiles);
              if (!missing.length) {
                _context6.next = 8;
                break;
              }
              box = unionBbox(missing.map(function (t) {
                return t.bbox;
              }));
              if (!box) {
                _context6.next = 4;
                break;
              }
              _context6.next = 3;
              return gisService/* gisService */.f.getKmMarks({
                bbox: bboxParam(box)
              });
            case 3:
              _t9 = _context6.sent;
              _context6.next = 5;
              break;
            case 4:
              _t9 = null;
            case 5:
              res = _t9;
              if (!cancelled) {
                _context6.next = 6;
                break;
              }
              return _context6.abrupt("return");
            case 6:
              if (!(res !== null && res !== void 0 && res.truncated)) {
                _context6.next = 7;
                break;
              }
              setKmView(res.marks);
              return _context6.abrupt("return");
            case 7:
              if (res) cache.store(missing, res.marks);
            case 8:
              setKmView(cache.marks(tiles));
            case 9:
            case "end":
              return _context6.stop();
          }
        }, _callee4);
      }));
      return function load() {
        return _ref13.apply(this, arguments);
      };
    }();
    var onMove = function onMove() {
      var _map$getZoom3, _map$getZoom4;
      setKmZoomOk(((_map$getZoom3 = (_map$getZoom4 = map.getZoom) === null || _map$getZoom4 === void 0 ? void 0 : _map$getZoom4.call(map)) !== null && _map$getZoom3 !== void 0 ? _map$getZoom3 : 0) >= KM_MARK_MIN_ZOOM);
      window.clearTimeout(debounce);
      debounce = window.setTimeout(function () {
        void load();
      }, KM_MARK_DEBOUNCE_MS);
    };
    map.on('moveend', onMove);
    var first = window.setTimeout(onMove, 0);
    return function () {
      var _map$off;
      cancelled = true;
      window.clearTimeout(first);
      window.clearTimeout(debounce);
      (_map$off = map.off) === null || _map$off === void 0 || _map$off.call(map, 'moveend', onMove);
    };
  }, [mapEpoch, kmOn]);

  // KM-03: segment outlines (always) + marks (zoom ≥ 12). Approx labels lighter.
  (0,external_react_.useEffect)(function () {
    var L = window.L;
    var segLayer = kmSegLayerRef.current;
    var markLayer = kmMarkLayerRef.current;
    if (!L || !segLayer || !markLayer) return undefined;
    var timer = window.setTimeout(function () {
      var _kmBase$marks, _kmBase$segments;
      segLayer.clearLayers();
      markLayer.clearLayers();
      if (!kmOn) return;
      ensureKmMarkStyles();
      var baseMarks = (_kmBase$marks = kmBase === null || kmBase === void 0 ? void 0 : kmBase.marks) !== null && _kmBase$marks !== void 0 ? _kmBase$marks : [];
      var _iterator15 = GisPatrolMapPage_createForOfIteratorHelper((_kmBase$segments = kmBase === null || kmBase === void 0 ? void 0 : kmBase.segments) !== null && _kmBase$segments !== void 0 ? _kmBase$segments : []),
        _step15;
      try {
        for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
          var seg = _step15.value;
          var _iterator17 = GisPatrolMapPage_createForOfIteratorHelper(segmentOutlines(baseMarks, seg)),
            _step17;
          try {
            for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
              var path = _step17.value;
              segLayer.addLayer(L.polyline(path, {
                color: '#b45309',
                weight: 3,
                opacity: 0.45,
                dashArray: '6 6',
                interactive: false,
                className: 'layer-km-segment'
              }));
            }
          } catch (err) {
            _iterator17.e(err);
          } finally {
            _iterator17.f();
          }
        }
      } catch (err) {
        _iterator15.e(err);
      } finally {
        _iterator15.f();
      }
      if (!kmZoomOk) return;
      var _iterator16 = GisPatrolMapPage_createForOfIteratorHelper(mergeMarks(baseMarks, kmView)),
        _step16;
      try {
        for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
          var m = _step16.value;
          if (!Number.isFinite(m.lat) || !Number.isFinite(m.lng)) continue;
          markLayer.addLayer(L.marker([m.lat, m.lng], {
            icon: L.divIcon({
              className: "leaflet-div-icon km-mark".concat(m.approx ? ' km-mark--approx' : ''),
              html: kmMarkIconHtml(m),
              iconSize: [8, 8],
              iconAnchor: [4, 4]
            }),
            interactive: false,
            keyboard: false,
            zIndexOffset: -200
          }));
        }
      } catch (err) {
        _iterator16.e(err);
      } finally {
        _iterator16.f();
      }
    }, 0);
    return function () {
      return window.clearTimeout(timer);
    };
  }, [kmOn, kmBase, kmView, kmZoomOk, mapEpoch]);

  // KM-04: person / session selected → fit that person's segment (from its km marks).
  var kmFocusKey = activeSegments.map(function (seg) {
    return segmentKey(seg);
  }).join(';');
  (0,external_react_.useEffect)(function () {
    if (!selectedKey || !(kmBase !== null && kmBase !== void 0 && kmBase.marks.length)) return undefined;
    var timer = window.setTimeout(function () {
      var map = mapInstanceRef.current;
      var box = bboxOfSegments(kmBase.marks, activeSegments.map(function (seg) {
        return {
          routeCode: seg.routeCode,
          kmFrom: Number(seg.kmFrom),
          kmTo: Number(seg.kmTo)
        };
      }));
      if (!map || !box) return;
      kmFitRef.current = false;
      map.fitBounds([[box[1], box[0]], [box[3], box[2]]], {
        padding: [40, 40],
        maxZoom: 15
      });
    }, 0);
    return function () {
      return window.clearTimeout(timer);
    };
    // kmFocusKey is the stable identity of activeSegments (a new array every render).
    // eslint-disable-next-line react-hooks/exhaustive-deps -- keyed by kmFocusKey
  }, [selectedKey, selectedSessionId, kmFocusKey, kmBase]);
  var placePin = (0,external_react_.useCallback)(function (lat, lng) {
    var _marker$bindTooltip;
    var map = mapInstanceRef.current;
    var L = window.L;
    var layer = pinLayerRef.current;
    if (!map || !L || !layer) return;
    layer.clearLayers();
    var marker = L.circleMarker([lat, lng], {
      radius: 8,
      color: '#0C84C0',
      fillColor: '#0C84C0',
      fillOpacity: 0.9,
      weight: 2
    });
    (_marker$bindTooltip = marker.bindTooltip) === null || _marker$bindTooltip === void 0 || _marker$bindTooltip.call(marker, 'Ghim thử', {
      direction: 'top'
    });
    layer.addLayer(marker);
    setPinBusy(true);
    setInspect(null);
    var posts = kmPosts;
    var route = pinRoute;
    void gisService/* gisService */.f.getChainage(lat, lng, route || undefined).then(function (hit) {
      var _hit$chainageLabel, _hit$detectedRoadName, _hit$detectedRouteCod, _hit$distanceToRouteM, _hit$gapM;
      var nearest = nearestKmPosts(lat, lng, posts, 5);
      setPinPreview({
        lat: lat,
        lng: lng,
        route: route,
        chainageLabel: (_hit$chainageLabel = hit === null || hit === void 0 ? void 0 : hit.chainageLabel) !== null && _hit$chainageLabel !== void 0 ? _hit$chainageLabel : null,
        roadName: (hit === null || hit === void 0 || (_hit$detectedRoadName = hit.detectedRoadName) === null || _hit$detectedRoadName === void 0 ? void 0 : _hit$detectedRoadName.trim()) || '',
        detectedRoute: (hit === null || hit === void 0 || (_hit$detectedRouteCod = hit.detectedRouteCode) === null || _hit$detectedRouteCod === void 0 ? void 0 : _hit$detectedRouteCod.trim()) || '',
        distanceToRouteM: (_hit$distanceToRouteM = hit === null || hit === void 0 ? void 0 : hit.distanceToRouteM) !== null && _hit$distanceToRouteM !== void 0 ? _hit$distanceToRouteM : route ? null : (_hit$gapM = hit === null || hit === void 0 ? void 0 : hit.gapM) !== null && _hit$gapM !== void 0 ? _hit$gapM : null,
        routeMatch: (hit === null || hit === void 0 ? void 0 : hit.routeMatch) || 'unknown',
        nearestPosts: nearest
      });
      setOverlayStatus((hit === null || hit === void 0 ? void 0 : hit.chainageLabel) || 'Đã ghim · chưa có lý trình');
    }).finally(function () {
      return setPinBusy(false);
    });
  }, [kmPosts, pinRoute]);
  (0,external_react_.useEffect)(function () {
    var map = mapInstanceRef.current;
    if (!map || !pinTest) return undefined;
    var onClick = function onClick(event) {
      var _event$latlng, _event$latlng2;
      var lat = (_event$latlng = event.latlng) === null || _event$latlng === void 0 ? void 0 : _event$latlng.lat;
      var lng = (_event$latlng2 = event.latlng) === null || _event$latlng2 === void 0 ? void 0 : _event$latlng2.lng;
      if (lat == null || lng == null) return;
      placePin(lat, lng);
    };
    map.on('click', onClick);
    setOverlayStatus(pinRoute ? "Ghim th\u1EED tr\xEAn ".concat(pinRoute) : 'Chọn tuyến được phân công rồi bấm bản đồ');
    return function () {
      var _map$off2;
      (_map$off2 = map.off) === null || _map$off2 === void 0 || _map$off2.call(map, 'click', onClick);
    };
  }, [pinTest, pinRoute, placePin, mapEpoch]);
  var history = (0,external_react_.useMemo)(function () {
    if (!selected) return [];
    return selected.sessions.flatMap(function (s) {
      var _checkIns$s$id;
      return mergePatrolStops((_checkIns$s$id = checkIns[s.id]) !== null && _checkIns$s$id !== void 0 ? _checkIns$s$id : []).map(function (stop) {
        return GisPatrolMapPage_objectSpread(GisPatrolMapPage_objectSpread({}, stop), {}, {
          sessionCode: s.code,
          sessionStatus: s.status
        });
      });
    }).sort(function (a, b) {
      return kmSortKey(a.planPointLabel) - kmSortKey(b.planPointLabel);
    });
  }, [selected, checkIns]);
  return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    className: "".concat(GisDrawLivePage_module/* default */.A.page, " ").concat(viewFull ? GisDrawLivePage_module/* default */.A.full : GisDrawLivePage_module/* default */.A.dock),
    "data-testid": "rmms-gis-patrol-map-page",
    "data-feature": "kh-td-tk",
    "data-gis-map-page": true,
    children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: GisDrawLivePage_module/* default */.A.app,
      "data-gis-map-app": true,
      children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("aside", {
        className: "".concat(GisDrawLivePage_module/* default */.A.side, " ").concat(GisDrawLivePage_module/* default */.A.dockOnly),
        "data-gis-map-side": true,
        "data-collapsed": stacked && !sideBodyOpen ? 'true' : 'false',
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)(shared_map/* GisMapSideTabs */.vm, {
          tabs: PATROL_TABS,
          active: sideTab,
          onSelect: onTabClick,
          stacked: stacked,
          bodyOpen: sideBodyOpen,
          onToggleBody: toggleBody,
          tabClassName: GisDrawLivePage_module/* default */.A.sideTabs,
          tabOnClassName: GisDrawLivePage_module/* default */.A.tabOn
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: GisDrawLivePage_module/* default */.A.sideBody,
          "data-gis-map-side-body": true,
          hidden: stacked && !sideBodyOpen,
          children: [(sideTab === 'tuan-duong' || sideTab === 'tuan-kiem') && /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisPatrolMapPage_GisPatrolMapPage_module.filterBar,
              "data-zone": "FILTER-BAR",
              "data-feature": "kh-td-tk",
              children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("label", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.filterField,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  children: "Khu"
                }), /*#__PURE__*/(0,jsx_runtime.jsxs)("select", {
                  "data-testid": "patrol-filter-zone",
                  value: filterZone,
                  onChange: function onChange(e) {
                    return setFilterZone(e.target.value);
                  },
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                    value: "",
                    children: "T\u1EA5t c\u1EA3"
                  }), zoneOptions.map(function (_ref14) {
                    var _ref15 = (0,slicedToArray/* default */.A)(_ref14, 2),
                      code = _ref15[0],
                      label = _ref15[1];
                    return /*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                      value: code,
                      children: label
                    }, code);
                  })]
                })]
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("label", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.filterField,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  children: "Ph\xF2ng"
                }), /*#__PURE__*/(0,jsx_runtime.jsxs)("select", {
                  "data-testid": "patrol-filter-unit",
                  value: filterUnit,
                  onChange: function onChange(e) {
                    return setFilterUnit(e.target.value);
                  },
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                    value: "",
                    children: "T\u1EA5t c\u1EA3"
                  }), unitOptions.map(function (unit) {
                    return /*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                      value: unit,
                      children: unit
                    }, unit);
                  })]
                })]
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("label", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.filterField,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  children: "V\u0103n ph\xF2ng"
                }), /*#__PURE__*/(0,jsx_runtime.jsxs)("select", {
                  "data-testid": "patrol-filter-office",
                  value: filterOffice,
                  onChange: function onChange(e) {
                    return setFilterOffice(e.target.value);
                  },
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                    value: "",
                    children: "T\u1EA5t c\u1EA3"
                  }), officeOptions.map(function (_ref16) {
                    var _ref17 = (0,slicedToArray/* default */.A)(_ref16, 2),
                      code = _ref17[0],
                      label = _ref17[1];
                    return /*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                      value: code,
                      children: label
                    }, code);
                  })]
                })]
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("label", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.filterField,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  children: "C\u1ED9t km"
                }), /*#__PURE__*/(0,jsx_runtime.jsxs)("select", {
                  "data-testid": "patrol-filter-km",
                  value: filterKm,
                  onChange: function onChange(e) {
                    return setFilterKm(e.target.value);
                  },
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                    value: "",
                    children: "T\u1EA5t c\u1EA3"
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                    value: "yes",
                    children: "\u0110\xE3 c\xF3 c\u1ED9t km"
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                    value: "no",
                    children: "Ch\u01B0a c\xF3 c\u1ED9t km"
                  })]
                })]
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("label", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.filterField,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  children: "Tuy\u1EBFn"
                }), /*#__PURE__*/(0,jsx_runtime.jsxs)("select", {
                  "data-testid": "patrol-filter-route",
                  value: filterRoute,
                  onChange: function onChange(e) {
                    return setFilterRoute(e.target.value);
                  },
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                    value: "",
                    children: "T\u1EA5t c\u1EA3"
                  }), routeOptions.map(function (r) {
                    return /*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                      value: r,
                      children: r
                    }, r);
                  })]
                })]
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
              className: GisPatrolMapPage_GisPatrolMapPage_module.personMeta,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.legendDot,
                style: {
                  background: listType === 'Tuần kiểm' ? COLOR_TK : COLOR_TD
                }
              }), people.length, " ng\u01B0\u1EDDi", planOnly ? '' : " \xB7 ".concat(people.reduce(function (n, row) {
                return n + row.sessions.length;
              }, 0), " ca"), " \xB7 ".concat(listType)]
            }), people.length === 0 ? /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
              className: GisPatrolMapPage_GisPatrolMapPage_module.empty,
              children: planOnly ? "Ch\u01B0a c\xF3 k\u1EBF ho\u1EA1ch ".concat(listType.toLowerCase()) : "Ch\u01B0a c\xF3 phi\xEAn ".concat(listType.toLowerCase())
            }) : people.map(function (row) {
              var key = "".concat(row.patrolType, "|").concat(row.userName);
              return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.personGroup,
                children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("button", {
                  type: "button",
                  className: "".concat(GisPatrolMapPage_GisPatrolMapPage_module.personBtn, " ").concat(selectedKey === key ? GisPatrolMapPage_GisPatrolMapPage_module.personOn : ''),
                  "data-testid": "patrol-person-".concat(row.userName),
                  onClick: function onClick() {
                    return selectPerson(row);
                  },
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                    className: GisPatrolMapPage_GisPatrolMapPage_module.personName,
                    children: personLabelOf(row)
                  }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                    className: GisPatrolMapPage_GisPatrolMapPage_module.personMeta,
                    children: [row.employeeCode || '—', " \xB7 ", row.jobTitle, row.orgName ? " \xB7 ".concat(row.orgName) : '', row.sourceUnit ? " \xB7 ".concat(row.sourceUnit) : '']
                  }), row.assignedSegments.length === 0 ? /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                    className: GisPatrolMapPage_GisPatrolMapPage_module.personMeta,
                    children: ["Tuy\u1EBFn: Ch\u01B0a c\xF3 tuy\u1EBFn", /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                      className: "".concat(GisPatrolMapPage_GisPatrolMapPage_module.badge, " ").concat(GisPatrolMapPage_GisPatrolMapPage_module.badgeMiss),
                      children: "Ch\u01B0a c\xF3 c\u1ED9t km"
                    })]
                  }) : row.assignedSegments.map(function (seg) {
                    var _formatSegmentLine;
                    var ready = segmentHasKm(seg) && seg.kmPostReady === true;
                    return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                      className: GisPatrolMapPage_GisPatrolMapPage_module.personMeta,
                      children: ["Tuy\u1EBFn: ", (_formatSegmentLine = formatSegmentLine(seg)) !== null && _formatSegmentLine !== void 0 ? _formatSegmentLine : 'Chưa có tuyến', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                        className: "".concat(GisPatrolMapPage_GisPatrolMapPage_module.badge, " ").concat(ready ? GisPatrolMapPage_GisPatrolMapPage_module.badgeDone : GisPatrolMapPage_GisPatrolMapPage_module.badgeMiss),
                        children: ready ? 'Đã có cột km' : 'Chưa có cột km'
                      })]
                    }, segmentKey(seg));
                  }), planOnly ? null : /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                    className: GisPatrolMapPage_GisPatrolMapPage_module.personMeta,
                    children: [row.sessions.length, " ca"]
                  })]
                }), planOnly ? null : row.sessions.map(function (sess) {
                  return /*#__PURE__*/(0,jsx_runtime.jsxs)("button", {
                    type: "button",
                    className: "".concat(GisPatrolMapPage_GisPatrolMapPage_module.sessionChip, " ").concat(selectedSessionId === sess.id ? GisPatrolMapPage_GisPatrolMapPage_module.personOn : ''),
                    "data-testid": "patrol-session-".concat(sess.id),
                    onClick: function onClick() {
                      return selectSession(row, sess.id);
                    },
                    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                      className: GisPatrolMapPage_GisPatrolMapPage_module.personName,
                      children: sess.code || sess.route
                    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                      className: GisPatrolMapPage_GisPatrolMapPage_module.personMeta,
                      children: [sess.route, " \xB7 ", sess.status, " \xB7 ", sess.checkInCount, " \u0111i\u1EC3m tu\u1EA7n"]
                    }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                      className: "".concat(GisPatrolMapPage_GisPatrolMapPage_module.badge, " ").concat(sess.status === 'Đang tuần' ? GisPatrolMapPage_GisPatrolMapPage_module.badgeRun : GisPatrolMapPage_GisPatrolMapPage_module.badgeDone),
                      children: sess.status
                    })]
                  }, sess.id);
                })]
              }, key);
            })]
          }), sideTab === 'chi-tiet' && (selected ? /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisPatrolMapPage_GisPatrolMapPage_module.detailBlock,
              "data-testid": "patrol-user-detail",
              children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.detailLine,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: GisPatrolMapPage_GisPatrolMapPage_module.detailK,
                  children: "H\u1ECD t\xEAn:"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: GisPatrolMapPage_GisPatrolMapPage_module.detailName,
                  children: personLabelOf(selected)
                })]
              }), selected.assignedSegments.length === 0 ? /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.detailLine,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: GisPatrolMapPage_GisPatrolMapPage_module.detailK,
                  children: "Tuy\u1EBFn:"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  children: "Ch\u01B0a c\xF3 tuy\u1EBFn"
                })]
              }) : selected.assignedSegments.map(function (seg) {
                var _formatSegmentLine2;
                var key = segmentKey(seg);
                return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                  children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                    className: GisPatrolMapPage_GisPatrolMapPage_module.detailLine,
                    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                      className: GisPatrolMapPage_GisPatrolMapPage_module.detailK,
                      children: "Tuy\u1EBFn:"
                    }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                      children: (_formatSegmentLine2 = formatSegmentLine(seg)) !== null && _formatSegmentLine2 !== void 0 ? _formatSegmentLine2 : 'Chưa có tuyến'
                    })]
                  }), segmentHasKm(seg) ? /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                    className: GisPatrolMapPage_GisPatrolMapPage_module.detailLine,
                    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                      className: GisPatrolMapPage_GisPatrolMapPage_module.detailK,
                      children: "C\u1ED9t km:"
                    }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                      className: "".concat(GisPatrolMapPage_GisPatrolMapPage_module.badge, " ").concat(seg.kmPostReady ? GisPatrolMapPage_GisPatrolMapPage_module.badgeDone : GisPatrolMapPage_GisPatrolMapPage_module.badgeMiss),
                      "data-testid": "patrol-km-ready-".concat(seg.routeCode),
                      children: seg.kmPostReady ? 'Đã có cột km' : 'Chưa có cột km'
                    })]
                  }) : null]
                }, key);
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.detailSub,
                children: ["M\xE3 NV: ", selected.employeeCode || '—']
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.detailSub,
                children: ["Ch\u1EE9c v\u1EE5: ", selected.jobTitle]
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.detailSub,
                children: ["Khu: ", selected.orgName || '—']
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.detailSub,
                children: ["Ph\xF2ng: ", selected.sourceUnit || '—']
              }), planOnly ? null : /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
                children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                  className: GisPatrolMapPage_GisPatrolMapPage_module.detailSub,
                  children: [selected.patrolType, " \xB7 \u0111\u1ED9 ph\u1EE7 ", selected.coverage, "%"]
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: "".concat(GisPatrolMapPage_GisPatrolMapPage_module.badge, " ").concat(selected.status === 'Đang tuần' ? GisPatrolMapPage_GisPatrolMapPage_module.badgeRun : GisPatrolMapPage_GisPatrolMapPage_module.badgeDone),
                  children: selected.status
                })]
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisPatrolMapPage_GisPatrolMapPage_module.detailBlock,
              "data-zone": "LAYER-ASSIGNED",
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
                children: "Tuy\u1EBFn \u0111\u01B0\u1EE3c ph\xE2n c\xF4ng"
              }), selected.assignedSegments.length === 0 ? /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.empty,
                children: "Ch\u01B0a c\xF3 tuy\u1EBFn"
              }) : /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.routeList,
                children: selected.assignedSegments.map(function (seg) {
                  var _formatSegmentLine3;
                  var key = segmentKey(seg);
                  return /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
                    type: "button",
                    className: "".concat(GisPatrolMapPage_GisPatrolMapPage_module.sessionChip, " ").concat(selectedSegmentKey === key ? GisPatrolMapPage_GisPatrolMapPage_module.personOn : ''),
                    "data-testid": "patrol-segment-".concat(seg.routeCode),
                    onClick: function onClick() {
                      setSelectedSegmentKey(key);
                      setPinPreview(null);
                    },
                    children: /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
                      children: (_formatSegmentLine3 = formatSegmentLine(seg)) !== null && _formatSegmentLine3 !== void 0 ? _formatSegmentLine3 : 'Chưa có tuyến'
                    })
                  }, key);
                })
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisPatrolMapPage_GisPatrolMapPage_module.detailBlock,
              "data-zone": "LAYER-KMPOST",
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
                children: "C\u1ED9t km"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.detailSub,
                children: kmListState === 'loading' ? 'Đang tải danh sách cột km…' : kmListState === 'error' ? 'Không tải được danh sách cột km' : kmPosts.length ? "".concat(kmPosts.length, " c\u1ED9t km trong \u0111o\u1EA1n") : 'Chưa có cột km trong đoạn đang chọn'
              }), kmPosts.length === 0 ? null : /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.kmList,
                children: kmPosts.map(function (post) {
                  return /*#__PURE__*/(0,jsx_runtime.jsxs)("button", {
                    type: "button",
                    className: GisPatrolMapPage_GisPatrolMapPage_module.sessionChip,
                    "data-testid": "patrol-km-".concat(post.km),
                    onClick: function onClick() {
                      var _map$getZoom5, _map$getZoom6;
                      var map = mapInstanceRef.current;
                      if (!map) return;
                      map.setView([post.lat, post.lng], Math.max((_map$getZoom5 = (_map$getZoom6 = map.getZoom) === null || _map$getZoom6 === void 0 ? void 0 : _map$getZoom6.call(map)) !== null && _map$getZoom5 !== void 0 ? _map$getZoom5 : 14, 14));
                    },
                    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
                      children: post.label
                    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                      className: GisPatrolMapPage_GisPatrolMapPage_module.detailSub,
                      children: ["Km ", post.km, " \xB7 ", post.lat.toFixed(5), ", ", post.lng.toFixed(5)]
                    })]
                  }, "".concat(post.label, "|").concat(post.km, "|").concat(post.lat));
                })
              })]
            }), planOnly ? null : /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisPatrolMapPage_GisPatrolMapPage_module.detailBlock,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
                children: "Danh s\xE1ch ca"
              }), selected.sessions.length === 0 ? /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.empty,
                children: "Ch\u01B0a c\xF3 ca tu\u1EA7n"
              }) : /*#__PURE__*/(0,jsx_runtime.jsx)("ul", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.routeList,
                children: selected.sessions.map(function (s) {
                  return /*#__PURE__*/(0,jsx_runtime.jsxs)("li", {
                    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
                      children: s.route
                    }), s.note ? " \u2014 ".concat(s.note) : '', /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                      className: GisPatrolMapPage_GisPatrolMapPage_module.detailSub,
                      children: [s.code, " \xB7 ", s.status, " \xB7 ", s.checkInCount, " \u0111i\u1EC3m tu\u1EA7n"]
                    })]
                  }, s.id);
                })
              })]
            }), planOnly ? null : /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisPatrolMapPage_GisPatrolMapPage_module.detailBlock,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
                children: "L\u1ECBch s\u1EED ho\u1EA1t \u0111\u1ED9ng"
              }), history.length === 0 ? /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.empty,
                children: "Ch\u01B0a c\xF3 \u0111i\u1EC3m check-in GPS"
              }) : /*#__PURE__*/(0,jsx_runtime.jsx)("ul", {
                className: GisPatrolMapPage_GisPatrolMapPage_module.historyList,
                children: history.map(function (h) {
                  var photoIds = (0,shared_map/* asFileServiceGuids */.yk)(h.photoLocalIds);
                  return /*#__PURE__*/(0,jsx_runtime.jsxs)("li", {
                    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("button", {
                      type: "button",
                      className: GisPatrolMapPage_GisPatrolMapPage_module.historyBtn,
                      "data-testid": "patrol-history-".concat(h.id),
                      onClick: function onClick() {
                        openInspect({
                          personName: personLabelOf(selected),
                          employeeCode: selected.employeeCode,
                          jobTitle: selected.jobTitle,
                          placeName: h.planPointLabel,
                          route: h.route,
                          chainageLabel: h.chainageLabel,
                          lat: h.lat,
                          lng: h.lng,
                          snapped: true,
                          checkedAt: h.createdAt,
                          kind: (0,shared_map/* checkInKindOf */.tx)(h),
                          photoLocalIds: h.photoLocalIds,
                          content: h.content
                        });
                      },
                      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
                        children: h.planPointLabel
                      }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                        className: "".concat(GisPatrolMapPage_GisPatrolMapPage_module.badge, " ").concat((0,shared_map/* checkInKindOf */.tx)(h) === 'skipped' ? GisPatrolMapPage_GisPatrolMapPage_module.badgeSkip : (0,shared_map/* checkInKindOf */.tx)(h) === 'pending' ? GisPatrolMapPage_GisPatrolMapPage_module.badgeWait : GisPatrolMapPage_GisPatrolMapPage_module.badgeOk),
                        children: (0,shared_map/* checkInKindOf */.tx)(h) === 'done' && h.createdAt ? "".concat((0,shared_map/* checkInStatusLabel */.$J)('done'), " \xB7 ").concat(formatWhen(h.createdAt)) : (0,shared_map/* checkInStatusLabel */.$J)((0,shared_map/* checkInKindOf */.tx)(h))
                      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                        className: GisPatrolMapPage_GisPatrolMapPage_module.detailSub,
                        children: [h.route, h.pending ? '' : ' · định vị đạt', photoIds.length ? " \xB7 ".concat(photoIds.length, " \u1EA3nh") : '']
                      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                        className: GisPatrolMapPage_GisPatrolMapPage_module.detailSub,
                        children: ["GPS ", h.lat.toFixed(5), ", ", h.lng.toFixed(5)]
                      })]
                    }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                      className: GisPatrolMapPage_GisPatrolMapPage_module.historyGallery,
                      "data-zone": "GALLERY-PATROL",
                      children: /*#__PURE__*/(0,jsx_runtime.jsx)(GisInspectImageGallery/* GisInspectImageGallery */.d, {
                        fileIds: photoIds,
                        emptyText: "Ch\u01B0a c\xF3 \u1EA3nh"
                      })
                    })]
                  }, h.id);
                })
              })]
            })]
          }) : /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
            className: GisPatrolMapPage_GisPatrolMapPage_module.empty,
            children: planOnly ? 'Chọn người ở tab Tuần đường hoặc Tuần kiểm để xem họ tên, tuyến và cột km.' : 'Chọn người ở tab Tuần đường hoặc Tuần kiểm để xem họ tên, tuyến và lịch sử check-in (parity mobile Chi tiết ca).'
          }))]
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("main", {
        className: GisDrawLivePage_module/* default */.A.main,
        "data-gis-map-main": true,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: "".concat(GisDrawLivePage_module/* default */.A.statusRow, " ").concat(GisDrawLivePage_module/* default */.A.dockOnly),
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
            children: "EPSG:4326"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
            readOnly: true,
            value: overlayStatus,
            "aria-label": "Overlay status"
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: GisDrawLivePage_module/* default */.A.mapShell,
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: GisDrawLivePage_module/* default */.A.mapHost,
            children: [!ready && !leafletError && /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
              className: GisDrawLivePage_module/* default */.A.mapLoading,
              children: "\u0110ang t\u1EA3i Leaflet\u2026"
            }), leafletError && /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
              className: GisDrawLivePage_module/* default */.A.mapError,
              children: leafletError
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
              ref: mapRef,
              className: GisDrawLivePage_module/* default */.A.mapEl,
              role: "application",
              "aria-label": "B\u1EA3n \u0111\u1ED3 Tu\u1EA7n \u0111\u01B0\u1EDDng"
            }), pinPreview ? /*#__PURE__*/(0,jsx_runtime.jsx)("aside", {
              className: GisPatrolMapPage_GisPatrolMapPage_module.inspectFloat,
              "data-testid": "patrol-pin-preview",
              "data-zone": "PIN-PREVIEW",
              "aria-label": "Xem tr\u01B0\u1EDBc ghim",
              children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: "rmms-map-popup rmms-inspect",
                children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                  className: "rmms-map-popup__row",
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                    className: "rmms-map-popup__k",
                    children: "K\u1EBF ho\u1EA1ch:"
                  }), ' ', /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                    className: "rmms-map-popup__v",
                    children: [pinPreview.route || 'Chưa chọn tuyến', formatRouteDistance(pinPreview.distanceToRouteM) ? " \xB7 ".concat(formatRouteDistance(pinPreview.distanceToRouteM)) : '']
                  })]
                }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                  className: "rmms-map-popup__row",
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                    className: "rmms-map-popup__k",
                    children: "L\xFD tr\xECnh:"
                  }), ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                    className: "rmms-map-popup__v",
                    children: pinPreview.chainageLabel || '—'
                  })]
                }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                  className: "rmms-map-popup__row",
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                    className: "rmms-map-popup__k",
                    children: "V\u1ECB tr\xED th\u1EF1c t\u1EBF:"
                  }), ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                    className: "rmms-map-popup__v",
                    children: pinPreview.roadName || 'Tên đường không xác định'
                  })]
                }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                  className: "rmms-map-popup__row",
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                    className: "rmms-map-popup__k",
                    children: "Tuy\u1EBFn nh\u1EADn ra:"
                  }), ' ', /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                    className: "rmms-map-popup__v",
                    children: [pinPreview.detectedRoute || '—', " \xB7 ".concat(routeMatchLabel(pinPreview.routeMatch))]
                  })]
                }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                  className: "rmms-map-popup__row",
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                    className: "rmms-map-popup__k",
                    children: "GPS:"
                  }), ' ', /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                    className: "rmms-map-popup__v",
                    children: [pinPreview.lat.toFixed(6), ", ", pinPreview.lng.toFixed(6)]
                  })]
                }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                  className: "rmms-inspect__zone",
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
                    className: "rmms-inspect__group-title",
                    children: "C\u1ED9t km g\u1EA7n nh\u1EA5t"
                  }), pinPreview.nearestPosts.length === 0 ? /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
                    className: GisPatrolMapPage_GisPatrolMapPage_module.empty,
                    children: "Ch\u01B0a c\xF3 c\u1ED9t km trong \u0111o\u1EA1n \u0111ang ch\u1ECDn"
                  }) : pinPreview.nearestPosts.map(function (post) {
                    return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                      className: "rmms-map-popup__row",
                      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                        className: "rmms-map-popup__v",
                        children: [post.label, " \xB7 ", formatRouteDistance(post.distanceM)]
                      })
                    }, "".concat(post.label, "|").concat(post.km));
                  })]
                }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                  className: "rmms-map-popup__meta",
                  children: ["Xem tr\u01B0\u1EDBc \xB7 kh\xF4ng ghi \u0111i\u1EC3m tu\u1EA7n", /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
                    type: "button",
                    className: "rmms-inspect__close",
                    onClick: function onClick() {
                      var _pinLayerRef$current;
                      setPinPreview(null);
                      (_pinLayerRef$current = pinLayerRef.current) === null || _pinLayerRef$current === void 0 || _pinLayerRef$current.clearLayers();
                    },
                    children: "\u0110\xF3ng"
                  })]
                })]
              })
            }) : null, inspect && !pinPreview ? /*#__PURE__*/(0,jsx_runtime.jsx)(shared_map/* GisPatrolInspectPanel */.EC, {
              model: inspect,
              onClose: closeInspect,
              className: GisPatrolMapPage_GisPatrolMapPage_module.inspectFloat
            }) : null]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: GisDrawLivePage_module/* default */.A.mapBar,
            role: "toolbar",
            "aria-label": "L\u1EDBp n\u1EC1n b\u1EA3n \u0111\u1ED3",
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)(shared_map/* VnClipBasemapChips */.tD, {
              value: clipStyle,
              groupClassName: GisDrawLivePage_module/* default */.A.mapBasemaps,
              activeClassName: GisDrawLivePage_module/* default */.A.isActive,
              onChange: function onChange(id) {
                setClipStyle(id);
                if (clipLayerRef.current) (0,shared_map/* applyClipBasemapStyle */.Vl)(clipLayerRef.current, id);
              }
            }), /*#__PURE__*/(0,jsx_runtime.jsx)(shared_map/* GisTileFetchToggle */.Sl, {
              clipLayerRef: clipLayerRef,
              clipStyle: clipStyle,
              groupClassName: GisDrawLivePage_module/* default */.A.mapBasemaps,
              activeClassName: GisDrawLivePage_module/* default */.A.isActive
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
              type: "button",
              className: "".concat(GisDrawLivePage_module/* default */.A.fitBtn, " ").concat(pinTest ? GisDrawLivePage_module/* default */.A.isActive : ''),
              "data-action": "pin-test",
              "data-testid": "patrol-pin-test",
              title: pinRoute ? "Ghim th\u1EED tr\xEAn ".concat(pinRoute) : 'Chọn người và tuyến trước khi ghim thử',
              "aria-pressed": pinTest,
              disabled: !pinRoute || pinBusy,
              onClick: function onClick() {
                setPinTest(function (on) {
                  if (on) {
                    var _pinLayerRef$current2;
                    setPinPreview(null);
                    (_pinLayerRef$current2 = pinLayerRef.current) === null || _pinLayerRef$current2 === void 0 || _pinLayerRef$current2.clearLayers();
                  }
                  return !on;
                });
              },
              children: pinBusy ? 'Đang ghim…' : pinTest ? 'Tắt ghim thử' : 'Ghim thử'
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
              type: "button",
              className: "".concat(GisDrawLivePage_module/* default */.A.fitBtn, " ").concat(kmOn ? "".concat(GisDrawLivePage_module/* default */.A.isActive, " ").concat(GisPatrolMapPage_GisPatrolMapPage_module.kmOn) : ''),
              "data-action": "km-marks-toggle",
              "data-testid": "patrol-km-marks-toggle",
              title: kmOn ? "T\u1EAFt l\u1EDBp c\u1ED9t Km".concat(kmBase !== null && kmBase !== void 0 && kmBase.truncated ? ' (đã cắt bớt mốc)' : '') : 'Bật lớp cột Km',
              "aria-pressed": kmOn,
              onClick: function onClick() {
                return setKmOn(function (on) {
                  return !on;
                });
              },
              children: "C\u1ED9t Km"
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
              type: "button",
              className: GisDrawLivePage_module/* default */.A.fitBtn,
              "data-action": "locate-me",
              title: locateUserOnMap/* MY_LOCATION_TITLE */.C$,
              "aria-label": locateUserOnMap/* MY_LOCATION_TITLE */.C$,
              "aria-busy": locating,
              disabled: locating,
              onClick: locateMe,
              children: locateUserOnMap/* MY_LOCATION_LABEL */.sM
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
              type: "button",
              className: GisDrawLivePage_module/* default */.A.btnMapView,
              "data-action": "map-view-toggle",
              title: viewFull ? 'Thu về dock (mini)' : 'Phóng full map',
              "aria-label": viewFull ? 'Thu về dock' : 'Phóng full map',
              "aria-pressed": viewFull,
              onClick: function onClick() {
                return setViewFull(function (v) {
                  return !v;
                });
              },
              children: /*#__PURE__*/(0,jsx_runtime.jsx)(shared_map/* MapViewToggleIcon */.nv, {
                expanded: viewFull,
                className: GisDrawLivePage_module/* default */.A.mapViewIco
              })
            })]
          })]
        })]
      })]
    })
  });
};
/* harmony default export */ const GisPatrolMapPage_GisPatrolMapPage = (GisPatrolMapPage);
;// ./src/pages/GisPatrolMapPage/index.ts


/***/ },

/***/ 8912
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.personBtn___qwBNR,
.sessionChip___HKJtF {
  display: block;
  width: 100%;
  text-align: left;
  border: 1px solid #e2e8f0;
  background: #fff;
  border-radius: 8px;
  padding: 8px 10px;
  cursor: pointer;
  color: inherit;
}

.personGroup___sON0W {
  margin-bottom: 10px;
}

.personGroup___sON0W .sessionChip___HKJtF {
  margin-top: 6px;
}

.personBtn___qwBNR {
  margin-bottom: 0;
}

.personBtn___qwBNR:hover,
.sessionChip___HKJtF:hover {
  border-color: #99f6e4;
  background: #f0fdfa;
}

.personOn___fnPfd {
  border-color: #0f766e;
  background: #ccfbf1;
}

.personName___DAHC8 {
  font-weight: 700;
  font-size: 0.82rem;
}

.personMeta___LgwBw,
.detailSub___xLE4P {
  font-size: 0.72rem;
  color: #64748b;
  margin-top: 2px;
}

.filterBar___DxvPQ {
  display: grid;
  gap: 8px;
  margin-bottom: 10px;
}

.filterField___VciEQ {
  display: grid;
  gap: 2px;
  font-size: 0.7rem;
  color: #475569;
}

.filterField___VciEQ select {
  font-size: 0.78rem;
  padding: 4px 6px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  background: #fff;
  color: inherit;
}

.badge___UYQUH {
  display: inline-block;
  margin-top: 4px;
  font-size: 0.65rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 999px;
  background: #e2e8f0;
  color: #334155;
}

.badgeRun___aHX_g {
  background: #dbeafe;
  color: #1d4ed8;
}

.badgeDone___Dprki {
  background: #dcfce7;
  color: #166534;
}

.badgeOk___Xqsc2 {
  background: #dcfce7;
  color: #166534;
}

.badgeWait___SbPXL {
  background: #e2e8f0;
  color: #475569;
}

.badgeSkip___jLoe0 {
  background: #cbd5e1;
  color: #334155;
}

.detailBlock___KstoH {
  margin-bottom: 14px;
}

.detailBlock___KstoH h3 {
  margin: 0 0 6px;
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #64748b;
}

.detailName___j5nC_ {
  font-size: 1.05rem;
  font-weight: 800;
  margin: 0;
}

.detailLine___qXGtX {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: baseline;
  margin-top: 4px;
  font-size: 0.82rem;
}

.detailK___FmMQv {
  font-weight: 700;
  color: #334155;
}

.badgeMiss___mbraq {
  background: #ffedd5;
  color: #c2410c;
}

.routeList___zLAPf,
.historyList___qS0AV {
  margin: 0;
  padding-left: 16px;
}

div.routeList___zLAPf {
  display: grid;
  gap: 6px;
  padding-left: 0;
}

.kmList___K2jbl {
  display: grid;
  gap: 6px;
  max-height: 240px;
  overflow: auto;
}

.historyList___qS0AV li {
  margin-bottom: 8px;
}

.empty___RocUL {
  color: #64748b;
  font-size: 0.8rem;
}

.legendDot___IvDkd {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 6px;
  vertical-align: middle;
}

.historyBtn___dlm_S {
  display: block;
  width: 100%;
  text-align: left;
  border: 0;
  background: transparent;
  padding: 0;
  cursor: pointer;
  color: inherit;
  font: inherit;
}

.historyBtn___dlm_S:hover strong {
  color: #0f766e;
}

.historyGallery___MytDZ {
  margin: 6px 0 10px;
}

.historyGallery___MytDZ .rmms-inspect__gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.historyGallery___MytDZ .rmms-inspect__gallery-item {
  width: 64px;
  height: 64px;
  border-radius: 6px;
  overflow: hidden;
  background: #e2e8f0;
}

.historyGallery___MytDZ .rmms-inspect__gallery-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.historyGallery___MytDZ .rmms-inspect__gallery-skel,
.historyGallery___MytDZ .rmms-inspect__gallery-err,
.historyGallery___MytDZ .rmms-inspect__gallery-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: 0.65rem;
  color: #64748b;
}

.inspectFloat___vuIfK {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 5200;
  width: min(320px, calc(100% - 24px));
  max-height: calc(100% - 24px);
  overflow: auto;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.22);
  border: 1px solid #e2e8f0;
}

.inspectFloat___vuIfK .rmms-map-popup {
  padding: 12px;
}

.inspectFloat___vuIfK .rmms-inspect__zone {
  margin-top: 10px;
}

.inspectFloat___vuIfK .rmms-inspect__group-title {
  display: block;
  font-size: 0.72rem;
  margin-bottom: 6px;
  color: #475569;
}

.inspectFloat___vuIfK .rmms-inspect__gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.inspectFloat___vuIfK .rmms-inspect__gallery-item {
  width: 72px;
  height: 72px;
  border-radius: 6px;
  overflow: hidden;
  background: #e2e8f0;
}

.inspectFloat___vuIfK .rmms-inspect__gallery-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.inspectFloat___vuIfK .rmms-inspect__gallery-skel,
.inspectFloat___vuIfK .rmms-inspect__gallery-err,
.inspectFloat___vuIfK .rmms-inspect__gallery-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 48px;
  font-size: 0.72rem;
  color: #64748b;
}

.inspectFloat___vuIfK .rmms-inspect__close {
  margin-left: 8px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  border-radius: 6px;
  padding: 2px 8px;
  font-size: 0.72rem;
  cursor: pointer;
}

.inspectFloat___vuIfK .rmms-map-popup__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 10px;
  font-size: 0.68rem;
  color: #64748b;
}

.kmOn___DJg4S,
.kmOn___DJg4S:hover {
  background: #fef3c7;
  border-color: #b45309;
  color: #78350f;
}
`, "",{"version":3,"sources":["webpack://./src/pages/GisPatrolMapPage/GisPatrolMapPage.module.css"],"names":[],"mappings":"AAAA;;EAEE,cAAc;EACd,WAAW;EACX,gBAAgB;EAChB,yBAAyB;EACzB,gBAAgB;EAChB,kBAAkB;EAClB,iBAAiB;EACjB,eAAe;EACf,cAAc;AAChB;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,eAAe;AACjB;;AAEA;EACE,gBAAgB;AAClB;;AAEA;;EAEE,qBAAqB;EACrB,mBAAmB;AACrB;;AAEA;EACE,qBAAqB;EACrB,mBAAmB;AACrB;;AAEA;EACE,gBAAgB;EAChB,kBAAkB;AACpB;;AAEA;;EAEE,kBAAkB;EAClB,cAAc;EACd,eAAe;AACjB;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,iBAAiB;EACjB,cAAc;AAChB;;AAEA;EACE,kBAAkB;EAClB,gBAAgB;EAChB,yBAAyB;EACzB,kBAAkB;EAClB,gBAAgB;EAChB,cAAc;AAChB;;AAEA;EACE,qBAAqB;EACrB,eAAe;EACf,kBAAkB;EAClB,gBAAgB;EAChB,gBAAgB;EAChB,oBAAoB;EACpB,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,eAAe;EACf,kBAAkB;EAClB,yBAAyB;EACzB,sBAAsB;EACtB,cAAc;AAChB;;AAEA;EACE,kBAAkB;EAClB,gBAAgB;EAChB,SAAS;AACX;;AAEA;EACE,aAAa;EACb,eAAe;EACf,QAAQ;EACR,qBAAqB;EACrB,eAAe;EACf,kBAAkB;AACpB;;AAEA;EACE,gBAAgB;EAChB,cAAc;AAChB;;AAEA;EACE,mBAAmB;EACnB,cAAc;AAChB;;AAEA;;EAEE,SAAS;EACT,kBAAkB;AACpB;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,eAAe;AACjB;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,iBAAiB;EACjB,cAAc;AAChB;;AAEA;EACE,kBAAkB;AACpB;;AAEA;EACE,cAAc;EACd,iBAAiB;AACnB;;AAEA;EACE,WAAW;EACX,YAAY;EACZ,kBAAkB;EAClB,qBAAqB;EACrB,iBAAiB;EACjB,sBAAsB;AACxB;;AAEA;EACE,cAAc;EACd,WAAW;EACX,gBAAgB;EAChB,SAAS;EACT,uBAAuB;EACvB,UAAU;EACV,eAAe;EACf,cAAc;EACd,aAAa;AACf;;AAEA;EACE,cAAc;AAChB;;AAEA;EACE,kBAAkB;AACpB;;AAEA;EACE,aAAa;EACb,eAAe;EACf,QAAQ;AACV;;AAEA;EACE,WAAW;EACX,YAAY;EACZ,kBAAkB;EAClB,gBAAgB;EAChB,mBAAmB;AACrB;;AAEA;EACE,WAAW;EACX,YAAY;EACZ,iBAAiB;EACjB,cAAc;AAChB;;AAEA;;;EAGE,aAAa;EACb,mBAAmB;EACnB,uBAAuB;EACvB,WAAW;EACX,YAAY;EACZ,kBAAkB;EAClB,cAAc;AAChB;;AAEA;EACE,kBAAkB;EAClB,SAAS;EACT,WAAW;EACX,aAAa;EACb,oCAAoC;EACpC,6BAA6B;EAC7B,cAAc;EACd,gBAAgB;EAChB,mBAAmB;EACnB,8CAA8C;EAC9C,yBAAyB;AAC3B;;AAEA;EACE,aAAa;AACf;;AAEA;EACE,gBAAgB;AAClB;;AAEA;EACE,cAAc;EACd,kBAAkB;EAClB,kBAAkB;EAClB,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,eAAe;EACf,QAAQ;AACV;;AAEA;EACE,WAAW;EACX,YAAY;EACZ,kBAAkB;EAClB,gBAAgB;EAChB,mBAAmB;AACrB;;AAEA;EACE,WAAW;EACX,YAAY;EACZ,iBAAiB;EACjB,cAAc;AAChB;;AAEA;;;EAGE,aAAa;EACb,mBAAmB;EACnB,uBAAuB;EACvB,WAAW;EACX,gBAAgB;EAChB,kBAAkB;EAClB,cAAc;AAChB;;AAEA;EACE,gBAAgB;EAChB,yBAAyB;EACzB,mBAAmB;EACnB,kBAAkB;EAClB,gBAAgB;EAChB,kBAAkB;EAClB,eAAe;AACjB;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,8BAA8B;EAC9B,QAAQ;EACR,gBAAgB;EAChB,kBAAkB;EAClB,cAAc;AAChB;;AAEA;;EAEE,mBAAmB;EACnB,qBAAqB;EACrB,cAAc;AAChB","sourcesContent":[".personBtn,\n.sessionChip {\n  display: block;\n  width: 100%;\n  text-align: left;\n  border: 1px solid #e2e8f0;\n  background: #fff;\n  border-radius: 8px;\n  padding: 8px 10px;\n  cursor: pointer;\n  color: inherit;\n}\n\n.personGroup {\n  margin-bottom: 10px;\n}\n\n.personGroup .sessionChip {\n  margin-top: 6px;\n}\n\n.personBtn {\n  margin-bottom: 0;\n}\n\n.personBtn:hover,\n.sessionChip:hover {\n  border-color: #99f6e4;\n  background: #f0fdfa;\n}\n\n.personOn {\n  border-color: #0f766e;\n  background: #ccfbf1;\n}\n\n.personName {\n  font-weight: 700;\n  font-size: 0.82rem;\n}\n\n.personMeta,\n.detailSub {\n  font-size: 0.72rem;\n  color: #64748b;\n  margin-top: 2px;\n}\n\n.filterBar {\n  display: grid;\n  gap: 8px;\n  margin-bottom: 10px;\n}\n\n.filterField {\n  display: grid;\n  gap: 2px;\n  font-size: 0.7rem;\n  color: #475569;\n}\n\n.filterField select {\n  font-size: 0.78rem;\n  padding: 4px 6px;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  background: #fff;\n  color: inherit;\n}\n\n.badge {\n  display: inline-block;\n  margin-top: 4px;\n  font-size: 0.65rem;\n  font-weight: 700;\n  padding: 2px 6px;\n  border-radius: 999px;\n  background: #e2e8f0;\n  color: #334155;\n}\n\n.badgeRun {\n  background: #dbeafe;\n  color: #1d4ed8;\n}\n\n.badgeDone {\n  background: #dcfce7;\n  color: #166534;\n}\n\n.badgeOk {\n  background: #dcfce7;\n  color: #166534;\n}\n\n.badgeWait {\n  background: #e2e8f0;\n  color: #475569;\n}\n\n.badgeSkip {\n  background: #cbd5e1;\n  color: #334155;\n}\n\n.detailBlock {\n  margin-bottom: 14px;\n}\n\n.detailBlock h3 {\n  margin: 0 0 6px;\n  font-size: 0.72rem;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: #64748b;\n}\n\n.detailName {\n  font-size: 1.05rem;\n  font-weight: 800;\n  margin: 0;\n}\n\n.detailLine {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  align-items: baseline;\n  margin-top: 4px;\n  font-size: 0.82rem;\n}\n\n.detailK {\n  font-weight: 700;\n  color: #334155;\n}\n\n.badgeMiss {\n  background: #ffedd5;\n  color: #c2410c;\n}\n\n.routeList,\n.historyList {\n  margin: 0;\n  padding-left: 16px;\n}\n\ndiv.routeList {\n  display: grid;\n  gap: 6px;\n  padding-left: 0;\n}\n\n.kmList {\n  display: grid;\n  gap: 6px;\n  max-height: 240px;\n  overflow: auto;\n}\n\n.historyList li {\n  margin-bottom: 8px;\n}\n\n.empty {\n  color: #64748b;\n  font-size: 0.8rem;\n}\n\n.legendDot {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  display: inline-block;\n  margin-right: 6px;\n  vertical-align: middle;\n}\n\n.historyBtn {\n  display: block;\n  width: 100%;\n  text-align: left;\n  border: 0;\n  background: transparent;\n  padding: 0;\n  cursor: pointer;\n  color: inherit;\n  font: inherit;\n}\n\n.historyBtn:hover strong {\n  color: #0f766e;\n}\n\n.historyGallery {\n  margin: 6px 0 10px;\n}\n\n.historyGallery :global(.rmms-inspect__gallery) {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n\n.historyGallery :global(.rmms-inspect__gallery-item) {\n  width: 64px;\n  height: 64px;\n  border-radius: 6px;\n  overflow: hidden;\n  background: #e2e8f0;\n}\n\n.historyGallery :global(.rmms-inspect__gallery-img) {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n.historyGallery :global(.rmms-inspect__gallery-skel),\n.historyGallery :global(.rmms-inspect__gallery-err),\n.historyGallery :global(.rmms-inspect__gallery-empty) {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 100%;\n  font-size: 0.65rem;\n  color: #64748b;\n}\n\n.inspectFloat {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  z-index: 5200;\n  width: min(320px, calc(100% - 24px));\n  max-height: calc(100% - 24px);\n  overflow: auto;\n  background: #fff;\n  border-radius: 10px;\n  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.22);\n  border: 1px solid #e2e8f0;\n}\n\n.inspectFloat :global(.rmms-map-popup) {\n  padding: 12px;\n}\n\n.inspectFloat :global(.rmms-inspect__zone) {\n  margin-top: 10px;\n}\n\n.inspectFloat :global(.rmms-inspect__group-title) {\n  display: block;\n  font-size: 0.72rem;\n  margin-bottom: 6px;\n  color: #475569;\n}\n\n.inspectFloat :global(.rmms-inspect__gallery) {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n\n.inspectFloat :global(.rmms-inspect__gallery-item) {\n  width: 72px;\n  height: 72px;\n  border-radius: 6px;\n  overflow: hidden;\n  background: #e2e8f0;\n}\n\n.inspectFloat :global(.rmms-inspect__gallery-img) {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n.inspectFloat :global(.rmms-inspect__gallery-skel),\n.inspectFloat :global(.rmms-inspect__gallery-err),\n.inspectFloat :global(.rmms-inspect__gallery-empty) {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  min-height: 48px;\n  font-size: 0.72rem;\n  color: #64748b;\n}\n\n.inspectFloat :global(.rmms-inspect__close) {\n  margin-left: 8px;\n  border: 1px solid #cbd5e1;\n  background: #f8fafc;\n  border-radius: 6px;\n  padding: 2px 8px;\n  font-size: 0.72rem;\n  cursor: pointer;\n}\n\n.inspectFloat :global(.rmms-map-popup__meta) {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-top: 10px;\n  font-size: 0.68rem;\n  color: #64748b;\n}\n\n.kmOn,\n.kmOn:hover {\n  background: #fef3c7;\n  border-color: #b45309;\n  color: #78350f;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"personBtn": `personBtn___qwBNR`,
	"sessionChip": `sessionChip___HKJtF`,
	"personGroup": `personGroup___sON0W`,
	"personOn": `personOn___fnPfd`,
	"personName": `personName___DAHC8`,
	"personMeta": `personMeta___LgwBw`,
	"detailSub": `detailSub___xLE4P`,
	"filterBar": `filterBar___DxvPQ`,
	"filterField": `filterField___VciEQ`,
	"badge": `badge___UYQUH`,
	"badgeRun": `badgeRun___aHX_g`,
	"badgeDone": `badgeDone___Dprki`,
	"badgeOk": `badgeOk___Xqsc2`,
	"badgeWait": `badgeWait___SbPXL`,
	"badgeSkip": `badgeSkip___jLoe0`,
	"detailBlock": `detailBlock___KstoH`,
	"detailName": `detailName___j5nC_`,
	"detailLine": `detailLine___qXGtX`,
	"detailK": `detailK___FmMQv`,
	"badgeMiss": `badgeMiss___mbraq`,
	"routeList": `routeList___zLAPf`,
	"historyList": `historyList___qS0AV`,
	"kmList": `kmList___K2jbl`,
	"empty": `empty___RocUL`,
	"legendDot": `legendDot___IvDkd`,
	"historyBtn": `historyBtn___dlm_S`,
	"historyGallery": `historyGallery___MytDZ`,
	"inspectFloat": `inspectFloat___vuIfK`,
	"kmOn": `kmOn___DJg4S`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ }

}]);
//# sourceMappingURL=gis-patrol-map-page.776105cc.linm-rmms-gis.js.map