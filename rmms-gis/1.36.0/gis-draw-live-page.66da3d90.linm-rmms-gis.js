"use strict";
(self["webpackChunkrmms_gis"] = self["webpackChunkrmms_gis"] || []).push([[428],{

/***/ 1767
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport */ GisDrawLivePage_GisDrawLivePage)
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js + 3 modules
var toConsumableArray = __webpack_require__(5458);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js + 3 modules
var slicedToArray = __webpack_require__(296);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js
var asyncToGenerator = __webpack_require__(467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/defineProperty.js
var defineProperty = __webpack_require__(4467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/regenerator/index.js
var regenerator = __webpack_require__(4756);
var regenerator_default = /*#__PURE__*/__webpack_require__.n(regenerator);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(4726);
// EXTERNAL MODULE: ./node_modules/react-router/dist/index.js
var dist = __webpack_require__(7767);
// EXTERNAL MODULE: ./node_modules/@linm-soft-org/linm-web-common-components/dist/index.js + 583 modules
var linm_web_common_components_dist = __webpack_require__(8755);
;// ./src/demo/cotKmQl22Seed.ts
/* unused harmony import specifier */ var _toConsumableArray;

/**
 * Seed từ docs/Cot_km20210421185413.xlsx
 * Cục QLĐB IV · QL.22:000 · đoạn Km30+250 : Km46+600 · lớp Cột KM
 */

var COT_KM_META = (/* unused pure expression or super */ null && ({
  sourceFile: 'Cot_km20210421185413.xlsx',
  agency: 'Cục quản lý đường bộ IV',
  roadCode: 'QL.22',
  roadSegment: 'Km30+250 : Km46+600',
  layerCode: 'cot-km',
  materialDefault: 'Bê tông cốt thép'
}));

/** [lat, lng] — tâm đoạn QL.22 theo seed */
var QL22_CENTER = (/* unused pure expression or super */ null && ([11.045, 106.34]));
var COT_KM_ROWS = [{
  stt: 1,
  lyTrinh: 'Km31+0',
  lng: 106.403939,
  lat: 11.017644,
  ten: 'Km31',
  distNextM: 940,
  material: 'Bê tông cốt thép'
}, {
  stt: 2,
  lyTrinh: 'Km32+0',
  lng: 106.396191,
  lat: 11.02127,
  ten: 'Km32',
  distNextM: 1063,
  material: 'Bê tông cốt thép'
}, {
  stt: 3,
  lyTrinh: 'Km33+0',
  lng: 106.387422,
  lat: 11.025299,
  ten: 'Km33',
  distNextM: 982,
  material: 'Bê tông cốt thép'
}, {
  stt: 4,
  lyTrinh: 'Km34+0',
  lng: 106.378795,
  lat: 11.027502,
  ten: 'Km34',
  distNextM: 1008,
  material: 'Bê tông cốt thép'
}, {
  stt: 5,
  lyTrinh: 'Km35+0',
  lng: 106.370165,
  lat: 11.030567,
  ten: 'Km35',
  distNextM: 982,
  material: 'Bê tông cốt thép'
}, {
  stt: 6,
  lyTrinh: 'Km36+0',
  lng: 106.362535,
  lat: 11.03503,
  ten: 'Km36',
  distNextM: 1101,
  material: 'Bê tông cốt thép'
}, {
  stt: 7,
  lyTrinh: 'Km37+0',
  lng: 106.356351,
  lat: 11.042959,
  ten: 'Km37',
  distNextM: 1051,
  material: 'Bê tông cốt thép'
}, {
  stt: 8,
  lyTrinh: 'Km38+0',
  lng: 106.349981,
  lat: 11.048618,
  ten: 'Km38',
  distNextM: 1338,
  material: 'Bê tông cốt thép'
}, {
  stt: 9,
  lyTrinh: 'Km39+0',
  lng: 106.20363,
  lat: 11.02798,
  ten: 'Km39',
  distNextM: 997,
  material: 'Bê tông cốt thép'
}, {
  stt: 10,
  lyTrinh: 'Km40+0',
  lng: 106.20363,
  lat: 11.03161,
  ten: 'Km40',
  distNextM: 985,
  material: 'Bê tông cốt thép'
}, {
  stt: 11,
  lyTrinh: 'Km41+0',
  lng: 106.325329,
  lat: 11.058083,
  ten: 'Km41',
  distNextM: 991,
  material: 'Bê tông cốt thép'
}, {
  stt: 12,
  lyTrinh: 'Km42+0',
  lng: 106.316665,
  lat: 11.061194,
  ten: 'Km42',
  distNextM: 994,
  material: 'Bê tông cốt thép'
}, {
  stt: 13,
  lyTrinh: 'Km43+0',
  lng: 106.308082,
  lat: 11.064436,
  ten: 'Km43',
  distNextM: 989,
  material: 'Bê tông cốt thép'
}, {
  stt: 14,
  lyTrinh: 'Km44+0',
  lng: 106.299544,
  lat: 11.067528,
  ten: 'Km44',
  distNextM: 1012,
  material: 'Bê tông cốt thép'
}, {
  stt: 15,
  lyTrinh: 'Km45+0',
  lng: 106.290838,
  lat: 11.070706,
  ten: 'Km45',
  distNextM: 995,
  material: 'Bê tông cốt thép'
}, {
  stt: 16,
  lyTrinh: 'Km46+0',
  lng: 106.282282,
  lat: 11.073803,
  ten: 'Km46',
  distNextM: 968,
  material: 'Bê tông cốt thép'
}];
function buildCotKmSeedItems() {
  var at = '2021-04-21T18:54:13+07:00';
  var points = COT_KM_ROWS.map(function (r) {
    return {
      id: "seed-cot-km-".concat(r.stt),
      code: "CKM-QL22-".concat(String(r.stt).padStart(3, '0')),
      name: "C\u1ED9t ".concat(r.ten),
      layerCode: 'cot-km',
      geometry: {
        type: 'Point',
        coordinates: [r.lng, r.lat]
      },
      props: {
        lyTrinh: r.lyTrinh,
        tenCotKm: r.ten,
        khoangCachToiCotTiepTheoM: r.distNextM,
        loaiVatLieu: r.material,
        roadCode: COT_KM_META.roadCode,
        agency: COT_KM_META.agency,
        source: COT_KM_META.sourceFile
      },
      at: at,
      seeded: true
    };
  });
  var lineCoords = COT_KM_ROWS.map(function (r) {
    return [r.lng, r.lat];
  });
  var line = {
    id: 'seed-tuyen-ql22-000',
    code: 'TD-QL22-000',
    name: "QL.22 \xB7 ".concat(COT_KM_META.roadSegment),
    layerCode: 'tuyen-duong',
    geometry: {
      type: 'LineString',
      coordinates: lineCoords
    },
    props: {
      roadCode: COT_KM_META.roadCode,
      segment: COT_KM_META.roadSegment,
      agency: COT_KM_META.agency,
      source: COT_KM_META.sourceFile
    },
    at: at,
    seeded: true
  };
  var signs = [{
    base: COT_KM_ROWS[0],
    code: 'BB-QL22-001',
    name: 'Biển báo tốc độ · gần Km31'
  }, {
    base: COT_KM_ROWS[4],
    code: 'BB-QL22-002',
    name: 'Biển báo giao cắt · gần Km35'
  }, {
    base: COT_KM_ROWS[11],
    code: 'BB-QL22-003',
    name: 'Biển báo nguy hiểm · gần Km42'
  }].map(function (s, i) {
    return {
      id: "seed-bien-bao-".concat(i + 1),
      code: s.code,
      name: s.name,
      layerCode: 'bien-bao',
      geometry: {
        type: 'Point',
        coordinates: [s.base.lng + 0.00035, s.base.lat + 0.00025]
      },
      props: {
        nearKm: s.base.ten,
        roadCode: COT_KM_META.roadCode,
        source: 'demo-offset'
      },
      at: at,
      seeded: true
    };
  });
  return [line].concat(_toConsumableArray(points), _toConsumableArray(signs));
}
function cotKmBoundsLatLng() {
  var lats = COT_KM_ROWS.map(function (r) {
    return r.lat;
  });
  var lngs = COT_KM_ROWS.map(function (r) {
    return r.lng;
  });
  return [[Math.min.apply(Math, (0,toConsumableArray/* default */.A)(lats)), Math.min.apply(Math, (0,toConsumableArray/* default */.A)(lngs))], [Math.max.apply(Math, (0,toConsumableArray/* default */.A)(lats)), Math.max.apply(Math, (0,toConsumableArray/* default */.A)(lngs))]];
}
;// ./src/demo/gisLiveStore.ts
/* unused harmony import specifier */ var _defineProperty;
/* unused harmony import specifier */ var gisLiveStore_buildCotKmSeedItems;

function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;


/** Fit toàn quốc khi overlay gov-vn (không kẹp QL.22). */
var VN_CENTER = [16.15, 106.2];
var VN_ZOOM = 6;
var LAYERS = (/* unused pure expression or super */ null && ([{
  code: 'tuyen-duong',
  name: 'Tuyến đường',
  geom: 'LineString'
}, {
  code: 'cot-km',
  name: 'Cột km',
  geom: 'Point'
}, {
  code: 'bien-bao',
  name: 'Biển báo',
  geom: 'Point'
}, {
  code: 'cau',
  name: 'Cầu',
  geom: 'Polygon'
}, {
  code: 'ham',
  name: 'Hầm',
  geom: 'Point'
}, {
  code: 'ho-lan',
  name: 'Hộ lan',
  geom: 'LineString'
}, {
  code: 'cong',
  name: 'Cống',
  geom: 'Point'
}, {
  code: 'ta-luy',
  name: 'Ta luy / tường chắn',
  geom: 'Polygon'
}, {
  code: 'mat-duong',
  name: 'Đoạn mặt đường',
  geom: 'LineString'
}]));
var STORAGE_ITEMS = 'rmms-gis-live';
var STORAGE_FC = 'rmms-gis-live-fc';
function layerLabel(code) {
  var layer = LAYERS.find(function (x) {
    return x.code === code;
  });
  return layer ? "".concat(layer.name, " (").concat(layer.code, ")") : code;
}
function loadSaved() {
  try {
    var raw = localStorage.getItem(STORAGE_ITEMS);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch (_unused) {
    /* ignore */
  }
  return [];
}
function persistSaved(items) {
  localStorage.setItem(STORAGE_ITEMS, JSON.stringify(items));
  localStorage.setItem(STORAGE_FC, JSON.stringify({
    type: 'FeatureCollection',
    features: items.map(function (s) {
      return {
        type: 'Feature',
        properties: _objectSpread({
          code: s.code,
          name: s.name,
          layerCode: s.layerCode
        }, s.props || {}),
        geometry: s.geometry
      };
    })
  }));
}
function loadFeatureCollection() {
  try {
    var raw = localStorage.getItem(STORAGE_FC);
    return raw ? JSON.parse(raw) : null;
  } catch (_unused2) {
    return null;
  }
}
function clearSaved() {
  localStorage.removeItem(STORAGE_ITEMS);
  localStorage.removeItem(STORAGE_FC);
}
function resetToCotKmSeed() {
  clearSaved();
  var seed = gisLiveStore_buildCotKmSeedItems();
  persistSaved(seed);
  return seed;
}
// EXTERNAL MODULE: ./src/demo/useLeaflet.ts + 2 modules
var useLeaflet = __webpack_require__(8522);
// EXTERNAL MODULE: ./src/services/api.ts
var api = __webpack_require__(8724);
;// ./src/services/gis/roadRouteLookup.ts



function searchRoadRoutes(_x) {
  return _searchRoadRoutes.apply(this, arguments);
}
/** Lookup Mã + Tên — cùng danh mục tuyến (`/integration/road-routes/search`). */
function _searchRoadRoutes() {
  _searchRoadRoutes = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3(params) {
    var _params$page, _params$pageSize, _unwrap;
    var qs, res;
    return regenerator_default().wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          qs = new URLSearchParams();
          if (params.search) qs.set('search', params.search);
          qs.set('rootsOnly', 'true');
          qs.set('page', String((_params$page = params.page) !== null && _params$page !== void 0 ? _params$page : 1));
          qs.set('pageSize', String((_params$pageSize = params.pageSize) !== null && _params$pageSize !== void 0 ? _params$pageSize : 50));
          _context3.next = 1;
          return api/* apiClient */.u.get("/integration/road-routes/search?".concat(qs));
        case 1:
          res = _context3.sent;
          return _context3.abrupt("return", (_unwrap = (0,api/* unwrap */.o)(res)) !== null && _unwrap !== void 0 ? _unwrap : []);
        case 2:
        case "end":
          return _context3.stop();
      }
    }, _callee3);
  }));
  return _searchRoadRoutes.apply(this, arguments);
}
var GIS_ROUTE_LOOKUP_CONFIG = {
  pageSize: 50,
  api: {
    getItemKey: function getItemKey(item) {
      return item.code;
    },
    search: function () {
      var _search2 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(_ref) {
        var _search, page, pageSize, items;
        return regenerator_default().wrap(function (_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _search = _ref.search, page = _ref.page, pageSize = _ref.pageSize;
              _context.next = 1;
              return searchRoadRoutes({
                search: _search,
                page: page,
                pageSize: pageSize
              });
            case 1:
              items = _context.sent;
              return _context.abrupt("return", {
                items: items,
                page: page,
                totalPages: items.length < pageSize ? page : page + 1
              });
            case 2:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      function search(_x2) {
        return _search2.apply(this, arguments);
      }
      return search;
    }(),
    getDetail: function () {
      var _getDetail = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2(code) {
        var _items$find;
        var needle, items, _t;
        return regenerator_default().wrap(function (_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              needle = code.trim().toUpperCase();
              if (!needle) {
                _context2.next = 2;
                break;
              }
              _context2.next = 1;
              return searchRoadRoutes({
                search: code,
                page: 1,
                pageSize: 50
              });
            case 1:
              _t = _context2.sent;
              _context2.next = 3;
              break;
            case 2:
              _t = [];
            case 3:
              items = _t;
              return _context2.abrupt("return", (_items$find = items.find(function (x) {
                var _x$code;
                return ((_x$code = x.code) !== null && _x$code !== void 0 ? _x$code : '').toUpperCase() === needle;
              })) !== null && _items$find !== void 0 ? _items$find : {
                code: code,
                name: code
              });
            case 4:
            case "end":
              return _context2.stop();
          }
        }, _callee2);
      }));
      function getDetail(_x3) {
        return _getDetail.apply(this, arguments);
      }
      return getDetail;
    }()
  },
  display: {
    getPrimaryDisplay: function getPrimaryDisplay(item) {
      return item.code;
    },
    getSecondaryDisplay: function getSecondaryDisplay(item) {
      return item.name || item.code;
    },
    getSingleDisplay: function getSingleDisplay(item) {
      return item.code;
    }
  },
  dropdownPortal: true,
  dropdownMatch: 'row',
  dropdownMinWidth: '22rem',
  dropdownMaxWidth: 'min(28rem, calc(100vw - 24px))',
  columns: [{
    key: 'code',
    variant: 'badge',
    width: '8rem',
    render: function render(item) {
      return item.code;
    }
  }, {
    key: 'name',
    variant: 'primary',
    render: function render(item) {
      return item.name || '—';
    }
  }],
  header: {
    columns: [{
      key: 'code',
      label: 'Mã'
    }, {
      key: 'name',
      label: 'Tên'
    }]
  }
};
// EXTERNAL MODULE: ./src/services/gis/gisService.ts + 1 modules
var gisService = __webpack_require__(3422);
// EXTERNAL MODULE: ./src/config/gisMapRuntime.ts
var gisMapRuntime = __webpack_require__(8857);
// EXTERNAL MODULE: ./src/shared/map/index.ts + 16 modules
var shared_map = __webpack_require__(645);
// EXTERNAL MODULE: ./src/shared/map/locateUserOnMap.ts
var locateUserOnMap = __webpack_require__(5126);
// EXTERNAL MODULE: ./src/pages/GisDrawGoogleDemoPage/gisDrawHelpers.ts + 1 modules
var gisDrawHelpers = __webpack_require__(5992);
// EXTERNAL MODULE: ./src/shared/map/osrmLineIndex.ts
var osrmLineIndex = __webpack_require__(6739);
// EXTERNAL MODULE: ./src/shared/map/osrmCenterline.ts
var osrmCenterline = __webpack_require__(5014);
;// ./src/services/asset/roadAssetDetail.ts



function roadAssetDetail_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function roadAssetDetail_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? roadAssetDetail_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : roadAssetDetail_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;
/** GET existing Asset BFF — cấm invent API (GOV-IMP). */
var BASE = '/asset/road-assets';
var GUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function isRoadAssetGuid(id) {
  return GUID.test(String(id || '').trim());
}
function getRoadAssetDetail(_x) {
  return _getRoadAssetDetail.apply(this, arguments);
}
function _getRoadAssetDetail() {
  _getRoadAssetDetail = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(id) {
    var res;
    return regenerator_default().wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.next = 1;
          return api/* apiClient */.u.get("".concat(BASE, "/").concat(id));
        case 1:
          res = _context.sent;
          return _context.abrupt("return", (0,api/* unwrap */.o)(res));
        case 2:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _getRoadAssetDetail.apply(this, arguments);
}
function mergeRoadAssetDetail(item, dto) {
  var _item$props, _item$props2, _item$props3, _item$props4, _dto$note, _item$props5, _item$props6, _item$props7, _item$props8, _item$props9;
  return roadAssetDetail_objectSpread(roadAssetDetail_objectSpread({}, item), {}, {
    code: dto.code || item.code,
    name: dto.name || item.name,
    props: roadAssetDetail_objectSpread(roadAssetDetail_objectSpread({}, item.props), {}, {
      type: dto.type || ((_item$props = item.props) === null || _item$props === void 0 ? void 0 : _item$props.type),
      route: dto.route || ((_item$props2 = item.props) === null || _item$props2 === void 0 ? void 0 : _item$props2.route),
      routeName: dto.routeName,
      routeNamed: dto.routeNamed,
      routeNamedName: dto.routeNamedName,
      routeSegment: dto.routeSegment,
      routeSegmentName: dto.routeSegmentName,
      kmFrom: dto.kmFrom || ((_item$props3 = item.props) === null || _item$props3 === void 0 ? void 0 : _item$props3.kmFrom),
      kmTo: dto.kmTo,
      dumpSpecs: dto.dumpSpecs,
      status: dto.status || ((_item$props4 = item.props) === null || _item$props4 === void 0 ? void 0 : _item$props4.status),
      quantity: dto.quantity,
      unitCode: dto.unitCode,
      note: (_dto$note = dto.note) !== null && _dto$note !== void 0 ? _dto$note : (_item$props5 = item.props) === null || _item$props5 === void 0 ? void 0 : _item$props5.note,
      assetFileIds: (_item$props6 = item.props) === null || _item$props6 === void 0 ? void 0 : _item$props6.assetFileIds,
      patrolCheckFileIds: (_item$props7 = item.props) === null || _item$props7 === void 0 ? void 0 : _item$props7.patrolCheckFileIds,
      roadPatrolFileIds: (_item$props8 = item.props) === null || _item$props8 === void 0 ? void 0 : _item$props8.roadPatrolFileIds,
      xsectFileIds: (_item$props9 = item.props) === null || _item$props9 === void 0 ? void 0 : _item$props9.xsectFileIds
    })
  });
}
// EXTERNAL MODULE: ./src/pages/GisDrawLivePage/GisDrawLivePage.module.css
var GisDrawLivePage_module = __webpack_require__(4859);
// EXTERNAL MODULE: ./src/shared/map/gisMapStack.css
var gisMapStack = __webpack_require__(8030);
;// ./src/pages/GisDrawLivePage/gisMapTypePlan.ts
/* unused harmony import specifier */ var GIS_DETAIL_MIN_ZOOM_DEFAULT;

function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/** Paint plan: tuyến = LineString đủ; loại < 100 = pin đủ; loại ≥ 100 = cụm theo vùng viewport. */

;
var FULL_SHOW_MAX = 100;
/** Default min zoom hiện pin/detail — runtime: `gisDetailMinZoom()` / `VITE_GIS_DETAIL_MIN_ZOOM`. */
var DETAIL_ZOOM = (/* unused pure expression or super */ null && (GIS_DETAIL_MIN_ZOOM_DEFAULT));
/** Trần pin/detail — khớp BE `DetailCap` 2000. Lặp `getGeoJson` đến `hasMore === false`. */
var DETAIL_FETCH_CAP = 2000;
var DETAIL_PIN_BUDGET = (/* unused pure expression or super */ null && (DETAIL_FETCH_CAP));
/** Một trang geojson detail (BE lod=detail max take 300). */
var DETAIL_PAGE = 300;
var DETAIL_TYPE_PRIORITY = ['KM_POST', 'TRAFFIC_SIGN', 'DELINEATOR', 'LIGHTING', 'BRIDGE', 'TUNNEL', 'CONVEX_MIRROR', 'CULVERT_X', 'CULVERT_L', 'GUARDRAIL'];
function isDetailZoom(zoom) {
  return (zoom !== null && zoom !== void 0 ? zoom : 6) >= (0,gisMapRuntime/* gisDetailMinZoom */.Kx)();
}
function normalizeTypeSummary(raw) {
  var src = raw || {};
  var rows = Array.isArray(src.items) ? src.items : [];
  var items = rows.map(function (row) {
    var r = row || {};
    var count = Number(r.count) || 0;
    var mode = String(r.mode || '').toLowerCase() === 'full' || count < FULL_SHOW_MAX ? 'full' : 'cluster';
    return {
      type: String(r.type || ''),
      layerCode: String(r.layerCode || ''),
      assetCode: String(r.assetCode || 'TS'),
      count: count,
      mode: mode
    };
  }).filter(function (x) {
    return x.type;
  });
  return {
    items: items,
    totalCount: Number(src.totalCount) || items.reduce(function (n, x) {
      return n + x.count;
    }, 0),
    fullThreshold: Number(src.fullThreshold) || FULL_SHOW_MAX
  };
}
function typesForMode(items, mode, isolatedLayer) {
  return items.filter(function (x) {
    if (x.mode !== mode) return false;
    if (isolatedLayer && isolatedLayer !== x.type && isolatedLayer !== x.layerCode) {
      return false;
    }
    return true;
  });
}
function sortTypesForDetail(items, preferType) {
  var prefer = String(preferType || '').trim().toUpperCase().replace(/-/g, '_');
  return items.slice().sort(function (a, b) {
    if (prefer) {
      var at = String(a.type || '').toUpperCase().replace(/-/g, '_');
      var al = String(a.layerCode || '').toUpperCase().replace(/-/g, '_');
      var bt = String(b.type || '').toUpperCase().replace(/-/g, '_');
      var bl = String(b.layerCode || '').toUpperCase().replace(/-/g, '_');
      var ap = at === prefer || al === prefer ? 0 : 1;
      var bp = bt === prefer || bl === prefer ? 0 : 1;
      if (ap !== bp) return ap - bp;
    }
    var ia = DETAIL_TYPE_PRIORITY.indexOf(a.type);
    var ib = DETAIL_TYPE_PRIORITY.indexOf(b.type);
    var pa = ia < 0 ? 80 : ia;
    var pb = ib < 0 ? 80 : ib;
    if (pa !== pb) return pa - pb;
    return b.count - a.count;
  });
}

/** Lớp đã tick — default off nên chỉ `true` mới vào set. */
function normTypeToken(raw) {
  return String(raw || '').trim().toUpperCase().replace(/-/g, '_');
}
function sameAssetType(a, b) {
  var aa = normTypeToken(a);
  var bb = normTypeToken(b);
  return Boolean(aa && bb && aa === bb);
}
var ROUTE_TYPE_ALIASES = new Set(['TUYEN_DUONG', 'TUYEN', 'ROUTE', 'TD', 'ROAD']);

/** `?type=BUS_STOP` · comma/`+`/`|` nhiều loại. */
function parseAssetTypeQuery(search) {
  var q = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  var raw = q.get('type') || q.get('types') || '';
  var seen = new Set();
  var out = [];
  var _iterator = _createForOfIteratorHelper(raw.split(/[,+|]/)),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var part = _step.value;
      var t = normTypeToken(part);
      if (!t || seen.has(t)) continue;
      seen.add(t);
      out.push(t);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return out;
}
function layerMatchesTypeQuery(row, types) {
  if (!types.length) return false;
  var code = normTypeToken(row.code);
  var draw = normTypeToken(row.drawLayer || '');
  var asset = normTypeToken(row.assetCode || '');
  var isRouteRow = ROUTE_TYPE_ALIASES.has(code) || draw === 'TUYEN_DUONG';
  var _iterator2 = _createForOfIteratorHelper(types),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var t = _step2.value;
      if (t === code || t === draw || t === asset) return true;
      if (ROUTE_TYPE_ALIASES.has(t) && isRouteRow) return true;
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return false;
}
function selectedLayerSet(layersVisible) {
  return new Set(Object.entries(layersVisible).filter(function (_ref) {
    var _ref2 = (0,slicedToArray/* default */.A)(_ref, 2),
      on = _ref2[1];
    return on === true;
  }).map(function (_ref3) {
    var _ref4 = (0,slicedToArray/* default */.A)(_ref3, 1),
      code = _ref4[0];
    return code;
  }));
}
function countForLayer(items, layerCode) {
  return items.filter(function (x) {
    return x.layerCode === layerCode || x.type === layerCode;
  }).reduce(function (n, x) {
    return n + x.count;
  }, 0);
}
function filterSelectedTypes(items, selected) {
  if (selected.size === 0) return [];
  return items.filter(function (x) {
    return selected.has(x.type) || selected.has(x.layerCode);
  });
}
var LAYER_SKELETON_COUNT = 5;
function catalogFromTypeSummary(items, assetMetaOf, assetCodeOfType, typeLabelOf) {
  var rows = [];
  var seen = new Set();
  var sorted = items.filter(function (t) {
    return t.count > 0 && t.type;
  }).slice().sort(function (a, b) {
    return b.count - a.count;
  });
  var _iterator3 = _createForOfIteratorHelper(sorted),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var t = _step3.value;
      var type = t.type.trim().toUpperCase();
      if (seen.has(type)) continue;
      seen.add(type);
      var assetCode = (t.assetCode && t.assetCode !== 'TS' ? t.assetCode : assetCodeOfType(type)).toUpperCase();
      var meta = assetMetaOf(assetCode);
      rows.push({
        code: type,
        name: typeLabelOf(type) || meta.label,
        geom: meta.geom || 'Point',
        assetCode: assetCode,
        count: t.count,
        drawLayer: t.layerCode || type
      });
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  return rows;
}
// EXTERNAL MODULE: ./src/shared/map/mapAssetIcons.ts
var mapAssetIcons = __webpack_require__(4924);
;// ./src/pages/GisDrawLivePage/gisMapLod.ts

function gisMapLod_createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = gisMapLod_unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function gisMapLod_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return gisMapLod_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? gisMapLod_arrayLikeToArray(r, a) : void 0; } }
function gisMapLod_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function gisMapLod_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function gisMapLod_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? gisMapLod_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : gisMapLod_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;
var LOD_CLUSTER_MAX = 8;
/** Default corridor band ends at 13 khi DETAIL_ZOOM=14. Runtime: z < gisDetailMinZoom(). */
var LOD_CORRIDOR_MAX = 13;
/** One-shot GetCorridors — cấm loadGeoJsonBatched 20 trang. */
var CORRIDOR_ROUTE_TAKE = 400;
/** Viewport OSRM cap — self-host `VITE_OSRM_URL`; cấm route cả nước. */
var OSRM_VIEWPORT_MAX = 24;
/** z≤8: paint từ index đã ghim, không live OSRM. */
var OSRM_OVERVIEW_MAX = 36;


/** Wait until pan/zoom idle before loading overlay. */
var VIEWPORT_IDLE_MS = 220;
/** Same zoom band + bbox overlap → skip cluster refetch (not for detail pins). */
var VIEWPORT_OVERLAP_SKIP = 0.72;
/** Pad detail bbox so small pans still have pins (do not skip on ~4 km tiles). */
var VIEWPORT_PAD_RATIO = 0.35;
/** Dump GPS lưới ~0.01° (~1 km) — pad nhỏ hơn lưới → getGeoJson miss pin khi zoom sát. */
var DETAIL_BBOX_MIN_PAD = 0.02;
/** Cull pin theo dump hoặc điểm đã snap — không dùng 0.002° (viewport z16–18). */
var DETAIL_PIN_PAD_DEG = 0.015;
/** Bán kính quanh GPS click cụm (~9 km) — khớp MaxDistDeg snap, không 0.05° (dump lệch ô). */
var DETAIL_RADIUS_DEG = 0.08;
/** Ô GroupBy z≤8 (scale 2) = 0.5° — fetch cả ô → OrderBy tâm ô sai vùng click. */
var CLUSTER_FETCH_MAX_CELL_SPAN = 0.2;

/**
 * Viewport: loại lớn cụm → pin khi zoom gần.
 * z≤8: tuyến = nét đã index (show/hide), cấm live OSRM cả nước.
 * z≥9: OSRM miss trong viewport (cap OSRM_VIEWPORT_MAX) rồi ghi index.
 * Overlay Tuyến đã national: **không** refetch bbox khi zoom sát (GAP-MAP-INDEX-PAINT).
 */
function lodFromZoom(zoom) {
  var z = zoom !== null && zoom !== void 0 ? zoom : 6;
  if (z >= (0,gisMapRuntime/* gisDetailMinZoom */.Kx)()) return 'detail';
  if (z <= LOD_CLUSTER_MAX) return 'cluster';
  return 'corridor';
}
function parseBbox(bbox) {
  var p = String(bbox || '').split(',').map(function (x) {
    return Number(x.trim());
  });
  if (p.length < 4 || p.some(function (n) {
    return !Number.isFinite(n);
  })) return null;
  return {
    west: p[0],
    south: p[1],
    east: p[2],
    north: p[3]
  };
}
function unionBbox(a, b) {
  var aa = parseBbox(a);
  var bb = parseBbox(b);
  if (!aa) return b;
  if (!bb) return a;
  return "".concat(Math.min(aa.west, bb.west).toFixed(4), ",").concat(Math.min(aa.south, bb.south).toFixed(4), ",").concat(Math.max(aa.east, bb.east).toFixed(4), ",").concat(Math.max(aa.north, bb.north).toFixed(4));
}
function bboxOverlapRatio(a, b) {
  var aa = parseBbox(a);
  var bb = parseBbox(b);
  if (!aa || !bb) return 0;
  var ix = Math.max(0, Math.min(aa.east, bb.east) - Math.max(aa.west, bb.west));
  var iy = Math.max(0, Math.min(aa.north, bb.north) - Math.max(aa.south, bb.south));
  var inter = ix * iy;
  var areaA = Math.max(1e-12, (aa.east - aa.west) * (aa.north - aa.south));
  var areaB = Math.max(1e-12, (bb.east - bb.west) * (bb.north - bb.south));
  return inter / Math.min(areaA, areaB);
}
function clusterScale(zoom) {
  var z = zoom !== null && zoom !== void 0 ? zoom : 6;
  if (z <= 8) return 2;
  if (z <= 11) return 4;
  return 8;
}

/** Slippy cell by zoom band — refetch when cell, LOD, or cluster grid changes. */
function viewportTileKey(zoom, bbox, lod) {
  var box = parseBbox(bbox);
  var span = lod === 'detail' ? 0.04 : lod === 'corridor' ? 0.06 : 0.8;
  if (!box) return "".concat(lod, "|na");
  var cx = (box.west + box.east) / 2;
  var cy = (box.south + box.north) / 2;
  return "".concat(lod, "|").concat(clusterScale(zoom), "|").concat(Math.floor(cx / span), "|").concat(Math.floor(cy / span));
}

/** True when inner sits fully inside outer — zoom-in / pan inside loaded area. */
function bboxCovers(outer, inner) {
  var o = parseBbox(outer);
  var i = parseBbox(inner);
  if (!o || !i) return false;
  return i.west >= o.west && i.east <= o.east && i.south >= o.south && i.north <= o.north;
}

/** Expand bbox so the fetched region is larger than the viewport. */
function padBbox(bbox) {
  var ratio = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : VIEWPORT_PAD_RATIO;
  var minPad = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0.002;
  var b = parseBbox(bbox);
  if (!b) return bbox;
  var dx = Math.max(minPad, (b.east - b.west) * ratio);
  var dy = Math.max(minPad, (b.north - b.south) * ratio);
  return "".concat((b.west - dx).toFixed(4), ",").concat((b.south - dy).toFixed(4), ",").concat((b.east + dx).toFixed(4), ",").concat((b.north + dy).toFixed(4));
}

/** Corridor clusters: refetch khi pan ra khỏi bbox đã tải (cấm reuse ô 0.2°). */
function shouldReloadCorridorClusters(args) {
  if (args.lastLod !== 'corridor') return true;
  if (!args.lastLoadedBbox) return true;
  return !bboxCovers(args.lastLoadedBbox, args.viewBbox);
}

/**
 * Detail pins: refetch when LOD changes, fetch bbox leaves coverage, or zoom-in.
 * `viewBbox` phải cùng hệ với `lastLoadedBbox` (cả hai = padded fetch bbox, không phải viewport trần).
 */
function shouldReloadDetail(args) {
  if (args.lastLod !== 'detail') return true;
  if (!args.lastLoadedBbox) return true;
  if (args.lastLoadedBbox === args.viewBbox) return false;
  if (viewIsZoomIn(args.lastLoadedBbox, args.viewBbox)) return true;
  return !bboxCovers(args.lastLoadedBbox, args.viewBbox);
}

/** Zoom-in: view nằm trong bbox cũ nhưng nhỏ hơn rõ — lần tải lớn có thể chưa gồm góc này (OrderBy Route). */
function viewIsZoomIn(loadedBbox, viewBbox) {
  var shrink = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0.85;
  if (!bboxCovers(loadedBbox, viewBbox)) return false;
  var a = parseBbox(loadedBbox);
  var b = parseBbox(viewBbox);
  if (!a || !b) return false;
  var areaA = Math.max(1e-12, (a.east - a.west) * (a.north - a.south));
  var areaB = Math.max(1e-12, (b.east - b.west) * (b.north - b.south));
  return areaB < areaA * shrink;
}
function latLngInPaddedBounds(lat, lng, b) {
  var padRatio = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0.15;
  var minPad = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 0.002;
  var w = b.getWest();
  var e = b.getEast();
  var s = b.getSouth();
  var n = b.getNorth();
  var dx = Math.max(minPad, (e - w) * padRatio);
  var dy = Math.max(minPad, (n - s) * padRatio);
  return lng >= w - dx && lng <= e + dx && lat >= s - dy && lat <= n + dy;
}
function boundsToBbox(b) {
  return "".concat(b.getWest().toFixed(4), ",").concat(b.getSouth().toFixed(4), ",").concat(b.getEast().toFixed(4), ",").concat(b.getNorth().toFixed(4));
}


/**
 * Cụm = ô lat×lng × loại × tuyến (BE `BuildAreaRouteClustersAsync`).
 * Marker = GPS khảo sát 1 TS trong nhóm (`dumpLat`/`dumpLng`) — **cấm** tâm ô / Snap / OSRM.
 * Click: setView GPS đó · giữ icon cụm · pin lân cận cùng tuyến trong ô.
 * Cấm `fitBounds` cell 0.5°. Pin click = popup + inspect — không zoom thêm.
 */

/** Khớp BE `ClusterCellIndex` / `FLOOR(coord * scale)`. */
function clusterCellIndex(lat, lng, scale) {
  var s = scale > 0 ? scale : 1;
  return {
    i: Math.floor(lat * s),
    j: Math.floor(lng * s)
  };
}
function clusterCellBoundsFromIndices(cellI, cellJ, scale) {
  var s = scale > 0 ? scale : 1;
  return {
    south: cellI / s,
    west: cellJ / s,
    north: (cellI + 1) / s,
    east: (cellJ + 1) / s
  };
}

/** `cluster-{scale}-{i}-{j}-{canon|type}-…` — SSOT ô lưới (cấm tin props lệch GPS mẫu). */
function parseClusterFeatureId(id) {
  var parts = String(id || '').split('-');
  if (parts[0] !== 'cluster' || parts.length < 5) return null;
  var scale = Number(parts[1]);
  var cellI = Number(parts[2]);
  var cellJ = Number(parts[3]);
  if (!Number.isFinite(scale) || scale <= 0) return null;
  if (!Number.isFinite(cellI) || !Number.isFinite(cellJ)) return null;
  return {
    scale: scale,
    cellI: cellI,
    cellJ: cellJ,
    tail: parts.slice(4).join('-')
  };
}
function clusterCellFromProps(props, featureId) {
  var _props$cellI, _props$cellJ;
  if (!props) return null;
  var parsed = parseClusterFeatureId(String(featureId || props.id || ''));
  var scale = Number(props.scale) || (parsed === null || parsed === void 0 ? void 0 : parsed.scale) || 0;
  var cellI = Number((_props$cellI = props.cellI) !== null && _props$cellI !== void 0 ? _props$cellI : parsed === null || parsed === void 0 ? void 0 : parsed.cellI);
  var cellJ = Number((_props$cellJ = props.cellJ) !== null && _props$cellJ !== void 0 ? _props$cellJ : parsed === null || parsed === void 0 ? void 0 : parsed.cellJ);
  if (scale > 0 && Number.isFinite(cellI) && Number.isFinite(cellJ)) {
    var box = clusterCellBoundsFromIndices(cellI, cellJ, scale);
    return gisMapLod_objectSpread({
      scale: scale,
      cellI: cellI,
      cellJ: cellJ
    }, box);
  }
  var south = Number(props.south);
  var west = Number(props.west);
  var north = Number(props.north);
  var east = Number(props.east);
  if (![south, west, north, east].every(Number.isFinite)) return null;
  return {
    scale: scale || 8,
    cellI: -1,
    cellJ: -1,
    south: south,
    west: west,
    north: north,
    east: east
  };
}
function clusterCellBounds(props) {
  var full = clusterCellFromProps(props);
  if (!full) return null;
  return {
    south: full.south,
    west: full.west,
    north: full.north,
    east: full.east
  };
}
function bboxFromCell(b) {
  var pad = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0.002;
  return "".concat((b.west - pad).toFixed(4), ",").concat((b.south - pad).toFixed(4), ",").concat((b.east + pad).toFixed(4), ",").concat((b.north + pad).toFixed(4));
}
function bboxFromRadius(lat, lng) {
  var radiusDeg = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : DETAIL_RADIUS_DEG;
  return "".concat((lng - radiusDeg).toFixed(4), ",").concat((lat - radiusDeg).toFixed(4), ",").concat((lng + radiusDeg).toFixed(4), ",").concat((lat + radiusDeg).toFixed(4));
}
function inDetailRadius(lat, lng, centerLat, centerLng) {
  var radiusDeg = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : DETAIL_RADIUS_DEG;
  var dlat = lat - centerLat;
  var dlng = lng - centerLng;
  return dlat * dlat + dlng * dlng <= radiusDeg * radiusDeg;
}

/** Dump trùng 1 ô 0.01°: spiral để thấy đủ N pin (index 0 = tâm). */
function dumpStackOffset(index) {
  if (index <= 0) return [0, 0];
  var gold = Math.PI * (3 - Math.sqrt(5));
  var r = 0.00032 * Math.sqrt(index);
  var a = index * gold;
  return [r * Math.cos(a), r * Math.sin(a)];
}

/** Detail fetch must include sample GPS — cell from PG round CAST can sit east of dump 0.01°. */
function expandBboxToInclude(bbox, lat, lng) {
  var pad = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : DETAIL_BBOX_MIN_PAD;
  var b = parseBbox(bbox);
  if (!b || !Number.isFinite(lat) || !Number.isFinite(lng)) return bbox;
  var west = Math.min(b.west, lng - pad);
  var east = Math.max(b.east, lng + pad);
  var south = Math.min(b.south, lat - pad);
  var north = Math.max(b.north, lat + pad);
  return "".concat(west.toFixed(4), ",").concat(south.toFixed(4), ",").concat(east.toFixed(4), ",").concat(north.toFixed(4));
}

/**
 * Click cụm: fetch quanh **GPS mẫu vừa click**.
 * Ô quốc gia 0.5° bỏ — tâm ô ≠ chỗ click → geojson 300 pin sai vùng, FE lọc hết.
 */
function clusterHoldFetchBbox(ll, cell, fallback) {
  var span = cell ? Math.max(cell.north - cell.south, cell.east - cell.west) : Number.POSITIVE_INFINITY;
  var useCell = Boolean(cell && span <= CLUSTER_FETCH_MAX_CELL_SPAN);
  var box = useCell && cell ? bboxFromCell(cell) : fallback;
  if (ll) {
    box = expandBboxToInclude(box, ll[0], ll[1], DETAIL_RADIUS_DEG);
    box = unionBbox(box, bboxFromRadius(ll[0], ll[1], DETAIL_RADIUS_DEG));
  }
  return box;
}
function latLngInClusterCell(lat, lng, cell) {
  var pad = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0;
  if (!cell) return false;
  return lat >= cell.south - pad && lat <= cell.north + pad && lng >= cell.west - pad && lng <= cell.east + pad;
}
/**
 * Sau click cụm: cùng loại (+ tuyến nếu có) trong **khu vực GPS mẫu**.
 * Ưu tiên bán kính quanh mẫu (đủ pin khi data return) · ô FLOOR là phụ.
 */
function pinMatchesClusterScope(lat, lng, itemType, itemLayer, itemRouteCanon, scope, sameType) {
  if (!scope.active || !scope.focusType) return true;
  var ft = scope.focusType;
  if (!sameType(itemType, ft) && !sameType(itemLayer, ft)) return false;
  if (scope.focusCanon && itemRouteCanon && itemRouteCanon !== scope.focusCanon) {
    return false;
  }
  // 1) Khu vực tọa độ mẫu — đủ để show full TS khi geojson đã return.
  if (scope.center && inDetailRadius(lat, lng, scope.center[0], scope.center[1], DETAIL_RADIUS_DEG)) {
    return true;
  }
  // 2) Ô GroupBy (scale/cellI/cellJ hoặc bbox ô).
  if (scope.scale > 0 && scope.cellI >= 0 && scope.cellJ >= 0) {
    var idx = clusterCellIndex(lat, lng, scope.scale);
    if (idx.i === scope.cellI && idx.j === scope.cellJ) return true;
  }
  if (scope.cell && latLngInClusterCell(lat, lng, scope.cell, DETAIL_BBOX_MIN_PAD)) {
    return true;
  }
  return false;
}

/** Đếm pin khớp cụm — dùng GPS dump (raw), không điểm OSRM snap. */
function countPinsInClusterScope(items, scope, sameType) {
  var n = 0;
  var _iterator = gisMapLod_createForOfIteratorHelper(items),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var it = _step.value;
      if (pinMatchesClusterScope(it.lat, it.lng, it.type, it.layer, it.routeCanon, scope, sameType)) {
        n += 1;
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return n;
}
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(4848);
;// ./src/pages/GisDrawLivePage/GisDrawLivePage.tsx




function GisDrawLivePage_createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = GisDrawLivePage_unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function GisDrawLivePage_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return GisDrawLivePage_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? GisDrawLivePage_arrayLikeToArray(r, a) : void 0; } }
function GisDrawLivePage_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
;
function GisDrawLivePage_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function GisDrawLivePage_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? GisDrawLivePage_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : GisDrawLivePage_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;



















function inVietnamBbox(lat, lng) {
  if (lat < 8 || lat > 23.6 || lng < 102 || lng > 109.46) return false;
  var latInt = Math.abs(lat - Math.trunc(lat)) < 1e-9;
  var lngInt = Math.abs(lng - Math.trunc(lng)) < 1e-9;
  if (latInt && lngInt) return false;
  if (lng >= 109.4 && lat < 13.1) return false;
  return true;
}
function pointLatLng(geometry) {
  if (!geometry || geometry.type !== 'Point') return null;
  var c = geometry.coordinates;
  if (!Array.isArray(c) || c.length < 2) return null;
  var lng = Number(c[0]);
  var lat = Number(c[1]);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (inVietnamBbox(lat, lng)) return [lat, lng];
  if (inVietnamBbox(lng, lat)) return [lng, lat];
  return [lat, lng];
}
function numProp(props, key) {
  var v = props[key];
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string' && v.trim()) {
    var n = Number(v);
    if (Number.isFinite(n)) return n;
  }
  return null;
}
function acceptClusterGps(lat, lng) {
  if (inVietnamBbox(lat, lng)) return [lat, lng];
  if (inVietnamBbox(lng, lat)) return [lng, lat];
  return null;
}

/**
 * Cụm = GPS khảo sát của 1 TS trong nhóm (`dumpLat`/`dumpLng`).
 * Bỏ lưới 0.01° và Snap khi còn một điểm thật. Cấm tâm ô / OSRM.
 */
function clusterMarkerLatLng(feat) {
  var _numProp, _numProp2;
  var props = feat.properties || {};
  var dumpLat = numProp(props, 'dumpLat');
  var dumpLng = numProp(props, 'dumpLng');
  var lat = (_numProp = numProp(props, 'lat')) !== null && _numProp !== void 0 ? _numProp : numProp(props, 'sampleLat');
  var lng = (_numProp2 = numProp(props, 'lng')) !== null && _numProp2 !== void 0 ? _numProp2 : numProp(props, 'sampleLng');
  var dump = dumpLat != null && dumpLng != null ? acceptClusterGps(dumpLat, dumpLng) : null;
  var indexed = lat != null && lng != null ? acceptClusterGps(lat, lng) : null;
  if (dump && !(0,gisDrawHelpers/* isCoarseDegreeGrid */.Cm)(dump[0], dump[1])) return dump;
  if (indexed && !(0,gisDrawHelpers/* isCoarseDegreeGrid */.Cm)(indexed[0], indexed[1])) return indexed;
  if (dump) return dump;
  if (indexed) return indexed;
  return pointLatLng(feat.geometry);
}
function clusterRouteQuery(route, canon) {
  var raw = String(route || '').trim();
  if (raw && raw.length <= 16) return raw;
  if (canon.startsWith('QL') && canon.length > 2) return "QL.".concat(canon.slice(2));
  if (canon.startsWith('DT') && canon.length > 2) return "DT.".concat(canon.slice(2));
  return raw;
}

/** Sample GUID trên cụm → item inspect / GET `/asset/road-assets/{id}`. */
function clusterSampleSaved(props, ll) {
  var sampleId = String(props.sampleId || '').trim();
  var code = String(props.sampleCode || props.code || '');
  var topType = String(props.topType || props.type || '');
  var layerCode = String(props.layerCode || props.layer || '');
  var clusterCount = Number(props.count) || 0;
  return {
    id: sampleId || code,
    code: code,
    name: String(props.name || ''),
    layerCode: layerCode,
    geometry: {
      type: 'Point',
      coordinates: [ll[1], ll[0]]
    },
    props: GisDrawLivePage_objectSpread(GisDrawLivePage_objectSpread({}, props), {}, {
      source: String(props.source || 'gov-vn'),
      sourceKind: 'db',
      type: topType,
      kind: 'cluster',
      clusterCount: clusterCount
    }),
    at: new Date().toISOString()
  };
}
var GisDrawLivePage = function GisDrawLivePage() {
  var _useLeaflet = (0,useLeaflet/* useLeaflet */.j)(),
    ready = _useLeaflet.ready,
    leafletError = _useLeaflet.error;
  var location = (0,dist/* useLocation */.zy)();
  var typeQuery = (0,external_react_.useMemo)(function () {
    return parseAssetTypeQuery(location.search);
  }, [location.search]);
  var appliedTypeKeyRef = (0,external_react_.useRef)('');
  var mapRef = (0,external_react_.useRef)(null);
  var mapInstanceRef = (0,external_react_.useRef)(null);
  var drawnRef = (0,external_react_.useRef)(null);
  var overlayRef = (0,external_react_.useRef)(null);
  var clusterLayerRef = (0,external_react_.useRef)(null);
  var pinLayerRef = (0,external_react_.useRef)(null);
  var pinByIdRef = (0,external_react_.useRef)(new Map());
  var clusterByIdRef = (0,external_react_.useRef)(new Map());
  var routeEndLayerRef = (0,external_react_.useRef)(null);
  var linePaintSigRef = (0,external_react_.useRef)('');
  var pinPaintSigRef = (0,external_react_.useRef)('');
  var dbItemSigRef = (0,external_react_.useRef)('');
  var lineRoutedRef = (0,external_react_.useRef)(null);
  var savedRef = (0,external_react_.useRef)([]);
  var clipLayerRef = (0,external_react_.useRef)(null);
  var myLocationHoldRef = (0,external_react_.useRef)({
    group: null
  });
  var paintGenRef = (0,external_react_.useRef)(0);
  var inspectItemRef = (0,external_react_.useRef)(function () {});
  var routeClickPinRef = (0,external_react_.useRef)(null);
  var inspectGenRef = (0,external_react_.useRef)(0);
  var isolatedLayerRef = (0,external_react_.useRef)(null);
  var clusterFeaturesRef = (0,external_react_.useRef)([]);
  var viewportAbortRef = (0,external_react_.useRef)(null);
  var loadViewportRef = (0,external_react_.useRef)(/*#__PURE__*/(0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
    return regenerator_default().wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
        case "end":
          return _context.stop();
      }
    }, _callee);
  })));
  var layersVisibleRef = (0,external_react_.useRef)({});
  var typePlanCacheRef = (0,external_react_.useRef)({
    summary: null,
    fullByType: new Map(),
    corridor: null,
    corridorBbox: ''
  });
  var lastBboxRef = (0,external_react_.useRef)('');
  var lastLodRef = (0,external_react_.useRef)('cluster');
  var lastClusterKeyRef = (0,external_react_.useRef)('');
  var viewportGenRef = (0,external_react_.useRef)(0);
  var paintTokenRef = (0,external_react_.useRef)(0);
  var detailByTypeRef = (0,external_react_.useRef)(new Map());
  var detailSkipRef = (0,external_react_.useRef)(new Map());
  var detailHasMoreRef = (0,external_react_.useRef)(new Map());
  /** Giữ bubble cụm (loading) đến khi pin detail đã vẽ. */
  var clusterHoldRef = (0,external_react_.useRef)(false);
  /** Phạm vi click cụm — giữ đến zoom-out detail hoặc click pin lẻ. */
  var clusterFocusActiveRef = (0,external_react_.useRef)(false);
  var zoomFocusClusterCountRef = (0,external_react_.useRef)(0);
  var zoomFocusTypeRef = (0,external_react_.useRef)('');
  var zoomFocusSampleRef = (0,external_react_.useRef)('');
  var zoomFocusIdRef = (0,external_react_.useRef)('');
  var zoomFocusClusterIdRef = (0,external_react_.useRef)('');
  var zoomFocusRouteRef = (0,external_react_.useRef)('');
  var zoomFocusCanonRef = (0,external_react_.useRef)('');
  var zoomFocusLlRef = (0,external_react_.useRef)(null);
  var zoomFocusBoundsRef = (0,external_react_.useRef)(null);
  var zoomFocusScaleRef = (0,external_react_.useRef)(0);
  var zoomFocusCellIRef = (0,external_react_.useRef)(-1);
  var zoomFocusCellJRef = (0,external_react_.useRef)(-1);
  var clusterPulseRef = (0,external_react_.useRef)(false);
  /** setView từ click cụm — cấm moveend abort + refetch đè request vừa gọi. */
  var skipNextMoveLoadRef = (0,external_react_.useRef)(false);
  var clusterFetchInflightKeyRef = (0,external_react_.useRef)('');
  var zoomingRef = (0,external_react_.useRef)(false);
  /** Cụm theo loại — tick/bỏ tick chỉ lọc, không xóa cache (tránh empty). */
  var clusterByTypeRef = (0,external_react_.useRef)(new Map());
  var clearClusterFocus = (0,external_react_.useCallback)(function () {
    clusterFocusActiveRef.current = false;
    clusterHoldRef.current = false;
    clusterPulseRef.current = false;
    zoomFocusClusterCountRef.current = 0;
    zoomFocusTypeRef.current = '';
    zoomFocusSampleRef.current = '';
    zoomFocusIdRef.current = '';
    zoomFocusClusterIdRef.current = '';
    zoomFocusRouteRef.current = '';
    zoomFocusCanonRef.current = '';
    zoomFocusLlRef.current = null;
    zoomFocusBoundsRef.current = null;
    zoomFocusScaleRef.current = 0;
    zoomFocusCellIRef.current = -1;
    zoomFocusCellJRef.current = -1;
  }, []);
  var clusterFocusScope = (0,external_react_.useCallback)(function () {
    return {
      active: clusterFocusActiveRef.current,
      focusType: zoomFocusTypeRef.current,
      focusCanon: zoomFocusCanonRef.current,
      scale: zoomFocusScaleRef.current,
      cellI: zoomFocusCellIRef.current,
      cellJ: zoomFocusCellJRef.current,
      cell: zoomFocusBoundsRef.current,
      center: zoomFocusLlRef.current
    };
  }, []);
  var _useState = (0,external_react_.useState)([]),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    catalog = _useState2[0],
    setCatalog = _useState2[1];
  var _useState3 = (0,external_react_.useState)(false),
    _useState4 = (0,slicedToArray/* default */.A)(_useState3, 2),
    typeCatalogReady = _useState4[0],
    setTypeCatalogReady = _useState4[1];
  var _useState5 = (0,external_react_.useState)({}),
    _useState6 = (0,slicedToArray/* default */.A)(_useState5, 2),
    layersVisible = _useState6[0],
    setLayersVisible = _useState6[1];
  var _useState7 = (0,external_react_.useState)(function () {
      return new Set();
    }),
    _useState8 = (0,slicedToArray/* default */.A)(_useState7, 2),
    fetchingLayers = _useState8[0],
    setFetchingLayers = _useState8[1];
  /** Default dock — parity GIS list */
  var _useState9 = (0,external_react_.useState)(false),
    _useState0 = (0,slicedToArray/* default */.A)(_useState9, 2),
    viewFull = _useState0[0],
    setViewFull = _useState0[1];
  var _useState1 = (0,external_react_.useState)('default'),
    _useState10 = (0,slicedToArray/* default */.A)(_useState1, 2),
    clipStyle = _useState10[0],
    setClipStyle = _useState10[1];
  var _useState11 = (0,external_react_.useState)(false),
    _useState12 = (0,slicedToArray/* default */.A)(_useState11, 2),
    locating = _useState12[0],
    setLocating = _useState12[1];
  var _useGisSideDock = (0,shared_map/* useGisSideDock */.x0)(),
    sideTab = _useGisSideDock.sideTab,
    setSideTab = _useGisSideDock.setSideTab,
    onTabClick = _useGisSideDock.onTabClick,
    sideBodyOpen = _useGisSideDock.sideBodyOpen,
    toggleBody = _useGisSideDock.toggleBody,
    stacked = _useGisSideDock.stacked;
  var _useState13 = (0,external_react_.useState)(null),
    _useState14 = (0,slicedToArray/* default */.A)(_useState13, 2),
    isolatedId = _useState14[0],
    setIsolatedId = _useState14[1];
  var _useState15 = (0,external_react_.useState)(null),
    _useState16 = (0,slicedToArray/* default */.A)(_useState15, 2),
    isolatedLayer = _useState16[0],
    setIsolatedLayer = _useState16[1];
  var _useState17 = (0,external_react_.useState)('cluster'),
    _useState18 = (0,slicedToArray/* default */.A)(_useState17, 2),
    lodMode = _useState18[0],
    setLodMode = _useState18[1];
  var _useState19 = (0,external_react_.useState)(''),
    _useState20 = (0,slicedToArray/* default */.A)(_useState19, 2),
    mapViewKey = _useState20[0],
    setMapViewKey = _useState20[1];
  var _useState21 = (0,external_react_.useState)([]),
    _useState22 = (0,slicedToArray/* default */.A)(_useState21, 2),
    clusterFeatures = _useState22[0],
    setClusterFeatures = _useState22[1];
  var _useState23 = (0,external_react_.useState)(''),
    _useState24 = (0,slicedToArray/* default */.A)(_useState23, 2),
    routeFilter = _useState24[0],
    setRouteFilter = _useState24[1];
  var _useState25 = (0,external_react_.useState)(''),
    _useState26 = (0,slicedToArray/* default */.A)(_useState25, 2),
    routeLabel = _useState26[0],
    setRouteLabel = _useState26[1];
  var routeFilterRef = (0,external_react_.useRef)('');
  routeFilterRef.current = routeFilter;
  var clusterScopeRef = (0,external_react_.useRef)('');
  var _useState27 = (0,external_react_.useState)([]),
    _useState28 = (0,slicedToArray/* default */.A)(_useState27, 2),
    typeSummary = _useState28[0],
    setTypeSummary = _useState28[1];
  var _useState29 = (0,external_react_.useState)('local-seed'),
    _useState30 = (0,slicedToArray/* default */.A)(_useState29, 2),
    setApiMode = _useState30[1];
  var _useState31 = (0,external_react_.useState)('idle'),
    _useState32 = (0,slicedToArray/* default */.A)(_useState31, 2),
    overlayStatus = _useState32[0],
    setOverlayStatus = _useState32[1];
  var _useState33 = (0,external_react_.useState)([]),
    _useState34 = (0,slicedToArray/* default */.A)(_useState33, 2),
    saved = _useState34[0],
    setSaved = _useState34[1];
  var _useState35 = (0,external_react_.useState)(null),
    _useState36 = (0,slicedToArray/* default */.A)(_useState35, 2),
    selectedItem = _useState36[0],
    setSelectedItem = _useState36[1];
  var _useState37 = (0,external_react_.useState)(false),
    _useState38 = (0,slicedToArray/* default */.A)(_useState37, 2),
    inspectLoading = _useState38[0],
    setInspectLoading = _useState38[1];
  var _useState39 = (0,external_react_.useState)(false),
    _useState40 = (0,slicedToArray/* default */.A)(_useState39, 2),
    inspectSnapped = _useState40[0],
    setInspectSnapped = _useState40[1];
  var _useState41 = (0,external_react_.useState)(null),
    _useState42 = (0,slicedToArray/* default */.A)(_useState41, 2),
    inspectMapGps = _useState42[0],
    setInspectMapGps = _useState42[1];
  var _useState43 = (0,external_react_.useState)(''),
    _useState44 = (0,slicedToArray/* default */.A)(_useState43, 2),
    setMsg = _useState44[1];
  var pinSnapByIdRef = (0,external_react_.useRef)(new Map());
  var selectedItemIdRef = (0,external_react_.useRef)(null);
  savedRef.current = saved;
  layersVisibleRef.current = layersVisible;
  selectedItemIdRef.current = (selectedItem === null || selectedItem === void 0 ? void 0 : selectedItem.id) || null;
  var placeRouteClickPin = function placeRouteClickPin(lat, lng) {
    var map = mapInstanceRef.current;
    var Lf = window.L;
    if (!map || !Lf) return;
    var icon = (0,locateUserOnMap/* createMapPinIcon */.DL)(Lf);
    if (!icon) return;
    var existing = routeClickPinRef.current;
    if (existing !== null && existing !== void 0 && existing.setLatLng) {
      var _existing$setIcon;
      (_existing$setIcon = existing.setIcon) === null || _existing$setIcon === void 0 || _existing$setIcon.call(existing, icon);
      existing.setLatLng([lat, lng]);
      return;
    }
    var marker = Lf.marker([lat, lng], {
      icon: icon,
      interactive: false,
      keyboard: false,
      zIndexOffset: 2500
    });
    marker.addTo(map);
    routeClickPinRef.current = marker;
  };
  var clearRouteClickPin = function clearRouteClickPin() {
    var pin = routeClickPinRef.current;
    var map = mapInstanceRef.current;
    routeClickPinRef.current = null;
    if (!pin || !map) return;
    try {
      map.removeLayer(pin);
    } catch (_unused) {
      /* gone */
    }
  };
  inspectItemRef.current = function (item, at) {
    inspectGenRef.current += 1;
    var gen = inspectGenRef.current;
    setSelectedItem(item);
    var clickOnRoute = at != null && Number.isFinite(at.lat) && Number.isFinite(at.lng) && (0,gisDrawHelpers/* isRouteLayerCode */._$)(item.layerCode);
    if (clickOnRoute && at) {
      setInspectSnapped(true);
      setInspectMapGps({
        lat: at.lat,
        lng: at.lng
      });
      placeRouteClickPin(at.lat, at.lng);
    } else {
      clearRouteClickPin();
      var place = pinSnapByIdRef.current.get(item.id);
      setInspectSnapped((place === null || place === void 0 ? void 0 : place.snapped) === true);
      setInspectMapGps(place && Number.isFinite(place.lat) && Number.isFinite(place.lng) ? {
        lat: place.lat,
        lng: place.lng
      } : null);
    }
    setSideTab('props');
    if (!isRoadAssetGuid(item.id) || !(0,gisDrawHelpers/* isDbInventoryItem */.q$)(item)) {
      setInspectLoading(false);
      return;
    }
    setInspectLoading(true);
    void getRoadAssetDetail(item.id).then(function (dto) {
      if (inspectGenRef.current !== gen) return;
      setSelectedItem(mergeRoadAssetDetail(item, dto));
    }).catch(function () {
      return undefined;
    }).finally(function () {
      if (inspectGenRef.current === gen) setInspectLoading(false);
    });
  };
  var layerRows = (0,external_react_.useMemo)(function () {
    if (!typeCatalogReady) return [];
    var fromTypes = catalogFromTypeSummary(typeSummary, shared_map/* assetMeta */.MA, shared_map/* assetCodeForType */.fj, shared_map/* typeLabel */.Dd);
    var route = catalog.find(function (l) {
      return l.code === gisDrawHelpers/* ROUTE_LAYER_CODE */.wp;
    });
    if (!route) return fromTypes;
    if (fromTypes.some(function (r) {
      return r.code === gisDrawHelpers/* ROUTE_LAYER_CODE */.wp || r.drawLayer === gisDrawHelpers/* ROUTE_LAYER_CODE */.wp;
    })) {
      return fromTypes;
    }
    return [{
      code: route.code,
      name: route.name,
      geom: route.geom,
      assetCode: 'TD',
      count: null,
      drawLayer: route.code
    }].concat((0,toConsumableArray/* default */.A)(fromTypes));
  }, [typeCatalogReady, typeSummary, catalog]);
  var layerRowsRef = (0,external_react_.useRef)(layerRows);
  layerRowsRef.current = layerRows;
  var visibleItems = (0,external_react_.useMemo)(function () {
    return saved.filter(function (s) {
      if (!(0,gisDrawHelpers/* itemIsVisible */.Mv)(s, layersVisible, isolatedLayer)) return false;
      if (isolatedId && s.id !== isolatedId) return false;
      return true;
    });
  }, [saved, layersVisible, isolatedId, isolatedLayer]);
  var isolateTracks = (0,external_react_.useMemo)(function () {
    return saved.filter(function (s) {
      return s.geometry.type === 'LineString' || s.geometry.type === 'MultiLineString';
    }).map(function (s) {
      return {
        id: s.id,
        code: s.code,
        path: (0,gisDrawHelpers/* geometryToPath */.dd)(s.geometry)
      };
    });
  }, [saved]);
  var overviewPath = (0,external_react_.useMemo)(function () {
    var fromItems = visibleItems.flatMap(function (s) {
      return (0,gisDrawHelpers/* geometryToPath */.dd)(s.geometry);
    });
    if (fromItems.length) return fromItems;
    var _cotKmBoundsLatLng = cotKmBoundsLatLng(),
      _cotKmBoundsLatLng2 = (0,slicedToArray/* default */.A)(_cotKmBoundsLatLng, 2),
      _cotKmBoundsLatLng2$ = (0,slicedToArray/* default */.A)(_cotKmBoundsLatLng2[0], 2),
      minLat = _cotKmBoundsLatLng2$[0],
      minLng = _cotKmBoundsLatLng2$[1],
      _cotKmBoundsLatLng2$2 = (0,slicedToArray/* default */.A)(_cotKmBoundsLatLng2[1], 2),
      maxLat = _cotKmBoundsLatLng2$2[0],
      maxLng = _cotKmBoundsLatLng2$2[1];
    return [[minLat, minLng], [minLat, maxLng], [maxLat, maxLng], [maxLat, minLng]];
  }, [visibleItems]);
  var fitOverview = (0,external_react_.useCallback)(function () {
    var map = mapInstanceRef.current;
    if (!map) return;
    void (0,shared_map/* fitIsolateSelection */.bL)(map, {
      isolatedId: null,
      tracks: isolateTracks,
      overviewPath: overviewPath,
      delayMs: 40
    }).then(function (ok) {
      if (!ok) {
        try {
          map.fitBounds(cotKmBoundsLatLng(), {
            padding: [40, 40],
            maxZoom: 13
          });
        } catch (_unused2) {
          ;(0,shared_map/* fitVnClipMap */.QP)(map);
        }
      }
    });
  }, [isolateTracks, overviewPath]);
  var loadViewport = (0,external_react_.useCallback)(/*#__PURE__*/(0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee7() {
    var _map$getZoom, _map$getZoom2, _viewportAbortRef$cur;
    var map, zoom, bbox, lod, _zoomFocusLlRef$curre, slat, slng, selectedEarly, selectedKeyEarly, scaleEarly, isolatedEarly, routeKeyEarly, clusterKeyEarly, abort, gen, isStale, isolated, cache, selected, paintCorridor, wantSnapCorridor, wantFetchCorridor, fetching, featuresToItems, raw, parsed, summary, fullTypes, largeTypes, viewKey, sameLod, holdBox, holdLl, clusterFetchBbox, viewDetailBbox, fetchBbox, staleDetail, fetchedCoverage, corridorBbox, corridorStale, needCorridorFetch, flattenDetail, loadDetailChunk, selectedKey, scale, routeKey, clusterKey, clusterScope, wantClusters, clusterTypes, mergeClustersForSelected, cachedClusters, missingClusterTypes, needClusters, orderedDetail, needDetail, _iterator5, _step5, t, firstJobs, _iterator6, _step6, _loop, nextClusters, detailItems, holdId, geo, focusType, isFocusRow, focusTypes, restTypes, clusterFocus, drain, first, second, fullItemsEarly, corridorEarly, earlyDb, earlySig, _holdId, fullItems, corridorItems, dbItems, dbSig, morePin, _t3, _t4;
    return regenerator_default().wrap(function (_context8) {
      while (1) switch (_context8.prev = _context8.next) {
        case 0:
          map = mapInstanceRef.current;
          if (map !== null && map !== void 0 && map.getBounds) {
            _context8.next = 1;
            break;
          }
          return _context8.abrupt("return");
        case 1:
          zoom = (_map$getZoom = (_map$getZoom2 = map.getZoom) === null || _map$getZoom2 === void 0 ? void 0 : _map$getZoom2.call(map)) !== null && _map$getZoom !== void 0 ? _map$getZoom : VN_ZOOM;
          bbox = boundsToBbox(map.getBounds());
          lod = lodFromZoom(zoom);
          setLodMode(lod);
          // Chỉ bỏ hold khi zoom RA khỏi detail. Click cụm + setView còn ở corridor
          // từng xóa hold → geojson không theo loại/ô → cụm 56 không hiện pin
          // (GAP-MAP-CLUSTER-HOLD-01).
          if (lod !== 'detail' && lastLodRef.current === 'detail') {
            clearClusterFocus();
          }
          if ((clusterHoldRef.current || clusterFocusActiveRef.current) && zoomFocusLlRef.current && map.getBounds) {
            _zoomFocusLlRef$curre = (0,slicedToArray/* default */.A)(zoomFocusLlRef.current, 2), slat = _zoomFocusLlRef$curre[0], slng = _zoomFocusLlRef$curre[1];
            if (!latLngInPaddedBounds(slat, slng, map.getBounds(), 0.35, 0.05)) {
              clearClusterFocus();
            }
          }
          selectedEarly = selectedLayerSet(layersVisibleRef.current);
          selectedKeyEarly = (0,toConsumableArray/* default */.A)(selectedEarly).sort().join(',') || 'none';
          scaleEarly = clusterScale(zoom);
          isolatedEarly = isolatedLayerRef.current;
          routeKeyEarly = routeFilterRef.current.trim();
          clusterKeyEarly = lod === 'cluster' ? "national|".concat(scaleEarly, "|").concat(isolatedEarly || selectedKeyEarly, "|").concat(routeKeyEarly) : "".concat(viewportTileKey(zoom, bbox, lod), "|").concat(scaleEarly, "|").concat(isolatedEarly || selectedKeyEarly, "|").concat(routeKeyEarly);
          if (!(lod === 'cluster' && clusterFetchInflightKeyRef.current === clusterKeyEarly && viewportAbortRef.current)) {
            _context8.next = 2;
            break;
          }
          return _context8.abrupt("return");
        case 2:
          if (!(lod === 'cluster' && lastClusterKeyRef.current === clusterKeyEarly && clusterFeaturesRef.current.length > 0)) {
            _context8.next = 3;
            break;
          }
          return _context8.abrupt("return");
        case 3:
          if (!(lod === 'corridor' && lastLodRef.current === 'corridor' && lastClusterKeyRef.current === clusterKeyEarly && clusterFeaturesRef.current.length > 0 && lastBboxRef.current && !shouldReloadCorridorClusters({
            lastLod: lastLodRef.current,
            lastLoadedBbox: lastBboxRef.current,
            viewBbox: bbox
          }))) {
            _context8.next = 4;
            break;
          }
          return _context8.abrupt("return");
        case 4:
          (_viewportAbortRef$cur = viewportAbortRef.current) === null || _viewportAbortRef$cur === void 0 || _viewportAbortRef$cur.abort();
          if (lod === 'cluster') {
            clusterFetchInflightKeyRef.current = clusterKeyEarly;
          } else {
            clusterFetchInflightKeyRef.current = '';
          }
          abort = new AbortController();
          viewportAbortRef.current = abort;
          gen = ++viewportGenRef.current;
          isStale = function isStale() {
            return abort.signal.aborted || gen !== viewportGenRef.current;
          };
          isolated = isolatedLayerRef.current;
          cache = typePlanCacheRef.current;
          selected = selectedLayerSet(layersVisibleRef.current);
          paintCorridor = selected.has(gisDrawHelpers/* ROUTE_LAYER_CODE */.wp) && (!isolated || isolated === gisDrawHelpers/* ROUTE_LAYER_CODE */.wp);
          wantSnapCorridor = selected.size > 0 && lod !== 'cluster';
          wantFetchCorridor = paintCorridor || wantSnapCorridor;
          fetching = new Set();
          featuresToItems = function featuresToItems(features) {
            return (features || []).map(gisDrawHelpers/* featureToSaved */.hD).filter(function (x) {
              return x != null && (0,gisDrawHelpers/* isDbInventoryItem */.q$)(x);
            });
          };
          _context8.prev = 5;
          if (cache.summary) {
            _context8.next = 8;
            break;
          }
          setOverlayStatus('summary…');
          _context8.next = 6;
          return gisService/* gisService */.f.getSummaryByType(routeFilterRef.current.trim() || undefined);
        case 6:
          raw = _context8.sent;
          if (!isStale()) {
            _context8.next = 7;
            break;
          }
          return _context8.abrupt("return");
        case 7:
          parsed = normalizeTypeSummary(raw);
          cache.summary = parsed.items;
          setTypeSummary(parsed.items);
        case 8:
          summary = cache.summary || [];
          fullTypes = filterSelectedTypes(typesForMode(summary, 'full', isolated).filter(function (t) {
            return !(0,gisDrawHelpers/* isRouteLayerCode */._$)(t.layerCode);
          }), selected);
          largeTypes = filterSelectedTypes(typesForMode(summary, 'cluster', isolated).filter(function (t) {
            return !(0,gisDrawHelpers/* isRouteLayerCode */._$)(t.layerCode);
          }), selected);
          viewKey = viewportTileKey(zoom, bbox, lod);
          sameLod = lod === lastLodRef.current;
          holdBox = clusterHoldRef.current ? zoomFocusBoundsRef.current : null;
          holdLl = clusterHoldRef.current ? zoomFocusLlRef.current : null;
          clusterFetchBbox = lod === 'cluster' ? '' : padBbox(bbox, 0.35);
          viewDetailBbox = padBbox(bbox, VIEWPORT_PAD_RATIO, DETAIL_BBOX_MIN_PAD);
          fetchBbox = lod === 'detail' ? clusterFocusActiveRef.current || clusterHoldRef.current ? clusterHoldFetchBbox(holdLl, holdBox, viewDetailBbox) : viewDetailBbox : bbox;
          staleDetail = shouldReloadDetail({
            lastLod: lastLodRef.current,
            lastLoadedBbox: lastBboxRef.current,
            viewBbox: fetchBbox
          });
          if (!staleDetail && lastLodRef.current === 'detail' && lastBboxRef.current) {
            fetchBbox = lastBboxRef.current;
          }
          fetchedCoverage = false;
          corridorBbox = paintCorridor || lod === 'cluster' ? 'national' : padBbox(bbox, 0.45);
          corridorStale = !cache.corridor || (lod === 'cluster' ? cache.corridorBbox !== 'national' : cache.corridorBbox !== 'national' && (!cache.corridorBbox || !bboxCovers(cache.corridorBbox, bbox)));
          needCorridorFetch = wantFetchCorridor && corridorStale;
          flattenDetail = function flattenDetail() {
            return sortTypesForDetail(largeTypes, zoomFocusTypeRef.current).flatMap(function (t) {
              return detailByTypeRef.current.get(t.type) || [];
            });
          };
          loadDetailChunk = /*#__PURE__*/function () {
            var _ref3 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2(types, budgetLeft) {
              var _iterator, _step, t, skip, take, geo, items, prev, seen, merged, _iterator2, _step2, it, rawCount, more, _t, _t2;
              return regenerator_default().wrap(function (_context2) {
                while (1) switch (_context2.prev = _context2.next) {
                  case 0:
                    // Cụm: fetch theo bbox ô (+ GPS mẫu). Lọc tuyến/ô trên FE — cấm ApplyRoute bỏ miss count.
                    _iterator = GisDrawLivePage_createForOfIteratorHelper(types);
                    _context2.prev = 1;
                    _iterator.s();
                  case 2:
                    if ((_step = _iterator.n()).done) {
                      _context2.next = 17;
                      break;
                    }
                    t = _step.value;
                    if (!(abort.signal.aborted || budgetLeft <= 0)) {
                      _context2.next = 3;
                      break;
                    }
                    return _context2.abrupt("continue", 17);
                  case 3:
                    if (!(detailHasMoreRef.current.get(t.type) === false)) {
                      _context2.next = 4;
                      break;
                    }
                    return _context2.abrupt("continue", 16);
                  case 4:
                    skip = detailSkipRef.current.get(t.type) || 0;
                    take = Math.min(DETAIL_PAGE, budgetLeft);
                    if (!(take <= 0)) {
                      _context2.next = 5;
                      break;
                    }
                    return _context2.abrupt("continue", 17);
                  case 5:
                    _context2.next = 6;
                    return gisService/* gisService */.f.getGeoJson(t.type, GisDrawLivePage_objectSpread({
                      bbox: fetchBbox,
                      lod: 'detail',
                      skip: skip,
                      take: take
                    }, routeFilterRef.current.trim() ? {
                      route: routeFilterRef.current.trim()
                    } : {}));
                  case 6:
                    geo = _context2.sent;
                    if (!isStale()) {
                      _context2.next = 7;
                      break;
                    }
                    return _context2.abrupt("return");
                  case 7:
                    items = featuresToItems(geo.features);
                    prev = detailByTypeRef.current.get(t.type) || [];
                    seen = new Set(prev.map(function (x) {
                      return x.id;
                    }));
                    merged = prev.slice();
                    _iterator2 = GisDrawLivePage_createForOfIteratorHelper(items);
                    _context2.prev = 8;
                    _iterator2.s();
                  case 9:
                    if ((_step2 = _iterator2.n()).done) {
                      _context2.next = 12;
                      break;
                    }
                    it = _step2.value;
                    if (!seen.has(it.id)) {
                      _context2.next = 10;
                      break;
                    }
                    return _context2.abrupt("continue", 11);
                  case 10:
                    seen.add(it.id);
                    merged.push(it);
                  case 11:
                    _context2.next = 9;
                    break;
                  case 12:
                    _context2.next = 14;
                    break;
                  case 13:
                    _context2.prev = 13;
                    _t = _context2["catch"](8);
                    _iterator2.e(_t);
                  case 14:
                    _context2.prev = 14;
                    _iterator2.f();
                    return _context2.finish(14);
                  case 15:
                    detailByTypeRef.current.set(t.type, merged);
                    rawCount = (geo.features || []).length;
                    detailSkipRef.current.set(t.type, skip + rawCount);
                    more = typeof geo.hasMore === 'boolean' ? geo.hasMore : rawCount >= take;
                    detailHasMoreRef.current.set(t.type, more);
                    budgetLeft -= items.length;
                  case 16:
                    _context2.next = 2;
                    break;
                  case 17:
                    _context2.next = 19;
                    break;
                  case 18:
                    _context2.prev = 18;
                    _t2 = _context2["catch"](1);
                    _iterator.e(_t2);
                  case 19:
                    _context2.prev = 19;
                    _iterator.f();
                    return _context2.finish(19);
                  case 20:
                  case "end":
                    return _context2.stop();
                }
              }, _callee2, null, [[1, 18, 19, 20], [8, 13, 14, 15]]);
            }));
            return function loadDetailChunk(_x, _x2) {
              return _ref3.apply(this, arguments);
            };
          }();
          selectedKey = (0,toConsumableArray/* default */.A)(selected).sort().join(',') || 'none';
          scale = clusterScale(zoom);
          routeKey = routeFilterRef.current.trim();
          clusterKey = lod === 'cluster' ? "national|".concat(scale, "|").concat(isolated || selectedKey, "|").concat(routeKey) : "".concat(viewKey, "|").concat(scale, "|").concat(isolated || selectedKey, "|").concat(routeKey);
          clusterScope = "".concat(lod === 'cluster' && !routeKey ? 'national' : viewKey, "|").concat(routeKey);
          if (clusterScopeRef.current !== clusterScope) {
            clusterByTypeRef.current = new Map();
            clusterScopeRef.current = clusterScope;
          }
          wantClusters = largeTypes.length > 0 && (!isolated || isolated !== gisDrawHelpers/* ROUTE_LAYER_CODE */.wp) && !isDetailZoom(zoom);
          clusterTypes = isolated ? [isolated] : (0,toConsumableArray/* default */.A)(new Set(largeTypes.map(function (t) {
            return t.type;
          }).filter(Boolean)));
          mergeClustersForSelected = function mergeClustersForSelected(types) {
            var seen = new Set();
            var out = [];
            var _iterator3 = GisDrawLivePage_createForOfIteratorHelper(types),
              _step3;
            try {
              for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                var t = _step3.value;
                var _iterator4 = GisDrawLivePage_createForOfIteratorHelper(clusterByTypeRef.current.get(t) || []),
                  _step4;
                try {
                  for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
                    var _feat$properties;
                    var feat = _step4.value;
                    var id = String(feat.id || ((_feat$properties = feat.properties) === null || _feat$properties === void 0 ? void 0 : _feat$properties.id) || '');
                    if (id && seen.has(id)) continue;
                    if (id) seen.add(id);
                    out.push(feat);
                  }
                } catch (err) {
                  _iterator4.e(err);
                } finally {
                  _iterator4.f();
                }
              }
            } catch (err) {
              _iterator3.e(err);
            } finally {
              _iterator3.f();
            }
            return out;
          };
          cachedClusters = mergeClustersForSelected(clusterTypes);
          missingClusterTypes = clusterTypes.filter(function (t) {
            return !clusterByTypeRef.current.has(t);
          });
          needClusters = wantClusters && missingClusterTypes.length > 0;
          orderedDetail = sortTypesForDetail(largeTypes, zoomFocusTypeRef.current);
          if (isDetailZoom(zoom) && staleDetail) {
            detailByTypeRef.current = new Map();
            detailSkipRef.current = new Map();
            detailHasMoreRef.current = new Map();
          }
          needDetail = isDetailZoom(zoom) && largeTypes.length > 0 && (!isolated || isolated !== gisDrawHelpers/* ROUTE_LAYER_CODE */.wp) && flattenDetail().length < DETAIL_FETCH_CAP && (staleDetail || orderedDetail.some(function (t) {
            return detailHasMoreRef.current.get(t.type) !== false;
          }));
          if (needCorridorFetch) fetching.add(gisDrawHelpers/* ROUTE_LAYER_CODE */.wp);
          _iterator5 = GisDrawLivePage_createForOfIteratorHelper(fullTypes);
          try {
            for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
              t = _step5.value;
              if (!cache.fullByType.has(t.type)) fetching.add(t.type);
            }
          } catch (err) {
            _iterator5.e(err);
          } finally {
            _iterator5.f();
          }
          if (needClusters || needDetail) {
            largeTypes.forEach(function (t) {
              return fetching.add(t.type);
            });
          }
          setFetchingLayers(new Set(fetching));
          firstJobs = [];
          _iterator6 = GisDrawLivePage_createForOfIteratorHelper(fullTypes);
          _context8.prev = 9;
          _loop = /*#__PURE__*/regenerator_default().mark(function _loop() {
            var t;
            return regenerator_default().wrap(function (_context7) {
              while (1) switch (_context7.prev = _context7.next) {
                case 0:
                  t = _step6.value;
                  if (!cache.fullByType.has(t.type)) {
                    _context7.next = 1;
                    break;
                  }
                  return _context7.abrupt("return", 1);
                case 1:
                  firstJobs.push((0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee6() {
                    var geo;
                    return regenerator_default().wrap(function (_context6) {
                      while (1) switch (_context6.prev = _context6.next) {
                        case 0:
                          _context6.next = 1;
                          return gisService/* gisService */.f.loadGeoJsonBatched(t.type, {
                            lod: 'full'
                          }, {
                            signal: abort.signal
                          });
                        case 1:
                          geo = _context6.sent;
                          if (!isStale()) {
                            _context6.next = 2;
                            break;
                          }
                          return _context6.abrupt("return");
                        case 2:
                          cache.fullByType.set(t.type, featuresToItems(geo.features));
                        case 3:
                        case "end":
                          return _context6.stop();
                      }
                    }, _callee6);
                  }))());
                case 2:
                case "end":
                  return _context7.stop();
              }
            }, _loop);
          });
          _iterator6.s();
        case 10:
          if ((_step6 = _iterator6.n()).done) {
            _context8.next = 13;
            break;
          }
          return _context8.delegateYield(_loop(), "t0", 11);
        case 11:
          if (!_context8.t0) {
            _context8.next = 12;
            break;
          }
          return _context8.abrupt("continue", 12);
        case 12:
          _context8.next = 10;
          break;
        case 13:
          _context8.next = 15;
          break;
        case 14:
          _context8.prev = 14;
          _t3 = _context8["catch"](9);
          _iterator6.e(_t3);
        case 15:
          _context8.prev = 15;
          _iterator6.f();
          return _context8.finish(15);
        case 16:
          nextClusters = cachedClusters.slice();
          detailItems = [];
          if (!largeTypes.length || isolated && isolated === gisDrawHelpers/* ROUTE_LAYER_CODE */.wp) {
            nextClusters = [];
          } else if (isDetailZoom(zoom)) {
            holdId = zoomFocusClusterIdRef.current;
            nextClusters = clusterHoldRef.current ? clusterFeaturesRef.current.filter(function (f) {
              var _f$properties;
              if (!holdId) return true;
              return String(f.id || ((_f$properties = f.properties) === null || _f$properties === void 0 ? void 0 : _f$properties.id) || '') === holdId;
            }) : cachedClusters.slice();
          } else {
            detailByTypeRef.current = new Map();
            detailSkipRef.current = new Map();
            detailHasMoreRef.current = new Map();
            if (needClusters) {
              firstJobs.push((0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4() {
                return regenerator_default().wrap(function (_context4) {
                  while (1) switch (_context4.prev = _context4.next) {
                    case 0:
                      setOverlayStatus('cụm vùng…');
                      clusterFetchInflightKeyRef.current = clusterKey;
                      _context4.next = 1;
                      return Promise.all(missingClusterTypes.map(/*#__PURE__*/function () {
                        var _ref5 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3(layer) {
                          var fc, feats;
                          return regenerator_default().wrap(function (_context3) {
                            while (1) switch (_context3.prev = _context3.next) {
                              case 0:
                                _context3.next = 1;
                                return (0,gisService/* getGisClusters */.P)(GisDrawLivePage_objectSpread(GisDrawLivePage_objectSpread({
                                  zoom: zoom,
                                  layer: layer
                                }, lod === 'cluster' ? {} : {
                                  bbox: padBbox(bbox, 0.35)
                                }), routeFilterRef.current.trim() ? {
                                  route: routeFilterRef.current.trim()
                                } : {}));
                              case 1:
                                fc = _context3.sent;
                                feats = fc.features || [];
                                clusterByTypeRef.current.set(layer, feats);
                              case 2:
                              case "end":
                                return _context3.stop();
                            }
                          }, _callee3);
                        }));
                        return function (_x3) {
                          return _ref5.apply(this, arguments);
                        };
                      }()));
                    case 1:
                      if (!isStale()) {
                        _context4.next = 2;
                        break;
                      }
                      return _context4.abrupt("return");
                    case 2:
                      nextClusters = mergeClustersForSelected(clusterTypes);
                      fetchedCoverage = nextClusters.length > 0;
                    case 3:
                    case "end":
                      return _context4.stop();
                  }
                }, _callee4);
              }))());
            } else {
              nextClusters = cachedClusters.slice();
            }
          }
          _context8.next = 17;
          return Promise.all(firstJobs);
        case 17:
          if (!isStale()) {
            _context8.next = 18;
            break;
          }
          return _context8.abrupt("return");
        case 18:
          if (!needCorridorFetch) {
            _context8.next = 21;
            break;
          }
          setOverlayStatus('tuyến…');
          _context8.next = 19;
          return gisService/* gisService */.f.getGeoJson(gisDrawHelpers/* ROUTE_LAYER_CODE */.wp, GisDrawLivePage_objectSpread(GisDrawLivePage_objectSpread({
            lod: 'corridor'
          }, lod === 'cluster' ? {} : {
            bbox: corridorBbox
          }), {}, {
            take: CORRIDOR_ROUTE_TAKE
          }, routeFilterRef.current.trim() ? {
            route: routeFilterRef.current.trim()
          } : {}));
        case 19:
          geo = _context8.sent;
          if (!isStale()) {
            _context8.next = 20;
            break;
          }
          return _context8.abrupt("return");
        case 20:
          cache.corridor = featuresToItems(geo.features);
          cache.corridorBbox = corridorBbox;
          linePaintSigRef.current = '';
        case 21:
          if (!(isDetailZoom(zoom) && largeTypes.length && (!isolated || isolated !== gisDrawHelpers/* ROUTE_LAYER_CODE */.wp))) {
            _context8.next = 28;
            break;
          }
          if (!needDetail) {
            _context8.next = 27;
            break;
          }
          fetchedCoverage = true;
          focusType = zoomFocusTypeRef.current;
          isFocusRow = function isFocusRow(t) {
            return sameAssetType(t.type, focusType) || sameAssetType(t.layerCode, focusType);
          };
          focusTypes = clusterFocusActiveRef.current && focusType ? orderedDetail.filter(isFocusRow) : [];
          restTypes = focusTypes.length ? orderedDetail.filter(function (t) {
            return !isFocusRow(t);
          }) : orderedDetail;
          clusterFocus = clusterFocusActiveRef.current && Boolean(focusType);
          drain = /*#__PURE__*/function () {
            var _ref6 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee5(types) {
              var more, before;
              return regenerator_default().wrap(function (_context5) {
                while (1) switch (_context5.prev = _context5.next) {
                  case 0:
                    if (!(types.length && flattenDetail().length < DETAIL_FETCH_CAP && !isStale())) {
                      _context5.next = 5;
                      break;
                    }
                    more = types.filter(function (t) {
                      return detailHasMoreRef.current.get(t.type) !== false;
                    });
                    if (more.length) {
                      _context5.next = 1;
                      break;
                    }
                    return _context5.abrupt("continue", 5);
                  case 1:
                    before = flattenDetail().length;
                    _context5.next = 2;
                    return loadDetailChunk(more, DETAIL_FETCH_CAP - before);
                  case 2:
                    if (!isStale()) {
                      _context5.next = 3;
                      break;
                    }
                    return _context5.abrupt("return");
                  case 3:
                    if (!(flattenDetail().length === before)) {
                      _context5.next = 4;
                      break;
                    }
                    return _context5.abrupt("continue", 5);
                  case 4:
                    _context5.next = 0;
                    break;
                  case 5:
                  case "end":
                    return _context5.stop();
                }
              }, _callee5);
            }));
            return function drain(_x4) {
              return _ref6.apply(this, arguments);
            };
          }();
          first = focusTypes.length ? focusTypes : restTypes.slice(0, 5);
          second = focusTypes.length ? restTypes : restTypes.slice(5);
          setOverlayStatus(focusTypes.length ? 'chi tiết cụm…' : 'chi tiết vùng…');
          _context8.next = 22;
          return drain(first);
        case 22:
          if (!isStale()) {
            _context8.next = 23;
            break;
          }
          return _context8.abrupt("return");
        case 23:
          detailItems = flattenDetail();
          fullItemsEarly = fullTypes.flatMap(function (t) {
            return cache.fullByType.get(t.type) || [];
          });
          corridorEarly = wantFetchCorridor ? cache.corridor || [] : [];
          earlyDb = [].concat((0,toConsumableArray/* default */.A)(corridorEarly), (0,toConsumableArray/* default */.A)(fullItemsEarly), (0,toConsumableArray/* default */.A)(detailItems));
          earlySig = earlyDb.map(function (x) {
            return x.id;
          }).join('|');
          if (earlySig !== dbItemSigRef.current) {
            dbItemSigRef.current = earlySig;
            setSaved(function (prev) {
              var local = prev.filter(function (s) {
                return !(0,gisDrawHelpers/* isDbInventoryItem */.q$)(s);
              });
              return [].concat((0,toConsumableArray/* default */.A)(local), (0,toConsumableArray/* default */.A)(earlyDb));
            });
          }
          if (clusterFocus) {
            _context8.next = 27;
            break;
          }
          _context8.next = 24;
          return drain(second);
        case 24:
          if (!isStale()) {
            _context8.next = 25;
            break;
          }
          return _context8.abrupt("return");
        case 25:
          _context8.next = 26;
          return drain(orderedDetail);
        case 26:
          if (!isStale()) {
            _context8.next = 27;
            break;
          }
          return _context8.abrupt("return");
        case 27:
          detailItems = flattenDetail();
          _holdId = zoomFocusClusterIdRef.current;
          nextClusters = clusterHoldRef.current ? clusterFeaturesRef.current.filter(function (f) {
            var _f$properties2;
            if (!_holdId) return true;
            return String(f.id || ((_f$properties2 = f.properties) === null || _f$properties2 === void 0 ? void 0 : _f$properties2.id) || '') === _holdId;
          }) : clusterFeaturesRef.current.slice();
        case 28:
          if (!isStale()) {
            _context8.next = 29;
            break;
          }
          return _context8.abrupt("return");
        case 29:
          fullItems = fullTypes.flatMap(function (t) {
            return cache.fullByType.get(t.type) || [];
          });
          corridorItems = wantFetchCorridor ? cache.corridor || [] : [];
          dbItems = [].concat((0,toConsumableArray/* default */.A)(corridorItems), (0,toConsumableArray/* default */.A)(fullItems), (0,toConsumableArray/* default */.A)(detailItems));
          dbSig = dbItems.map(function (x) {
            return x.id;
          }).join('|');
          lastLodRef.current = lod;
          if (fetchedCoverage) {
            lastBboxRef.current = lod === 'detail' ? fetchBbox : lod === 'corridor' ? clusterFetchBbox || bbox : bbox;
          }
          if (needClusters && clusterFetchInflightKeyRef.current === clusterKey) {
            clusterFetchInflightKeyRef.current = '';
          }
          clusterFeaturesRef.current = nextClusters;
          lastClusterKeyRef.current = nextClusters.length > 0 ? clusterKey : '';
          setClusterFeatures(nextClusters);
          if (dbSig !== dbItemSigRef.current) {
            dbItemSigRef.current = dbSig;
            setSaved(function (prev) {
              var local = prev.filter(function (s) {
                return !(0,gisDrawHelpers/* isDbInventoryItem */.q$)(s);
              });
              return [].concat((0,toConsumableArray/* default */.A)(local), (0,toConsumableArray/* default */.A)(dbItems));
            });
          }
          setApiMode('bff');
          morePin = isDetailZoom(zoom) && sortTypesForDetail(largeTypes, zoomFocusTypeRef.current).some(function (t) {
            return detailHasMoreRef.current.get(t.type) !== false;
          });
          setMsg(isDetailZoom(zoom) ? clusterFocusActiveRef.current && zoomFocusClusterCountRef.current > 0 ? "Tuy\u1EBFn ".concat(paintCorridor ? corridorItems.length : 0, " \xB7 c\u1EE5m ").concat(detailItems.filter(function (x) {
            var _x$props, _x$props2;
            var dumpLat = Number((_x$props = x.props) === null || _x$props === void 0 ? void 0 : _x$props.dumpLat);
            var dumpLng = Number((_x$props2 = x.props) === null || _x$props2 === void 0 ? void 0 : _x$props2.dumpLng);
            var p = (0,gisDrawHelpers/* geometryToPath */.dd)(x.geometry)[0];
            if (!p && !(Number.isFinite(dumpLat) && Number.isFinite(dumpLng))) return false;
            return pinMatchesClusterScope(Number.isFinite(dumpLat) ? dumpLat : p[0], Number.isFinite(dumpLng) ? dumpLng : p[1], (0,gisDrawHelpers/* itemTypeCode */.dn)(x), x.layerCode, (0,gisDrawHelpers/* canonRouteKey */.WQ)((0,gisDrawHelpers/* itemRouteKey */.Qu)(x)), {
              active: true,
              focusType: zoomFocusTypeRef.current,
              focusCanon: zoomFocusCanonRef.current,
              scale: zoomFocusScaleRef.current,
              cellI: zoomFocusCellIRef.current,
              cellJ: zoomFocusCellJRef.current,
              cell: zoomFocusBoundsRef.current,
              center: zoomFocusLlRef.current
            }, sameAssetType);
          }).length, "/").concat(zoomFocusClusterCountRef.current).concat(morePin ? ' · còn tải' : '') : "Tuy\u1EBFn ".concat(paintCorridor ? corridorItems.length : 0, " \xB7 \u0111\u1EE7 ").concat(fullItems.length, " \xB7 pin ").concat(detailItems.length).concat(morePin ? ' · còn tải' : '') : "Tuy\u1EBFn ".concat(paintCorridor ? corridorItems.length : 0, " \xB7 \u0111\u1EE7 ").concat(fullItems.length, " \xB7 ").concat(nextClusters.length, " c\u1EE5m v\xF9ng"));
          _context8.next = 31;
          break;
        case 30:
          _context8.prev = 30;
          _t4 = _context8["catch"](5);
          if (lod === 'cluster' && clusterFetchInflightKeyRef.current === clusterKeyEarly) {
            clusterFetchInflightKeyRef.current = '';
          }
          if (!isStale()) {
            setApiMode('local-seed');
            setMsg('BFF/API chưa sẵn — fallback local');
          }
        case 31:
          _context8.prev = 31;
          if (!isStale()) setFetchingLayers(new Set());
          return _context8.finish(31);
        case 32:
        case "end":
          return _context8.stop();
      }
    }, _callee7, null, [[5, 30, 31, 32], [9, 14, 15, 16]]);
  })), [clearClusterFocus]);
  loadViewportRef.current = loadViewport;
  isolatedLayerRef.current = isolatedLayer;
  clusterFeaturesRef.current = clusterFeatures;
  var loadSavedOntoMap = (0,external_react_.useCallback)(/*#__PURE__*/(0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee8() {
    var L, map, drawn, _map$getZoom3, _map$getZoom4, _lineRoutedRef$curren, _lineRoutedRef$curren2, _routeEndLayerRef$cur, myPaint, mapZoom, paintDetail, scope, pinInView, clusterFeatVisible, holdClusters, focusCid, focusTypeNow, hasFocusPins, hideClusterBubble, visClusters, emptyByRoute, syncClusterMarkers, selected, drawRouteLines, osrmPins, hiddenCorridor, pathHitsView, viewRank, byViewThenLen, visiblePaint, pendingPoints, pendingPolys, lineCandidates, _iterator8, _step8, _item3, isLine, wantLine, focusPinId, focusPinCode, pinRouteKeys, _i3, _pendingPoints, _item, k, _iterator9, _step9, _feat$properties7, feat, _k, osrmCandidates, liveOsrm, routed, indexedCandidates, missingCandidates, osrmPaint, bakedItems, indexedRest, lineItems, seededByRoute, pins, paintedPinCount, paintedFocusCount, dumpStack, syncPins, lineSig, pinSig, removeLineById, paintSnappedLine, applyLineGeometry, applyRoutedLatLngs, _overlayRef$current6, osrmFallback, unfinished, next, ends, tdIcon, _iterator10, _step10, _loop5, _ret4, snappedInView, _t5, _t6, _t7;
    return regenerator_default().wrap(function (_context0) {
      while (1) switch (_context0.prev = _context0.next) {
        case 0:
          L = window.L;
          map = mapInstanceRef.current;
          drawn = drawnRef.current;
          if (!(!L || !map || !drawn)) {
            _context0.next = 1;
            break;
          }
          return _context0.abrupt("return");
        case 1:
          _context0.prev = 1;
          myPaint = ++paintTokenRef.current;
          mapZoom = (_map$getZoom3 = (_map$getZoom4 = map.getZoom) === null || _map$getZoom4 === void 0 ? void 0 : _map$getZoom4.call(map)) !== null && _map$getZoom3 !== void 0 ? _map$getZoom3 : 0;
          paintDetail = isDetailZoom(mapZoom) || lodMode === 'detail';
          (0,shared_map/* ensureLinePanes */.u_)(map);
          (0,shared_map/* ensureAssetIconStyles */.sW)();
          scope = clusterFocusScope();
          pinInView = function pinInView(lat, lng, item) {
            var _map$getBounds;
            if (item && scope.active) {
              var _item$props, _item$props2;
              var dumpLat = Number((_item$props = item.props) === null || _item$props === void 0 ? void 0 : _item$props.dumpLat);
              var dumpLng = Number((_item$props2 = item.props) === null || _item$props2 === void 0 ? void 0 : _item$props2.dumpLng);
              var type = (0,gisDrawHelpers/* itemTypeCode */.dn)(item);
              var route = (0,gisDrawHelpers/* canonRouteKey */.WQ)((0,gisDrawHelpers/* itemRouteKey */.Qu)(item));
              var dumpOk = Number.isFinite(dumpLat) && Number.isFinite(dumpLng) && pinMatchesClusterScope(dumpLat, dumpLng, type, item.layerCode, route, scope, sameAssetType);
              if (dumpOk) return true;
              return pinMatchesClusterScope(lat, lng, type, item.layerCode, route, scope, sameAssetType);
            }
            var bounds = (_map$getBounds = map.getBounds) === null || _map$getBounds === void 0 ? void 0 : _map$getBounds.call(map);
            if (!bounds) return true;
            var minPad = paintDetail ? DETAIL_PIN_PAD_DEG : 0.002;
            var ratio = paintDetail ? 0.5 : 0.18;
            return latLngInPaddedBounds(lat, lng, bounds, ratio, minPad);
          };
          clusterFeatVisible = function clusterFeatVisible(feat) {
            var _feat$properties2, _feat$properties3, _feat$properties4;
            var lc = String(((_feat$properties2 = feat.properties) === null || _feat$properties2 === void 0 ? void 0 : _feat$properties2.layerCode) || '');
            var topType = String(((_feat$properties3 = feat.properties) === null || _feat$properties3 === void 0 ? void 0 : _feat$properties3.topType) || ((_feat$properties4 = feat.properties) === null || _feat$properties4 === void 0 ? void 0 : _feat$properties4.type) || '').trim().toUpperCase();
            if ((0,gisDrawHelpers/* isRouteLayerCode */._$)(lc)) return false;
            var vis = layersVisible[topType] === true || layersVisible[lc] === true || layersVisible[lc.toUpperCase()] === true;
            if (!vis) return false;
            if (isolatedLayer && isolatedLayer !== topType && isolatedLayer !== lc) {
              return false;
            }
            return true;
          };
          holdClusters = paintDetail && (clusterHoldRef.current || clusterFocusActiveRef.current);
          focusCid = zoomFocusClusterIdRef.current;
          focusTypeNow = zoomFocusTypeRef.current; // Đã có pin focus trên map → ẩn bubble cụm (cấm đợi N≥M — bubble đè pin).
          hasFocusPins = focusTypeNow ? (0,toConsumableArray/* default */.A)(pinByIdRef.current.keys()).some(function (id) {
            var it = savedRef.current.find(function (s) {
              return s.id === id;
            });
            if (!it) return true;
            return sameAssetType((0,gisDrawHelpers/* itemTypeCode */.dn)(it), focusTypeNow) || sameAssetType(it.layerCode, focusTypeNow);
          }) : pinByIdRef.current.size > 0;
          hideClusterBubble = paintDetail && clusterFocusActiveRef.current && (hasFocusPins || !clusterHoldRef.current);
          visClusters = hideClusterBubble ? [] : clusterFeatures.filter(function (feat) {
            if (!clusterFeatVisible(feat)) return false;
            if (holdClusters && focusCid) {
              var _feat$properties5;
              return String(feat.id || ((_feat$properties5 = feat.properties) === null || _feat$properties5 === void 0 ? void 0 : _feat$properties5.id) || '') === focusCid;
            }
            return true;
          });
          emptyByRoute = new Map();
          syncClusterMarkers = function syncClusterMarkers(_osrmByRoute, _seedByRoute) {
            if (myPaint !== paintTokenRef.current) return;
            var clusterGroup = clusterLayerRef.current;
            var wantedClusters = new Set();
            var _iterator7 = GisDrawLivePage_createForOfIteratorHelper(visClusters),
              _step7;
            try {
              var _loop2 = function _loop2() {
                  var _feat$properties6, _marker$on;
                  var feat = _step7.value;
                  var raw = clusterMarkerLatLng(feat);
                  if (!raw) return 0; // continue
                  var cid = String(feat.id || ((_feat$properties6 = feat.properties) === null || _feat$properties6 === void 0 ? void 0 : _feat$properties6.id) || '');
                  if (!cid) return 0; // continue
                  var props = feat.properties || {};
                  var routeKey = String(props.route || '');
                  var ll = raw;
                  if (!(0,gisDrawHelpers/* inVietnamMainland */.Um)(ll[0], ll[1])) return 0; // continue
                  if (lodMode !== 'cluster' && !holdClusters && !pinInView(ll[0], ll[1]) && !pinInView(raw[0], raw[1])) {
                    return 0; // continue
                  }
                  wantedClusters.add(cid);
                  var existing = clusterByIdRef.current.get(cid);
                  var markClusterLoad = function markClusterLoad(layer) {
                    var _layer$on;
                    var apply = function apply() {
                      var _layer$getElement;
                      var el = (_layer$getElement = layer.getElement) === null || _layer$getElement === void 0 ? void 0 : _layer$getElement.call(layer);
                      el === null || el === void 0 || el.classList.toggle('rmms-cluster-loading', clusterPulseRef.current);
                    };
                    apply();
                    (_layer$on = layer.on) === null || _layer$on === void 0 || _layer$on.call(layer, 'add', apply);
                  };
                  var onClusterClick = function onClusterClick() {
                    var _viewportAbortRef$cur2, _cellMeta$scale, _map$getZoom5, _map$getZoom6, _cellMeta$cellI, _cellMeta$cellJ, _map$getMaxZoom, _map$getMinZoom, _map$getZoom7, _map$getZoom8, _map$getZoom9, _map$getZoom0;
                    var topType = String(props.topType || props.type || '');
                    var sampleId = String(props.sampleId || '').trim();
                    var sample = String(props.sampleCode || props.code || '');
                    var canon = (0,gisDrawHelpers/* canonRouteKey */.WQ)(String(props.routeCanon || routeKey));
                    // GPS nhóm = GPS khảo sát 1 TS trong cụm — cấm tâm ô / Snap / OSRM.
                    var sampleLl = raw;
                    try {
                      var _map$closePopup;
                      (_map$closePopup = map.closePopup) === null || _map$closePopup === void 0 || _map$closePopup.call(map);
                    } catch (_unused5) {
                      /* ignore */
                    }
                    (_viewportAbortRef$cur2 = viewportAbortRef.current) === null || _viewportAbortRef$cur2 === void 0 || _viewportAbortRef$cur2.abort();
                    clusterFocusActiveRef.current = true;
                    clusterHoldRef.current = true;
                    clusterPulseRef.current = true;
                    zoomFocusClusterCountRef.current = Number(props.count) || 0;
                    zoomFocusTypeRef.current = topType;
                    zoomFocusSampleRef.current = sample;
                    zoomFocusIdRef.current = sampleId;
                    zoomFocusClusterIdRef.current = cid;
                    zoomFocusCanonRef.current = canon;
                    zoomFocusRouteRef.current = clusterRouteQuery(routeKey, canon);
                    zoomFocusLlRef.current = sampleLl;
                    var cellMeta = clusterCellFromProps(props, cid);
                    zoomFocusScaleRef.current = (_cellMeta$scale = cellMeta === null || cellMeta === void 0 ? void 0 : cellMeta.scale) !== null && _cellMeta$scale !== void 0 ? _cellMeta$scale : clusterScale((_map$getZoom5 = (_map$getZoom6 = map.getZoom) === null || _map$getZoom6 === void 0 ? void 0 : _map$getZoom6.call(map)) !== null && _map$getZoom5 !== void 0 ? _map$getZoom5 : VN_ZOOM);
                    zoomFocusCellIRef.current = (_cellMeta$cellI = cellMeta === null || cellMeta === void 0 ? void 0 : cellMeta.cellI) !== null && _cellMeta$cellI !== void 0 ? _cellMeta$cellI : -1;
                    zoomFocusCellJRef.current = (_cellMeta$cellJ = cellMeta === null || cellMeta === void 0 ? void 0 : cellMeta.cellJ) !== null && _cellMeta$cellJ !== void 0 ? _cellMeta$cellJ : -1;
                    zoomFocusBoundsRef.current = cellMeta ? {
                      south: cellMeta.south,
                      west: cellMeta.west,
                      north: cellMeta.north,
                      east: cellMeta.east
                    } : clusterCellBounds(props);
                    clusterFeaturesRef.current = [feat];
                    lastBboxRef.current = '';
                    lastClusterKeyRef.current = '';
                    detailSkipRef.current = new Map();
                    detailHasMoreRef.current = new Map();
                    detailByTypeRef.current = new Map();
                    dbItemSigRef.current = '';
                    setSaved(function (prev) {
                      return prev.filter(function (s) {
                        return !(0,gisDrawHelpers/* isDbInventoryItem */.q$)(s);
                      });
                    });
                    var pins = pinLayerRef.current;
                    for (var _i2 = 0, _arr2 = (0,toConsumableArray/* default */.A)(pinByIdRef.current); _i2 < _arr2.length; _i2++) {
                      var _arr2$_i = (0,slicedToArray/* default */.A)(_arr2[_i2], 2),
                        _id = _arr2$_i[0],
                        layer = _arr2$_i[1];
                      try {
                        pins === null || pins === void 0 || pins.removeLayer(layer);
                      } catch (_unused6) {
                        /* gone */
                      }
                      pinByIdRef.current.delete(_id);
                    }
                    setClusterFeatures([feat]);
                    try {
                      inspectItemRef.current(clusterSampleSaved(props, sampleLl));
                    } catch (_unused7) {
                      /* ignore */
                    }
                    var maxZ = Number((_map$getMaxZoom = map.getMaxZoom) === null || _map$getMaxZoom === void 0 ? void 0 : _map$getMaxZoom.call(map)) || shared_map/* VN_CLIP_MAX_ZOOM */.fz;
                    var minZ = Number((_map$getMinZoom = map.getMinZoom) === null || _map$getMinZoom === void 0 ? void 0 : _map$getMinZoom.call(map)) || shared_map/* VN_CLIP_MIN_ZOOM */.DA;
                    var target = (0,gisMapRuntime/* clusterDetailTargetZoom */.QA)(maxZ, minZ);
                    var nextZ = Math.max((_map$getZoom7 = (_map$getZoom8 = map.getZoom) === null || _map$getZoom8 === void 0 ? void 0 : _map$getZoom8.call(map)) !== null && _map$getZoom7 !== void 0 ? _map$getZoom7 : 0, target);
                    var alreadyDetail = ((_map$getZoom9 = (_map$getZoom0 = map.getZoom) === null || _map$getZoom0 === void 0 ? void 0 : _map$getZoom0.call(map)) !== null && _map$getZoom9 !== void 0 ? _map$getZoom9 : 0) >= target;
                    skipNextMoveLoadRef.current = !alreadyDetail;
                    map.setView(sampleLl, nextZ);
                    if (alreadyDetail) {
                      void loadViewportRef.current();
                    }
                  };
                  if (existing) {
                    var _unbindPopup, _ref9, _off, _ref0, _existing$on;
                    existing.setLatLng(ll);
                    (_unbindPopup = (_ref9 = existing).unbindPopup) === null || _unbindPopup === void 0 || _unbindPopup.call(_ref9);
                    (_off = (_ref0 = existing).off) === null || _off === void 0 || _off.call(_ref0, 'click');
                    (_existing$on = existing.on) === null || _existing$on === void 0 || _existing$on.call(existing, 'click', onClusterClick);
                    markClusterLoad(existing);
                    return 0; // continue
                  }
                  var count = Number(props.count) || 0;
                  var assetCode = String(props.assetCode || 'TS');
                  var icon = (0,shared_map/* createClusterLeafletIcon */.lV)(L, count, assetCode);
                  if (!icon) return 0; // continue
                  var typeLabel = (0,shared_map/* typeLabel */.Dd)(String(props.topType || '')) || (0,shared_map/* assetMeta */.MA)(assetCode).label;
                  var sample = String(props.sampleCode || props.code || '');
                  var marker = L.marker(ll, GisDrawLivePage_objectSpread(GisDrawLivePage_objectSpread({
                    icon: icon
                  }, shared_map/* ASSET_DISPLAY_MARKER_OPTS */.sB), {}, {
                    zIndexOffset: 800,
                    title: "".concat(typeLabel, " \xB7 ").concat((0,mapAssetIcons/* formatClusterCount */.L6)(count), " \xB7 ").concat(sample)
                  }));
                  (_marker$on = marker.on) === null || _marker$on === void 0 || _marker$on.call(marker, 'click', onClusterClick);
                  clusterGroup === null || clusterGroup === void 0 || clusterGroup.addLayer(marker);
                  clusterByIdRef.current.set(cid, marker);
                  markClusterLoad(marker);
                },
                _ret;
              for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
                _ret = _loop2();
                if (_ret === 0) continue;
              }
            } catch (err) {
              _iterator7.e(err);
            } finally {
              _iterator7.f();
            }
            for (var _i = 0, _arr = (0,toConsumableArray/* default */.A)(clusterByIdRef.current); _i < _arr.length; _i++) {
              var _arr$_i = (0,slicedToArray/* default */.A)(_arr[_i], 2),
                id = _arr$_i[0],
                marker = _arr$_i[1];
              if (wantedClusters.has(id)) continue;
              try {
                clusterGroup === null || clusterGroup === void 0 || clusterGroup.removeLayer(marker);
              } catch (_unused4) {
                /* gone */
              }
              clusterByIdRef.current.delete(id);
            }
          };
          selected = selectedLayerSet(layersVisible);
          drawRouteLines = selected.has(gisDrawHelpers/* ROUTE_LAYER_CODE */.wp) && (!isolatedLayer || isolatedLayer === gisDrawHelpers/* ROUTE_LAYER_CODE */.wp);
          osrmPins = lodMode !== 'cluster';
          hiddenCorridor = osrmPins && selected.size > 0 && !selected.has(gisDrawHelpers/* ROUTE_LAYER_CODE */.wp) ? savedRef.current.filter(function (s) {
            return (0,gisDrawHelpers/* isDbInventoryItem */.q$)(s) && (0,gisDrawHelpers/* isRouteLayerCode */._$)(s.layerCode);
          }) : [];
          pathHitsView = function pathHitsView(item) {
            var _map$getBounds2;
            var p = (0,gisDrawHelpers/* geometryToPath */.dd)(item.geometry);
            if (p.length < 2) return false;
            if (p.some(function (_ref1) {
              var _ref10 = (0,slicedToArray/* default */.A)(_ref1, 2),
                lat = _ref10[0],
                lng = _ref10[1];
              return pinInView(lat, lng);
            })) return true;
            var bounds = (_map$getBounds2 = map.getBounds) === null || _map$getBounds2 === void 0 ? void 0 : _map$getBounds2.call(map);
            if (!bounds) return false;
            return (0,gisDrawHelpers/* pathBboxOverlapsBounds */.Qt)(p, bounds, lodMode === 'detail' ? 0.5 : 0.35, lodMode === 'detail' ? DETAIL_PIN_PAD_DEG : DETAIL_BBOX_MIN_PAD);
          };
          viewRank = function viewRank(item) {
            var p = (0,gisDrawHelpers/* geometryToPath */.dd)(item.geometry);
            if ((0,gisDrawHelpers/* pathFullyInView */._A)(p, pinInView)) return 0;
            if (pathHitsView(item)) return 1;
            return 2;
          };
          byViewThenLen = function byViewThenLen(a, b) {
            var d = viewRank(a) - viewRank(b);
            if (d !== 0) return d;
            var la = (0,gisDrawHelpers/* geometryToPath */.dd)(a.geometry).length;
            var lb = (0,gisDrawHelpers/* geometryToPath */.dd)(b.geometry).length;
            if (lodMode === 'cluster') return lb - la;
            return la - lb;
          };
          visiblePaint = (0,gisDrawHelpers/* expandLineItemsOnJump */.yE)(visibleItems, {
            skipSplit: true
          });
          pendingPoints = [];
          pendingPolys = [];
          lineCandidates = [];
          _iterator8 = GisDrawLivePage_createForOfIteratorHelper(visiblePaint);
          _context0.prev = 2;
          _iterator8.s();
        case 3:
          if ((_step8 = _iterator8.n()).done) {
            _context0.next = 8;
            break;
          }
          _item3 = _step8.value;
          if (!((0,gisDrawHelpers/* isRouteLayerCode */._$)(_item3.layerCode) && _item3.geometry.type === 'Point')) {
            _context0.next = 4;
            break;
          }
          return _context0.abrupt("continue", 7);
        case 4:
          if (!(_item3.geometry.type === 'Point')) {
            _context0.next = 5;
            break;
          }
          pendingPoints.push(_item3);
          return _context0.abrupt("continue", 7);
        case 5:
          isLine = _item3.geometry.type === 'LineString' || _item3.geometry.type === 'MultiLineString';
          if (!(isLine && (0,gisDrawHelpers/* geometryToPath */.dd)(_item3.geometry).length >= 2)) {
            _context0.next = 6;
            break;
          }
          wantLine = (0,gisDrawHelpers/* isRouteLayerCode */._$)(_item3.layerCode) ? drawRouteLines : osrmPins;
          if (wantLine && ((0,gisDrawHelpers/* isOsrmBakedItem */.GZ)(_item3) || pathHitsView(_item3))) {
            lineCandidates.push(_item3);
          }
          return _context0.abrupt("continue", 7);
        case 6:
          if (!isLine) pendingPolys.push(_item3);
        case 7:
          _context0.next = 3;
          break;
        case 8:
          _context0.next = 10;
          break;
        case 9:
          _context0.prev = 9;
          _t5 = _context0["catch"](2);
          _iterator8.e(_t5);
        case 10:
          _context0.prev = 10;
          _iterator8.f();
          return _context0.finish(10);
        case 11:
          focusPinId = zoomFocusIdRef.current;
          focusPinCode = zoomFocusSampleRef.current;
          pendingPoints.sort(function (a, b) {
            var hit = function hit(x) {
              return focusPinId && x.id === focusPinId || focusPinCode && (x.code === focusPinCode || x.id === focusPinCode) ? 0 : 1;
            };
            return hit(a) - hit(b);
          });
          lineCandidates.sort(byViewThenLen);
          pinRouteKeys = new Set();
          for (_i3 = 0, _pendingPoints = pendingPoints; _i3 < _pendingPoints.length; _i3++) {
            _item = _pendingPoints[_i3];
            k = (0,gisDrawHelpers/* itemRouteKey */.Qu)(_item);
            if (k) pinRouteKeys.add(k);
          }
          _iterator9 = GisDrawLivePage_createForOfIteratorHelper(visClusters);
          try {
            for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
              feat = _step9.value;
              _k = (0,gisDrawHelpers/* canonRouteKey */.WQ)(String(((_feat$properties7 = feat.properties) === null || _feat$properties7 === void 0 ? void 0 : _feat$properties7.route) || ''));
              if (_k) pinRouteKeys.add(_k);
            }
          } catch (err) {
            _iterator9.e(err);
          } finally {
            _iterator9.f();
          }
          osrmCandidates = (0,gisDrawHelpers/* expandLineItemsOnJump */.yE)([].concat((0,toConsumableArray/* default */.A)(visibleItems), (0,toConsumableArray/* default */.A)(hiddenCorridor))).filter(pathHitsView);
          liveOsrm = lodMode !== 'cluster' && !(0,osrmCenterline/* isPublicOsrmBase */.eJ)();
          routed = (0,gisDrawHelpers/* seedBakedRoutedLines */.ZD)((0,gisDrawHelpers/* expandLineItemsOnJump */.yE)([].concat((0,toConsumableArray/* default */.A)(visiblePaint), (0,toConsumableArray/* default */.A)(hiddenCorridor)), {
            skipSplit: true
          }), lineRoutedRef.current || (0,gisDrawHelpers/* emptyRoutedLines */.y8)());
          if (paintDetail) {
            _context0.next = 14;
            break;
          }
          _context0.next = 12;
          return (0,gisDrawHelpers/* hydrateRoutedLinesFromIndex */.YC)((0,gisDrawHelpers/* expandLineItemsOnJump */.yE)([].concat((0,toConsumableArray/* default */.A)(visiblePaint), (0,toConsumableArray/* default */.A)(hiddenCorridor)), {
            skipSplit: true
          }), routed);
        case 12:
          routed = _context0.sent;
          if (!(myPaint !== paintTokenRef.current)) {
            _context0.next = 13;
            break;
          }
          return _context0.abrupt("return");
        case 13:
          lineRoutedRef.current = routed;
        case 14:
          indexedCandidates = lineCandidates.filter(function (s) {
            return routed.byId.has(s.id);
          });
          missingCandidates = liveOsrm ? osrmCandidates.filter(function (s) {
            return !routed.byId.has(s.id) && !routed.failed.has(s.id);
          }).slice().sort(function (a, b) {
            var pinA = pinRouteKeys.has((0,gisDrawHelpers/* itemRouteKey */.Qu)(a)) ? 0 : 1;
            var pinB = pinRouteKeys.has((0,gisDrawHelpers/* itemRouteKey */.Qu)(b)) ? 0 : 1;
            if (pinA !== pinB) return pinA - pinB;
            return byViewThenLen(a, b);
          }) : [];
          osrmPaint = missingCandidates.slice(0, OSRM_VIEWPORT_MAX);
          bakedItems = lineCandidates.filter(gisDrawHelpers/* isOsrmBakedItem */.GZ);
          indexedRest = indexedCandidates.filter(function (s) {
            return !(0,gisDrawHelpers/* isOsrmBakedItem */.GZ)(s);
          });
          lineItems = lodMode === 'cluster' ? [].concat((0,toConsumableArray/* default */.A)(bakedItems), (0,toConsumableArray/* default */.A)(indexedRest)).slice(0, CORRIDOR_ROUTE_TAKE) : [].concat((0,toConsumableArray/* default */.A)(bakedItems), (0,toConsumableArray/* default */.A)(indexedCandidates.filter(function (s) {
            return !(0,gisDrawHelpers/* isOsrmBakedItem */.GZ)(s);
          })), (0,toConsumableArray/* default */.A)(osrmPaint.filter(function (s) {
            return !bakedItems.some(function (x) {
              return x.id === s.id;
            }) && !indexedCandidates.some(function (x) {
              return x.id === s.id;
            });
          })));
          seededByRoute = (0,gisDrawHelpers/* seedCorridorByRoute */.yA)((0,gisDrawHelpers/* expandLineItemsOnJump */.yE)([].concat((0,toConsumableArray/* default */.A)(hiddenCorridor), (0,toConsumableArray/* default */.A)(visiblePaint.filter(function (s) {
            return (0,gisDrawHelpers/* isRouteLayerCode */._$)(s.layerCode);
          }))), {
            skipSplit: true
          }));
          pins = pinLayerRef.current;
          paintedPinCount = 0;
          paintedFocusCount = 0;
          dumpStack = new Map();
          syncPins = function syncPins(osrmByRouteIn) {
            if (myPaint !== paintTokenRef.current) return;
            var osrmByRoute = (0,gisDrawHelpers/* enrichOsrmByRouteForPins */.yH)(osrmByRouteIn, pinRouteKeys);
            var wantedPins = new Set();
            dumpStack.clear();
            var _loop3 = function _loop3() {
                var _item$props3, _item$props4, _osrmByRoute$get, _marker$on2;
                var item = _pendingPoints2[_i4];
                var assetCode = (0,gisDrawHelpers/* itemAssetCode */.f0)(item);
                var useStatus = (0,gisDrawHelpers/* itemUseStatus */.TY)(item);
                var pt = (0,gisDrawHelpers/* geometryToPath */.dd)(item.geometry)[0];
                if (!pt) return 0; // continue
                var key = (0,gisDrawHelpers/* itemRouteKey */.Qu)(item);
                var bakeSnapped = (0,gisDrawHelpers/* itemRouteSnapped */.CS)(item) && !(0,gisDrawHelpers/* isCoarseDegreeGrid */.Cm)(pt[0], pt[1]);
                var dumpLat = Number((_item$props3 = item.props) === null || _item$props3 === void 0 ? void 0 : _item$props3.dumpLat);
                var dumpLng = Number((_item$props4 = item.props) === null || _item$props4 === void 0 ? void 0 : _item$props4.dumpLng);
                var dump = Number.isFinite(dumpLat) && Number.isFinite(dumpLng) ? [dumpLat, dumpLng] : pt;
                var _osrmPinPlacement = (0,gisDrawHelpers/* osrmPinPlacement */.YP)(dump, osrmByRoute, key),
                  latlng = _osrmPinPlacement.ll,
                  feSnapped = _osrmPinPlacement.snapped;
                var onCenterline = feSnapped || bakeSnapped;
                if (!pinInView(dump[0], dump[1], item) && !pinInView(pt[0], pt[1], item) && !pinInView(latlng[0], latlng[1], item)) {
                  return 0; // continue
                }
                // Có mã tuyến mà chưa nằm trên tim đường → ẩn, index sau khi có nét OSRM/bake.
                if (key && !onCenterline) return 0; // continue
                if (!(0,gisDrawHelpers/* shouldShowInventoryPin */.o7)(dump, feSnapped ? latlng : pt, {
                  hasRouteKey: Boolean(key),
                  placedOnRoute: onCenterline,
                  hasRouteCorridor: Boolean(key && ((_osrmByRoute$get = osrmByRoute.get((0,gisDrawHelpers/* canonRouteKey */.WQ)(key))) === null || _osrmByRoute$get === void 0 ? void 0 : _osrmByRoute$get.length))
                })) {
                  return 0; // continue
                }
                var place = feSnapped ? latlng : pt;
                if (!(0,gisDrawHelpers/* inVietnamMainland */.Um)(place[0], place[1]) && !inVietnamBbox(place[0], place[1])) {
                  return 0; // continue
                }
                var isSample = scope.active && (zoomFocusIdRef.current && item.id === zoomFocusIdRef.current || zoomFocusSampleRef.current && (item.code === zoomFocusSampleRef.current || item.id === zoomFocusSampleRef.current));
                // Dump trùng ô: spiral nhẹ; đã snap → đứng đúng tim đường (không offset).
                if (!onCenterline && (0,gisDrawHelpers/* isCoarseDegreeGrid */.Cm)(pt[0], pt[1])) {
                  var gk = "".concat(pt[0].toFixed(4), "|").concat(pt[1].toFixed(4));
                  var n = isSample ? 0 : dumpStack.get(gk) || 0;
                  if (!isSample) dumpStack.set(gk, n + 1);
                  var _dumpStackOffset = dumpStackOffset(n),
                    _dumpStackOffset2 = (0,slicedToArray/* default */.A)(_dumpStackOffset, 2),
                    dlat = _dumpStackOffset2[0],
                    dlng = _dumpStackOffset2[1];
                  place = [pt[0] + dlat, pt[1] + dlng];
                }
                wantedPins.add(item.id);
                pinSnapByIdRef.current.set(item.id, {
                  snapped: onCenterline,
                  lat: place[0],
                  lng: place[1]
                });
                if (selectedItemIdRef.current === item.id) {
                  setInspectSnapped(onCenterline);
                  setInspectMapGps({
                    lat: place[0],
                    lng: place[1]
                  });
                }
                var popupHtml = (0,gisDrawHelpers/* inventoryPopupHtml */.YE)(item, place[0], place[1], onCenterline);
                var existing = pinByIdRef.current.get(item.id);
                if (existing !== null && existing !== void 0 && existing.setLatLng) {
                  existing.setLatLng(place);
                  (0,shared_map/* bindAssetPopup */.yI)(existing, popupHtml, L);
                  return 0; // continue
                }
                var icon = (0,shared_map/* createAssetLeafletIcon */.tu)(L, assetCode, useStatus);
                var marker = L.marker(place, GisDrawLivePage_objectSpread(GisDrawLivePage_objectSpread(GisDrawLivePage_objectSpread({}, icon ? {
                  icon: icon
                } : {}), shared_map/* ASSET_DISPLAY_MARKER_OPTS */.sB), {}, {
                  title: "".concat(item.code || item.name, " \xB7 ").concat(assetCode),
                  zIndexOffset: isSample ? 1400 : 1200,
                  riseOnHover: true
                }));
                (0,shared_map/* bindAssetPopup */.yI)(marker, popupHtml, L);
                (_marker$on2 = marker.on) === null || _marker$on2 === void 0 || _marker$on2.call(marker, 'click', function () {
                  clusterFocusActiveRef.current = false;
                  zoomFocusClusterCountRef.current = 0;
                  try {
                    inspectItemRef.current(item);
                  } catch (_unused8) {
                    /* layer torn down */
                  }
                });
                (0,gisDrawHelpers/* tagDrawingLayer */.mo)(marker, item.id);
                pins === null || pins === void 0 || pins.addLayer(marker);
                pinByIdRef.current.set(item.id, marker);
              },
              _ret2;
            for (var _i4 = 0, _pendingPoints2 = pendingPoints; _i4 < _pendingPoints2.length; _i4++) {
              _ret2 = _loop3();
              if (_ret2 === 0) continue;
            }
            var _loop4 = function _loop4() {
                var item = _pendingPolys[_i5];
                var polyPath = (0,gisDrawHelpers/* geometryToPath */.dd)(item.geometry);
                var polyMid = polyPath[0];
                if (polyMid && !pinInView(polyMid[0], polyMid[1])) return 0; // continue
                wantedPins.add(item.id);
                if (pinByIdRef.current.has(item.id)) return 0; // continue
                var color = gisDrawHelpers/* LAYER_COLOR */.oW[item.layerCode] || '#2563eb';
                var mid = polyMid || [VN_CENTER[0], VN_CENTER[1]];
                var polyPopup = (0,gisDrawHelpers/* inventoryPopupHtml */.YE)(item, mid[0], mid[1], false);
                var gj = L.geoJSON(item.geometry, {
                  style: function style() {
                    return {
                      color: color,
                      weight: 3,
                      fillOpacity: 0.22,
                      pane: 'rmms-zone'
                    };
                  },
                  onEachFeature: function onEachFeature(_feat, layer) {
                    (0,shared_map/* bindAssetPopup */.yI)(layer, polyPopup, L);
                  }
                });
                var addPoly = function addPoly(layer) {
                  var _layer$on2;
                  (0,gisDrawHelpers/* tagDrawingLayer */.mo)(layer, item.id);
                  (_layer$on2 = layer.on) === null || _layer$on2 === void 0 || _layer$on2.call(layer, 'click', function (ev) {
                    try {
                      var ll = ev === null || ev === void 0 ? void 0 : ev.latlng;
                      inspectItemRef.current(item, ll && (0,gisDrawHelpers/* isRouteLayerCode */._$)(item.layerCode) ? {
                        lat: ll.lat,
                        lng: ll.lng
                      } : undefined);
                    } catch (_unused9) {
                      /* ignore */
                    }
                  });
                  pins === null || pins === void 0 || pins.addLayer(layer);
                  pinByIdRef.current.set(item.id, layer);
                };
                if (gj.eachLayer) gj.eachLayer(addPoly);else addPoly(gj);
              },
              _ret3;
            for (var _i5 = 0, _pendingPolys = pendingPolys; _i5 < _pendingPolys.length; _i5++) {
              _ret3 = _loop4();
              if (_ret3 === 0) continue;
            }
            for (var _i6 = 0, _arr3 = (0,toConsumableArray/* default */.A)(pinByIdRef.current); _i6 < _arr3.length; _i6++) {
              var _arr3$_i = (0,slicedToArray/* default */.A)(_arr3[_i6], 2),
                id = _arr3$_i[0],
                layer = _arr3$_i[1];
              if (wantedPins.has(id)) continue;
              try {
                pins === null || pins === void 0 || pins.removeLayer(layer);
              } catch (_unused0) {
                /* gone */
              }
              pinByIdRef.current.delete(id);
            }
            pinPaintSigRef.current = pinSig;
            paintedPinCount = wantedPins.size;
            var focusType = zoomFocusTypeRef.current;
            var scopeNow = clusterFocusScope();
            paintedFocusCount = focusType ? countPinsInClusterScope(pendingPoints.filter(function (x) {
              return wantedPins.has(x.id);
            }).map(function (x) {
              var _x$props3, _x$props4;
              var dumpLat = Number((_x$props3 = x.props) === null || _x$props3 === void 0 ? void 0 : _x$props3.dumpLat);
              var dumpLng = Number((_x$props4 = x.props) === null || _x$props4 === void 0 ? void 0 : _x$props4.dumpLng);
              var p = (0,gisDrawHelpers/* geometryToPath */.dd)(x.geometry)[0];
              return {
                lat: Number.isFinite(dumpLat) ? dumpLat : p[0],
                lng: Number.isFinite(dumpLng) ? dumpLng : p[1],
                type: (0,gisDrawHelpers/* itemTypeCode */.dn)(x),
                layer: x.layerCode,
                routeCanon: (0,gisDrawHelpers/* canonRouteKey */.WQ)((0,gisDrawHelpers/* itemRouteKey */.Qu)(x))
              };
            }), scopeNow, sameAssetType) : wantedPins.size;
            if (paintedFocusCount > 0 && clusterFocusActiveRef.current) {
              var sample = zoomFocusSampleRef.current;
              var focusId = zoomFocusIdRef.current;
              if (sample || focusId) {
                var hit = pendingPoints.find(function (x) {
                  return focusId && x.id === focusId || sample && (x.code === sample || x.id === sample);
                });
                if (hit) {
                  try {
                    inspectItemRef.current(hit);
                  } catch (_unused1) {
                    /* ignore */
                  }
                }
              }
              // Có pin từ data return → gỡ bubble cụm ngay (cấm đợi N≥ badge).
              clusterPulseRef.current = false;
              clusterHoldRef.current = false;
              var clusterGroup = clusterLayerRef.current;
              for (var _i7 = 0, _arr4 = (0,toConsumableArray/* default */.A)(clusterByIdRef.current); _i7 < _arr4.length; _i7++) {
                var _arr4$_i = (0,slicedToArray/* default */.A)(_arr4[_i7], 2),
                  _id2 = _arr4$_i[0],
                  marker = _arr4$_i[1];
                try {
                  clusterGroup === null || clusterGroup === void 0 || clusterGroup.removeLayer(marker);
                } catch (_unused10) {
                  /* gone */
                }
                clusterByIdRef.current.delete(_id2);
              }
              if (clusterFeaturesRef.current.length > 0) {
                clusterFeaturesRef.current = [];
                setClusterFeatures([]);
              }
            }
          };
          lineSig = lineItems.map(function (x) {
            var p = (0,gisDrawHelpers/* geometryToPath */.dd)(x.geometry);
            var a = p[0];
            return "".concat(x.id, ":").concat(p.length, ":").concat(a ? a[0].toFixed(3) : '', ":").concat(a ? a[1].toFixed(3) : '');
          }).join('|');
          pinSig = [].concat(pendingPoints, pendingPolys).map(function (x) {
            return x.id;
          }).join('|');
          _context0.next = 15;
          return (0,osrmLineIndex/* ensureOsrmLineIndex */.sU)();
        case 15:
          if (!(myPaint !== paintTokenRef.current)) {
            _context0.next = 16;
            break;
          }
          return _context0.abrupt("return");
        case 16:
          syncClusterMarkers(((_lineRoutedRef$curren = lineRoutedRef.current) === null || _lineRoutedRef$curren === void 0 ? void 0 : _lineRoutedRef$curren.byRoute) || emptyByRoute, seededByRoute);
          syncPins(((_lineRoutedRef$curren2 = lineRoutedRef.current) === null || _lineRoutedRef$curren2 === void 0 ? void 0 : _lineRoutedRef$curren2.byRoute) || emptyByRoute);
          if (!(paintDetail && myPaint === paintTokenRef.current)) {
            _context0.next = 19;
            break;
          }
          _context0.next = 17;
          return (0,gisDrawHelpers/* hydrateRoutedLinesFromIndex */.YC)((0,gisDrawHelpers/* expandLineItemsOnJump */.yE)([].concat((0,toConsumableArray/* default */.A)(visiblePaint), (0,toConsumableArray/* default */.A)(hiddenCorridor)), {
            skipSplit: true
          }), routed);
        case 17:
          routed = _context0.sent;
          if (!(myPaint !== paintTokenRef.current)) {
            _context0.next = 18;
            break;
          }
          return _context0.abrupt("return");
        case 18:
          lineRoutedRef.current = routed;
          syncPins(routed.byRoute);
        case 19:
          removeLineById = function removeLineById(id) {
            var _overlayRef$current2;
            var visit = function visit(layer) {
              if ((0,gisDrawHelpers/* drawingIdOf */.nH)(layer) !== id) return;
              try {
                var _overlayRef$current;
                (_overlayRef$current = overlayRef.current) === null || _overlayRef$current === void 0 || _overlayRef$current.removeLayer(layer);
              } catch (_unused11) {
                /* gone */
              }
              try {
                drawn.removeLayer(layer);
              } catch (_unused12) {
                /* gone */
              }
            };
            (_overlayRef$current2 = overlayRef.current) === null || _overlayRef$current2 === void 0 || _overlayRef$current2.eachLayer(visit);
            drawn.eachLayer(visit);
          };
          paintSnappedLine = function paintSnappedLine(item, path) {
            if ((0,gisDrawHelpers/* isRouteLayerCode */._$)(item.layerCode) && (0,gisDrawHelpers/* isSparseGpsChord */.$o)(path)) {
              removeLineById(item.id);
              return;
            }
            var baked = (0,gisDrawHelpers/* isOsrmBakedItem */.GZ)(item);
            var keepFull = baked || lodMode === 'cluster' || (0,gisDrawHelpers/* isRouteLayerCode */._$)(item.layerCode);
            var clipped = keepFull ? path : (0,gisDrawHelpers/* clipPathToView */.au)(path, pinInView);
            var forLod = baked || lodMode === 'cluster' || (0,gisDrawHelpers/* isRouteLayerCode */._$)(item.layerCode) ? clipped.length ? clipped : path : (0,gisDrawHelpers/* simplifyPathForLod */.dT)(clipped.length ? clipped : path, lodMode);
            var ready = keepFull ? forLod : (0,gisDrawHelpers/* landReadyPath */.gD)(forLod);
            if (!ready || ready.length < 2) {
              removeLineById(item.id);
              return;
            }
            var segs = (0,gisDrawHelpers/* splitPathOnJump */.FW)(ready);
            if (segs.length === 0) {
              removeLineById(item.id);
              return;
            }
            removeLineById(item.id);
            var isRoute = (0,gisDrawHelpers/* isRouteLayerCode */._$)(item.layerCode);
            var pair = isRoute ? (0,shared_map/* cartoRoutePairStyle */.S7)() : null;
            var style = pair ? pair.fill : GisDrawLivePage_objectSpread(GisDrawLivePage_objectSpread({}, (0,shared_map/* trackLineStyle */.$M)(gisDrawHelpers/* LAYER_COLOR */.oW[item.layerCode] || '#2563eb', {
              weight: 4
            })), {}, {
              pane: 'overlayPane'
            });
            var _iterator0 = GisDrawLivePage_createForOfIteratorHelper(segs),
              _step0;
            try {
              for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
                var _overlayRef$current4, _track$on;
                var seg = _step0.value;
                if (pair) {
                  var _overlayRef$current3;
                  var casing = L.polyline(seg, pair.casing);
                  (0,gisDrawHelpers/* tagDrawingLayer */.mo)(casing, item.id);
                  if ((0,gisDrawHelpers/* isDbInventoryItem */.q$)(item)) (_overlayRef$current3 = overlayRef.current) === null || _overlayRef$current3 === void 0 || _overlayRef$current3.addLayer(casing);else drawn.addLayer(casing);
                }
                var track = L.polyline(seg, style);
                (0,gisDrawHelpers/* tagDrawingLayer */.mo)(track, item.id);
                if ((0,gisDrawHelpers/* isDbInventoryItem */.q$)(item)) (_overlayRef$current4 = overlayRef.current) === null || _overlayRef$current4 === void 0 || _overlayRef$current4.addLayer(track);else drawn.addLayer(track);
                var mid = seg[Math.floor(seg.length / 2)] || seg[0];
                (0,shared_map/* bindAssetPopup */.yI)(track, (0,gisDrawHelpers/* inventoryPopupHtml */.YE)(item, mid[0], mid[1], true), L);
                (_track$on = track.on) === null || _track$on === void 0 || _track$on.call(track, 'click', function (ev) {
                  var ll = ev === null || ev === void 0 ? void 0 : ev.latlng;
                  inspectItemRef.current(item, ll && Number.isFinite(ll.lat) && Number.isFinite(ll.lng) ? {
                    lat: ll.lat,
                    lng: ll.lng
                  } : undefined);
                });
              }
            } catch (err) {
              _iterator0.e(err);
            } finally {
              _iterator0.f();
            }
          };
          applyLineGeometry = function applyLineGeometry(id, path, snapped) {
            if (!snapped || path.length < 2) {
              removeLineById(id);
              return;
            }
            var item = lineItems.find(function (x) {
              return x.id === id;
            });
            if (!item) {
              removeLineById(id);
              return;
            }
            paintSnappedLine(item, path);
          };
          applyRoutedLatLngs = function applyRoutedLatLngs(routedNow) {
            var _overlayRef$current5;
            var fallback = routedNow.fallback;
            var wanted = new Set(lineItems.map(function (x) {
              return x.id;
            }));
            var _iterator1 = GisDrawLivePage_createForOfIteratorHelper(lineItems),
              _step1;
            try {
              for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
                var _item2 = _step1.value;
                var waypoints = (0,gisDrawHelpers/* geometryToPath */.dd)(_item2.geometry);
                var _snappedLinePath = (0,gisDrawHelpers/* snappedLinePath */.tT)(_item2.id, waypoints, routedNow),
                  path = _snappedLinePath.path,
                  snapped = _snappedLinePath.snapped;
                if (!snapped || (0,gisDrawHelpers/* isSparseGpsChord */.$o)(path)) {
                  fallback = true;
                  removeLineById(_item2.id);
                  continue;
                }
                paintSnappedLine(_item2, path);
              }
            } catch (err) {
              _iterator1.e(err);
            } finally {
              _iterator1.f();
            }
            var extraIds = [];
            (_overlayRef$current5 = overlayRef.current) === null || _overlayRef$current5 === void 0 || _overlayRef$current5.eachLayer(function (layer) {
              var id = (0,gisDrawHelpers/* drawingIdOf */.nH)(layer);
              if (id && !wanted.has(id)) extraIds.push(id);
            });
            extraIds.forEach(removeLineById);
            return fallback;
          };
          if (lodMode === 'cluster' && !drawRouteLines) {
            (_overlayRef$current6 = overlayRef.current) === null || _overlayRef$current6 === void 0 || _overlayRef$current6.clearLayers();
            linePaintSigRef.current = '';
          } else {
            linePaintSigRef.current = lineSig;
          }
          osrmFallback = routed.fallback;
          if (!(drawRouteLines || osrmPins)) {
            _context0.next = 21;
            break;
          }
          osrmFallback = applyRoutedLatLngs(routed);
          unfinished = liveOsrm && osrmPaint.some(function (s) {
            return !routed.byId.has(s.id) && !routed.failed.has(s.id);
          });
          if (!unfinished) {
            _context0.next = 21;
            break;
          }
          setOverlayStatus('tim đường…');
          _context0.next = 20;
          return (0,gisDrawHelpers/* routeSavedLines */.e0)(osrmPaint, function () {
            return myPaint !== paintTokenRef.current;
          }, function (id, path, snapped) {
            if (myPaint !== paintTokenRef.current) return;
            applyLineGeometry(id, path, snapped);
          }, routed);
        case 20:
          next = _context0.sent;
          if (myPaint === paintTokenRef.current) {
            routed = next;
            lineRoutedRef.current = routed;
            osrmFallback = applyRoutedLatLngs(routed);
          }
        case 21:
          if (!(myPaint !== paintTokenRef.current)) {
            _context0.next = 22;
            break;
          }
          return _context0.abrupt("return");
        case 22:
          syncClusterMarkers(routed.byRoute, seededByRoute);
          syncPins(routed.byRoute);
          (_routeEndLayerRef$cur = routeEndLayerRef.current) === null || _routeEndLayerRef$cur === void 0 || _routeEndLayerRef$cur.clearLayers();
          if (!(osrmPins && lineItems.some(function (s) {
            return (0,gisDrawHelpers/* isRouteLayerCode */._$)(s.layerCode);
          }))) {
            _context0.next = 31;
            break;
          }
          ends = routeEndLayerRef.current;
          tdIcon = (0,shared_map/* createAssetLeafletIcon */.tu)(L, 'TD');
          _iterator10 = GisDrawLivePage_createForOfIteratorHelper(lineItems);
          _context0.prev = 23;
          _loop5 = /*#__PURE__*/regenerator_default().mark(function _loop5() {
            var item, waypoints, _snappedLinePath2, path, snapped, ready, pair, _i8, _pair, _marker$on3, ep, marker;
            return regenerator_default().wrap(function (_context9) {
              while (1) switch (_context9.prev = _context9.next) {
                case 0:
                  item = _step10.value;
                  if (!(myPaint !== paintTokenRef.current)) {
                    _context9.next = 1;
                    break;
                  }
                  return _context9.abrupt("return", {
                    v: void 0
                  });
                case 1:
                  if ((0,gisDrawHelpers/* isRouteLayerCode */._$)(item.layerCode)) {
                    _context9.next = 2;
                    break;
                  }
                  return _context9.abrupt("return", 0);
                case 2:
                  waypoints = (0,gisDrawHelpers/* geometryToPath */.dd)(item.geometry);
                  _snappedLinePath2 = (0,gisDrawHelpers/* snappedLinePath */.tT)(item.id, waypoints, routed), path = _snappedLinePath2.path, snapped = _snappedLinePath2.snapped;
                  ready = snapped ? (0,gisDrawHelpers/* landReadyPath */.gD)(path) : null;
                  if (ready) {
                    _context9.next = 3;
                    break;
                  }
                  return _context9.abrupt("return", 0);
                case 3:
                  pair = [{
                    ll: ready[0],
                    label: 'Đầu tuyến'
                  }, {
                    ll: ready[ready.length - 1],
                    label: 'Cuối tuyến'
                  }];
                  for (_i8 = 0, _pair = pair; _i8 < _pair.length; _i8++) {
                    ep = _pair[_i8];
                    marker = L.marker(ep.ll, GisDrawLivePage_objectSpread(GisDrawLivePage_objectSpread(GisDrawLivePage_objectSpread({}, tdIcon ? {
                      icon: tdIcon
                    } : {}), shared_map/* ASSET_DISPLAY_MARKER_OPTS */.sB), {}, {
                      zIndexOffset: 1400,
                      title: "".concat(ep.label, " \xB7 ").concat(item.name || item.code)
                    }));
                    (0,shared_map/* bindAssetPopup */.yI)(marker, (0,gisDrawHelpers/* inventoryPopupHtml */.YE)(item, ep.ll[0], ep.ll[1], snapped, ep.label), L);
                    (_marker$on3 = marker.on) === null || _marker$on3 === void 0 || _marker$on3.call(marker, 'click', function () {
                      inspectItemRef.current(item);
                    });
                    ends === null || ends === void 0 || ends.addLayer(marker);
                  }
                case 4:
                case "end":
                  return _context9.stop();
              }
            }, _loop5);
          });
          _iterator10.s();
        case 24:
          if ((_step10 = _iterator10.n()).done) {
            _context0.next = 28;
            break;
          }
          return _context0.delegateYield(_loop5(), "t0", 25);
        case 25:
          _ret4 = _context0.t0;
          if (!(_ret4 === 0)) {
            _context0.next = 26;
            break;
          }
          return _context0.abrupt("continue", 27);
        case 26:
          if (!_ret4) {
            _context0.next = 27;
            break;
          }
          return _context0.abrupt("return", _ret4.v);
        case 27:
          _context0.next = 24;
          break;
        case 28:
          _context0.next = 30;
          break;
        case 29:
          _context0.prev = 29;
          _t6 = _context0["catch"](23);
          _iterator10.e(_t6);
        case 30:
          _context0.prev = 30;
          _iterator10.f();
          return _context0.finish(30);
        case 31:
          if (!(myPaint !== paintTokenRef.current)) {
            _context0.next = 32;
            break;
          }
          return _context0.abrupt("return");
        case 32:
          snappedInView = lineItems.filter(function (s) {
            return routed.byId.has(s.id);
          }).length;
          setOverlayStatus(isolatedId ? "isolate \xB7 ".concat(isolatedId) : routed.aborted && liveOsrm ? "tim \u0111\u01B0\u1EDDng \xB7 ".concat(snappedInView, "/").concat(Math.max(osrmPaint.length, lineItems.length)) : lodMode === 'cluster' && drawRouteLines && snappedInView === 0 ? 'đang bake tuyến (OSRM)…' : lodMode === 'cluster' && lineItems.length ? "tuy\u1EBFn \xB7 ".concat(snappedInView, " \u0111\xE3 ghim") : snappedInView === 0 && lineItems.length ? osrmFallback ? 'OSRM fallback · nét đứt' : 'OSRM chưa ghim · nét đứt' : lineItems.length ? "tuy\u1EBFn \xB7 ".concat(snappedInView, " \u0111\xE3 ghim") : holdClusters && paintedFocusCount === 0 ? 'đang tải chi tiết…' : clusterFocusActiveRef.current && zoomFocusClusterCountRef.current > 0 ? "c\u1EE5m \xB7 ".concat(paintedFocusCount, "/").concat(zoomFocusClusterCountRef.current) : paintedPinCount > 0 ? "pin ".concat(paintedPinCount) : visClusters.length ? "c\u1EE5m \xB7 ".concat(visClusters.length) : 'sẵn');
          _context0.next = 34;
          break;
        case 33:
          _context0.prev = 33;
          _t7 = _context0["catch"](1);
          setOverlayStatus(_t7 instanceof Error ? _t7.message : 'Không vẽ được lớp bản đồ');
        case 34:
        case "end":
          return _context0.stop();
      }
    }, _callee8, null, [[1, 33], [2, 9, 10, 11], [23, 29, 30, 31]]);
  })), [visibleItems, isolatedId, isolatedLayer, clusterFeatures, layersVisible, lodMode, mapViewKey, clusterFocusScope]);
  (0,external_react_.useEffect)(function () {
    if (!ready || !mapRef.current) return undefined;
    var L = window.L;
    if (!(L !== null && L !== void 0 && L.map)) return undefined;
    var el = mapRef.current;
    if (mapInstanceRef.current) {
      try {
        mapInstanceRef.current.remove();
      } catch (_unused13) {
        /* HMR leftover */
      }
      mapInstanceRef.current = null;
    }
    ;(0,useLeaflet/* resetLeafletContainer */.K)(el);
    (0,shared_map/* ensureAssetIconStyles */.sW)();
    var map;
    try {
      map = L.map(el, (0,shared_map/* vnLeafletMapOptions */.AE)({
        center: VN_CENTER,
        zoom: shared_map/* VN_CLIP_MIN_ZOOM */.DA
      }));
    } catch (_unused14) {
      ;(0,useLeaflet/* resetLeafletContainer */.K)(el);
      try {
        map = L.map(el, (0,shared_map/* vnLeafletMapOptions */.AE)({
          center: VN_CENTER,
          zoom: shared_map/* VN_CLIP_MIN_ZOOM */.DA
        }));
      } catch (err2) {
        setOverlayStatus(err2 instanceof Error ? err2.message : 'Không tạo được bản đồ');
        return undefined;
      }
    }
    try {
      clipLayerRef.current = (0,shared_map/* attachVnClipBasemap */.l9)(map, clipStyle);
    } catch (clipErr) {
      setOverlayStatus(clipErr instanceof Error ? clipErr.message : 'Không gắn nền clip BFF');
      try {
        map.remove();
      } catch (_unused15) {
        /* attach failed before panes settled */
      }
      return undefined;
    }
    ;(0,shared_map/* ensureLinePanes */.u_)(map);
    var overlay = new L.FeatureGroup().addTo(map);
    var clusterLayer = new L.FeatureGroup().addTo(map);
    var pinLayer = new L.FeatureGroup().addTo(map);
    var routeEndLayer = new L.FeatureGroup().addTo(map);
    var drawn = new L.FeatureGroup().addTo(map);
    mapInstanceRef.current = map;
    overlayRef.current = overlay;
    clusterLayerRef.current = clusterLayer;
    pinLayerRef.current = pinLayer;
    routeEndLayerRef.current = routeEndLayer;
    drawnRef.current = drawn;
    var moveTimer = 0;
    var applyViewKey = function applyViewKey() {
      var _map$getZoom1, _map$getZoom10, _map, _map$getBounds3, _map2;
      var z = (_map$getZoom1 = (_map$getZoom10 = (_map = map).getZoom) === null || _map$getZoom10 === void 0 ? void 0 : _map$getZoom10.call(_map)) !== null && _map$getZoom1 !== void 0 ? _map$getZoom1 : 0;
      var b = (_map$getBounds3 = (_map2 = map).getBounds) === null || _map$getBounds3 === void 0 ? void 0 : _map$getBounds3.call(_map2);
      setMapViewKey(b ? "".concat(z.toFixed(2), "|").concat(boundsToBbox(b)) : String(z));
    };
    var onMove = function onMove() {
      window.clearTimeout(moveTimer);
      moveTimer = window.setTimeout(function () {
        void loadViewportRef.current();
      }, VIEWPORT_IDLE_MS);
    };
    var onZoomStart = function onZoomStart() {
      zoomingRef.current = true;
      if (skipNextMoveLoadRef.current) return;
    };
    var onMoveEnd = function onMoveEnd() {
      if (zoomingRef.current) return;
      applyViewKey();
      if (skipNextMoveLoadRef.current) {
        skipNextMoveLoadRef.current = false;
        return;
      }
      onMove();
    };
    var onZoomEnd = function onZoomEnd() {
      zoomingRef.current = false;
      (0,shared_map/* ensureLinePanes */.u_)(map);
      applyViewKey();
      if (skipNextMoveLoadRef.current) {
        if (clusterHoldRef.current || clusterFocusActiveRef.current) {
          void loadViewportRef.current();
        }
        return;
      }
      onMove();
    };
    map.on('zoomstart', onZoomStart);
    map.on('moveend', onMoveEnd);
    map.on('zoomend', onZoomEnd);
    void loadViewportRef.current();
    return function () {
      var _viewportAbortRef$cur3;
      window.clearTimeout(moveTimer);
      (_viewportAbortRef$cur3 = viewportAbortRef.current) === null || _viewportAbortRef$cur3 === void 0 || _viewportAbortRef$cur3.abort();
      try {
        var _map$off, _map3, _map$off2, _map4, _map$off3, _map5;
        (_map$off = (_map3 = map).off) === null || _map$off === void 0 || _map$off.call(_map3, 'moveend', onMoveEnd);
        (_map$off2 = (_map4 = map).off) === null || _map$off2 === void 0 || _map$off2.call(_map4, 'zoomend', onZoomEnd);
        (_map$off3 = (_map5 = map).off) === null || _map$off3 === void 0 || _map$off3.call(_map5, 'zoomstart', onZoomStart);
        map.remove();
      } catch (_unused16) {
        /* already gone */
      }
      mapInstanceRef.current = null;
      overlayRef.current = null;
      clusterLayerRef.current = null;
      pinLayerRef.current = null;
      routeEndLayerRef.current = null;
      drawnRef.current = null;
      clipLayerRef.current = null;
      myLocationHoldRef.current.group = null;
      routeClickPinRef.current = null;
      pinByIdRef.current.clear();
      clusterByIdRef.current.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- init once when Leaflet ready
  }, [ready]);
  (0,external_react_.useEffect)(function () {
    if (!ready || !mapInstanceRef.current) return undefined;
    var t = window.setTimeout(function () {
      void loadSavedOntoMap().catch(function (err) {
        setOverlayStatus(err instanceof Error ? err.message : 'Không vẽ được lớp bản đồ');
      });
    }, 0);
    return function () {
      return window.clearTimeout(t);
    };
  }, [ready, loadSavedOntoMap]);
  (0,external_react_.useEffect)(function () {
    var cancelled = false;
    var bootstrap = /*#__PURE__*/function () {
      var _ref11 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee9() {
        var _yield$Promise$all, _yield$Promise$all2, layerRowsApi, drawings, summaryRaw, nextCatalog, parsed, fromDraw, _t8;
        return regenerator_default().wrap(function (_context1) {
          while (1) switch (_context1.prev = _context1.next) {
            case 0:
              _context1.prev = 0;
              _context1.next = 1;
              return Promise.all([gisService/* gisService */.f.getLayers('live').catch(function () {
                return [];
              }), gisService/* gisService */.f.listDrawings().catch(function () {
                return [];
              }), gisService/* gisService */.f.getSummaryByType().catch(function () {
                return null;
              })]);
            case 1:
              _yield$Promise$all = _context1.sent;
              _yield$Promise$all2 = (0,slicedToArray/* default */.A)(_yield$Promise$all, 3);
              layerRowsApi = _yield$Promise$all2[0];
              drawings = _yield$Promise$all2[1];
              summaryRaw = _yield$Promise$all2[2];
              if (!cancelled) {
                _context1.next = 2;
                break;
              }
              return _context1.abrupt("return");
            case 2:
              nextCatalog = (0,gisDrawHelpers/* layersFromApi */.nb)(layerRowsApi || [], []);
              setCatalog(nextCatalog);
              if (summaryRaw) {
                parsed = normalizeTypeSummary(summaryRaw);
                typePlanCacheRef.current.summary = parsed.items;
                setTypeSummary(parsed.items);
                setTypeCatalogReady(true);
              }
              setLayersVisible(function (prev) {
                var next = GisDrawLivePage_objectSpread({}, prev);
                nextCatalog.forEach(function (l) {
                  if (next[l.code] === undefined) next[l.code] = false;
                });
                layersVisibleRef.current = next;
                return next;
              });
              fromDraw = (drawings || []).map(gisDrawHelpers/* drawingToSaved */.a$);
              setSaved(function (prev) {
                var db = prev.filter(gisDrawHelpers/* isDbInventoryItem */.q$);
                var overlay = fromDraw.length ? fromDraw : prev.filter(function (s) {
                  return !(0,gisDrawHelpers/* isDbInventoryItem */.q$)(s);
                });
                return [].concat((0,toConsumableArray/* default */.A)(overlay), (0,toConsumableArray/* default */.A)(db));
              });
              setApiMode('bff');
              setMsg(fromDraw.length ? "API s\u1EB5n s\xE0ng \xB7 ".concat(fromDraw.length, " b\u1EA3n v\u1EBD (ch\u1EC9 xem) \xB7 t\u1EA3i theo viewport") : 'API sẵn sàng — tải theo viewport (cụm / tuyến / chi tiết)');
              if (mapInstanceRef.current) void loadViewportRef.current();
              _context1.next = 4;
              break;
            case 3:
              _context1.prev = 3;
              _t8 = _context1["catch"](0);
              if (!cancelled) {
                setApiMode('local-seed');
                setMsg('BFF/API chưa sẵn — fallback localStorage');
              }
            case 4:
            case "end":
              return _context1.stop();
          }
        }, _callee9, null, [[0, 3]]);
      }));
      return function bootstrap() {
        return _ref11.apply(this, arguments);
      };
    }();
    void bootstrap();
    return function () {
      cancelled = true;
    };
  }, []);
  (0,external_react_.useEffect)(function () {
    setLayersVisible(function (prev) {
      var next = GisDrawLivePage_objectSpread({}, prev);
      var changed = false;
      var _iterator11 = GisDrawLivePage_createForOfIteratorHelper(layerRows),
        _step11;
      try {
        for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
          var row = _step11.value;
          if (next[row.code] === undefined) {
            next[row.code] = false;
            changed = true;
          }
        }
      } catch (err) {
        _iterator11.e(err);
      } finally {
        _iterator11.f();
      }
      if (!changed) return prev;
      layersVisibleRef.current = next;
      return next;
    });
  }, [layerRows]);
  (0,external_react_.useEffect)(function () {
    if (!layerRows.length || !typeQuery.length) return undefined;
    var key = typeQuery.join(',');
    var already = appliedTypeKeyRef.current === key;
    var missing = layerRows.some(function (row) {
      return layerMatchesTypeQuery(row, typeQuery) && layersVisibleRef.current[row.code] !== true;
    });
    if (already && !missing) return undefined;
    var timer = window.setTimeout(function () {
      setLayersVisible(function (prev) {
        var next = GisDrawLivePage_objectSpread({}, prev);
        var changed = false;
        var names = [];
        var _iterator12 = GisDrawLivePage_createForOfIteratorHelper(layerRows),
          _step12;
        try {
          for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
            var row = _step12.value;
            if (!layerMatchesTypeQuery(row, typeQuery)) continue;
            if (next[row.code] !== true) {
              next[row.code] = true;
              changed = true;
            }
            names.push(row.name);
          }
        } catch (err) {
          _iterator12.e(err);
        } finally {
          _iterator12.f();
        }
        if (!names.length) return prev;
        if (!changed && already) return prev;
        layersVisibleRef.current = next;
        appliedTypeKeyRef.current = key;
        setOverlayStatus("L\u1EDBp ".concat(names.join(', '), " (type=").concat(key, ")"));
        return next;
      });
      if (mapInstanceRef.current) void loadViewportRef.current();
    }, 0);
    return function () {
      return window.clearTimeout(timer);
    };
  }, [layerRows, typeQuery]);
  (0,external_react_.useEffect)(function () {
    var map = mapInstanceRef.current;
    if (!map) return;
    var run = function run() {
      return (0,shared_map/* syncVnClipGl */.SF)(map, clipLayerRef.current);
    };
    var t1 = window.setTimeout(run, 50);
    var t2 = window.setTimeout(run, 200);
    return function () {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [viewFull, sideBodyOpen, stacked]);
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
  var inspectModel = selectedItem ? (0,gisDrawHelpers/* buildGisInspectModel */.Lh)(selectedItem, {
    snapped: inspectSnapped,
    mapLat: inspectMapGps === null || inspectMapGps === void 0 ? void 0 : inspectMapGps.lat,
    mapLng: inspectMapGps === null || inspectMapGps === void 0 ? void 0 : inspectMapGps.lng
  }) : null;
  return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    className: "".concat(GisDrawLivePage_module/* default */.A.page, " ").concat(viewFull ? GisDrawLivePage_module/* default */.A.full : GisDrawLivePage_module/* default */.A.dock),
    "data-testid": "rmms-gis-draw-live-page",
    "data-gis-map-page": true,
    "data-source-kind": "real-seed",
    children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: GisDrawLivePage_module/* default */.A.app,
      "data-gis-map-app": true,
      children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("aside", {
        className: "".concat(GisDrawLivePage_module/* default */.A.side, " ").concat(GisDrawLivePage_module/* default */.A.dockOnly),
        "data-gis-map-side": true,
        "data-collapsed": stacked && !sideBodyOpen ? 'true' : 'false',
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)(shared_map/* GisMapSideTabs */.vm, {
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
          children: [sideTab === 'layers' && /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
              className: GisDrawLivePage_module/* default */.A.routeSearch,
              children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* SearchInput */.DOo, {
                label: "Tuy\u1EBFn",
                placeholder: "M\xE3...",
                config: GIS_ROUTE_LOOKUP_CONFIG,
                value: routeFilter,
                primaryDisplay: routeFilter || undefined,
                secondaryDisplay: routeLabel || undefined,
                showSecondaryInput: false,
                onChange: function onChange(item) {
                  var next = String(item.code || '').trim();
                  setRouteFilter(next);
                  setRouteLabel(String(item.name || next));
                  routeFilterRef.current = next;
                  clusterByTypeRef.current = new Map();
                  clusterScopeRef.current = '';
                  lastClusterKeyRef.current = '';
                  lastBboxRef.current = '';
                  if (mapInstanceRef.current) void loadViewportRef.current();
                },
                onClear: function onClear() {
                  setRouteFilter('');
                  setRouteLabel('');
                  routeFilterRef.current = '';
                  clusterByTypeRef.current = new Map();
                  clusterScopeRef.current = '';
                  lastClusterKeyRef.current = '';
                  lastBboxRef.current = '';
                  if (mapInstanceRef.current) void loadViewportRef.current();
                }
              })
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
              children: "Lo\u1EA1i t\xE0i s\u1EA3n"
            }), !typeCatalogReady ? Array.from({
              length: LAYER_SKELETON_COUNT
            }, function (_, i) {
              return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: GisDrawLivePage_module/* default */.A.layerSkeleton,
                "aria-hidden": i > 0,
                "aria-busy": i === 0 ? true : undefined,
                "aria-label": i === 0 ? 'Đang tải loại tài sản' : undefined,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: GisDrawLivePage_module/* default */.A.layerSkeletonIcon
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: GisDrawLivePage_module/* default */.A.layerSkeletonText
                })]
              }, "layer-sk-".concat(i));
            }) : layerRows.map(function (l) {
              return /*#__PURE__*/(0,jsx_runtime.jsxs)("label", {
                className: GisDrawLivePage_module/* default */.A.layerItem,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                  type: "checkbox",
                  checked: layersVisible[l.code] === true,
                  onChange: function onChange(e) {
                    var checked = e.target.checked;
                    var next = GisDrawLivePage_objectSpread(GisDrawLivePage_objectSpread({}, layersVisibleRef.current), {}, (0,defineProperty/* default */.A)({}, l.code, checked));
                    layersVisibleRef.current = next;
                    setLayersVisible(next);
                    if (!checked && isolatedLayerRef.current === l.code) {
                      isolatedLayerRef.current = null;
                      setIsolatedLayer(null);
                    }
                    if (lodMode !== 'detail') {
                      clearClusterFocus();
                    }
                    if (mapInstanceRef.current) void loadViewportRef.current();
                  }
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  dangerouslySetInnerHTML: {
                    __html: (0,shared_map/* assetIconHtml */.Hg)(l.assetCode)
                  }
                }), l.name, fetchingLayers.has(l.code) ? /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: GisDrawLivePage_module/* default */.A.layerSpin,
                  "aria-hidden": true
                }) : null, /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: GisDrawLivePage_module/* default */.A.layerCount,
                  children: l.count == null ? '' : (0,mapAssetIcons/* formatClusterCount */.L6)(l.count)
                })]
              }, l.code);
            })]
          }), sideTab === 'legend' && /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
              children: "T\xE0i s\u1EA3n \xB7 QCVN 41"
            }), (typeSummary.length ? typeSummary : []).map(function (t) {
              return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: GisDrawLivePage_module/* default */.A.legendRow,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  dangerouslySetInnerHTML: {
                    __html: (0,shared_map/* assetIconHtml */.Hg)(t.assetCode && t.assetCode !== 'TS' ? t.assetCode : (0,shared_map/* assetCodeForType */.fj)(t.type))
                  }
                }), /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
                  children: [(0,shared_map/* typeLabel */.Dd)(t.type), ' ', /*#__PURE__*/(0,jsx_runtime.jsxs)("small", {
                    children: [(0,mapAssetIcons/* formatClusterCount */.L6)(t.count), " \xB7 ", t.mode === 'full' ? 'đủ' : 'vùng']
                  })]
                })]
              }, "leg-".concat(t.type));
            }), !typeSummary.length ? typeCatalogReady ? layerRows.map(function (l) {
              return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: GisDrawLivePage_module/* default */.A.legendRow,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  dangerouslySetInnerHTML: {
                    __html: (0,shared_map/* assetIconHtml */.Hg)(l.assetCode)
                  }
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  children: l.name
                })]
              }, "leg-".concat(l.code));
            }) : Array.from({
              length: LAYER_SKELETON_COUNT
            }, function (_, i) {
              return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: GisDrawLivePage_module/* default */.A.layerSkeleton,
                "aria-hidden": true,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: GisDrawLivePage_module/* default */.A.layerSkeletonIcon
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: GisDrawLivePage_module/* default */.A.layerSkeletonText
                })]
              }, "leg-sk-".concat(i));
            }) : null, /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisDrawLivePage_module/* default */.A.legendRow,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: GisDrawLivePage_module/* default */.A.routeSwatch
              }), " Tuy\u1EBFn \xB7 LineString \u0111\u1EE7"]
            })]
          }), sideTab === 'props' && /*#__PURE__*/(0,jsx_runtime.jsx)(shared_map/* GisAssetInspectPanel */.oZ, {
            model: inspectModel,
            item: selectedItem,
            pin: inspectMapGps,
            loading: inspectLoading,
            className: GisDrawLivePage_module/* default */.A.inspect
          }), sideTab === 'results' && /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: GisDrawLivePage_module/* default */.A.list,
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("strong", {
              children: [saved.filter(function (s) {
                return s.layerCode === 'cot-km';
              }).length, " c\u1ED9t km \xB7 t\u1ED5ng ", saved.length]
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("ul", {
              children: saved.length ? saved.slice().reverse().slice(0, 20).map(function (s) {
                return /*#__PURE__*/(0,jsx_runtime.jsx)("li", {
                  children: /*#__PURE__*/(0,jsx_runtime.jsxs)("button", {
                    type: "button",
                    className: GisDrawLivePage_module/* default */.A.resultBtn,
                    onClick: function onClick() {
                      setIsolatedId(s.id);
                      setIsolatedLayer(s.layerCode);
                      inspectItemRef.current(s);
                      var map = mapInstanceRef.current;
                      if (map) {
                        void (0,shared_map/* fitIsolateSelection */.bL)(map, {
                          isolatedId: s.id,
                          tracks: isolateTracks,
                          overviewPath: (0,gisDrawHelpers/* geometryToPath */.dd)(s.geometry),
                          delayMs: 40
                        });
                      }
                    },
                    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
                      children: s.code
                    }), " \u2014 ", s.name, " \xB7 ", s.layerCode]
                  })
                }, s.id);
              }) : /*#__PURE__*/(0,jsx_runtime.jsx)("li", {
                children: "Ch\u01B0a c\xF3"
              })
            })]
          })]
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
              "aria-label": "B\u1EA3n \u0111\u1ED3 t\xE0i s\u1EA3n"
            })]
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
/* harmony default export */ const GisDrawLivePage_GisDrawLivePage = (GisDrawLivePage);
;// ./src/pages/GisDrawLivePage/index.ts


/***/ }

}]);
//# sourceMappingURL=gis-draw-live-page.66da3d90.linm-rmms-gis.js.map