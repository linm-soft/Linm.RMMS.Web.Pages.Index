"use strict";
(self["webpackChunkrmms_ai_vision"] = self["webpackChunkrmms_ai_vision"] || []).push([[557],{

/***/ 933
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AE: () => (/* reexport safe */ _rmms_gis_clip__WEBPACK_IMPORTED_MODULE_0__.AE),
/* harmony export */   Kw: () => (/* reexport safe */ _rmms_gis_clip__WEBPACK_IMPORTED_MODULE_0__.Kw),
/* harmony export */   Vl: () => (/* reexport safe */ _rmms_gis_clip__WEBPACK_IMPORTED_MODULE_0__.Vl),
/* harmony export */   jF: () => (/* reexport safe */ _rmms_gis_clip__WEBPACK_IMPORTED_MODULE_0__.jF),
/* harmony export */   l9: () => (/* reexport safe */ _rmms_gis_clip__WEBPACK_IMPORTED_MODULE_0__.l9),
/* harmony export */   tD: () => (/* reexport safe */ _rmms_gis_map__WEBPACK_IMPORTED_MODULE_1__.tD)
/* harmony export */ });
/* harmony import */ var _rmms_gis_clip__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8034);
/* harmony import */ var _rmms_gis_map__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(8181);




/***/ },

/***/ 1270
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport */ AiAssetDetectListPage_AiAssetDetectListPage)
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/defineProperty.js + 3 modules
var defineProperty = __webpack_require__(4705);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js
var asyncToGenerator = __webpack_require__(467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js + 3 modules
var toConsumableArray = __webpack_require__(5458);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js + 3 modules
var slicedToArray = __webpack_require__(296);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/regenerator/index.js
var regenerator = __webpack_require__(4756);
var regenerator_default = /*#__PURE__*/__webpack_require__.n(regenerator);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(4726);
// EXTERNAL MODULE: ./node_modules/react-redux/dist/react-redux.mjs
var react_redux = __webpack_require__(1468);
// EXTERNAL MODULE: ./node_modules/react-router-dom/dist/index.js
var dist = __webpack_require__(4976);
// EXTERNAL MODULE: ./node_modules/@linm-soft-org/linm-web-common-components/dist/index.js + 593 modules
var linm_web_common_components_dist = __webpack_require__(2348);
// EXTERNAL MODULE: ./src/map/gisClipStack.ts
var gisClipStack = __webpack_require__(933);
// EXTERNAL MODULE: ./src/hooks/useCatalogUiSchema.ts
var useCatalogUiSchema = __webpack_require__(3457);
// EXTERNAL MODULE: ./src/services/catalogUiSchema/catalogUiSchemaService.ts
var catalogUiSchemaService = __webpack_require__(7676);
// EXTERNAL MODULE: ./src/services/api.ts
var api = __webpack_require__(8724);
;// ./src/services/aiAssetDetect/endpoint.ts



var BASE = '/ai-vision/asset-candidates';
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
var aiAssetDetectEndpoint = {
  getList: function () {
    var _getList = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(params) {
      var _params$page, _params$pageSize;
      var qs, res;
      return regenerator_default().wrap(function (_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            qs = new URLSearchParams();
            if (params !== null && params !== void 0 && params.search) qs.set('search', params.search);
            if (params !== null && params !== void 0 && params.routeId) qs.set('routeId', params.routeId);
            if (params !== null && params !== void 0 && params.assetClass) qs.set('assetClass', params.assetClass);
            if (params !== null && params !== void 0 && params.status) qs.set('status', params.status);
            if (params !== null && params !== void 0 && params.fromDate) qs.set('fromDate', params.fromDate);
            if (params !== null && params !== void 0 && params.toDate) qs.set('toDate', params.toDate);
            if ((params === null || params === void 0 ? void 0 : params.missOnly) === true) qs.set('missOnly', 'true');
            qs.set('page', String((_params$page = params === null || params === void 0 ? void 0 : params.page) !== null && _params$page !== void 0 ? _params$page : 1));
            qs.set('pageSize', String((_params$pageSize = params === null || params === void 0 ? void 0 : params.pageSize) !== null && _params$pageSize !== void 0 ? _params$pageSize : 50));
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
  getInitData: function () {
    var _getInitData = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2() {
      var res;
      return regenerator_default().wrap(function (_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            _context2.next = 1;
            return api/* apiClient */.u.get("".concat(BASE, "/init-data"));
          case 1:
            res = _context2.sent;
            return _context2.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context2.stop();
        }
      }, _callee2);
    }));
    function getInitData() {
      return _getInitData.apply(this, arguments);
    }
    return getInitData;
  }(),
  getById: function () {
    var _getById = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3(id) {
      var res;
      return regenerator_default().wrap(function (_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            _context3.next = 1;
            return api/* apiClient */.u.get("".concat(BASE, "/").concat(id));
          case 1:
            res = _context3.sent;
            return _context3.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context3.stop();
        }
      }, _callee3);
    }));
    function getById(_x2) {
      return _getById.apply(this, arguments);
    }
    return getById;
  }(),
  create: function () {
    var _create = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4(data) {
      var res;
      return regenerator_default().wrap(function (_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            _context4.next = 1;
            return api/* apiClient */.u.post(BASE, data);
          case 1:
            res = _context4.sent;
            return _context4.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context4.stop();
        }
      }, _callee4);
    }));
    function create(_x3) {
      return _create.apply(this, arguments);
    }
    return create;
  }(),
  update: function () {
    var _update = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee5(id, data) {
      var res;
      return regenerator_default().wrap(function (_context5) {
        while (1) switch (_context5.prev = _context5.next) {
          case 0:
            _context5.next = 1;
            return api/* apiClient */.u.put("".concat(BASE, "/").concat(id), data);
          case 1:
            res = _context5.sent;
            return _context5.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context5.stop();
        }
      }, _callee5);
    }));
    function update(_x4, _x5) {
      return _update.apply(this, arguments);
    }
    return update;
  }(),
  delete: function () {
    var _delete2 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee6(id) {
      return regenerator_default().wrap(function (_context6) {
        while (1) switch (_context6.prev = _context6.next) {
          case 0:
            _context6.next = 1;
            return api/* apiClient */.u.delete("".concat(BASE, "/").concat(id));
          case 1:
          case "end":
            return _context6.stop();
        }
      }, _callee6);
    }));
    function _delete(_x6) {
      return _delete2.apply(this, arguments);
    }
    return _delete;
  }(),
  nearby: function () {
    var _nearby = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee7(params) {
      var qs, res;
      return regenerator_default().wrap(function (_context7) {
        while (1) switch (_context7.prev = _context7.next) {
          case 0:
            qs = new URLSearchParams();
            qs.set('lat', String(params.lat));
            qs.set('lng', String(params.lng));
            if (params.assetClass) qs.set('assetClass', params.assetClass);
            if (params.radiusM) qs.set('radiusM', String(params.radiusM));
            if (params.excludeId) qs.set('excludeId', params.excludeId);
            _context7.next = 1;
            return api/* apiClient */.u.get("".concat(BASE, "/nearby?").concat(qs));
          case 1:
            res = _context7.sent;
            return _context7.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context7.stop();
        }
      }, _callee7);
    }));
    function nearby(_x7) {
      return _nearby.apply(this, arguments);
    }
    return nearby;
  }(),
  detectAssets: function () {
    var _detectAssets = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee8(payload) {
      var res;
      return regenerator_default().wrap(function (_context8) {
        while (1) switch (_context8.prev = _context8.next) {
          case 0:
            _context8.next = 1;
            return api/* apiClient */.u.post('/ai-vision/detect-assets', payload);
          case 1:
            res = _context8.sent;
            return _context8.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context8.stop();
        }
      }, _callee8);
    }));
    function detectAssets(_x8) {
      return _detectAssets.apply(this, arguments);
    }
    return detectAssets;
  }(),
  confirm: function () {
    var _confirm = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee9(id, payload) {
      var res;
      return regenerator_default().wrap(function (_context9) {
        while (1) switch (_context9.prev = _context9.next) {
          case 0:
            _context9.next = 1;
            return api/* apiClient */.u.post("".concat(BASE, "/").concat(id, "/confirm"), payload);
          case 1:
            res = _context9.sent;
            return _context9.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context9.stop();
        }
      }, _callee9);
    }));
    function confirm(_x9, _x0) {
      return _confirm.apply(this, arguments);
    }
    return confirm;
  }(),
  dismiss: function () {
    var _dismiss = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee0(id, payload) {
      var res;
      return regenerator_default().wrap(function (_context0) {
        while (1) switch (_context0.prev = _context0.next) {
          case 0:
            _context0.next = 1;
            return api/* apiClient */.u.post("".concat(BASE, "/").concat(id, "/dismiss"), payload);
          case 1:
            res = _context0.sent;
            return _context0.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context0.stop();
        }
      }, _callee0);
    }));
    function dismiss(_x1, _x10) {
      return _dismiss.apply(this, arguments);
    }
    return dismiss;
  }(),
  miss: function () {
    var _miss = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee1(id, payload) {
      var res;
      return regenerator_default().wrap(function (_context1) {
        while (1) switch (_context1.prev = _context1.next) {
          case 0:
            _context1.next = 1;
            return api/* apiClient */.u.post("".concat(BASE, "/").concat(id, "/miss"), payload);
          case 1:
            res = _context1.sent;
            return _context1.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context1.stop();
        }
      }, _callee1);
    }));
    function miss(_x11, _x12) {
      return _miss.apply(this, arguments);
    }
    return miss;
  }(),
  searchAssetTypes: function () {
    var _searchAssetTypes = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee10(q) {
      var _raw$items2;
      var qs, res, raw;
      return regenerator_default().wrap(function (_context10) {
        while (1) switch (_context10.prev = _context10.next) {
          case 0:
            qs = new URLSearchParams();
            if (q) qs.set('search', q);
            qs.set('page', '1');
            qs.set('pageSize', '20');
            _context10.next = 1;
            return api/* apiClient */.u.get("/integration/asset-types/search?".concat(qs));
          case 1:
            res = _context10.sent;
            raw = (0,api/* unwrap */.o)(res);
            if (!Array.isArray(raw)) {
              _context10.next = 2;
              break;
            }
            return _context10.abrupt("return", raw);
          case 2:
            return _context10.abrupt("return", (_raw$items2 = raw === null || raw === void 0 ? void 0 : raw.items) !== null && _raw$items2 !== void 0 ? _raw$items2 : []);
          case 3:
          case "end":
            return _context10.stop();
        }
      }, _callee10);
    }));
    function searchAssetTypes(_x13) {
      return _searchAssetTypes.apply(this, arguments);
    }
    return searchAssetTypes;
  }(),
  searchRoadRoutes: function () {
    var _searchRoadRoutes = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee11(q) {
      var _raw$items3;
      var qs, res, raw;
      return regenerator_default().wrap(function (_context11) {
        while (1) switch (_context11.prev = _context11.next) {
          case 0:
            qs = new URLSearchParams();
            if (q) qs.set('search', q);
            qs.set('page', '1');
            qs.set('pageSize', '20');
            _context11.next = 1;
            return api/* apiClient */.u.get("/integration/road-routes/search?".concat(qs));
          case 1:
            res = _context11.sent;
            raw = (0,api/* unwrap */.o)(res);
            if (!Array.isArray(raw)) {
              _context11.next = 2;
              break;
            }
            return _context11.abrupt("return", raw);
          case 2:
            return _context11.abrupt("return", (_raw$items3 = raw === null || raw === void 0 ? void 0 : raw.items) !== null && _raw$items3 !== void 0 ? _raw$items3 : []);
          case 3:
          case "end":
            return _context11.stop();
        }
      }, _callee11);
    }));
    function searchRoadRoutes(_x14) {
      return _searchRoadRoutes.apply(this, arguments);
    }
    return searchRoadRoutes;
  }(),
  listRoadAssets: function () {
    var _listRoadAssets = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee12() {
      var _raw$items4;
      var qs, res, raw;
      return regenerator_default().wrap(function (_context12) {
        while (1) switch (_context12.prev = _context12.next) {
          case 0:
            qs = new URLSearchParams({
              page: '1',
              pageSize: '200'
            });
            _context12.next = 1;
            return api/* apiClient */.u.get("/asset/road-assets?".concat(qs));
          case 1:
            res = _context12.sent;
            raw = (0,api/* unwrap */.o)(res);
            if (!Array.isArray(raw)) {
              _context12.next = 2;
              break;
            }
            return _context12.abrupt("return", raw);
          case 2:
            return _context12.abrupt("return", (_raw$items4 = raw === null || raw === void 0 ? void 0 : raw.items) !== null && _raw$items4 !== void 0 ? _raw$items4 : []);
          case 3:
          case "end":
            return _context12.stop();
        }
      }, _callee12);
    }));
    function listRoadAssets() {
      return _listRoadAssets.apply(this, arguments);
    }
    return listRoadAssets;
  }()
};
;// ./src/demo/aiAssetDetectStore.ts
var KEY = 'rmms.ai-asset-detect.candidates.v2';
var CLASS_TO_ASSET_TYPE = {
  'Biển báo': 'GANTRY_SIGN',
  'Hộ lan': 'GUARDRAIL',
  'Cột Km': 'KM_POST',
  'Cột H': 'DELINEATOR',
  'Đèn chiếu sáng': 'LIGHTING',
  Cống: 'CULVERT_X',
  Taluy: 'SLOPE_PROTECT',
  'Camera ITS': 'ITS_CAMERA'
};
var DEFAULT_INIT = {
  assetClasses: [{
    value: 'Biển báo',
    label: 'Biển báo'
  }, {
    value: 'Hộ lan',
    label: 'Hộ lan'
  }, {
    value: 'Cột Km',
    label: 'Cột Km'
  }, {
    value: 'Cột H',
    label: 'Cột H'
  }, {
    value: 'Đèn chiếu sáng',
    label: 'Đèn chiếu sáng'
  }, {
    value: 'Cống',
    label: 'Cống'
  }, {
    value: 'Taluy',
    label: 'Taluy'
  }, {
    value: 'Camera ITS',
    label: 'Camera ITS'
  }],
  statuses: [{
    value: 'Draft',
    label: 'Nháp'
  }, {
    value: 'Confirmed',
    label: 'Đã xác nhận'
  }, {
    value: 'Dismissed',
    label: 'Đã bỏ qua'
  }],
  engines: [{
    value: 'P1',
    label: 'Online Vision'
  }, {
    value: 'P2',
    label: 'Local ONNX'
  }],
  nearbyRadiusMeters: 25
};
function loadRows() {
  try {
    var raw = localStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (_unused) {
    return [];
  }
}
function saveRows(rows) {
  localStorage.setItem(KEY, JSON.stringify(rows));
}
function genCode(rows) {
  var day = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  var prefix = "AC-".concat(day, "-");
  var max = 0;
  rows.forEach(function (r) {
    if (r.code.startsWith(prefix)) {
      var n = Number(r.code.slice(prefix.length));
      if (!Number.isNaN(n) && n > max) max = n;
    }
  });
  return "".concat(prefix).concat(String(max + 1).padStart(4, '0'));
}
function filterRows(rows, f) {
  var _f$search;
  var s = ((_f$search = f.search) !== null && _f$search !== void 0 ? _f$search : '').trim().toLowerCase();
  return rows.filter(function (r) {
    if (!r.isActive) return false;
    if (f.missOnly && !r.missFlag) return false;
    if (f.routeId && r.routeId !== f.routeId) return false;
    if (f.assetClass && r.assetClass !== f.assetClass) return false;
    if (f.status && r.status !== f.status) return false;
    if (f.fromDate) {
      var from = new Date(f.fromDate);
      from.setUTCHours(0, 0, 0, 0);
      if (new Date(r.detectedAt) < from) return false;
    }
    if (f.toDate) {
      var to = new Date(f.toDate);
      to.setUTCHours(23, 59, 59, 999);
      if (new Date(r.detectedAt) > to) return false;
    }
    if (!s) return true;
    var bag = [r.code, r.assetClass, r.routeId, r.routeLabel, r.sectionId, r.patrolTripId, r.assetCode, r.note, r.modelVersion].join(' ').toLowerCase();
    return bag.includes(s);
  });
}
;// ./src/services/aiAssetDetect/aiAssetDetectService.ts





function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;


function withFallback(_x, _x2) {
  return _withFallback.apply(this, arguments);
}
function _withFallback() {
  _withFallback = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(fn, fallback) {
    var _t;
    return regenerator_default().wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 1;
          return fn();
        case 1:
          return _context.abrupt("return", _context.sent);
        case 2:
          _context.prev = 2;
          _t = _context["catch"](0);
          return _context.abrupt("return", fallback());
        case 3:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[0, 2]]);
  }));
  return _withFallback.apply(this, arguments);
}
function localList(params) {
  var _params$page, _params$pageSize;
  var page = (_params$page = params === null || params === void 0 ? void 0 : params.page) !== null && _params$page !== void 0 ? _params$page : 1;
  var pageSize = (_params$pageSize = params === null || params === void 0 ? void 0 : params.pageSize) !== null && _params$pageSize !== void 0 ? _params$pageSize : 50;
  var filtered = filterRows(loadRows(), {
    search: params === null || params === void 0 ? void 0 : params.search,
    routeId: params === null || params === void 0 ? void 0 : params.routeId,
    assetClass: params === null || params === void 0 ? void 0 : params.assetClass,
    status: params === null || params === void 0 ? void 0 : params.status,
    fromDate: params === null || params === void 0 ? void 0 : params.fromDate,
    toDate: params === null || params === void 0 ? void 0 : params.toDate,
    missOnly: params === null || params === void 0 ? void 0 : params.missOnly
  });
  var start = (page - 1) * pageSize;
  var items = filtered.slice(start, start + pageSize);
  var totalCount = filtered.length;
  return {
    items: items,
    totalCount: totalCount,
    page: page,
    pageSize: pageSize,
    totalPages: Math.max(1, Math.ceil(totalCount / pageSize))
  };
}
function fromRequest(data) {
  var _data$routeLabel, _data$sectionId, _data$patrolTripId, _data$bboxJson, _data$modelVersion, _data$note, _data$imageFileId, _data$imageUrl, _data$detectedAt;
  var now = new Date().toISOString();
  return {
    assetClass: data.assetClass,
    score: data.score,
    engine: data.engine,
    lat: data.lat,
    lng: data.lng,
    routeId: data.routeId,
    routeLabel: (_data$routeLabel = data.routeLabel) !== null && _data$routeLabel !== void 0 ? _data$routeLabel : '',
    sectionId: (_data$sectionId = data.sectionId) !== null && _data$sectionId !== void 0 ? _data$sectionId : '',
    patrolTripId: (_data$patrolTripId = data.patrolTripId) !== null && _data$patrolTripId !== void 0 ? _data$patrolTripId : '',
    bboxJson: (_data$bboxJson = data.bboxJson) !== null && _data$bboxJson !== void 0 ? _data$bboxJson : '[100,100,200,200]',
    modelVersion: (_data$modelVersion = data.modelVersion) !== null && _data$modelVersion !== void 0 ? _data$modelVersion : data.engine === 'P2' ? 'onnx-asset-v1' : 'gpt-4o-vision-asset',
    note: (_data$note = data.note) !== null && _data$note !== void 0 ? _data$note : '',
    imageFileId: (_data$imageFileId = data.imageFileId) !== null && _data$imageFileId !== void 0 ? _data$imageFileId : null,
    imageUrl: (_data$imageUrl = data.imageUrl) !== null && _data$imageUrl !== void 0 ? _data$imageUrl : '',
    missFlag: false,
    expectedAssetId: null,
    missWindowMin: null,
    incidentDraftId: null,
    detectedAt: (_data$detectedAt = data.detectedAt) !== null && _data$detectedAt !== void 0 ? _data$detectedAt : now,
    updatedAt: now,
    isActive: true
  };
}
var aiAssetDetectService = {
  classToAssetType: CLASS_TO_ASSET_TYPE,
  getList: function getList(params) {
    return withFallback(function () {
      return aiAssetDetectEndpoint.getList(params);
    }, function () {
      return localList(params);
    });
  },
  getInitData: function getInitData() {
    return withFallback(function () {
      return aiAssetDetectEndpoint.getInitData();
    }, function () {
      return DEFAULT_INIT;
    });
  },
  getById: function getById(id) {
    return withFallback(function () {
      return aiAssetDetectEndpoint.getById(id);
    }, function () {
      var row = loadRows().find(function (r) {
        return r.id === id || r.code === id;
      });
      if (!row) throw new Error("Kh\xF4ng t\xECm th\u1EA5y candidate ".concat(id));
      return row;
    });
  },
  create: function create(data) {
    return withFallback(function () {
      return aiAssetDetectEndpoint.create(data);
    }, function () {
      var rows = loadRows();
      var row = _objectSpread({
        id: crypto.randomUUID(),
        code: genCode(rows),
        status: 'Draft',
        nearbyRisk: false,
        nearbyOf: '',
        assetCode: ''
      }, fromRequest(data));
      saveRows([row].concat((0,toConsumableArray/* default */.A)(rows)));
      return row;
    });
  },
  update: function update(id, data) {
    return withFallback(function () {
      return aiAssetDetectEndpoint.update(id, data);
    }, function () {
      var _data$isActive;
      var rows = loadRows();
      var idx = rows.findIndex(function (r) {
        return r.id === id || r.code === id;
      });
      if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y candidate ".concat(id));
      if (rows[idx].status !== 'Draft') throw new Error('Chỉ sửa Draft');
      var next = _objectSpread(_objectSpread(_objectSpread({}, rows[idx]), fromRequest(data)), {}, {
        code: rows[idx].code,
        status: rows[idx].status,
        isActive: (_data$isActive = data.isActive) !== null && _data$isActive !== void 0 ? _data$isActive : rows[idx].isActive
      });
      var copy = (0,toConsumableArray/* default */.A)(rows);
      copy[idx] = next;
      saveRows(copy);
      return next;
    });
  },
  delete: function _delete(id) {
    return withFallback(function () {
      return aiAssetDetectEndpoint.delete(id);
    }, function () {
      var rows = loadRows();
      var idx = rows.findIndex(function (r) {
        return r.id === id || r.code === id;
      });
      if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y candidate ".concat(id));
      if (rows[idx].status !== 'Draft') throw new Error('Chỉ xoá Draft');
      var copy = (0,toConsumableArray/* default */.A)(rows);
      copy[idx] = _objectSpread(_objectSpread({}, copy[idx]), {}, {
        isActive: false
      });
      saveRows(copy);
    });
  },
  nearby: function nearby(params) {
    return withFallback(function () {
      return aiAssetDetectEndpoint.nearby(params);
    }, function () {
      var _params$radiusM;
      return {
        radiusMeters: (_params$radiusM = params.radiusM) !== null && _params$radiusM !== void 0 ? _params$radiusM : 25,
        hits: []
      };
    });
  },
  detectAssets: function detectAssets(payload) {
    var _payload$imageUrl;
    var imageUrl = ((_payload$imageUrl = payload.imageUrl) !== null && _payload$imageUrl !== void 0 ? _payload$imageUrl : '').trim();
    if (!imageUrl || imageUrl.startsWith('mock://')) {
      return Promise.reject(new Error('Cần ảnh thật (imageUrl) trước khi chạy phát hiện.'));
    }
    return aiAssetDetectEndpoint.detectAssets(payload);
  },
  confirm: function confirm(id, payload) {
    return withFallback(function () {
      return aiAssetDetectEndpoint.confirm(id, payload);
    }, function () {
      var rows = loadRows();
      var idx = rows.findIndex(function (r) {
        return r.id === id || r.code === id;
      });
      if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y candidate ".concat(id));
      if (rows[idx].status !== 'Draft') throw new Error('Chỉ Confirm Draft');
      var assetCode = "TS-AI-".concat(new Date().toISOString().slice(0, 10).replace(/-/g, ''), "-0001");
      var next = _objectSpread(_objectSpread({}, rows[idx]), {}, {
        status: 'Confirmed',
        assetCode: assetCode,
        updatedAt: new Date().toISOString()
      });
      var copy = (0,toConsumableArray/* default */.A)(rows);
      copy[idx] = next;
      saveRows(copy);
      return {
        candidate: next,
        asset: {
          id: crypto.randomUUID(),
          code: assetCode,
          name: payload.name
        }
      };
    });
  },
  dismiss: function dismiss(id, payload) {
    return withFallback(function () {
      return aiAssetDetectEndpoint.dismiss(id, payload);
    }, function () {
      var rows = loadRows();
      var idx = rows.findIndex(function (r) {
        return r.id === id || r.code === id;
      });
      if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y candidate ".concat(id));
      if (rows[idx].status !== 'Draft') throw new Error('Chỉ Dismiss Draft');
      var next = _objectSpread(_objectSpread({}, rows[idx]), {}, {
        status: 'Dismissed',
        note: payload.note ? "".concat(rows[idx].note ? "".concat(rows[idx].note, " \xB7 ") : '', "Dismiss: ").concat(payload.note) : rows[idx].note,
        updatedAt: new Date().toISOString()
      });
      var copy = (0,toConsumableArray/* default */.A)(rows);
      copy[idx] = next;
      saveRows(copy);
      return next;
    });
  },
  miss: function miss(id, payload) {
    return withFallback(function () {
      return aiAssetDetectEndpoint.miss(id, payload);
    }, function () {
      var _payload$missWindowMi;
      var rows = loadRows();
      var idx = rows.findIndex(function (r) {
        return r.id === id || r.code === id;
      });
      if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y candidate ".concat(id));
      if (rows[idx].status !== 'Draft') throw new Error('Chỉ Miss Draft');
      var incidentId = crypto.randomUUID();
      var next = _objectSpread(_objectSpread({}, rows[idx]), {}, {
        missFlag: true,
        expectedAssetId: payload.expectedAssetId,
        missWindowMin: (_payload$missWindowMi = payload.missWindowMin) !== null && _payload$missWindowMi !== void 0 ? _payload$missWindowMi : 15,
        incidentDraftId: incidentId,
        note: payload.note ? "".concat(rows[idx].note ? "".concat(rows[idx].note, " \xB7 ") : '', "Miss: ").concat(payload.note) : rows[idx].note,
        updatedAt: new Date().toISOString()
      });
      var copy = (0,toConsumableArray/* default */.A)(rows);
      copy[idx] = next;
      saveRows(copy);
      return {
        candidate: next,
        incident: {
          id: incidentId,
          title: "M\u1EA5t TS \xB7 ".concat(next.code)
        }
      };
    });
  },
  searchAssetTypes: function searchAssetTypes(q) {
    return withFallback(function () {
      return aiAssetDetectEndpoint.searchAssetTypes(q);
    }, function () {
      return Object.entries(CLASS_TO_ASSET_TYPE).map(function (_ref) {
        var _ref2 = (0,slicedToArray/* default */.A)(_ref, 2),
          label = _ref2[0],
          code = _ref2[1];
        return {
          code: code,
          name: label
        };
      }).filter(function (x) {
        return (0,linm_web_common_components_dist/* matchesSearch */.Mgq)(q, x.code, x.name);
      });
    });
  },
  searchRoadRoutes: function searchRoadRoutes(q) {
    return withFallback(function () {
      return aiAssetDetectEndpoint.searchRoadRoutes(q);
    }, function () {
      return [{
        code: 'QL1',
        name: 'Quốc lộ 1'
      }, {
        code: 'QL22',
        name: 'Quốc lộ 22'
      }].filter(function (x) {
        return (0,linm_web_common_components_dist/* matchesSearch */.Mgq)(q, x.code, x.name);
      });
    });
  },
  listRoadAssets: function listRoadAssets() {
    return withFallback(function () {
      return aiAssetDetectEndpoint.listRoadAssets();
    }, function () {
      return [];
    });
  }
};
;// ./src/services/aiAssetDetect/cameraService.ts



function listDetectCameras() {
  return _listDetectCameras.apply(this, arguments);
}
function _listDetectCameras() {
  _listDetectCameras = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
    var _raw$items;
    var qs, res, raw;
    return regenerator_default().wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          qs = new URLSearchParams({
            page: '1',
            pageSize: '100'
          });
          _context.next = 1;
          return api/* apiClient */.u.get("/cameras?".concat(qs));
        case 1:
          res = _context.sent;
          raw = (0,api/* unwrap */.o)(res);
          if (!Array.isArray(raw)) {
            _context.next = 2;
            break;
          }
          return _context.abrupt("return", raw);
        case 2:
          return _context.abrupt("return", (_raw$items = raw === null || raw === void 0 ? void 0 : raw.items) !== null && _raw$items !== void 0 ? _raw$items : []);
        case 3:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _listDetectCameras.apply(this, arguments);
}
function snapshotCameraById(_x) {
  return _snapshotCameraById.apply(this, arguments);
}
function _snapshotCameraById() {
  _snapshotCameraById = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2(id) {
    var res;
    return regenerator_default().wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.next = 1;
          return api/* apiClient */.u.post("/cameras/".concat(id, "/snapshot"), {});
        case 1:
          res = _context2.sent;
          return _context2.abrupt("return", (0,api/* unwrap */.o)(res));
        case 2:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  }));
  return _snapshotCameraById.apply(this, arguments);
}
function snapshotToJpegFile(snap) {
  var name = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'camera-snapshot.jpg';
  if (!snap.ok || !snap.base64) {
    throw new Error(snap.message || 'Camera không chụp được khung hình.');
  }
  var bin = atob(snap.base64);
  var bytes = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
  var type = snap.contentType || 'image/jpeg';
  return new File([bytes], name, {
    type: type
  });
}
// EXTERNAL MODULE: ./src/search/searchDropdownDefaults.ts + 1 modules
var searchDropdownDefaults = __webpack_require__(6415);
;// ./src/services/aiAssetDetect/lookups.ts



function lookups_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function lookups_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? lookups_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : lookups_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;


var ROAD_SEED = [{
  value: 'QL1',
  label: 'QL.1 — Quốc lộ 1'
}, {
  value: 'QL22',
  label: 'QL.22 — Quốc lộ 22'
}];
function searchSeed(search) {
  return (0,linm_web_common_components_dist/* filterBySearch */.mdQ)(ROAD_SEED, search, function (i) {
    return [i.value, i.label];
  });
}
var ROAD_ROUTE_LOOKUP_CONFIG = lookups_objectSpread(lookups_objectSpread({
  api: {
    getItemKey: function getItemKey(i) {
      return i.value;
    },
    search: function () {
      var _search2 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(_ref) {
        var _search, rows, items, _t;
        return regenerator_default().wrap(function (_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _search = _ref.search;
              _context.prev = 1;
              _context.next = 2;
              return aiAssetDetectEndpoint.searchRoadRoutes(_search !== null && _search !== void 0 ? _search : '');
            case 2:
              rows = _context.sent;
              items = rows.map(function (r) {
                return {
                  value: r.code,
                  label: r.name ? "".concat(r.code, " \u2014 ").concat(r.name) : r.code
                };
              });
              return _context.abrupt("return", {
                items: items.length ? items : searchSeed(_search),
                page: 1,
                totalPages: 1
              });
            case 3:
              _context.prev = 3;
              _t = _context["catch"](1);
              return _context.abrupt("return", {
                items: searchSeed(_search),
                page: 1,
                totalPages: 1
              });
            case 4:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [[1, 3]]);
      }));
      function search(_x) {
        return _search2.apply(this, arguments);
      }
      return search;
    }(),
    getDetail: function () {
      var _getDetail = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2(id) {
        var _items$find;
        var items;
        return regenerator_default().wrap(function (_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              items = searchSeed(id);
              return _context2.abrupt("return", (_items$find = items.find(function (i) {
                return i.value === id;
              })) !== null && _items$find !== void 0 ? _items$find : {
                value: id,
                label: id
              });
            case 1:
            case "end":
              return _context2.stop();
          }
        }, _callee2);
      }));
      function getDetail(_x2) {
        return _getDetail.apply(this, arguments);
      }
      return getDetail;
    }()
  },
  display: {
    getPrimaryDisplay: function getPrimaryDisplay(i) {
      return (0,searchDropdownDefaults/* catalogColumnName */.BW)(i.value, i.label);
    },
    getSecondaryDisplay: function getSecondaryDisplay(i) {
      return (0,searchDropdownDefaults/* catalogColumnName */.BW)(i.value, i.label);
    },
    getSingleDisplay: function getSingleDisplay(i) {
      return (0,searchDropdownDefaults/* catalogColumnName */.BW)(i.value, i.label);
    }
  }
}, searchDropdownDefaults/* SEARCH_DROPDOWN_PORTAL */.AA), {}, {
  columns: (0,searchDropdownDefaults/* catalogLookupColumns */.zz)(),
  header: (0,searchDropdownDefaults/* catalogLookupHeader */.hH)(),
  pageSize: 50
});
function lookupRoadRouteLabel(code) {
  if (!code) return '';
  var hit = ROAD_SEED.find(function (i) {
    return i.value === code;
  });
  return hit ? (0,searchDropdownDefaults/* catalogColumnName */.BW)(hit.value, hit.label) : code;
}
var ASSET_TYPE_SEED = [{
  value: 'GANTRY_SIGN',
  label: 'Biển báo / Gantry'
}, {
  value: 'GUARDRAIL',
  label: 'Hộ lan'
}, {
  value: 'KM_POST',
  label: 'Cột Km'
}, {
  value: 'DELINEATOR',
  label: 'Cột H'
}, {
  value: 'LIGHTING',
  label: 'Đèn chiếu sáng'
}, {
  value: 'CULVERT_X',
  label: 'Cống ngang'
}, {
  value: 'SLOPE_PROTECT',
  label: 'Taluy'
}, {
  value: 'ITS_CAMERA',
  label: 'Camera ITS'
}];
function searchAssetTypeSeed(search) {
  return (0,linm_web_common_components_dist/* filterBySearch */.mdQ)(ASSET_TYPE_SEED, search, function (i) {
    return [i.value, i.label];
  });
}
var ASSET_TYPE_LOOKUP_CONFIG = lookups_objectSpread(lookups_objectSpread({
  api: {
    getItemKey: function getItemKey(i) {
      return i.value;
    },
    search: function () {
      var _search4 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3(_ref2) {
        var _search3, rows, items, _t2;
        return regenerator_default().wrap(function (_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              _search3 = _ref2.search;
              _context3.prev = 1;
              _context3.next = 2;
              return aiAssetDetectEndpoint.searchAssetTypes(_search3 !== null && _search3 !== void 0 ? _search3 : '');
            case 2:
              rows = _context3.sent;
              items = rows.map(function (r) {
                return {
                  value: r.code,
                  label: r.name ? "".concat(r.code, " \u2014 ").concat(r.name) : r.code
                };
              });
              return _context3.abrupt("return", {
                items: items.length ? items : searchAssetTypeSeed(_search3),
                page: 1,
                totalPages: 1
              });
            case 3:
              _context3.prev = 3;
              _t2 = _context3["catch"](1);
              return _context3.abrupt("return", {
                items: searchAssetTypeSeed(_search3),
                page: 1,
                totalPages: 1
              });
            case 4:
            case "end":
              return _context3.stop();
          }
        }, _callee3, null, [[1, 3]]);
      }));
      function search(_x3) {
        return _search4.apply(this, arguments);
      }
      return search;
    }(),
    getDetail: function () {
      var _getDetail2 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4(id) {
        var _items$find2;
        var items;
        return regenerator_default().wrap(function (_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              items = searchAssetTypeSeed(id);
              return _context4.abrupt("return", (_items$find2 = items.find(function (i) {
                return i.value === id;
              })) !== null && _items$find2 !== void 0 ? _items$find2 : {
                value: id,
                label: id
              });
            case 1:
            case "end":
              return _context4.stop();
          }
        }, _callee4);
      }));
      function getDetail(_x4) {
        return _getDetail2.apply(this, arguments);
      }
      return getDetail;
    }()
  },
  display: {
    getPrimaryDisplay: function getPrimaryDisplay(i) {
      return (0,searchDropdownDefaults/* catalogColumnName */.BW)(i.value, i.label);
    },
    getSecondaryDisplay: function getSecondaryDisplay(i) {
      return (0,searchDropdownDefaults/* catalogColumnName */.BW)(i.value, i.label);
    },
    getSingleDisplay: function getSingleDisplay(i) {
      return (0,searchDropdownDefaults/* catalogColumnName */.BW)(i.value, i.label);
    }
  }
}, searchDropdownDefaults/* SEARCH_DROPDOWN_PORTAL */.AA), {}, {
  columns: (0,searchDropdownDefaults/* catalogLookupColumns */.zz)(),
  header: (0,searchDropdownDefaults/* catalogLookupHeader */.hH)(),
  pageSize: 50
});
var EXPECTED_ASSET_LOOKUP_CONFIG = lookups_objectSpread(lookups_objectSpread({
  api: {
    getItemKey: function getItemKey(i) {
      return i.value;
    },
    search: function () {
      var _search6 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee5(_ref3) {
        var _search5, rows, items, _t3;
        return regenerator_default().wrap(function (_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              _search5 = _ref3.search;
              _context5.prev = 1;
              _context5.next = 2;
              return aiAssetDetectEndpoint.listRoadAssets();
            case 2:
              rows = _context5.sent;
              items = (0,linm_web_common_components_dist/* filterBySearch */.mdQ)(rows, _search5, function (r) {
                return [r.code, r.name, r.id];
              }).slice(0, 50).map(function (r) {
                return {
                  value: r.id,
                  label: r.name ? "".concat(r.code, " \u2014 ").concat(r.name) : r.code
                };
              });
              return _context5.abrupt("return", {
                items: items,
                page: 1,
                totalPages: 1
              });
            case 3:
              _context5.prev = 3;
              _t3 = _context5["catch"](1);
              return _context5.abrupt("return", {
                items: [],
                page: 1,
                totalPages: 1
              });
            case 4:
            case "end":
              return _context5.stop();
          }
        }, _callee5, null, [[1, 3]]);
      }));
      function search(_x5) {
        return _search6.apply(this, arguments);
      }
      return search;
    }(),
    getDetail: function () {
      var _getDetail3 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee6(id) {
        var rows, hit, _t4;
        return regenerator_default().wrap(function (_context6) {
          while (1) switch (_context6.prev = _context6.next) {
            case 0:
              _context6.prev = 0;
              _context6.next = 1;
              return aiAssetDetectEndpoint.listRoadAssets();
            case 1:
              rows = _context6.sent;
              hit = rows.find(function (r) {
                return r.id === id;
              });
              if (!hit) {
                _context6.next = 2;
                break;
              }
              return _context6.abrupt("return", {
                value: hit.id,
                label: hit.name ? "".concat(hit.code, " \u2014 ").concat(hit.name) : hit.code
              });
            case 2:
              _context6.next = 4;
              break;
            case 3:
              _context6.prev = 3;
              _t4 = _context6["catch"](0);
            case 4:
              return _context6.abrupt("return", {
                value: id,
                label: id
              });
            case 5:
            case "end":
              return _context6.stop();
          }
        }, _callee6, null, [[0, 3]]);
      }));
      function getDetail(_x6) {
        return _getDetail3.apply(this, arguments);
      }
      return getDetail;
    }()
  },
  display: {
    getPrimaryDisplay: function getPrimaryDisplay(i) {
      return (0,searchDropdownDefaults/* catalogColumnName */.BW)(i.value, i.label);
    },
    getSecondaryDisplay: function getSecondaryDisplay(i) {
      return (0,searchDropdownDefaults/* catalogColumnName */.BW)(i.value, i.label);
    },
    getSingleDisplay: function getSingleDisplay(i) {
      return (0,searchDropdownDefaults/* catalogColumnName */.BW)(i.value, i.label);
    }
  }
}, searchDropdownDefaults/* SEARCH_DROPDOWN_PORTAL */.AA), {}, {
  columns: (0,searchDropdownDefaults/* catalogLookupColumns */.zz)(),
  header: (0,searchDropdownDefaults/* catalogLookupHeader */.hH)(),
  pageSize: 50
});
// EXTERNAL MODULE: ./src/dev/isPermissionsLocalMode.ts
var isPermissionsLocalMode = __webpack_require__(8495);
;// ./src/services/aiAssetDetect/permissions.ts

var ASSET_CANDIDATE_PERMS = {
  read: 'rmms-ai-vision:asset-candidates:read',
  create: 'rmms-ai-vision:asset-candidates:write',
  update: 'rmms-ai-vision:asset-candidates:write',
  delete: 'rmms-ai-vision:asset-candidates:write',
  confirm: 'rmms-ai-vision:asset-candidates:confirm',
  dismiss: 'rmms-ai-vision:asset-candidates:write',
  miss: 'rmms-ai-vision:asset-candidates:miss'
};
function hasAssetCandidatePermission(code) {
  if ((0,isPermissionsLocalMode/* isPermissionsLocalModeActive */.z)()) return true;
  // Platform permission gate — local mode always allows; live uses host claims when wired.
  void code;
  return true;
}
function assetCandidatePermissions() {
  return {
    canRead: hasAssetCandidatePermission(ASSET_CANDIDATE_PERMS.read),
    canCreate: hasAssetCandidatePermission(ASSET_CANDIDATE_PERMS.create),
    canUpdate: hasAssetCandidatePermission(ASSET_CANDIDATE_PERMS.update),
    canDelete: hasAssetCandidatePermission(ASSET_CANDIDATE_PERMS.delete),
    canConfirm: hasAssetCandidatePermission(ASSET_CANDIDATE_PERMS.confirm),
    canDismiss: hasAssetCandidatePermission(ASSET_CANDIDATE_PERMS.dismiss),
    canMiss: hasAssetCandidatePermission(ASSET_CANDIDATE_PERMS.miss)
  };
}
;// ./src/services/aiAssetDetect/uploadService.ts



function uploadFrameDirect(_x) {
  return _uploadFrameDirect.apply(this, arguments);
}
function _uploadFrameDirect() {
  _uploadFrameDirect = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(file) {
    var _init$method, _init$requiredHeaders;
    var init, putRes, _t, _t2;
    return regenerator_default().wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _t = api/* unwrap */.o;
          _context.next = 1;
          return api/* apiClient */.u.post('/ai-vision/uploads/init', {
            purpose: 'rmms-ai-asset-frame',
            entityType: 'asset-candidate',
            fileName: file.name,
            contentType: file.type || 'image/jpeg',
            sizeBytes: file.size
          });
        case 1:
          init = _t(_context.sent);
          _context.next = 2;
          return fetch(init.uploadUrl, {
            method: (_init$method = init.method) !== null && _init$method !== void 0 ? _init$method : 'PUT',
            headers: (_init$requiredHeaders = init.requiredHeaders) !== null && _init$requiredHeaders !== void 0 ? _init$requiredHeaders : {
              'Content-Type': file.type || 'image/jpeg'
            },
            body: file
          });
        case 2:
          putRes = _context.sent;
          if (putRes.ok) {
            _context.next = 3;
            break;
          }
          throw new Error("Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c \u1EA3nh l\xEAn storage (".concat(putRes.status, ")."));
        case 3:
          _t2 = api/* unwrap */.o;
          _context.next = 4;
          return api/* apiClient */.u.post('/ai-vision/uploads/complete', {
            uploadId: init.uploadId,
            objectKey: init.objectKey
          });
        case 4:
          return _context.abrupt("return", _t2(_context.sent));
        case 5:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _uploadFrameDirect.apply(this, arguments);
}
// EXTERNAL MODULE: ./src/utils/bootstrapCatalogUiSchema.ts + 1 modules
var bootstrapCatalogUiSchema = __webpack_require__(8772);
// EXTERNAL MODULE: ./src/router/useShellPageTitle.ts
var useShellPageTitle = __webpack_require__(7619);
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./src/pages/AiAssetDetectListPage/AiAssetDetectFormSlideout.module.css
var AiAssetDetectFormSlideout_module = __webpack_require__(9928);
;// ./src/pages/AiAssetDetectListPage/AiAssetDetectFormSlideout.module.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(AiAssetDetectFormSlideout_module/* default */.A, options);




       /* harmony default export */ const AiAssetDetectListPage_AiAssetDetectFormSlideout_module = (AiAssetDetectFormSlideout_module/* default */.A && AiAssetDetectFormSlideout_module/* default */.A.locals ? AiAssetDetectFormSlideout_module/* default */.A.locals : undefined);

// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(4848);
;// ./src/pages/AiAssetDetectListPage/AiAssetDetectFormSlideout.tsx




function AiAssetDetectFormSlideout_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function AiAssetDetectFormSlideout_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? AiAssetDetectFormSlideout_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : AiAssetDetectFormSlideout_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;









function engineLabel(engine) {
  if (engine === 'P2') return 'Local ONNX';
  return 'Online Vision';
}
function statusLabel(status) {
  if (status === 'Draft') return 'Nháp';
  if (status === 'Confirmed') return 'Đã xác nhận';
  if (status === 'Dismissed') return 'Đã bỏ qua';
  return status || '—';
}
function bboxOverlayStyle(bboxJson) {
  if (!bboxJson) return undefined;
  var nums = bboxJson.replace(/[[\]]/g, '').split(/[,\s]+/).map(function (s) {
    return Number(s);
  }).filter(function (n) {
    return !Number.isNaN(n);
  });
  if (nums.length !== 4) return undefined;
  var _nums = (0,slicedToArray/* default */.A)(nums, 4),
    x1 = _nums[0],
    y1 = _nums[1],
    x2 = _nums[2],
    y2 = _nums[3];
  var w = 400;
  var h = 300;
  return {
    left: "".concat(x1 / w * 100, "%"),
    top: "".concat(y1 / h * 100, "%"),
    width: "".concat((x2 - x1) / w * 100, "%"),
    height: "".concat((y2 - y1) / h * 100, "%")
  };
}
var EMPTY = {
  code: '(tự sinh)',
  assetClass: '',
  score: '0.85',
  engine: 'P1',
  lat: '',
  lng: '',
  routeId: '',
  routeLabel: '',
  sectionId: '',
  patrolTripId: '',
  bboxJson: '',
  note: '',
  imageFileId: '',
  imageUrl: '',
  detectedAt: '',
  modelVersion: '',
  status: 'Draft',
  nearbyRisk: false,
  nearbyOf: '',
  assetCode: ''
};
var MODE_TITLE = {
  create: 'Tạo candidate',
  edit: 'Sửa candidate',
  view: 'Xem candidate',
  copy: 'Sao chép candidate'
};
function fromDto(dto, asCopy) {
  var _dto$routeLabel, _dto$sectionId, _dto$patrolTripId, _dto$bboxJson, _dto$note, _dto$imageFileId, _dto$imageUrl, _dto$detectedAt, _dto$modelVersion;
  return {
    code: asCopy ? '(tự sinh)' : dto.code,
    assetClass: dto.assetClass,
    score: String(dto.score),
    engine: dto.engine,
    lat: String(dto.lat),
    lng: String(dto.lng),
    routeId: dto.routeId,
    routeLabel: (_dto$routeLabel = dto.routeLabel) !== null && _dto$routeLabel !== void 0 ? _dto$routeLabel : '',
    sectionId: (_dto$sectionId = dto.sectionId) !== null && _dto$sectionId !== void 0 ? _dto$sectionId : '',
    patrolTripId: (_dto$patrolTripId = dto.patrolTripId) !== null && _dto$patrolTripId !== void 0 ? _dto$patrolTripId : '',
    bboxJson: (_dto$bboxJson = dto.bboxJson) !== null && _dto$bboxJson !== void 0 ? _dto$bboxJson : '',
    note: (_dto$note = dto.note) !== null && _dto$note !== void 0 ? _dto$note : '',
    imageFileId: asCopy ? '' : (_dto$imageFileId = dto.imageFileId) !== null && _dto$imageFileId !== void 0 ? _dto$imageFileId : '',
    imageUrl: (_dto$imageUrl = dto.imageUrl) !== null && _dto$imageUrl !== void 0 ? _dto$imageUrl : '',
    detectedAt: (_dto$detectedAt = dto.detectedAt) !== null && _dto$detectedAt !== void 0 ? _dto$detectedAt : '',
    modelVersion: (_dto$modelVersion = dto.modelVersion) !== null && _dto$modelVersion !== void 0 ? _dto$modelVersion : '',
    status: asCopy ? 'Draft' : dto.status,
    nearbyRisk: asCopy ? false : dto.nearbyRisk,
    nearbyOf: asCopy ? '' : dto.nearbyOf,
    assetCode: asCopy ? '' : dto.assetCode
  };
}
var AiAssetDetectFormSlideout = function AiAssetDetectFormSlideout(_ref) {
  var open = _ref.open,
    mode = _ref.mode,
    editing = _ref.editing,
    initOptions = _ref.initOptions,
    onClose = _ref.onClose,
    onSaved = _ref.onSaved,
    onModeChange = _ref.onModeChange,
    onConfirm = _ref.onConfirm,
    onDismiss = _ref.onDismiss,
    onMiss = _ref.onMiss;
  var dispatch = (0,react_redux/* useDispatch */.wA)();
  var perms = assetCandidatePermissions();
  var readOnly = mode === 'view';
  var _useState = (0,external_react_.useState)(AiAssetDetectFormSlideout_objectSpread({}, EMPTY)),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    form = _useState2[0],
    setForm = _useState2[1];
  var _useState3 = (0,external_react_.useState)(null),
    _useState4 = (0,slicedToArray/* default */.A)(_useState3, 2),
    currentId = _useState4[0],
    setCurrentId = _useState4[1];
  var _useState5 = (0,external_react_.useState)(new Set()),
    _useState6 = (0,slicedToArray/* default */.A)(_useState5, 2),
    invalid = _useState6[0],
    setInvalid = _useState6[1];
  var _useState7 = (0,external_react_.useState)(false),
    _useState8 = (0,slicedToArray/* default */.A)(_useState7, 2),
    showBanner = _useState8[0],
    setShowBanner = _useState8[1];
  var _useState9 = (0,external_react_.useState)(false),
    _useState0 = (0,slicedToArray/* default */.A)(_useState9, 2),
    loading = _useState0[0],
    setLoading = _useState0[1];
  var _useState1 = (0,external_react_.useState)(false),
    _useState10 = (0,slicedToArray/* default */.A)(_useState1, 2),
    saving = _useState10[0],
    setSaving = _useState10[1];
  var _useState11 = (0,external_react_.useState)(false),
    _useState12 = (0,slicedToArray/* default */.A)(_useState11, 2),
    detecting = _useState12[0],
    setDetecting = _useState12[1];
  var _useState13 = (0,external_react_.useState)(false),
    _useState14 = (0,slicedToArray/* default */.A)(_useState13, 2),
    dirty = _useState14[0],
    setDirty = _useState14[1];
  var _useState15 = (0,external_react_.useState)(null),
    _useState16 = (0,slicedToArray/* default */.A)(_useState15, 2),
    attachFile = _useState16[0],
    setAttachFile = _useState16[1];
  var _useState17 = (0,external_react_.useState)(null),
    _useState18 = (0,slicedToArray/* default */.A)(_useState17, 2),
    previewUrl = _useState18[0],
    setPreviewUrl = _useState18[1];
  var _useState19 = (0,external_react_.useState)(null),
    _useState20 = (0,slicedToArray/* default */.A)(_useState19, 2),
    hitLabel = _useState20[0],
    setHitLabel = _useState20[1];
  var fileRef = (0,external_react_.useRef)(null);
  var _useLeaveConfirm = (0,linm_web_common_components_dist/* useLeaveConfirm */.b5S)({
      isDirty: dirty && !readOnly
    }),
    guardedNavigate = _useLeaveConfirm.guardedNavigate,
    leaveConfirmModalProps = _useLeaveConfirm.leaveConfirmModalProps;
  (0,external_react_.useEffect)(function () {
    if (!open) return;
    var cancelled = false;
    var boot = /*#__PURE__*/function () {
      var _ref2 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
        var _initOptions$assetCla, _initOptions$assetCla2, _initOptions$engines$, _initOptions$engines$2, dto, _t;
        return regenerator_default().wrap(function (_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              setLoading(true);
              setInvalid(new Set());
              setShowBanner(false);
              setDirty(false);
              setAttachFile(null);
              setHitLabel(null);
              setPreviewUrl(function (prev) {
                if (prev) URL.revokeObjectURL(prev);
                return null;
              });
              _context.prev = 1;
              if (!(mode === 'create')) {
                _context.next = 2;
                break;
              }
              setCurrentId(null);
              setForm(AiAssetDetectFormSlideout_objectSpread(AiAssetDetectFormSlideout_objectSpread({}, EMPTY), {}, {
                assetClass: (_initOptions$assetCla = (_initOptions$assetCla2 = initOptions.assetClasses[0]) === null || _initOptions$assetCla2 === void 0 ? void 0 : _initOptions$assetCla2.value) !== null && _initOptions$assetCla !== void 0 ? _initOptions$assetCla : '',
                engine: (_initOptions$engines$ = (_initOptions$engines$2 = initOptions.engines[0]) === null || _initOptions$engines$2 === void 0 ? void 0 : _initOptions$engines$2.value) !== null && _initOptions$engines$ !== void 0 ? _initOptions$engines$ : 'P1',
                detectedAt: new Date().toISOString()
              }));
              return _context.abrupt("return");
            case 2:
              if (editing) {
                _context.next = 3;
                break;
              }
              return _context.abrupt("return");
            case 3:
              _context.next = 4;
              return aiAssetDetectService.getById(editing.id);
            case 4:
              dto = _context.sent;
              if (!cancelled) {
                _context.next = 5;
                break;
              }
              return _context.abrupt("return");
            case 5:
              setCurrentId(mode === 'copy' ? null : dto.id);
              setForm(fromDto(dto, mode === 'copy'));
              _context.next = 7;
              break;
            case 6:
              _context.prev = 6;
              _t = _context["catch"](1);
              if (!cancelled) onClose();
            case 7:
              _context.prev = 7;
              if (!cancelled) setLoading(false);
              return _context.finish(7);
            case 8:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [[1, 6, 7, 8]]);
      }));
      return function boot() {
        return _ref2.apply(this, arguments);
      };
    }();
    void boot();
    return function () {
      cancelled = true;
    };
  }, [open, mode, editing, onClose, initOptions.assetClasses, initOptions.engines]);
  (0,external_react_.useEffect)(function () {
    return function () {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);
  var classOptions = (0,external_react_.useMemo)(function () {
    return initOptions.assetClasses.map(function (x) {
      return {
        value: x.value,
        label: x.label
      };
    });
  }, [initOptions.assetClasses]);
  var engineOptions = (0,external_react_.useMemo)(function () {
    return initOptions.engines.map(function (x) {
      return {
        value: x.value,
        label: x.value === 'P2' ? 'Local ONNX' : x.value === 'P1' ? 'Online Vision' : x.label
      };
    });
  }, [initOptions.engines]);
  var updateField = function updateField(key, value) {
    if (readOnly) return;
    setDirty(true);
    setForm(function (prev) {
      return AiAssetDetectFormSlideout_objectSpread(AiAssetDetectFormSlideout_objectSpread({}, prev), {}, (0,defineProperty/* default */.A)({}, key, value));
    });
    setInvalid(function (prev) {
      var next = new Set(prev);
      next.delete(String(key));
      return next;
    });
  };
  var validate = function validate() {
    var bad = new Set();
    ['assetClass', 'score', 'engine', 'lat', 'lng', 'routeId'].forEach(function (k) {
      var val = form[k];
      if (val === '' || val == null || typeof val === 'string' && !val.trim()) bad.add(k);
    });
    var score = Number(form.score);
    if (Number.isNaN(score) || score < 0 || score > 1) bad.add('score');
    if (Number.isNaN(Number(form.lat)) || Number.isNaN(Number(form.lng))) {
      bad.add('lat');
      bad.add('lng');
    }
    setInvalid(bad);
    setShowBanner(bad.size > 0);
    return bad.size === 0;
  };
  var handleClose = function handleClose() {
    guardedNavigate(onClose);
  };
  var handleSave = /*#__PURE__*/function () {
    var _ref3 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2() {
      var imageUrl, imageFileId, uploaded, payload, _t2;
      return regenerator_default().wrap(function (_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            if (!readOnly) {
              _context2.next = 1;
              break;
            }
            return _context2.abrupt("return");
          case 1:
            if (!(mode === 'edit' && !perms.canUpdate)) {
              _context2.next = 2;
              break;
            }
            return _context2.abrupt("return");
          case 2:
            if (!((mode === 'create' || mode === 'copy') && !perms.canCreate)) {
              _context2.next = 3;
              break;
            }
            return _context2.abrupt("return");
          case 3:
            if (validate()) {
              _context2.next = 4;
              break;
            }
            return _context2.abrupt("return");
          case 4:
            setSaving(true);
            _context2.prev = 5;
            imageUrl = form.imageUrl.trim();
            imageFileId = form.imageFileId.trim();
            if (!attachFile) {
              _context2.next = 8;
              break;
            }
            _context2.next = 6;
            return uploadFrameDirect(attachFile);
          case 6:
            uploaded = _context2.sent;
            imageUrl = uploaded.imageUrl;
            imageFileId = uploaded.uploadId;
            if (imageFileId) {
              _context2.next = 7;
              break;
            }
            throw new Error('Upload không trả imageFileId (uploadId).');
          case 7:
            updateField('imageFileId', imageFileId);
            updateField('imageUrl', imageUrl);
          case 8:
            payload = {
              assetClass: form.assetClass.trim(),
              score: Number(form.score),
              engine: form.engine,
              lat: Number(form.lat),
              lng: Number(form.lng),
              routeId: form.routeId.trim(),
              routeLabel: form.routeLabel.trim() || lookupRoadRouteLabel(form.routeId),
              sectionId: form.sectionId.trim(),
              patrolTripId: form.patrolTripId.trim(),
              bboxJson: form.bboxJson.trim(),
              note: form.note.trim(),
              imageFileId: imageFileId || undefined,
              imageUrl: imageUrl || undefined,
              detectedAt: form.detectedAt || undefined
            };
            if (!(mode === 'edit' && currentId)) {
              _context2.next = 10;
              break;
            }
            _context2.next = 9;
            return aiAssetDetectService.update(currentId, payload);
          case 9:
            _context2.next = 11;
            break;
          case 10:
            _context2.next = 11;
            return aiAssetDetectService.create(payload);
          case 11:
            setDirty(false);
            onSaved();
            _context2.next = 13;
            break;
          case 12:
            _context2.prev = 12;
            _t2 = _context2["catch"](5);
            (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t2 instanceof Error ? _t2.message : 'Lưu candidate thất bại',
              type: 'error'
            });
          case 13:
            _context2.prev = 13;
            setSaving(false);
            return _context2.finish(13);
          case 14:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[5, 12, 13, 14]]);
    }));
    return function handleSave() {
      return _ref3.apply(this, arguments);
    };
  }();
  var handleRunDetect = /*#__PURE__*/function () {
    var _ref4 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3() {
      var lat, lng, imageUrl, imageFileId, uploaded, created, hit, _hit$bboxJson, _t3;
      return regenerator_default().wrap(function (_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            if (perms.canCreate) {
              _context3.next = 1;
              break;
            }
            return _context3.abrupt("return");
          case 1:
            lat = Number(form.lat);
            lng = Number(form.lng);
            if (form.routeId.trim()) {
              _context3.next = 2;
              break;
            }
            ;(0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Chọn tuyến đường trước khi phát hiện.',
              type: 'error'
            });
            return _context3.abrupt("return");
          case 2:
            if (!(!Number.isFinite(lat) || !Number.isFinite(lng) || lat === 0 && lng === 0)) {
              _context3.next = 3;
              break;
            }
            ;(0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Nhập tọa độ GPS (không dùng tọa độ cứng).',
              type: 'error'
            });
            return _context3.abrupt("return");
          case 3:
            setDetecting(true);
            _context3.prev = 4;
            imageUrl = form.imageUrl.trim();
            imageFileId = form.imageFileId.trim();
            if (!attachFile) {
              _context3.next = 6;
              break;
            }
            _context3.next = 5;
            return uploadFrameDirect(attachFile);
          case 5:
            uploaded = _context3.sent;
            imageUrl = uploaded.imageUrl;
            imageFileId = uploaded.uploadId;
            updateField('imageFileId', imageFileId);
            updateField('imageUrl', imageUrl);
          case 6:
            if (!((!imageUrl || imageUrl.startsWith('mock://')) && !imageFileId)) {
              _context3.next = 7;
              break;
            }
            throw new Error('Đính kèm ảnh JPEG/PNG trước khi chạy phát hiện.');
          case 7:
            _context3.next = 8;
            return aiAssetDetectService.detectAssets({
              lat: lat,
              lng: lng,
              routeId: form.routeId.trim(),
              routeLabel: form.routeLabel.trim() || lookupRoadRouteLabel(form.routeId),
              engine: 'P1',
              hasImage: true,
              imageFileId: imageFileId || undefined,
              imageUrl: imageUrl || undefined,
              imageFileName: attachFile === null || attachFile === void 0 ? void 0 : attachFile.name
            });
          case 8:
            created = _context3.sent;
            hit = created[0];
            if (hit) {
              setHitLabel("".concat(hit.assetClass, " \xB7 ").concat(Math.round(Number(hit.score) * 100), "%"));
              updateField('assetClass', hit.assetClass);
              updateField('score', String(hit.score));
              updateField('bboxJson', (_hit$bboxJson = hit.bboxJson) !== null && _hit$bboxJson !== void 0 ? _hit$bboxJson : '');
              updateField('imageUrl', imageUrl);
              (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
                message: "\u0110\xE3 ph\xE1t hi\u1EC7n ".concat(hit.assetClass),
                type: 'success'
              });
              setDirty(false);
              onSaved();
            }
            _context3.next = 10;
            break;
          case 9:
            _context3.prev = 9;
            _t3 = _context3["catch"](4);
            (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t3 instanceof Error ? _t3.message : 'Phát hiện thất bại',
              type: 'error'
            });
          case 10:
            _context3.prev = 10;
            setDetecting(false);
            return _context3.finish(10);
          case 11:
          case "end":
            return _context3.stop();
        }
      }, _callee3, null, [[4, 9, 10, 11]]);
    }));
    return function handleRunDetect() {
      return _ref4.apply(this, arguments);
    };
  }();
  var handleAttach = function handleAttach(e) {
    var _e$target$files;
    var file = (_e$target$files = e.target.files) === null || _e$target$files === void 0 ? void 0 : _e$target$files[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
        message: 'Chọn ảnh JPEG/PNG',
        type: 'error'
      });
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
        message: 'Ảnh tối đa 4MB',
        type: 'error'
      });
      return;
    }
    setAttachFile(file);
    setDirty(true);
    setPreviewUrl(function (prev) {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(file);
    });
  };
  var fieldClass = function fieldClass(key) {
    return [AiAssetDetectListPage_AiAssetDetectFormSlideout_module.field, invalid.has(key) ? AiAssetDetectListPage_AiAssetDetectFormSlideout_module.fieldInvalid : ''].filter(Boolean).join(' ');
  };
  var locked = form.status !== 'Draft' && mode === 'edit';
  var previewSrc = previewUrl || (form.imageUrl && !form.imageUrl.startsWith('mock://') ? form.imageUrl : '');
  var hasFrame = Boolean(attachFile || form.imageUrl && !form.imageUrl.startsWith('mock://'));
  var hasGps = Number.isFinite(Number(form.lat)) && Number.isFinite(Number(form.lng)) && !(Number(form.lat) === 0 && Number(form.lng) === 0) && String(form.lat).trim() !== '' && String(form.lng).trim() !== '';
  var detectReady = hasFrame && Boolean(form.routeId.trim()) && hasGps;
  var detectHint = !hasFrame ? 'Chọn ảnh JPEG/PNG trước.' : !form.routeId.trim() ? 'Chọn tuyến đường.' : !hasGps ? 'Nhập vĩ độ / kinh độ.' : 'Sẵn sàng: upload ảnh → Online Vision.';
  var showHitOverlay = Boolean(previewSrc && (hitLabel || form.bboxJson && mode !== 'create'));
  var titleNode = /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.titleBlock,
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h2", {
      className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.title,
      children: MODE_TITLE[mode]
    }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
      className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.badge,
      children: MODE_TITLE[mode]
    }), form.nearbyRisk ? /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
      className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.badgeWarn,
      children: "C\u1EA3nh b\xE1o tr\xF9ng"
    }) : null]
  });
  var body = loading ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.loading,
    children: "\u0110ang t\u1EA3i\u2026"
  }) : /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: "".concat(AiAssetDetectListPage_AiAssetDetectFormSlideout_module.banner, " ").concat(showBanner ? AiAssetDetectListPage_AiAssetDetectFormSlideout_module.bannerOn : ''),
      children: "Vui l\xF2ng nh\u1EADp \u0111\u1EE7 tr\u01B0\u1EDDng b\u1EAFt bu\u1ED9c (*)."
    }), locked ? /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: "".concat(AiAssetDetectListPage_AiAssetDetectFormSlideout_module.banner, " ").concat(AiAssetDetectListPage_AiAssetDetectFormSlideout_module.bannerOn),
      children: ["Candidate ", statusLabel(form.status), " \u2014 kh\xF4ng s\u1EEDa \u0111\u01B0\u1EE3c."]
    }) : null, /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.z2,
      children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
          className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.sectionTitle,
          children: "Khung h\xECnh / ph\xE1t hi\u1EC7n"
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.frameMock,
          children: [previewSrc ? /*#__PURE__*/(0,jsx_runtime.jsx)("img", {
            src: previewSrc,
            alt: "Khung h\xECnh candidate",
            className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.frameImg
          }) : /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
            children: "Ch\u01B0a \u0111\xEDnh k\xE8m \u1EA3nh \u2014 ch\u1ECDn JPEG/PNG r\u1ED3i Ch\u1EA1y ph\xE1t hi\u1EC7n"
          }), showHitOverlay ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.bbox,
            style: bboxOverlayStyle(form.bboxJson)
          }) : null, showHitOverlay ? /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
            className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.frameOverlay,
            children: hitLabel || "".concat(form.assetClass || 'Candidate', " \xB7 ").concat(Math.round((Number(form.score) || 0) * 100), "%")
          }) : null]
        }), !readOnly && !locked ? /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.attachRow,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("input", {
            ref: fileRef,
            type: "file",
            accept: "image/jpeg,image/jpg,image/png",
            onChange: handleAttach,
            "aria-label": "\u0110\xEDnh k\xE8m khung h\xECnh",
            className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.fileHidden
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
            type: "button",
            variant: "secondary",
            onClick: function onClick() {
              var _fileRef$current;
              return (_fileRef$current = fileRef.current) === null || _fileRef$current === void 0 ? void 0 : _fileRef$current.click();
            },
            "data-testid": "rmms-ai-asset-detect-form-attach",
            children: "Ch\u1ECDn \u1EA3nh khung h\xECnh"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
            className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.attachName,
            children: (attachFile === null || attachFile === void 0 ? void 0 : attachFile.name) || 'Chưa chọn tệp'
          })]
        }) : null, /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.attachRow,
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
            label: "imageFileId (FileService)",
            value: form.imageFileId,
            readOnly: readOnly || locked,
            onChange: function onChange(e) {
              return updateField('imageFileId', e.target.value);
            },
            fullWidth: true,
            "data-testid": "rmms-ai-asset-detect-form-imageFileId"
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
          className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.detectHint,
          children: detectHint
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
          className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.frameMeta,
          children: engineLabel(form.engine)
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.frameMeta,
          children: ["GPS ", form.lat || '—', ", ", form.lng || '—', " \xB7 ", form.routeLabel || form.routeId || '—', form.patrolTripId ? " \xB7 ".concat(form.patrolTripId) : '']
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.frameMeta,
          children: ["Frame: ", form.imageFileId || '—', form.imageUrl ? " \xB7 preview ".concat(form.imageUrl.slice(0, 48)) : '']
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
          className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.sectionTitle,
          children: "Th\xF4ng tin candidate"
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.fields,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.field,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
              label: "M\xE3",
              value: form.code,
              readOnly: true,
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.field,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
              label: "Tr\u1EA1ng th\xE1i",
              value: statusLabel(form.status),
              readOnly: true,
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: fieldClass('assetClass'),
            children: readOnly || locked ? /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
              label: "Lo\u1EA1i TS *",
              value: form.assetClass,
              readOnly: true,
              fullWidth: true
            }) : /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Select */.l6P, {
              label: "Lo\u1EA1i TS",
              required: true,
              value: form.assetClass,
              options: classOptions,
              onChange: function onChange(e) {
                return updateField('assetClass', e.target.value);
              },
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: fieldClass('score'),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
              label: "\u0110\u1ED9 tin c\u1EADy (0\u20131) *",
              type: "number",
              step: "0.01",
              min: 0,
              max: 1,
              value: form.score,
              readOnly: readOnly || locked,
              onChange: function onChange(e) {
                return updateField('score', e.target.value);
              },
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: fieldClass('engine'),
            children: readOnly || locked ? /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
              label: "Ngu\u1ED3n *",
              value: engineLabel(form.engine),
              readOnly: true,
              fullWidth: true
            }) : /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Select */.l6P, {
              label: "Ngu\u1ED3n",
              required: true,
              value: form.engine,
              options: engineOptions,
              onChange: function onChange(e) {
                return updateField('engine', e.target.value);
              },
              fullWidth: true
            })
          })]
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
          className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.sectionTitle,
          children: "V\u1ECB tr\xED / tuy\u1EBFn"
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.fields,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: fieldClass('lat'),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
              label: "V\u0129 \u0111\u1ED9 *",
              type: "number",
              step: "0.00001",
              value: form.lat,
              readOnly: readOnly || locked,
              onChange: function onChange(e) {
                return updateField('lat', e.target.value);
              },
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: fieldClass('lng'),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
              label: "Kinh \u0111\u1ED9 *",
              type: "number",
              step: "0.00001",
              value: form.lng,
              readOnly: readOnly || locked,
              onChange: function onChange(e) {
                return updateField('lng', e.target.value);
              },
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: "".concat(fieldClass('routeId'), " ").concat(AiAssetDetectListPage_AiAssetDetectFormSlideout_module.span2),
            children: readOnly || locked ? /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
              label: "Tuy\u1EBFn *",
              value: form.routeLabel || form.routeId,
              readOnly: true,
              fullWidth: true
            }) : /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* SearchInput */.DOo, {
              label: "Tuy\u1EBFn \u0111\u01B0\u1EDDng",
              required: true,
              config: ROAD_ROUTE_LOOKUP_CONFIG,
              value: form.routeId,
              primaryDisplay: form.routeLabel || lookupRoadRouteLabel(form.routeId),
              showSecondaryInput: false,
              onChange: function onChange(item) {
                updateField('routeId', item.value);
                updateField('routeLabel', item.label);
              },
              onClear: function onClear() {
                updateField('routeId', '');
                updateField('routeLabel', '');
              },
              error: invalid.has('routeId') ? 'Bắt buộc' : undefined
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.field,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
              label: "\u0110o\u1EA1n",
              value: form.sectionId,
              readOnly: readOnly || locked,
              onChange: function onChange(e) {
                return updateField('sectionId', e.target.value);
              },
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.field,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
              label: "Chuy\u1EBFn tu\u1EA7n \u0111\u01B0\u1EDDng",
              value: form.patrolTripId,
              readOnly: readOnly || locked,
              onChange: function onChange(e) {
                return updateField('patrolTripId', e.target.value);
              },
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: "".concat(AiAssetDetectListPage_AiAssetDetectFormSlideout_module.field, " ").concat(AiAssetDetectListPage_AiAssetDetectFormSlideout_module.span2),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
              label: "Bbox [x1, y1, x2, y2]",
              value: form.bboxJson,
              readOnly: readOnly || locked,
              onChange: function onChange(e) {
                return updateField('bboxJson', e.target.value);
              },
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: "".concat(AiAssetDetectListPage_AiAssetDetectFormSlideout_module.field, " ").concat(AiAssetDetectListPage_AiAssetDetectFormSlideout_module.span2),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
              label: "Ghi ch\xFA",
              value: form.note,
              readOnly: readOnly || locked,
              onChange: function onChange(e) {
                return updateField('note', e.target.value);
              },
              fullWidth: true
            })
          }), form.assetCode ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.field,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
              label: "M\xE3 Asset",
              value: form.assetCode,
              readOnly: true,
              fullWidth: true
            })
          }) : null, form.nearbyOf ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.field,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
              label: "Tr\xF9ng v\u1EDBi",
              value: form.nearbyOf,
              readOnly: true,
              fullWidth: true
            })
          }) : null]
        })]
      })]
    })]
  });
  var canHitl = form.status === 'Draft' && currentId;
  var canRunDetect = form.status === 'Draft' && !readOnly && !locked && perms.canCreate;
  var footer = /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    className: AiAssetDetectListPage_AiAssetDetectFormSlideout_module.z3,
    children: readOnly ? /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
        variant: "secondary",
        onClick: handleClose,
        children: "\u0110\xF3ng"
      }), currentId && perms.canCreate ? /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
        variant: "secondary",
        onClick: function onClick() {
          return onModeChange('copy');
        },
        children: "Sao ch\xE9p"
      }) : null, currentId && perms.canUpdate && form.status === 'Draft' ? /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
        variant: "primary",
        onClick: function onClick() {
          return onModeChange('edit');
        },
        children: "S\u1EEDa"
      }) : null, canHitl && perms.canConfirm && editing ? /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
        variant: "primary",
        onClick: function onClick() {
          return onConfirm(editing);
        },
        children: "X\xE1c nh\u1EADn th\xE0nh t\xE0i s\u1EA3n"
      }) : null, canHitl && perms.canDismiss && editing ? /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
        variant: "secondary",
        onClick: function onClick() {
          return onDismiss(editing);
        },
        children: "B\u1ECF qua"
      }) : null, canHitl && perms.canMiss && onMiss && editing && !editing.missFlag ? /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
        variant: "secondary",
        onClick: function onClick() {
          return onMiss(editing);
        },
        children: "M\u1EA5t?"
      }) : null]
    }) : /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
        variant: "secondary",
        onClick: handleClose,
        children: "H\u1EE7y"
      }), canRunDetect ? /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
        variant: detectReady ? 'primary' : 'secondary',
        onClick: function onClick() {
          return void handleRunDetect();
        },
        loading: detecting,
        disabled: locked || detecting,
        "data-testid": "rmms-ai-asset-detect-form-run-detect",
        children: "Ch\u1EA1y ph\xE1t hi\u1EC7n"
      }) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
        variant: "primary",
        onClick: function onClick() {
          return void handleSave();
        },
        loading: saving,
        disabled: locked,
        children: "L\u01B0u"
      })]
    })
  });
  (0,useShellPageTitle/* useShellPageTitle */.D)(MODE_TITLE[mode]);
  return /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Slideout */.SZS, {
      isOpen: open,
      onClose: handleClose,
      title: titleNode,
      width: 720,
      customFooter: footer,
      "data-testid": "rmms-ai-asset-detect-form-slideout",
      children: body
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* LeaveConfirmModal */.N24, AiAssetDetectFormSlideout_objectSpread({}, leaveConfirmModalProps))]
  });
};
/* harmony default export */ const AiAssetDetectListPage_AiAssetDetectFormSlideout = (AiAssetDetectFormSlideout);
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./src/pages/AiAssetDetectListPage/AiAssetDetectListPage.module.css
var AiAssetDetectListPage_module = __webpack_require__(1326);
;// ./src/pages/AiAssetDetectListPage/AiAssetDetectListPage.module.css

      
      
      
      
      
      
      
      
      

var AiAssetDetectListPage_module_options = {};

AiAssetDetectListPage_module_options.styleTagTransform = (styleTagTransform_default());
AiAssetDetectListPage_module_options.setAttributes = (setAttributesWithoutAttributes_default());
AiAssetDetectListPage_module_options.insert = insertBySelector_default().bind(null, "head");
AiAssetDetectListPage_module_options.domAPI = (styleDomAPI_default());
AiAssetDetectListPage_module_options.insertStyleElement = (insertStyleElement_default());

var AiAssetDetectListPage_module_update = injectStylesIntoStyleTag_default()(AiAssetDetectListPage_module/* default */.A, AiAssetDetectListPage_module_options);




       /* harmony default export */ const AiAssetDetectListPage_AiAssetDetectListPage_module = (AiAssetDetectListPage_module/* default */.A && AiAssetDetectListPage_module/* default */.A.locals ? AiAssetDetectListPage_module/* default */.A.locals : undefined);

// EXTERNAL MODULE: ./src/pages/buildRmmsGenericToolbar.tsx
var buildRmmsGenericToolbar = __webpack_require__(5503);
;// ./src/pages/AiAssetDetectListPage/AiAssetDetectListPage.tsx




function AiAssetDetectListPage_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function AiAssetDetectListPage_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? AiAssetDetectListPage_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : AiAssetDetectListPage_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;

















var TEST_ID = 'rmms-ai-asset-detect-list';
var PAGE_ID = 'ai-asset-detect';
var CATALOG_KIND = 'ai-asset-candidates';
var DEFAULT_PAGE_SIZE = 50;
function AiAssetDetectListPage_engineLabel(engine) {
  if (engine === 'P2') return 'Local ONNX';
  return 'Online Vision';
}
function AiAssetDetectListPage_statusLabel(status) {
  if (status === 'Draft') return 'Nháp';
  if (status === 'Confirmed') return 'Đã xác nhận';
  if (status === 'Dismissed') return 'Đã bỏ qua';
  return status || '—';
}
function AiAssetDetectListPage_bboxOverlayStyle(bboxJson) {
  if (!bboxJson) return undefined;
  var nums = bboxJson.replace(/[[\]]/g, '').split(/[,\s]+/).map(function (s) {
    return Number(s);
  }).filter(function (n) {
    return !Number.isNaN(n);
  });
  if (nums.length !== 4) return undefined;
  var _nums = (0,slicedToArray/* default */.A)(nums, 4),
    x1 = _nums[0],
    y1 = _nums[1],
    x2 = _nums[2],
    y2 = _nums[3];
  var w = 400;
  var h = 300;
  return {
    left: "".concat(x1 / w * 100, "%"),
    top: "".concat(y1 / h * 100, "%"),
    width: "".concat((x2 - x1) / w * 100, "%"),
    height: "".concat((y2 - y1) / h * 100, "%")
  };
}
var AiAssetDetectListPage = function AiAssetDetectListPage() {
  var dispatch = (0,react_redux/* useDispatch */.wA)();
  var catalogHistory = (0,linm_web_common_components_dist/* useCatalogHistoryModal */.Sfw)();
  var perms = assetCandidatePermissions();
  var _useCatalogUiSchema = (0,useCatalogUiSchema/* useCatalogUiSchema */.k)(CATALOG_KIND),
    schema = _useCatalogUiSchema.schema,
    reloadSchema = _useCatalogUiSchema.reload;
  var _useSearchParams = (0,dist/* useSearchParams */.ok)(),
    _useSearchParams2 = (0,slicedToArray/* default */.A)(_useSearchParams, 2),
    searchParams = _useSearchParams2[0],
    setSearchParams = _useSearchParams2[1];
  var _useLeaflet = (0,gisClipStack/* useLeaflet */.jF)(),
    leafletReady = _useLeaflet.ready,
    leafletError = _useLeaflet.error;
  var _useState = (0,external_react_.useState)(''),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    searchDraft = _useState2[0],
    setSearchDraft = _useState2[1];
  var _useState3 = (0,external_react_.useState)(''),
    _useState4 = (0,slicedToArray/* default */.A)(_useState3, 2),
    routeDraft = _useState4[0],
    setRouteDraft = _useState4[1];
  var _useState5 = (0,external_react_.useState)(''),
    _useState6 = (0,slicedToArray/* default */.A)(_useState5, 2),
    routeDraftLabel = _useState6[0],
    setRouteDraftLabel = _useState6[1];
  var _useState7 = (0,external_react_.useState)(''),
    _useState8 = (0,slicedToArray/* default */.A)(_useState7, 2),
    classDraft = _useState8[0],
    setClassDraft = _useState8[1];
  var _useState9 = (0,external_react_.useState)(''),
    _useState0 = (0,slicedToArray/* default */.A)(_useState9, 2),
    statusDraft = _useState0[0],
    setStatusDraft = _useState0[1];
  var _useState1 = (0,external_react_.useState)(''),
    _useState10 = (0,slicedToArray/* default */.A)(_useState1, 2),
    fromDraft = _useState10[0],
    setFromDraft = _useState10[1];
  var _useState11 = (0,external_react_.useState)(''),
    _useState12 = (0,slicedToArray/* default */.A)(_useState11, 2),
    toDraft = _useState12[0],
    setToDraft = _useState12[1];
  var _useState13 = (0,external_react_.useState)(''),
    _useState14 = (0,slicedToArray/* default */.A)(_useState13, 2),
    search = _useState14[0],
    setSearch = _useState14[1];
  var _useState15 = (0,external_react_.useState)(''),
    _useState16 = (0,slicedToArray/* default */.A)(_useState15, 2),
    routeId = _useState16[0],
    setRouteId = _useState16[1];
  var _useState17 = (0,external_react_.useState)(''),
    _useState18 = (0,slicedToArray/* default */.A)(_useState17, 2),
    assetClass = _useState18[0],
    setAssetClass = _useState18[1];
  var _useState19 = (0,external_react_.useState)(''),
    _useState20 = (0,slicedToArray/* default */.A)(_useState19, 2),
    status = _useState20[0],
    setStatus = _useState20[1];
  var _useState21 = (0,external_react_.useState)(''),
    _useState22 = (0,slicedToArray/* default */.A)(_useState21, 2),
    fromDate = _useState22[0],
    setFromDate = _useState22[1];
  var _useState23 = (0,external_react_.useState)(''),
    _useState24 = (0,slicedToArray/* default */.A)(_useState23, 2),
    toDate = _useState24[0],
    setToDate = _useState24[1];
  var _useState25 = (0,external_react_.useState)(false),
    _useState26 = (0,slicedToArray/* default */.A)(_useState25, 2),
    missOnlyDraft = _useState26[0],
    setMissOnlyDraft = _useState26[1];
  var _useState27 = (0,external_react_.useState)(false),
    _useState28 = (0,slicedToArray/* default */.A)(_useState27, 2),
    missOnly = _useState28[0],
    setMissOnly = _useState28[1];
  var _useState29 = (0,external_react_.useState)(1),
    _useState30 = (0,slicedToArray/* default */.A)(_useState29, 2),
    page = _useState30[0],
    setPage = _useState30[1];
  var _useState31 = (0,external_react_.useState)(DEFAULT_PAGE_SIZE),
    _useState32 = (0,slicedToArray/* default */.A)(_useState31, 2),
    pageSize = _useState32[0],
    setPageSize = _useState32[1];
  var _useState33 = (0,external_react_.useState)([]),
    _useState34 = (0,slicedToArray/* default */.A)(_useState33, 2),
    items = _useState34[0],
    setItems = _useState34[1];
  var _useState35 = (0,external_react_.useState)(0),
    _useState36 = (0,slicedToArray/* default */.A)(_useState35, 2),
    totalCount = _useState36[0],
    setTotalCount = _useState36[1];
  var _useState37 = (0,external_react_.useState)([]),
    _useState38 = (0,slicedToArray/* default */.A)(_useState37, 2),
    initClasses = _useState38[0],
    setInitClasses = _useState38[1];
  var _useState39 = (0,external_react_.useState)([]),
    _useState40 = (0,slicedToArray/* default */.A)(_useState39, 2),
    initStatuses = _useState40[0],
    setInitStatuses = _useState40[1];
  var _useState41 = (0,external_react_.useState)([]),
    _useState42 = (0,slicedToArray/* default */.A)(_useState41, 2),
    initEngines = _useState42[0],
    setInitEngines = _useState42[1];
  var _useState43 = (0,external_react_.useState)(25),
    _useState44 = (0,slicedToArray/* default */.A)(_useState43, 2),
    nearbyRadius = _useState44[0],
    setNearbyRadius = _useState44[1];
  var _useState45 = (0,external_react_.useState)([]),
    _useState46 = (0,slicedToArray/* default */.A)(_useState45, 2),
    roadPins = _useState46[0],
    setRoadPins = _useState46[1];
  var _useState47 = (0,external_react_.useState)(null),
    _useState48 = (0,slicedToArray/* default */.A)(_useState47, 2),
    rowMenu = _useState48[0],
    setRowMenu = _useState48[1];
  var _useState49 = (0,external_react_.useState)(false),
    _useState50 = (0,slicedToArray/* default */.A)(_useState49, 2),
    configOpen = _useState50[0],
    setConfigOpen = _useState50[1];
  var _useState51 = (0,external_react_.useState)(false),
    _useState52 = (0,slicedToArray/* default */.A)(_useState51, 2),
    formOpen = _useState52[0],
    setFormOpen = _useState52[1];
  var _useState53 = (0,external_react_.useState)('create'),
    _useState54 = (0,slicedToArray/* default */.A)(_useState53, 2),
    formMode = _useState54[0],
    setFormMode = _useState54[1];
  var _useState55 = (0,external_react_.useState)(null),
    _useState56 = (0,slicedToArray/* default */.A)(_useState55, 2),
    editing = _useState56[0],
    setEditing = _useState56[1];
  var _useState57 = (0,external_react_.useState)(null),
    _useState58 = (0,slicedToArray/* default */.A)(_useState57, 2),
    confirmRow = _useState58[0],
    setConfirmRow = _useState58[1];
  var _useState59 = (0,external_react_.useState)(''),
    _useState60 = (0,slicedToArray/* default */.A)(_useState59, 2),
    confirmType = _useState60[0],
    setConfirmType = _useState60[1];
  var _useState61 = (0,external_react_.useState)(''),
    _useState62 = (0,slicedToArray/* default */.A)(_useState61, 2),
    confirmTypeLabel = _useState62[0],
    setConfirmTypeLabel = _useState62[1];
  var _useState63 = (0,external_react_.useState)(''),
    _useState64 = (0,slicedToArray/* default */.A)(_useState63, 2),
    confirmNote = _useState64[0],
    setConfirmNote = _useState64[1];
  var _useState65 = (0,external_react_.useState)(null),
    _useState66 = (0,slicedToArray/* default */.A)(_useState65, 2),
    dismissRow = _useState66[0],
    setDismissRow = _useState66[1];
  var _useState67 = (0,external_react_.useState)(''),
    _useState68 = (0,slicedToArray/* default */.A)(_useState67, 2),
    dismissNote = _useState68[0],
    setDismissNote = _useState68[1];
  var _useState69 = (0,external_react_.useState)(null),
    _useState70 = (0,slicedToArray/* default */.A)(_useState69, 2),
    missRow = _useState70[0],
    setMissRow = _useState70[1];
  var _useState71 = (0,external_react_.useState)(''),
    _useState72 = (0,slicedToArray/* default */.A)(_useState71, 2),
    missExpectedId = _useState72[0],
    setMissExpectedId = _useState72[1];
  var _useState73 = (0,external_react_.useState)(''),
    _useState74 = (0,slicedToArray/* default */.A)(_useState73, 2),
    missExpectedLabel = _useState74[0],
    setMissExpectedLabel = _useState74[1];
  var _useState75 = (0,external_react_.useState)('15'),
    _useState76 = (0,slicedToArray/* default */.A)(_useState75, 2),
    missWindowMin = _useState76[0],
    setMissWindowMin = _useState76[1];
  var _useState77 = (0,external_react_.useState)(''),
    _useState78 = (0,slicedToArray/* default */.A)(_useState77, 2),
    missNote = _useState78[0],
    setMissNote = _useState78[1];
  var _useState79 = (0,external_react_.useState)('list'),
    _useState80 = (0,slicedToArray/* default */.A)(_useState79, 2),
    workspacePanel = _useState80[0],
    setWorkspacePanel = _useState80[1];
  var _useState81 = (0,external_react_.useState)('default'),
    _useState82 = (0,slicedToArray/* default */.A)(_useState81, 2),
    clipStyle = _useState82[0],
    setClipStyle = _useState82[1];
  var _useState83 = (0,external_react_.useState)(''),
    _useState84 = (0,slicedToArray/* default */.A)(_useState83, 2),
    mapMsg = _useState84[0],
    setMapMsg = _useState84[1];
  var _useState85 = (0,external_react_.useState)(null),
    _useState86 = (0,slicedToArray/* default */.A)(_useState85, 2),
    framePreviewUrl = _useState86[0],
    setFramePreviewUrl = _useState86[1];
  var _useState87 = (0,external_react_.useState)(null),
    _useState88 = (0,slicedToArray/* default */.A)(_useState87, 2),
    frameFile = _useState88[0],
    setFrameFile = _useState88[1];
  var _useState89 = (0,external_react_.useState)(''),
    _useState90 = (0,slicedToArray/* default */.A)(_useState89, 2),
    detectRouteId = _useState90[0],
    setDetectRouteId = _useState90[1];
  var _useState91 = (0,external_react_.useState)(''),
    _useState92 = (0,slicedToArray/* default */.A)(_useState91, 2),
    detectRouteLabel = _useState92[0],
    setDetectRouteLabel = _useState92[1];
  var _useState93 = (0,external_react_.useState)(''),
    _useState94 = (0,slicedToArray/* default */.A)(_useState93, 2),
    detectLat = _useState94[0],
    setDetectLat = _useState94[1];
  var _useState95 = (0,external_react_.useState)(''),
    _useState96 = (0,slicedToArray/* default */.A)(_useState95, 2),
    detectLng = _useState96[0],
    setDetectLng = _useState96[1];
  var _useState97 = (0,external_react_.useState)([]),
    _useState98 = (0,slicedToArray/* default */.A)(_useState97, 2),
    cameras = _useState98[0],
    setCameras = _useState98[1];
  var _useState99 = (0,external_react_.useState)(''),
    _useState100 = (0,slicedToArray/* default */.A)(_useState99, 2),
    cameraId = _useState100[0],
    setCameraId = _useState100[1];
  var _useState101 = (0,external_react_.useState)('Chọn tuyến, GPS và ảnh (hoặc chụp camera).'),
    _useState102 = (0,slicedToArray/* default */.A)(_useState101, 2),
    feedStatus = _useState102[0],
    setFeedStatus = _useState102[1];
  var _useState103 = (0,external_react_.useState)(null),
    _useState104 = (0,slicedToArray/* default */.A)(_useState103, 2),
    lastHit = _useState104[0],
    setLastHit = _useState104[1];
  var _useState105 = (0,external_react_.useState)(false),
    _useState106 = (0,slicedToArray/* default */.A)(_useState105, 2),
    feedBusy = _useState106[0],
    setFeedBusy = _useState106[1];
  var _useState107 = (0,external_react_.useState)(null),
    _useState108 = (0,slicedToArray/* default */.A)(_useState107, 2),
    deleteTarget = _useState108[0],
    setDeleteTarget = _useState108[1];
  var _useState109 = (0,external_react_.useState)(null),
    _useState110 = (0,slicedToArray/* default */.A)(_useState109, 2),
    nearbyHits = _useState110[0],
    setNearbyHits = _useState110[1];
  var _useState111 = (0,external_react_.useState)(25),
    _useState112 = (0,slicedToArray/* default */.A)(_useState111, 2),
    nearbyRadiusUsed = _useState112[0],
    setNearbyRadiusUsed = _useState112[1];
  var _useState113 = (0,external_react_.useState)(null),
    _useState114 = (0,slicedToArray/* default */.A)(_useState113, 2),
    nearbyAck = _useState114[0],
    setNearbyAck = _useState114[1];
  var fileInputRef = (0,external_react_.useRef)(null);
  var mapHostRef = (0,external_react_.useRef)(null);
  var mapRef = (0,external_react_.useRef)(null);
  var overlayRef = (0,external_react_.useRef)(null);
  var clipLayerRef = (0,external_react_.useRef)(null);
  var _useServerPagedListLo = (0,linm_web_common_components_dist/* useServerPagedListLoading */._W4)(),
    showTableLoading = _useServerPagedListLo.showTableLoading,
    pageLoading = _useServerPagedListLo.pageLoading,
    pulseSearch = _useServerPagedListLo.pulseSearch,
    setLoadingMode = _useServerPagedListLo.setLoadingMode,
    beginFetch = _useServerPagedListLo.beginFetch,
    endFetch = _useServerPagedListLo.endFetch;
  (0,external_react_.useEffect)(function () {
    void aiAssetDetectService.getInitData().then(function (d) {
      var _d$assetClasses, _d$statuses, _d$engines, _d$nearbyRadiusMeters;
      setInitClasses((_d$assetClasses = d.assetClasses) !== null && _d$assetClasses !== void 0 ? _d$assetClasses : []);
      setInitStatuses((_d$statuses = d.statuses) !== null && _d$statuses !== void 0 ? _d$statuses : []);
      setInitEngines((_d$engines = d.engines) !== null && _d$engines !== void 0 ? _d$engines : []);
      setNearbyRadius((_d$nearbyRadiusMeters = d.nearbyRadiusMeters) !== null && _d$nearbyRadiusMeters !== void 0 ? _d$nearbyRadiusMeters : 25);
    });
    void aiAssetDetectService.listRoadAssets().then(setRoadPins).catch(function () {
      return setRoadPins([]);
    });
    void listDetectCameras().then(setCameras).catch(function () {
      return setCameras([]);
    });
  }, []);
  var load = (0,external_react_.useCallback)(function () {
    beginFetch();
    aiAssetDetectService.getList({
      search: search.trim() || undefined,
      routeId: routeId || undefined,
      assetClass: assetClass || undefined,
      status: status || undefined,
      fromDate: fromDate || undefined,
      toDate: toDate || undefined,
      missOnly: missOnly || undefined,
      page: page,
      pageSize: pageSize
    }).then(function (res) {
      setItems(res.items);
      setTotalCount(res.totalCount);
    }).catch(function () {
      setItems([]);
      setTotalCount(0);
    }).finally(function () {
      return endFetch();
    });
  }, [search, routeId, assetClass, status, fromDate, toDate, missOnly, page, pageSize, beginFetch, endFetch]);
  (0,external_react_.useEffect)(function () {
    var t = window.setTimeout(function () {
      return load();
    }, 0);
    return function () {
      return window.clearTimeout(t);
    };
  }, [load]);
  var listSelection = (0,linm_web_common_components_dist/* useErpListSelection */.tk)({
    rows: items,
    totalCount: totalCount,
    page: page,
    pageSize: pageSize,
    getRowId: function getRowId(r) {
      return r.id;
    }
  });
  var activeRow = listSelection.activeRow,
    clearSelection = listSelection.clearSelection,
    selectActiveRow = listSelection.selectActiveRow;
  var openForm = (0,external_react_.useCallback)(function (mode) {
    var row = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    setFormMode(mode);
    setEditing(row);
    setFormOpen(true);
  }, []);
  (0,external_react_.useEffect)(function () {
    var form = searchParams.get('form');
    var id = searchParams.get('id');
    if (!form) return;
    if (form === 'create') openForm('create');else if (id && (form === 'edit' || form === 'view' || form === 'copy')) {
      void aiAssetDetectService.getById(id).then(function (row) {
        return openForm(form, row);
      });
    }
    setSearchParams({}, {
      replace: true
    });
  }, [searchParams, setSearchParams, openForm]);
  var applyFilters = (0,external_react_.useCallback)(function () {
    pulseSearch(function () {
      setSearch(searchDraft.trim());
      setRouteId(routeDraft.trim());
      setAssetClass(classDraft);
      setStatus(statusDraft);
      setFromDate(fromDraft);
      setToDate(toDraft);
      setMissOnly(missOnlyDraft);
      setPage(1);
    });
  }, [pulseSearch, searchDraft, routeDraft, classDraft, statusDraft, fromDraft, toDraft, missOnlyDraft]);
  var handleDateRangeChange = (0,external_react_.useCallback)(function (from, to) {
    var nextFrom = from !== null && from !== void 0 ? from : '';
    var nextTo = to !== null && to !== void 0 ? to : '';
    setFromDraft(nextFrom);
    setToDraft(nextTo);
    pulseSearch(function () {
      setFromDate(nextFrom);
      setToDate(nextTo);
      setPage(1);
    });
  }, [pulseSearch]);
  var classFilterOptions = (0,external_react_.useMemo)(function () {
    return [{
      value: '',
      label: 'Tất cả'
    }].concat((0,toConsumableArray/* default */.A)(initClasses));
  }, [initClasses]);
  var statusFilterOptions = (0,external_react_.useMemo)(function () {
    return [{
      value: '',
      label: 'Tất cả'
    }].concat((0,toConsumableArray/* default */.A)(initStatuses.map(function (x) {
      return {
        value: x.value,
        label: AiAssetDetectListPage_statusLabel(x.value)
      };
    })));
  }, [initStatuses]);
  var reloadAll = (0,external_react_.useCallback)(function () {
    setLoadingMode('filter');
    load();
  }, [load, setLoadingMode]);
  var toastErr = (0,external_react_.useCallback)(function (err, fallback) {
    (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
      message: err instanceof Error ? err.message : fallback,
      type: 'error'
    });
  }, [dispatch]);
  var askDelete = (0,external_react_.useCallback)(function (row) {
    if (!perms.canDelete) {
      (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
        message: 'Không có quyền xóa candidate',
        type: 'error'
      });
      return;
    }
    if (row.status !== 'Draft') {
      (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
        message: 'Chỉ xóa candidate ở trạng thái Draft',
        type: 'info'
      });
      return;
    }
    setDeleteTarget(row);
  }, [perms.canDelete, dispatch]);
  var deleteRow = (0,external_react_.useCallback)(/*#__PURE__*/function () {
    var _ref = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(row) {
      var _t;
      return regenerator_default().wrap(function (_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            _context.prev = 0;
            _context.next = 1;
            return aiAssetDetectService.delete(row.id);
          case 1:
            clearSelection();
            setDeleteTarget(null);
            setLoadingMode('filter');
            load();
            (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
              message: "\u0110\xE3 x\xF3a ".concat(row.code),
              type: 'success'
            });
            _context.next = 3;
            break;
          case 2:
            _context.prev = 2;
            _t = _context["catch"](0);
            toastErr(_t, 'Xóa candidate thất bại');
          case 3:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[0, 2]]);
    }));
    return function (_x) {
      return _ref.apply(this, arguments);
    };
  }(), [clearSelection, setLoadingMode, load, dispatch, toastErr]);
  var openConfirm = (0,external_react_.useCallback)(function (row) {
    var _aiAssetDetectService;
    var mapped = (_aiAssetDetectService = aiAssetDetectService.classToAssetType[row.assetClass]) !== null && _aiAssetDetectService !== void 0 ? _aiAssetDetectService : '';
    setConfirmRow(row);
    setConfirmType(mapped);
    setConfirmTypeLabel(mapped);
    setConfirmNote('');
  }, []);
  var openDismiss = (0,external_react_.useCallback)(function (row) {
    setDismissRow(row);
    setDismissNote('');
  }, []);
  var openMiss = (0,external_react_.useCallback)(function (row) {
    setMissRow(row);
    setMissExpectedId(row.expectedAssetId || '');
    setMissExpectedLabel('');
    setMissWindowMin(String(row.missWindowMin || 15));
    setMissNote('');
  }, []);
  var applyFrameFile = (0,external_react_.useCallback)(function (file) {
    if (!file.type.startsWith('image/')) {
      (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
        message: 'Chọn ảnh JPEG/PNG',
        type: 'error'
      });
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
        message: 'Ảnh tối đa 4MB',
        type: 'error'
      });
      return;
    }
    setFrameFile(file);
    setFramePreviewUrl(function (prev) {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(file);
    });
    setFeedStatus("\u0110\xE3 ch\u1ECDn \u1EA3nh \xAB".concat(file.name, "\xBB. Nh\u1EA5n Ch\u1EA1y ph\xE1t hi\u1EC7n."));
  }, [dispatch]);
  var handlePickFrame = (0,external_react_.useCallback)(function (e) {
    var _e$target$files;
    var file = (_e$target$files = e.target.files) === null || _e$target$files === void 0 ? void 0 : _e$target$files[0];
    if (file) applyFrameFile(file);
    e.target.value = '';
  }, [applyFrameFile]);
  var resolveDetectGps = (0,external_react_.useCallback)(function () {
    var lat = Number(detectLat);
    var lng = Number(detectLng);
    if (!detectRouteId.trim()) {
      throw new Error('Chọn tuyến đường trước khi chạy phát hiện.');
    }
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat === 0 && lng === 0) {
      throw new Error('Nhập tọa độ GPS (không dùng tọa độ cứng).');
    }
    return {
      lat: lat,
      lng: lng,
      routeId: detectRouteId.trim(),
      routeLabel: detectRouteLabel.trim() || lookupRoadRouteLabel(detectRouteId)
    };
  }, [detectLat, detectLng, detectRouteId, detectRouteLabel]);
  var handleDetectFrame = (0,external_react_.useCallback)(/*#__PURE__*/(0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2() {
    var gps, uploaded, created, hit, _t2;
    return regenerator_default().wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          if (perms.canCreate) {
            _context2.next = 1;
            break;
          }
          return _context2.abrupt("return");
        case 1:
          if (frameFile) {
            _context2.next = 2;
            break;
          }
          ;(0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
            message: 'Chọn ảnh JPEG/PNG hoặc chụp từ camera trước khi chạy phát hiện',
            type: 'error'
          });
          return _context2.abrupt("return");
        case 2:
          setFeedBusy(true);
          _context2.prev = 3;
          gps = resolveDetectGps();
          _context2.next = 4;
          return uploadFrameDirect(frameFile);
        case 4:
          uploaded = _context2.sent;
          if (!(!uploaded.imageUrl || uploaded.imageUrl.startsWith('mock://'))) {
            _context2.next = 5;
            break;
          }
          throw new Error('Upload không trả imageUrl thật.');
        case 5:
          _context2.next = 6;
          return aiAssetDetectService.detectAssets({
            lat: gps.lat,
            lng: gps.lng,
            routeId: gps.routeId,
            routeLabel: gps.routeLabel,
            engine: 'P1',
            hasImage: true,
            imageFileName: frameFile.name,
            imageUrl: uploaded.imageUrl
          });
        case 6:
          created = _context2.sent;
          hit = created[0];
          if (hit) {
            setLastHit({
              label: "".concat(hit.assetClass, " \xB7 ").concat(Math.round(hit.score * 100), "%"),
              bboxJson: hit.bboxJson
            });
            setFeedStatus("\u0110\xE3 ph\xE1t hi\u1EC7n ".concat(hit.assetClass, " \xB7 GPS ").concat(gps.lat.toFixed(5), ", ").concat(gps.lng.toFixed(5)));
            (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
              message: "\u0110\xE3 ph\xE1t hi\u1EC7n ".concat(hit.assetClass),
              type: 'success'
            });
          } else {
            setFeedStatus('AiService không trả candidate.');
          }
          reloadAll();
          _context2.next = 8;
          break;
        case 7:
          _context2.prev = 7;
          _t2 = _context2["catch"](3);
          toastErr(_t2, 'Phát hiện frame thất bại');
        case 8:
          _context2.prev = 8;
          setFeedBusy(false);
          return _context2.finish(8);
        case 9:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[3, 7, 8, 9]]);
  })), [perms.canCreate, frameFile, resolveDetectGps, reloadAll, dispatch, toastErr]);
  var handleCameraSnapshot = (0,external_react_.useCallback)(/*#__PURE__*/(0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3() {
    var snap, file, _t3;
    return regenerator_default().wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          if (cameraId) {
            _context3.next = 1;
            break;
          }
          ;(0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
            message: 'Chọn camera trước khi chụp.',
            type: 'error'
          });
          return _context3.abrupt("return");
        case 1:
          setFeedBusy(true);
          _context3.prev = 2;
          _context3.next = 3;
          return snapshotCameraById(cameraId);
        case 3:
          snap = _context3.sent;
          file = snapshotToJpegFile(snap, "camera-".concat(cameraId, ".jpg"));
          applyFrameFile(file);
          setFeedStatus('Đã chụp từ camera. Kiểm tra GPS rồi nhấn Chạy phát hiện.');
          _context3.next = 5;
          break;
        case 4:
          _context3.prev = 4;
          _t3 = _context3["catch"](2);
          toastErr(_t3, 'Camera không chụp được. Không tạo hit giả.');
        case 5:
          _context3.prev = 5;
          setFeedBusy(false);
          return _context3.finish(5);
        case 6:
        case "end":
          return _context3.stop();
      }
    }, _callee3, null, [[2, 4, 5, 6]]);
  })), [cameraId, applyFrameFile, toastErr, dispatch]);
  var handleUseDeviceGps = (0,external_react_.useCallback)(function () {
    if (!navigator.geolocation) {
      (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
        message: 'Trình duyệt không hỗ trợ GPS.',
        type: 'error'
      });
      return;
    }
    navigator.geolocation.getCurrentPosition(function (pos) {
      setDetectLat(String(pos.coords.latitude));
      setDetectLng(String(pos.coords.longitude));
    }, function () {
      (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
        message: 'Không lấy được vị trí máy.',
        type: 'error'
      });
    }, {
      enableHighAccuracy: true,
      timeout: 8000
    });
  }, [dispatch]);
  (0,external_react_.useEffect)(function () {
    return function () {
      if (framePreviewUrl) URL.revokeObjectURL(framePreviewUrl);
    };
  }, [framePreviewUrl]);
  var handleNearby = (0,external_react_.useCallback)(/*#__PURE__*/(0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4() {
    var base, res, _t4;
    return regenerator_default().wrap(function (_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          base = activeRow !== null && activeRow !== void 0 ? activeRow : items[0];
          if (base) {
            _context4.next = 1;
            break;
          }
          ;(0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
            message: 'Chọn một dòng để kiểm tra trùng vị trí',
            type: 'info'
          });
          return _context4.abrupt("return");
        case 1:
          _context4.prev = 1;
          _context4.next = 2;
          return aiAssetDetectService.nearby({
            lat: base.lat,
            lng: base.lng,
            assetClass: base.assetClass,
            radiusM: nearbyRadius,
            excludeId: base.id
          });
        case 2:
          res = _context4.sent;
          setNearbyRadiusUsed(res.radiusMeters);
          setNearbyHits(res.hits);
          _context4.next = 4;
          break;
        case 3:
          _context4.prev = 3;
          _t4 = _context4["catch"](1);
          toastErr(_t4, 'Không kiểm tra được trùng vị trí');
        case 4:
        case "end":
          return _context4.stop();
      }
    }, _callee4, null, [[1, 3]]);
  })), [activeRow, items, nearbyRadius, dispatch, toastErr]);
  (0,external_react_.useEffect)(function () {
    if (workspacePanel !== 'map' || !leafletReady) return undefined;
    var cancelled = false;
    var timer = window.setTimeout(function () {
      if (cancelled || !mapHostRef.current || mapRef.current) return;
      var Lref = window.L;
      if (typeof (Lref === null || Lref === void 0 ? void 0 : Lref.map) !== 'function') return;
      (0,gisClipStack/* resetLeafletContainer */.Kw)(mapHostRef.current);
      var map = Lref.map(mapHostRef.current, (0,gisClipStack/* vnLeafletMapOptions */.AE)({
        zoomControl: true
      }));
      var overlay = new Lref.FeatureGroup();
      overlay.addTo(map);
      try {
        clipLayerRef.current = (0,gisClipStack/* attachVnClipBasemap */.l9)(map, clipStyle);
      } catch (err) {
        setMapMsg(err instanceof Error ? err.message : 'Không gắn nền clip BFF');
        return;
      }
      mapRef.current = map;
      overlayRef.current = overlay;
      window.setTimeout(function () {
        var _map$invalidateSize;
        return (_map$invalidateSize = map.invalidateSize) === null || _map$invalidateSize === void 0 ? void 0 : _map$invalidateSize.call(map);
      }, 80);
    }, 0);
    return function () {
      var _mapRef$current;
      cancelled = true;
      window.clearTimeout(timer);
      (_mapRef$current = mapRef.current) === null || _mapRef$current === void 0 || _mapRef$current.remove();
      mapRef.current = null;
      overlayRef.current = null;
      clipLayerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workspacePanel, leafletReady]);
  (0,external_react_.useEffect)(function () {
    if (!clipLayerRef.current) return;
    (0,gisClipStack/* applyClipBasemapStyle */.Vl)(clipLayerRef.current, clipStyle);
  }, [clipStyle]);
  (0,external_react_.useEffect)(function () {
    var overlay = overlayRef.current;
    var map = mapRef.current;
    if (!overlay || !map || !window.L) return;
    overlay.clearLayers();
    var bounds = [];
    items.forEach(function (c) {
      var _m$bindPopup, _m$on;
      var color = c.status === 'Confirmed' ? '#15803d' : c.status === 'Dismissed' ? '#94a3b8' : '#7c3aed';
      var m = window.L.circleMarker([c.lat, c.lng], {
        radius: 8,
        color: color,
        fillColor: color,
        fillOpacity: 0.85,
        weight: 2
      });
      (_m$bindPopup = m.bindPopup) === null || _m$bindPopup === void 0 || _m$bindPopup.call(m, "".concat(c.code, " \xB7 ").concat(c.assetClass, " \xB7 ").concat(AiAssetDetectListPage_statusLabel(c.status)));
      (_m$on = m.on) === null || _m$on === void 0 || _m$on.call(m, 'click', function () {
        return openForm('view', c);
      });
      overlay.addLayer(m);
      bounds.push([c.lat, c.lng]);
    });
    roadPins.forEach(function (a) {
      var _m$bindPopup2;
      if (a.lat == null || a.lng == null) return;
      var m = window.L.circleMarker([a.lat, a.lng], {
        radius: 6,
        color: '#0f766e',
        fillColor: '#14b8a6',
        fillOpacity: 0.7,
        weight: 1
      });
      (_m$bindPopup2 = m.bindPopup) === null || _m$bindPopup2 === void 0 || _m$bindPopup2.call(m, "".concat(a.code, " \xB7 ").concat(a.type));
      overlay.addLayer(m);
      bounds.push([a.lat, a.lng]);
    });
    if (bounds.length > 0) {
      var lats = bounds.map(function (b) {
        return b[0];
      });
      var lngs = bounds.map(function (b) {
        return b[1];
      });
      map.fitBounds([[Math.min.apply(Math, (0,toConsumableArray/* default */.A)(lats)), Math.min.apply(Math, (0,toConsumableArray/* default */.A)(lngs))], [Math.max.apply(Math, (0,toConsumableArray/* default */.A)(lats)), Math.max.apply(Math, (0,toConsumableArray/* default */.A)(lngs))]], {
        padding: [24, 24]
      });
      setMapMsg("".concat(bounds.length, " \u0111i\u1EC3m tr\xEAn b\u1EA3n \u0111\u1ED3"));
    } else {
      setMapMsg('Chưa có điểm trên bản đồ');
    }
  }, [items, roadPins, openForm, workspacePanel]);
  var workspaceActions = /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: AiAssetDetectListPage_AiAssetDetectListPage_module.workspaceBar,
    "data-testid": "".concat(TEST_ID, "-workspace"),
    children: [perms.canCreate ? /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
      type: "button",
      variant: workspacePanel === 'detect' ? 'primary' : 'secondary',
      onClick: function onClick() {
        return setWorkspacePanel(function (p) {
          return p === 'detect' ? 'list' : 'detect';
        });
      },
      children: "Ph\xE1t hi\u1EC7n"
    }) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
      type: "button",
      variant: workspacePanel === 'map' ? 'primary' : 'secondary',
      onClick: function onClick() {
        return setWorkspacePanel(function (p) {
          return p === 'map' ? 'list' : 'map';
        });
      },
      children: "B\u1EA3n \u0111\u1ED3"
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
      type: "button",
      variant: "secondary",
      onClick: function onClick() {
        return void handleNearby();
      },
      children: "Ki\u1EC3m tra tr\xF9ng v\u1ECB tr\xED"
    }), perms.canMiss ? /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
      type: "button",
      variant: "secondary",
      "data-testid": "".concat(TEST_ID, "-reconcile-miss"),
      onClick: function onClick() {
        setMissOnlyDraft(true);
        setMissOnly(true);
        setWorkspacePanel('list');
        setPage(1);
      },
      children: "Reconcile m\u1EA5t"
    }) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
      type: "button",
      variant: "secondary",
      onClick: function onClick() {
        return (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
          message: 'Chức năng xuất Excel đang phát triển.',
          type: 'info'
        });
      },
      children: "Xu\u1EA5t Excel"
    })]
  });
  var catalogToolbar = (0,external_react_.useMemo)(function () {
    return {
      testIdPrefix: TEST_ID,
      onRefresh: reloadAll,
      canAdd: perms.canCreate,
      onAdd: function onAdd() {
        return openForm('create');
      },
      canHistory: perms.canRead,
      onHistory: function onHistory() {
        if (!activeRow) {
          (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
            message: 'Chọn một dòng rồi mở Lịch sử.',
            type: 'info'
          });
          return;
        }
        catalogHistory.openHistory({
          documentType: PAGE_ID,
          documentId: activeRow.id,
          documentCode: activeRow.code
        });
      },
      showSchemaConfig: true,
      onEditConfig: function onEditConfig() {
        return setConfigOpen(true);
      },
      showEdit: Boolean(activeRow && perms.canUpdate && activeRow.status === 'Draft'),
      showView: Boolean(activeRow && perms.canRead),
      onEdit: activeRow ? function () {
        return openForm('edit', activeRow);
      } : undefined,
      onView: activeRow ? function () {
        return openForm('view', activeRow);
      } : undefined,
      canDelete: Boolean(activeRow && perms.canDelete && activeRow.status === 'Draft'),
      onDelete: activeRow ? function () {
        askDelete(activeRow);
      } : undefined
    };
  }, [reloadAll, perms, activeRow, openForm, askDelete, catalogHistory.openHistory, dispatch]);
  var listFilters = (0,external_react_.useMemo)(function () {
    return /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* LinErpListFilterBar */.yEc, {
      testIdPrefix: TEST_ID,
      fromDate: fromDraft,
      toDate: toDraft,
      onDateChange: handleDateRangeChange,
      onSearch: applyFilters,
      searchAriaLabel: "T\xECm",
      loading: showTableLoading,
      leading: /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          "data-testid": "".concat(TEST_ID, "-field-search"),
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* SearchTextInput */.UAT, {
            label: "T\xECm ki\u1EBFm",
            placeholder: "M\xE3, lo\u1EA1i t\xE0i s\u1EA3n, tuy\u1EBFn",
            value: searchDraft,
            onChange: setSearchDraft,
            onSearch: applyFilters,
            testId: "".concat(TEST_ID, "-search-text")
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          "data-testid": "".concat(TEST_ID, "-field-routeId"),
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* SearchInput */.DOo, {
            label: "Tuy\u1EBFn",
            config: ROAD_ROUTE_LOOKUP_CONFIG,
            value: routeDraft,
            primaryDisplay: routeDraftLabel || lookupRoadRouteLabel(routeDraft),
            onChange: function onChange(item) {
              setRouteDraft(item.value);
              setRouteDraftLabel(item.label);
            },
            onClear: function onClear() {
              setRouteDraft('');
              setRouteDraftLabel('');
            }
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          "data-testid": "".concat(TEST_ID, "-field-assetClass"),
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Select */.l6P, {
            label: "Lo\u1EA1i TS",
            value: classDraft,
            options: classFilterOptions,
            onChange: function onChange(e) {
              return setClassDraft(e.target.value);
            }
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          "data-testid": "".concat(TEST_ID, "-field-status"),
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Select */.l6P, {
            label: "Tr\u1EA1ng th\xE1i",
            value: statusDraft,
            options: statusFilterOptions,
            onChange: function onChange(e) {
              return setStatusDraft(e.target.value);
            }
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          "data-testid": "".concat(TEST_ID, "-field-missOnly"),
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Checkbox */.Sc0, {
            label: "Ch\u1EC9 m\u1EA5t",
            checked: missOnlyDraft,
            onChange: function onChange(e) {
              return setMissOnlyDraft(e.target.checked);
            },
            "data-testid": "".concat(TEST_ID, "-missOnly")
          })
        })]
      })
    });
  }, [searchDraft, routeDraft, routeDraftLabel, classDraft, statusDraft, missOnlyDraft, fromDraft, toDraft, classFilterOptions, statusFilterOptions, applyFilters, handleDateRangeChange, showTableLoading]);
  var uiColumns = (0,external_react_.useMemo)(function () {
    return [{
      key: 'code',
      label: 'Mã',
      width: '9rem',
      allowSort: true,
      render: function render(row) {
        return /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
          type: "button",
          className: AiAssetDetectListPage_AiAssetDetectListPage_module.codeLink,
          onClick: function onClick() {
            return openForm('view', row);
          },
          children: row.code
        });
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.code;
      }
    }, {
      key: 'assetClass',
      label: 'Loại TS',
      width: '10rem',
      allowSort: true,
      render: function render(row) {
        return row.assetClass;
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.assetClass;
      }
    }, {
      key: 'score',
      label: 'Độ tin cậy (%)',
      width: '7rem',
      control: 'NUMBER',
      render: function render(row) {
        return "".concat(Math.round(Number(row.score) * 100), "%");
      },
      getDisplayValue: function getDisplayValue(r) {
        return String(r.score);
      }
    }, {
      key: 'coords',
      label: 'Tọa độ',
      width: '12rem',
      render: function render(row) {
        return "".concat(Number(row.lat).toFixed(5), ", ").concat(Number(row.lng).toFixed(5));
      },
      getDisplayValue: function getDisplayValue(r) {
        return "".concat(r.lat, ",").concat(r.lng);
      }
    }, {
      key: 'routeLabel',
      label: 'Tuyến',
      width: '12rem',
      render: function render(row) {
        return row.routeLabel || row.routeId || '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.routeLabel || r.routeId;
      }
    }, {
      key: 'status',
      label: 'Trạng thái',
      width: '9rem',
      render: function render(row) {
        return AiAssetDetectListPage_statusLabel(row.status);
      },
      getDisplayValue: function getDisplayValue(r) {
        return AiAssetDetectListPage_statusLabel(r.status);
      }
    }, {
      key: 'engine',
      label: 'Nguồn',
      width: '8rem',
      render: function render(row) {
        return AiAssetDetectListPage_engineLabel(row.engine);
      },
      getDisplayValue: function getDisplayValue(r) {
        return AiAssetDetectListPage_engineLabel(r.engine);
      }
    }, {
      key: 'nearby',
      label: 'Trùng vị trí',
      width: '7rem',
      render: function render(row) {
        return row.nearbyRisk ? "\u26A0 ".concat(row.nearbyOf || '') : '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.nearbyRisk ? '1' : '0';
      }
    }, {
      key: 'missFlag',
      label: 'Mất',
      width: '5rem',
      render: function render(row) {
        return row.missFlag ? 'Có' : '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.missFlag ? '1' : '0';
      }
    }, {
      key: 'imageFileId',
      label: 'Frame file',
      width: '10rem',
      render: function render(row) {
        return row.imageFileId || '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.imageFileId || '';
      }
    }, {
      key: 'detectedAt',
      label: 'Phát hiện',
      width: '11rem',
      control: 'DATE',
      render: function render(row) {
        return row.detectedAt ? new Date(row.detectedAt).toLocaleString() : '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.detectedAt || '';
      }
    }, {
      key: 'assetCode',
      label: 'Mã Asset',
      width: '10rem',
      render: function render(row) {
        return row.assetCode || '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.assetCode || '';
      }
    }];
  }, [openForm]);
  var columns = (0,external_react_.useMemo)(function () {
    return (0,bootstrapCatalogUiSchema/* buildDynamicGridColumns */.fo)(schema, uiColumns);
  }, [schema, uiColumns]);
  var rowMenuItems = (0,external_react_.useMemo)(function () {
    var base = (0,linm_web_common_components_dist/* buildCatalogRowMenuItems */.ZNy)({
      showView: perms.canRead,
      showEdit: perms.canUpdate && (rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row.status) === 'Draft',
      showCopy: perms.canCreate,
      showHistory: perms.canRead,
      showDelete: Boolean((rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row) && perms.canDelete && rowMenu.row.status === 'Draft')
    });
    var extra = [];
    if ((rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row.status) === 'Draft' && perms.canConfirm) {
      extra.push({
        id: 'confirm',
        label: 'Xác nhận thành tài sản',
        icon: 'fas fa-check',
        separatorBefore: true
      });
    }
    if ((rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row.status) === 'Draft' && perms.canDismiss) {
      extra.push({
        id: 'dismiss',
        label: 'Bỏ qua',
        icon: 'fas fa-times'
      });
    }
    if ((rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row.status) === 'Draft' && perms.canMiss && !rowMenu.row.missFlag) {
      extra.push({
        id: 'miss',
        label: 'Mất?',
        icon: 'fas fa-exclamation-triangle'
      });
    }
    return [].concat((0,toConsumableArray/* default */.A)(base), extra);
  }, [perms, rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row]);
  var handleRowMenuSelect = (0,external_react_.useCallback)(/*#__PURE__*/function () {
    var _ref5 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee5(action) {
      var row, _t5;
      return regenerator_default().wrap(function (_context5) {
        while (1) switch (_context5.prev = _context5.next) {
          case 0:
            row = rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row;
            setRowMenu(null);
            if (row) {
              _context5.next = 1;
              break;
            }
            return _context5.abrupt("return");
          case 1:
            _t5 = action;
            _context5.next = _t5 === 'view' ? 2 : _t5 === 'edit' ? 3 : _t5 === 'copy' ? 4 : _t5 === 'history' ? 5 : _t5 === 'delete' ? 6 : _t5 === 'confirm' ? 7 : _t5 === 'dismiss' ? 8 : _t5 === 'miss' ? 9 : 10;
            break;
          case 2:
            openForm('view', row);
            return _context5.abrupt("continue", 11);
          case 3:
            openForm('edit', row);
            return _context5.abrupt("continue", 11);
          case 4:
            openForm('copy', row);
            return _context5.abrupt("continue", 11);
          case 5:
            catalogHistory.openHistory({
              documentType: PAGE_ID,
              documentId: row.id,
              documentCode: row.code
            });
            return _context5.abrupt("continue", 11);
          case 6:
            askDelete(row);
            return _context5.abrupt("continue", 11);
          case 7:
            openConfirm(row);
            return _context5.abrupt("continue", 11);
          case 8:
            openDismiss(row);
            return _context5.abrupt("continue", 11);
          case 9:
            openMiss(row);
            return _context5.abrupt("continue", 11);
          case 10:
            return _context5.abrupt("continue", 11);
          case 11:
          case "end":
            return _context5.stop();
        }
      }, _callee5);
    }));
    return function (_x2) {
      return _ref5.apply(this, arguments);
    };
  }(), [rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row, openForm, openConfirm, openDismiss, openMiss, askDelete, catalogHistory.openHistory]);
  var submitConfirm = /*#__PURE__*/function () {
    var _ref6 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee6() {
      return regenerator_default().wrap(function (_context6) {
        while (1) switch (_context6.prev = _context6.next) {
          case 0:
            if (!(!confirmRow || !confirmType.trim())) {
              _context6.next = 1;
              break;
            }
            return _context6.abrupt("return");
          case 1:
            if (!(confirmRow.nearbyRisk && (nearbyAck === null || nearbyAck === void 0 ? void 0 : nearbyAck.id) !== confirmRow.id)) {
              _context6.next = 2;
              break;
            }
            setNearbyAck(confirmRow);
            return _context6.abrupt("return");
          case 2:
            _context6.next = 3;
            return aiAssetDetectService.confirm(confirmRow.id, {
              assetTypeCode: confirmType.trim(),
              note: confirmNote.trim() || undefined
            });
          case 3:
            setConfirmRow(null);
            setNearbyAck(null);
            setFormOpen(false);
            reloadAll();
          case 4:
          case "end":
            return _context6.stop();
        }
      }, _callee6);
    }));
    return function submitConfirm() {
      return _ref6.apply(this, arguments);
    };
  }();
  var submitMiss = /*#__PURE__*/function () {
    var _ref7 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee7() {
      var windowMin;
      return regenerator_default().wrap(function (_context7) {
        while (1) switch (_context7.prev = _context7.next) {
          case 0:
            if (!(!missRow || !missExpectedId.trim())) {
              _context7.next = 1;
              break;
            }
            return _context7.abrupt("return");
          case 1:
            windowMin = Number(missWindowMin) || 15;
            _context7.next = 2;
            return aiAssetDetectService.miss(missRow.id, {
              expectedAssetId: missExpectedId.trim(),
              missWindowMin: windowMin,
              note: missNote.trim() || undefined
            });
          case 2:
            setMissRow(null);
            setFormOpen(false);
            reloadAll();
          case 3:
          case "end":
            return _context7.stop();
        }
      }, _callee7);
    }));
    return function submitMiss() {
      return _ref7.apply(this, arguments);
    };
  }();
  var submitDismiss = /*#__PURE__*/function () {
    var _ref8 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee8() {
      return regenerator_default().wrap(function (_context8) {
        while (1) switch (_context8.prev = _context8.next) {
          case 0:
            if (dismissRow) {
              _context8.next = 1;
              break;
            }
            return _context8.abrupt("return");
          case 1:
            _context8.next = 2;
            return aiAssetDetectService.dismiss(dismissRow.id, {
              note: dismissNote.trim() || undefined
            });
          case 2:
            setDismissRow(null);
            setFormOpen(false);
            reloadAll();
          case 3:
          case "end":
            return _context8.stop();
        }
      }, _callee8);
    }));
    return function submitDismiss() {
      return _ref8.apply(this, arguments);
    };
  }();
  var emptyMessage = missOnly ? 'Không có candidate đánh dấu mất.' : search || routeId || assetClass || status || fromDate || toDate ? 'Không có dữ liệu khớp bộ lọc.' : 'Chưa có candidate. Tạo mới hoặc chạy phát hiện.';
  var feedPanel = /*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
    className: AiAssetDetectListPage_AiAssetDetectListPage_module.feedPanel,
    "data-testid": "".concat(TEST_ID, "-feed"),
    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: AiAssetDetectListPage_AiAssetDetectListPage_module.feedHead,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
        children: "Ph\xE1t hi\u1EC7n t\u1EEB khung h\xECnh tu\u1EA7n \u0111\u01B0\u1EDDng"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: AiAssetDetectListPage_AiAssetDetectListPage_module.feedMeta,
        children: feedStatus
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: AiAssetDetectListPage_AiAssetDetectListPage_module.feedGpsRow,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: AiAssetDetectListPage_AiAssetDetectListPage_module.feedField,
        "data-testid": "".concat(TEST_ID, "-detect-route"),
        children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* SearchInput */.DOo, {
          label: "Tuy\u1EBFn \u0111\u01B0\u1EDDng",
          required: true,
          config: ROAD_ROUTE_LOOKUP_CONFIG,
          value: detectRouteId,
          primaryDisplay: detectRouteLabel || lookupRoadRouteLabel(detectRouteId),
          showSecondaryInput: false,
          onChange: function onChange(item) {
            setDetectRouteId(item.value);
            setDetectRouteLabel(item.label);
          },
          onClear: function onClear() {
            setDetectRouteId('');
            setDetectRouteLabel('');
          }
        })
      }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
        label: "V\u0129 \u0111\u1ED9 *",
        type: "number",
        step: "0.00001",
        value: detectLat,
        onChange: function onChange(e) {
          return setDetectLat(e.target.value);
        }
      }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
        label: "Kinh \u0111\u1ED9 *",
        type: "number",
        step: "0.00001",
        value: detectLng,
        onChange: function onChange(e) {
          return setDetectLng(e.target.value);
        }
      }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
        type: "button",
        variant: "secondary",
        onClick: handleUseDeviceGps,
        children: "L\u1EA5y v\u1ECB tr\xED m\xE1y"
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: AiAssetDetectListPage_AiAssetDetectListPage_module.feedRow,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("input", {
        ref: fileInputRef,
        type: "file",
        accept: "image/jpeg,image/jpg,image/png",
        onChange: handlePickFrame,
        "aria-label": "Ch\u1ECDn \u1EA3nh khung h\xECnh tu\u1EA7n \u0111\u01B0\u1EDDng"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Select */.l6P, {
        label: "Camera",
        value: cameraId,
        options: [{
          value: '',
          label: cameras.length ? 'Chọn camera' : 'Chưa có camera'
        }].concat((0,toConsumableArray/* default */.A)(cameras.map(function (c) {
          return {
            value: c.id,
            label: "".concat(c.code, " \u2014 ").concat(c.name).concat(c.online ? '' : ' (offline)')
          };
        }))),
        onChange: function onChange(e) {
          return setCameraId(e.target.value);
        }
      }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
        type: "button",
        variant: "secondary",
        onClick: function onClick() {
          return void handleCameraSnapshot();
        },
        disabled: feedBusy || !cameraId,
        children: "Ch\u1EE5p t\u1EEB camera"
      }), perms.canCreate ? /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
        type: "button",
        onClick: function onClick() {
          return void handleDetectFrame();
        },
        disabled: feedBusy,
        children: "Ch\u1EA1y ph\xE1t hi\u1EC7n"
      }) : null]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: AiAssetDetectListPage_AiAssetDetectListPage_module.framePreview,
      children: [framePreviewUrl ? /*#__PURE__*/(0,jsx_runtime.jsx)("img", {
        src: framePreviewUrl,
        alt: "Khung h\xECnh tu\u1EA7n \u0111\u01B0\u1EDDng",
        className: AiAssetDetectListPage_AiAssetDetectListPage_module.frameImg
      }) : /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: AiAssetDetectListPage_AiAssetDetectListPage_module.framePlaceholder,
        children: "Ch\u1ECDn \u1EA3nh JPEG ho\u1EB7c ch\u1EE5p t\u1EEB camera"
      }), lastHit ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: AiAssetDetectListPage_AiAssetDetectListPage_module.bbox,
        style: AiAssetDetectListPage_bboxOverlayStyle(lastHit.bboxJson)
      }) : null, lastHit ? /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: AiAssetDetectListPage_AiAssetDetectListPage_module.bboxLabel,
        children: lastHit.label
      }) : null]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
      className: AiAssetDetectListPage_AiAssetDetectListPage_module.feedGps,
      children: [detectRouteId ? "".concat(detectRouteLabel || lookupRoadRouteLabel(detectRouteId), " \xB7 GPS ").concat(detectLat || '—', ", ").concat(detectLng || '—') : 'Chưa chọn tuyến / GPS', frameFile ? " \xB7 \u1EA2nh: ".concat(frameFile.name) : '', ' · Nguồn Online Vision']
    })]
  });
  var mapPanel = /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: AiAssetDetectListPage_AiAssetDetectListPage_module.mapPanel,
    "data-testid": "".concat(TEST_ID, "-map"),
    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: AiAssetDetectListPage_AiAssetDetectListPage_module.mapToolbar,
      children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("label", {
        children: ["N\u1EC1n b\u1EA3n \u0111\u1ED3", /*#__PURE__*/(0,jsx_runtime.jsx)(gisClipStack/* VnClipBasemapChips */.tD, {
          variant: "select",
          value: clipStyle,
          onChange: function onChange(id) {
            return setClipStyle(id === 'sat' ? 'sat' : 'default');
          }
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
        type: "button",
        variant: "secondary",
        onClick: function onClick() {
          var map = mapRef.current;
          if (!map || items.length === 0) return;
          var lats = items.map(function (i) {
            return i.lat;
          });
          var lngs = items.map(function (i) {
            return i.lng;
          });
          map.fitBounds([[Math.min.apply(Math, (0,toConsumableArray/* default */.A)(lats)), Math.min.apply(Math, (0,toConsumableArray/* default */.A)(lngs))], [Math.max.apply(Math, (0,toConsumableArray/* default */.A)(lats)), Math.max.apply(Math, (0,toConsumableArray/* default */.A)(lngs))]], {
            padding: [24, 24]
          });
        },
        children: "V\u1EEBa khung"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: AiAssetDetectListPage_AiAssetDetectListPage_module.mapMsg,
        children: mapMsg
      })]
    }), !leafletReady && !leafletError && /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: AiAssetDetectListPage_AiAssetDetectListPage_module.mapLoading,
      children: "\u0110ang t\u1EA3i b\u1EA3n \u0111\u1ED3\u2026"
    }), leafletError && /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: AiAssetDetectListPage_AiAssetDetectListPage_module.mapError,
      children: leafletError
    }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      ref: mapHostRef,
      className: AiAssetDetectListPage_AiAssetDetectListPage_module.mapHost
    })]
  });
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: AiAssetDetectListPage_AiAssetDetectListPage_module.page,
    "data-catalog-list-page": true,
    "data-lin-list-layout": "erp-filter-bar",
    "data-workspace": workspacePanel,
    "data-testid": "".concat(TEST_ID, "-page"),
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* LinPageLayout */.pYq, {
      kind: "catalog",
      testIdPrefix: TEST_ID,
      pageId: PAGE_ID,
      pageClassName: AiAssetDetectListPage_AiAssetDetectListPage_module.listHost,
      header: {
        title: 'Phát hiện tài sản / thiết bị mới',
        titleIconClass: 'fas fa-camera',
        pageId: PAGE_ID
      },
      beforeToolbar: workspaceActions,
      toolbar: (0,buildRmmsGenericToolbar/* fromCatalogToolbar */.F$)(catalogToolbar),
      listTitle: "Danh s\xE1ch \u1EE9ng vi\xEAn",
      listRowMenuHelp: true,
      filters: listFilters,
      filtersTestId: "".concat(TEST_ID, "-filters"),
      listLayoutVariant: "erp-filter-bar",
      listHeaderClassName: linm_web_common_components_dist/* LIN_ERP_LIST_FILTER_LAYOUT */.j9$.header,
      listFiltersClassName: linm_web_common_components_dist/* LIN_ERP_LIST_FILTER_LAYOUT */.j9$.filtersHost,
      showTableLoading: showTableLoading,
      pageLoading: pageLoading,
      skeletonRows: 8,
      footer: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* LinCatalogListPagination */.nUj, {
        testIdPrefix: TEST_ID,
        page: page,
        pageSize: pageSize,
        totalCount: totalCount,
        onPageChange: setPage,
        onPageSizeChange: function onPageSizeChange(n) {
          setPageSize(n);
          setPage(1);
        }
      }),
      children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* LinCatalogDataGrid */.vEK, {
        testIdPrefix: TEST_ID,
        rows: items,
        page: page,
        pageSize: pageSize,
        columns: columns,
        getRowId: function getRowId(r) {
          return r.id;
        },
        selection: listSelection,
        paginateClient: false,
        empty: /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: AiAssetDetectListPage_AiAssetDetectListPage_module.empty,
          children: emptyMessage
        }),
        onRowOpenActionMenu: function onRowOpenActionMenu(_ref9) {
          var row = _ref9.row,
            x = _ref9.x,
            y = _ref9.y;
          selectActiveRow(row);
          setRowMenu({
            row: row,
            x: x,
            y: y
          });
        },
        onRowDoubleClick: function onRowDoubleClick(row) {
          return openForm('view', row);
        }
      })
    }), workspacePanel === 'detect' ? feedPanel : null, workspacePanel === 'map' ? mapPanel : null, rowMenu ? /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* LinCatalogRowActionMenu */.G42, {
      open: true,
      x: rowMenu.x,
      y: rowMenu.y,
      items: rowMenuItems,
      onSelect: function onSelect(id) {
        void handleRowMenuSelect(id);
      },
      onClose: function onClose() {
        return setRowMenu(null);
      },
      testIdPrefix: TEST_ID
    }) : null, catalogHistory.modalProps ? /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* LinCatalogHistoryModal */.s6Z, AiAssetDetectListPage_objectSpread(AiAssetDetectListPage_objectSpread({}, catalogHistory.modalProps), {}, {
      testIdPrefix: TEST_ID,
      onError: function onError(message) {
        return (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
          message: message,
          type: 'error'
        });
      }
    })) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(AiAssetDetectListPage_AiAssetDetectFormSlideout, {
      open: formOpen,
      mode: formMode,
      editing: editing,
      initOptions: {
        assetClasses: initClasses,
        engines: initEngines
      },
      onClose: function onClose() {
        return setFormOpen(false);
      },
      onSaved: function onSaved() {
        setFormOpen(false);
        reloadAll();
      },
      onModeChange: setFormMode,
      onConfirm: function onConfirm(row) {
        openConfirm(row);
      },
      onDismiss: function onDismiss(row) {
        openDismiss(row);
      },
      onMiss: function onMiss(row) {
        openMiss(row);
      }
    }), confirmRow ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: AiAssetDetectListPage_AiAssetDetectListPage_module.modal,
      role: "dialog",
      "aria-modal": "true",
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: AiAssetDetectListPage_AiAssetDetectListPage_module.modalCard,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
          children: "X\xE1c nh\u1EADn th\xE0nh t\xE0i s\u1EA3n"
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          children: [confirmRow.code, " \xB7 ", confirmRow.assetClass, confirmRow.nearbyRisk ? ' · Cảnh báo trùng vị trí' : '']
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* SearchInput */.DOo, {
          label: "Lo\u1EA1i t\xE0i s\u1EA3n *",
          config: ASSET_TYPE_LOOKUP_CONFIG,
          value: confirmType,
          primaryDisplay: confirmTypeLabel || confirmType,
          onChange: function onChange(item) {
            setConfirmType(item.value);
            setConfirmTypeLabel(item.label);
          },
          onClear: function onClear() {
            setConfirmType('');
            setConfirmTypeLabel('');
          }
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
          label: "Ghi ch\xFA",
          value: confirmNote,
          onChange: function onChange(e) {
            return setConfirmNote(e.target.value);
          },
          fullWidth: true
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: AiAssetDetectListPage_AiAssetDetectListPage_module.modalActions,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
            variant: "secondary",
            onClick: function onClick() {
              return setConfirmRow(null);
            },
            children: "H\u1EE7y"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
            variant: "primary",
            onClick: function onClick() {
              return void submitConfirm();
            },
            children: "X\xE1c nh\u1EADn"
          })]
        })]
      })
    }) : null, dismissRow ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: AiAssetDetectListPage_AiAssetDetectListPage_module.modal,
      role: "dialog",
      "aria-modal": "true",
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: AiAssetDetectListPage_AiAssetDetectListPage_module.modalCard,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
          children: "B\u1ECF qua candidate"
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
          children: dismissRow.code
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
          label: "Ghi ch\xFA",
          value: dismissNote,
          onChange: function onChange(e) {
            return setDismissNote(e.target.value);
          },
          fullWidth: true
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: AiAssetDetectListPage_AiAssetDetectListPage_module.modalActions,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
            variant: "secondary",
            onClick: function onClick() {
              return setDismissRow(null);
            },
            children: "H\u1EE7y"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
            variant: "primary",
            onClick: function onClick() {
              return void submitDismiss();
            },
            children: "B\u1ECF qua"
          })]
        })]
      })
    }) : null, missRow ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: AiAssetDetectListPage_AiAssetDetectListPage_module.modal,
      role: "dialog",
      "aria-modal": "true",
      "data-testid": "".concat(TEST_ID, "-miss-modal"),
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: AiAssetDetectListPage_AiAssetDetectListPage_module.modalCard,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
          children: "B\xE1o m\u1EA5t t\xE0i s\u1EA3n"
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          children: [missRow.code, " \xB7 ", missRow.assetClass]
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* SearchInput */.DOo, {
          label: "T\xE0i s\u1EA3n k\u1EF3 v\u1ECDng *",
          config: EXPECTED_ASSET_LOOKUP_CONFIG,
          value: missExpectedId,
          primaryDisplay: missExpectedLabel || missExpectedId,
          onChange: function onChange(item) {
            setMissExpectedId(item.value);
            setMissExpectedLabel(item.label);
          },
          onClear: function onClear() {
            setMissExpectedId('');
            setMissExpectedLabel('');
          }
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
          label: "C\u1EEDa s\u1ED5 N ph\xFAt",
          type: "number",
          value: missWindowMin,
          onChange: function onChange(e) {
            return setMissWindowMin(e.target.value);
          },
          fullWidth: true
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Input */.pde, {
          label: "Ghi ch\xFA",
          value: missNote,
          onChange: function onChange(e) {
            return setMissNote(e.target.value);
          },
          fullWidth: true
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: AiAssetDetectListPage_AiAssetDetectListPage_module.modalActions,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
            variant: "secondary",
            onClick: function onClick() {
              return setMissRow(null);
            },
            children: "H\u1EE7y"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
            variant: "primary",
            onClick: function onClick() {
              return void submitMiss();
            },
            children: "T\u1EA1o phi\u1EBFu m\u1EA5t"
          })]
        })]
      })
    }) : null, configOpen ? /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* LinCatalogUiSchemaEditorModal */.uwB, {
      isOpen: configOpen,
      onClose: function onClose() {
        return setConfigOpen(false);
      },
      testIdPrefix: TEST_ID,
      catalogKind: CATALOG_KIND,
      loadSchema: catalogUiSchemaService/* catalogUiSchemaService */.w.get,
      saveSchema: catalogUiSchemaService/* catalogUiSchemaService */.w.save,
      onSaved: function onSaved() {
        reloadSchema();
        setConfigOpen(false);
      },
      onError: function onError(message) {
        return (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
          message: message,
          type: 'error'
        });
      },
      onSuccess: function onSuccess(message) {
        return (0,linm_web_common_components_dist/* dispatchAppToast */.tWi)(dispatch, {
          message: message,
          type: 'success'
        });
      }
    }) : null, deleteTarget ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: AiAssetDetectListPage_AiAssetDetectListPage_module.modal,
      role: "dialog",
      "aria-modal": "true",
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: AiAssetDetectListPage_AiAssetDetectListPage_module.modalCard,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
          children: "X\xF3a candidate"
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          children: ["X\xF3a \xAB", deleteTarget.code, "\xBB (soft-delete)?"]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: AiAssetDetectListPage_AiAssetDetectListPage_module.modalActions,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
            variant: "secondary",
            onClick: function onClick() {
              return setDeleteTarget(null);
            },
            children: "H\u1EE7y"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
            variant: "primary",
            onClick: function onClick() {
              return void deleteRow(deleteTarget);
            },
            children: "X\xF3a"
          })]
        })]
      })
    }) : null, nearbyHits ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: AiAssetDetectListPage_AiAssetDetectListPage_module.modal,
      role: "dialog",
      "aria-modal": "true",
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: AiAssetDetectListPage_AiAssetDetectListPage_module.modalCard,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
          children: "Tr\xF9ng v\u1ECB tr\xED"
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          children: ["Trong b\xE1n k\xEDnh ", nearbyRadiusUsed, "m: ", nearbyHits.length, " b\u1EA3n ghi g\u1EA7n"]
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("ul", {
          className: AiAssetDetectListPage_AiAssetDetectListPage_module.nearbyList,
          children: nearbyHits.slice(0, 8).map(function (h) {
            return /*#__PURE__*/(0,jsx_runtime.jsxs)("li", {
              children: [h.code, " \xB7 ", h.distanceM, "m"]
            }, h.code);
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: AiAssetDetectListPage_AiAssetDetectListPage_module.modalActions,
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
            type: "button",
            onClick: function onClick() {
              return setNearbyHits(null);
            },
            children: "\u0110\xF3ng"
          })
        })]
      })
    }) : null, nearbyAck ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: AiAssetDetectListPage_AiAssetDetectListPage_module.modal,
      role: "dialog",
      "aria-modal": "true",
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: AiAssetDetectListPage_AiAssetDetectListPage_module.modalCard,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
          children: "C\u1EA3nh b\xE1o tr\xF9ng v\u1ECB tr\xED"
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          children: ["Candidate g\u1EA7n ", nearbyAck.nearbyOf || 'bản ghi khác', ". V\u1EABn x\xE1c nh\u1EADn th\xE0nh t\xE0i s\u1EA3n?"]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: AiAssetDetectListPage_AiAssetDetectListPage_module.modalActions,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
            variant: "secondary",
            onClick: function onClick() {
              return setNearbyAck(null);
            },
            children: "H\u1EE7y"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
            variant: "primary",
            onClick: function onClick() {
              void submitConfirm();
            },
            children: "V\u1EABn x\xE1c nh\u1EADn"
          })]
        })]
      })
    }) : null]
  });
};
/* harmony default export */ const AiAssetDetectListPage_AiAssetDetectListPage = (AiAssetDetectListPage);
;// ./src/pages/AiAssetDetectListPage/index.ts


/***/ },

/***/ 9928
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.z1h___wgslp {
  margin: 0 0 12px;
  font-size: 12px;
  color: #6c757d;
}

.titleBlock___Ircb4 {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 12px;
}

.title___gOzvp {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: #212529;
}

.badge___plW9Q {
  display: inline-block;
  align-self: flex-start;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
  background: #ede9fe;
  color: #5b21b6;
  text-transform: uppercase;
}

.badgeWarn___EyasJ {
  display: inline-block;
  align-self: flex-start;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
  background: #fef3c7;
  color: #92400e;
}

.banner___lDHMM {
  display: none;
  margin: 0 0 12px;
  padding: 10px 12px;
  border-radius: 4px;
  background: #fef2f2;
  color: #b91c1c;
  font-size: 13px;
}

.bannerOn___MpHzO {
  display: block;
}

.z2___LhkPl {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sectionTitle___Ib70R {
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 700;
}

.frameMock___bGHqm {
  position: relative;
  height: 160px;
  background: #0f172a;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #c4b5fd;
  font-size: 13px;
  overflow: hidden;
  margin-bottom: 8px;
}

.frameImg___xs4kc {
  width: 100%;
  height: 160px;
  object-fit: cover;
  display: block;
}

.frameOverlay___IqgFC {
  position: absolute;
  left: 10px;
  bottom: 8px;
  color: #c4b5fd;
  font-size: 12px;
  font-weight: 700;
  background: rgba(15, 23, 42, 0.72);
  padding: 2px 8px;
  border-radius: 4px;
}

.attachRow___JoRqM {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.fileHidden___jz7Dw {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}

.attachName___nKvEF {
  font-size: 12px;
  color: #64748b;
}

.detectHint___GFNCI {
  margin: 0 0 8px;
  font-size: 12px;
  color: #6d28d9;
}

.bbox___e0l9O {
  position: absolute;
  border: 2px solid #a78bfa;
  border-radius: 2px;
  pointer-events: none;
}

.frameMeta___r2wtG {
  margin: 0 0 4px;
  font-size: 12px;
  color: #64748b;
}

.fields___xUkik {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.span2___Q2ODV {
  grid-column: span 2;
}

.field___eMJfW {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.fieldInvalid___TpqWE input,
.fieldInvalid___TpqWE select {
  border-color: #b91c1c !important;
}

.loading___uBPPP {
  padding: 24px;
  color: #64748b;
}

.z3___EZShL {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  flex-wrap: wrap;
}

@media (max-width: 720px) {
  .fields___xUkik {
    grid-template-columns: 1fr;
  }
  .span2___Q2ODV {
    grid-column: span 1;
  }
}
`, "",{"version":3,"sources":["webpack://./src/pages/AiAssetDetectListPage/AiAssetDetectFormSlideout.module.css"],"names":[],"mappings":"AAAA;EACE,gBAAgB;EAChB,eAAe;EACf,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;EACR,mBAAmB;AACrB;;AAEA;EACE,SAAS;EACT,eAAe;EACf,gBAAgB;EAChB,cAAc;AAChB;;AAEA;EACE,qBAAqB;EACrB,sBAAsB;EACtB,eAAe;EACf,gBAAgB;EAChB,gBAAgB;EAChB,kBAAkB;EAClB,mBAAmB;EACnB,cAAc;EACd,yBAAyB;AAC3B;;AAEA;EACE,qBAAqB;EACrB,sBAAsB;EACtB,eAAe;EACf,gBAAgB;EAChB,gBAAgB;EAChB,kBAAkB;EAClB,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,gBAAgB;EAChB,kBAAkB;EAClB,kBAAkB;EAClB,mBAAmB;EACnB,cAAc;EACd,eAAe;AACjB;;AAEA;EACE,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;;AAEA;EACE,gBAAgB;EAChB,eAAe;EACf,gBAAgB;AAClB;;AAEA;EACE,kBAAkB;EAClB,aAAa;EACb,mBAAmB;EACnB,kBAAkB;EAClB,aAAa;EACb,mBAAmB;EACnB,uBAAuB;EACvB,cAAc;EACd,eAAe;EACf,gBAAgB;EAChB,kBAAkB;AACpB;;AAEA;EACE,WAAW;EACX,aAAa;EACb,iBAAiB;EACjB,cAAc;AAChB;;AAEA;EACE,kBAAkB;EAClB,UAAU;EACV,WAAW;EACX,cAAc;EACd,eAAe;EACf,gBAAgB;EAChB,kCAAkC;EAClC,gBAAgB;EAChB,kBAAkB;AACpB;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,SAAS;EACT,eAAe;EACf,kBAAkB;AACpB;;AAEA;EACE,kBAAkB;EAClB,UAAU;EACV,WAAW;EACX,gBAAgB;EAChB,sBAAsB;AACxB;;AAEA;EACE,eAAe;EACf,cAAc;AAChB;;AAEA;EACE,eAAe;EACf,eAAe;EACf,cAAc;AAChB;;AAEA;EACE,kBAAkB;EAClB,yBAAyB;EACzB,kBAAkB;EAClB,oBAAoB;AACtB;;AAEA;EACE,eAAe;EACf,eAAe;EACf,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,SAAS;AACX;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;AACV;;AAEA;;EAEE,gCAAgC;AAClC;;AAEA;EACE,aAAa;EACb,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,yBAAyB;EACzB,eAAe;AACjB;;AAEA;EACE;IACE,0BAA0B;EAC5B;EACA;IACE,mBAAmB;EACrB;AACF","sourcesContent":[".z1h {\n  margin: 0 0 12px;\n  font-size: 12px;\n  color: #6c757d;\n}\n\n.titleBlock {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin-bottom: 12px;\n}\n\n.title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n  color: #212529;\n}\n\n.badge {\n  display: inline-block;\n  align-self: flex-start;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 4px;\n  background: #ede9fe;\n  color: #5b21b6;\n  text-transform: uppercase;\n}\n\n.badgeWarn {\n  display: inline-block;\n  align-self: flex-start;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 4px;\n  background: #fef3c7;\n  color: #92400e;\n}\n\n.banner {\n  display: none;\n  margin: 0 0 12px;\n  padding: 10px 12px;\n  border-radius: 4px;\n  background: #fef2f2;\n  color: #b91c1c;\n  font-size: 13px;\n}\n\n.bannerOn {\n  display: block;\n}\n\n.z2 {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.sectionTitle {\n  margin: 0 0 10px;\n  font-size: 13px;\n  font-weight: 700;\n}\n\n.frameMock {\n  position: relative;\n  height: 160px;\n  background: #0f172a;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #c4b5fd;\n  font-size: 13px;\n  overflow: hidden;\n  margin-bottom: 8px;\n}\n\n.frameImg {\n  width: 100%;\n  height: 160px;\n  object-fit: cover;\n  display: block;\n}\n\n.frameOverlay {\n  position: absolute;\n  left: 10px;\n  bottom: 8px;\n  color: #c4b5fd;\n  font-size: 12px;\n  font-weight: 700;\n  background: rgba(15, 23, 42, 0.72);\n  padding: 2px 8px;\n  border-radius: 4px;\n}\n\n.attachRow {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-bottom: 8px;\n}\n\n.fileHidden {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n}\n\n.attachName {\n  font-size: 12px;\n  color: #64748b;\n}\n\n.detectHint {\n  margin: 0 0 8px;\n  font-size: 12px;\n  color: #6d28d9;\n}\n\n.bbox {\n  position: absolute;\n  border: 2px solid #a78bfa;\n  border-radius: 2px;\n  pointer-events: none;\n}\n\n.frameMeta {\n  margin: 0 0 4px;\n  font-size: 12px;\n  color: #64748b;\n}\n\n.fields {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n\n.span2 {\n  grid-column: span 2;\n}\n\n.field {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.fieldInvalid :global(input),\n.fieldInvalid :global(select) {\n  border-color: #b91c1c !important;\n}\n\n.loading {\n  padding: 24px;\n  color: #64748b;\n}\n\n.z3 {\n  display: flex;\n  gap: 8px;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n}\n\n@media (max-width: 720px) {\n  .fields {\n    grid-template-columns: 1fr;\n  }\n  .span2 {\n    grid-column: span 1;\n  }\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"z1H": `z1h___wgslp`,
	"titleBlock": `titleBlock___Ircb4`,
	"title": `title___gOzvp`,
	"badge": `badge___plW9Q`,
	"badgeWarn": `badgeWarn___EyasJ`,
	"banner": `banner___lDHMM`,
	"bannerOn": `bannerOn___MpHzO`,
	"z2": `z2___LhkPl`,
	"sectionTitle": `sectionTitle___Ib70R`,
	"frameMock": `frameMock___bGHqm`,
	"frameImg": `frameImg___xs4kc`,
	"frameOverlay": `frameOverlay___IqgFC`,
	"attachRow": `attachRow___JoRqM`,
	"fileHidden": `fileHidden___jz7Dw`,
	"attachName": `attachName___nKvEF`,
	"detectHint": `detectHint___GFNCI`,
	"bbox": `bbox___e0l9O`,
	"frameMeta": `frameMeta___r2wtG`,
	"fields": `fields___xUkik`,
	"span2": `span2___Q2ODV`,
	"field": `field___eMJfW`,
	"fieldInvalid": `fieldInvalid___TpqWE`,
	"loading": `loading___uBPPP`,
	"z3": `z3___EZShL`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ },

/***/ 1326
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.page___om_93 {
  --bg: #f1f5f9;
  --border: #e2e8f0;
  --txt: #0f172a;
  --muted: #64748b;
  --primary: #0f766e;
  --ai: #5b21b6;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  color: var(--txt);
  padding: 0;
  box-sizing: border-box;
  overflow: hidden;
}

.listHost___xkpaN {
  flex: 1 1 auto;
  min-height: 0;
}

/* UD-P0-21 — restore LinPageHeader 22/700 (erp-list-shell list h1 is 20px) */
.page___om_93 [data-testid\$='-page-header'] h1 {
  font-size: 22px !important;
  font-weight: 700 !important;
}

/* UD-P0-21 — list card title full; do not ellipsis when filter cluster is wide */
.page___om_93 [class*='tableTitle'] {
  overflow: visible !important;
  text-overflow: unset !important;
  white-space: normal !important;
}

.page___om_93 [class*='tableTitleBlock'] {
  overflow: visible !important;
  max-width: none !important;
}

.page___om_93[data-workspace='detect'] .listHost___xkpaN,
.page___om_93[data-workspace='map'] .listHost___xkpaN {
  flex: 1 1 42%;
  height: auto;
  max-height: 58%;
}

.workspaceBar___TnLQs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: 0 0 10px;
}

.mapPanel___oC8gt {
  display: flex;
  flex-direction: column;
  min-height: 280px;
  flex: 1 1 48%;
  margin: 0 8px 8px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: #fff;
  overflow: hidden;
}

.mapToolbar___IlHiM {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px;
  border-bottom: 1px solid var(--border);
  flex-wrap: wrap;
  font-size: 12px;
}

.mapToolbar___IlHiM select {
  margin-left: 6px;
  padding: 4px 6px;
}

.mapHost___ed51Z {
  flex: 1;
  min-height: 260px;
}

.mapLoading___HkosQ,
.mapError___CHwm0,
.mapMsg___irl9D {
  font-size: 12px;
  color: var(--muted);
}

.mapError___CHwm0 {
  color: #b91c1c;
  padding: 8px;
}

.codeLink___g3Osd {
  border: 0;
  background: transparent;
  color: var(--primary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
}

.empty___tpjhl {
  padding: 32px 16px;
  text-align: center;
  color: var(--muted);
}

.feedPanel___zep28 {
  flex: 0 0 auto;
  margin: 0 8px 8px;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 10px 12px 8px;
}

.feedHead___ZLD0I {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.feedHead___ZLD0I h3 {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
}

.feedMeta___KNjBO,
.feedGps___PXr6W {
  margin: 0;
  font-size: 12px;
  color: var(--muted);
}

.feedGps___PXr6W {
  margin-top: 6px;
}

.feedRow___s8rXJ {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: flex-end;
  margin-bottom: 8px;
}

.feedGpsRow___d_Fgi {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: flex-end;
  margin-bottom: 10px;
}

.feedField___i1YeM {
  min-width: 220px;
  flex: 1 1 220px;
}

.nearbyList___CvNOK {
  margin: 0;
  padding-left: 18px;
  font-size: 13px;
  color: var(--txt);
}

.framePreview___wX5pH {
  position: relative;
  min-height: 120px;
  max-height: 160px;
  background: #0f172a;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px dashed #4c1d95;
}

.frameImg___ARFPx {
  width: 100%;
  height: 160px;
  object-fit: cover;
  display: block;
}

.framePlaceholder___ieU73 {
  color: #c4b5fd;
  font-size: 13px;
  text-align: center;
  padding: 12px;
  line-height: 1.45;
}

.bbox___BZpa4 {
  position: absolute;
  border: 2px solid #a78bfa;
  border-radius: 2px;
  pointer-events: none;
}

.bboxLabel___dQ4ro {
  position: absolute;
  left: 10px;
  bottom: 8px;
  color: #c4b5fd;
  font-size: 12px;
  font-weight: 700;
  background: rgba(15, 23, 42, 0.72);
  padding: 2px 8px;
  border-radius: 4px;
}

.modal___IwjpH {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(15, 23, 42, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.modalCard___u9a8A {
  background: #fff;
  border-radius: 10px;
  padding: 20px 22px;
  max-width: 440px;
  width: 100%;
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.18);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.modalCard___u9a8A h3 {
  margin: 0;
}

.modalCard___u9a8A p {
  margin: 0;
  color: var(--muted);
  font-size: 13px;
}

.modalActions___wRLcW {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

@media (max-width: 1100px) {
  .mapHost___ed51Z {
    min-height: 220px;
  }
}
`, "",{"version":3,"sources":["webpack://./src/pages/AiAssetDetectListPage/AiAssetDetectListPage.module.css"],"names":[],"mappings":"AAAA;EACE,aAAa;EACb,iBAAiB;EACjB,cAAc;EACd,gBAAgB;EAChB,kBAAkB;EAClB,aAAa;EACb,YAAY;EACZ,aAAa;EACb,aAAa;EACb,sBAAsB;EACtB,qBAAqB;EACrB,iBAAiB;EACjB,UAAU;EACV,sBAAsB;EACtB,gBAAgB;AAClB;;AAEA;EACE,cAAc;EACd,aAAa;AACf;;AAEA,6EAA6E;AAC7E;EACE,0BAA0B;EAC1B,2BAA2B;AAC7B;;AAEA,iFAAiF;AACjF;EACE,4BAA4B;EAC5B,+BAA+B;EAC/B,8BAA8B;AAChC;;AAEA;EACE,4BAA4B;EAC5B,0BAA0B;AAC5B;;AAEA;;EAEE,aAAa;EACb,YAAY;EACZ,eAAe;AACjB;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,eAAe;EACf,gBAAgB;AAClB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,iBAAiB;EACjB,aAAa;EACb,iBAAiB;EACjB,+BAA+B;EAC/B,kBAAkB;EAClB,gBAAgB;EAChB,gBAAgB;AAClB;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,mBAAmB;EACnB,YAAY;EACZ,sCAAsC;EACtC,eAAe;EACf,eAAe;AACjB;;AAEA;EACE,gBAAgB;EAChB,gBAAgB;AAClB;;AAEA;EACE,OAAO;EACP,iBAAiB;AACnB;;AAEA;;;EAGE,eAAe;EACf,mBAAmB;AACrB;;AAEA;EACE,cAAc;EACd,YAAY;AACd;;AAEA;EACE,SAAS;EACT,uBAAuB;EACvB,qBAAqB;EACrB,qEAAqE;EACrE,eAAe;EACf,eAAe;EACf,UAAU;EACV,0BAA0B;AAC5B;;AAEA;EACE,kBAAkB;EAClB,kBAAkB;EAClB,mBAAmB;AACrB;;AAEA;EACE,cAAc;EACd,iBAAiB;EACjB,gBAAgB;EAChB,+BAA+B;EAC/B,kBAAkB;EAClB,sBAAsB;AACxB;;AAEA;EACE,aAAa;EACb,qBAAqB;EACrB,8BAA8B;EAC9B,QAAQ;EACR,eAAe;EACf,kBAAkB;AACpB;;AAEA;EACE,SAAS;EACT,eAAe;EACf,gBAAgB;AAClB;;AAEA;;EAEE,SAAS;EACT,eAAe;EACf,mBAAmB;AACrB;;AAEA;EACE,eAAe;AACjB;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,eAAe;EACf,qBAAqB;EACrB,kBAAkB;AACpB;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,eAAe;EACf,qBAAqB;EACrB,mBAAmB;AACrB;;AAEA;EACE,gBAAgB;EAChB,eAAe;AACjB;;AAEA;EACE,SAAS;EACT,kBAAkB;EAClB,eAAe;EACf,iBAAiB;AACnB;;AAEA;EACE,kBAAkB;EAClB,iBAAiB;EACjB,iBAAiB;EACjB,mBAAmB;EACnB,kBAAkB;EAClB,gBAAgB;EAChB,aAAa;EACb,mBAAmB;EACnB,uBAAuB;EACvB,0BAA0B;AAC5B;;AAEA;EACE,WAAW;EACX,aAAa;EACb,iBAAiB;EACjB,cAAc;AAChB;;AAEA;EACE,cAAc;EACd,eAAe;EACf,kBAAkB;EAClB,aAAa;EACb,iBAAiB;AACnB;;AAEA;EACE,kBAAkB;EAClB,yBAAyB;EACzB,kBAAkB;EAClB,oBAAoB;AACtB;;AAEA;EACE,kBAAkB;EAClB,UAAU;EACV,WAAW;EACX,cAAc;EACd,eAAe;EACf,gBAAgB;EAChB,kCAAkC;EAClC,gBAAgB;EAChB,kBAAkB;AACpB;;AAEA;EACE,eAAe;EACf,QAAQ;EACR,WAAW;EACX,kCAAkC;EAClC,aAAa;EACb,mBAAmB;EACnB,uBAAuB;EACvB,aAAa;AACf;;AAEA;EACE,gBAAgB;EAChB,mBAAmB;EACnB,kBAAkB;EAClB,gBAAgB;EAChB,WAAW;EACX,8CAA8C;EAC9C,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;;AAEA;EACE,SAAS;AACX;;AAEA;EACE,SAAS;EACT,mBAAmB;EACnB,eAAe;AACjB;;AAEA;EACE,aAAa;EACb,yBAAyB;EACzB,QAAQ;AACV;;AAEA;EACE;IACE,iBAAiB;EACnB;AACF","sourcesContent":[".page {\n  --bg: #f1f5f9;\n  --border: #e2e8f0;\n  --txt: #0f172a;\n  --muted: #64748b;\n  --primary: #0f766e;\n  --ai: #5b21b6;\n  height: 100%;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  background: var(--bg);\n  color: var(--txt);\n  padding: 0;\n  box-sizing: border-box;\n  overflow: hidden;\n}\n\n.listHost {\n  flex: 1 1 auto;\n  min-height: 0;\n}\n\n/* UD-P0-21 — restore LinPageHeader 22/700 (erp-list-shell list h1 is 20px) */\n.page :global([data-testid$='-page-header'] h1) {\n  font-size: 22px !important;\n  font-weight: 700 !important;\n}\n\n/* UD-P0-21 — list card title full; do not ellipsis when filter cluster is wide */\n.page :global([class*='tableTitle']) {\n  overflow: visible !important;\n  text-overflow: unset !important;\n  white-space: normal !important;\n}\n\n.page :global([class*='tableTitleBlock']) {\n  overflow: visible !important;\n  max-width: none !important;\n}\n\n.page[data-workspace='detect'] .listHost,\n.page[data-workspace='map'] .listHost {\n  flex: 1 1 42%;\n  height: auto;\n  max-height: 58%;\n}\n\n.workspaceBar {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin: 0 0 10px;\n}\n\n.mapPanel {\n  display: flex;\n  flex-direction: column;\n  min-height: 280px;\n  flex: 1 1 48%;\n  margin: 0 8px 8px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: #fff;\n  overflow: hidden;\n}\n\n.mapToolbar {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  padding: 8px;\n  border-bottom: 1px solid var(--border);\n  flex-wrap: wrap;\n  font-size: 12px;\n}\n\n.mapToolbar select {\n  margin-left: 6px;\n  padding: 4px 6px;\n}\n\n.mapHost {\n  flex: 1;\n  min-height: 260px;\n}\n\n.mapLoading,\n.mapError,\n.mapMsg {\n  font-size: 12px;\n  color: var(--muted);\n}\n\n.mapError {\n  color: #b91c1c;\n  padding: 8px;\n}\n\n.codeLink {\n  border: 0;\n  background: transparent;\n  color: var(--primary);\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 13px;\n  cursor: pointer;\n  padding: 0;\n  text-decoration: underline;\n}\n\n.empty {\n  padding: 32px 16px;\n  text-align: center;\n  color: var(--muted);\n}\n\n.feedPanel {\n  flex: 0 0 auto;\n  margin: 0 8px 8px;\n  background: #fff;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  padding: 10px 12px 8px;\n}\n\n.feedHead {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-bottom: 8px;\n}\n\n.feedHead h3 {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 700;\n}\n\n.feedMeta,\n.feedGps {\n  margin: 0;\n  font-size: 12px;\n  color: var(--muted);\n}\n\n.feedGps {\n  margin-top: 6px;\n}\n\n.feedRow {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  margin-bottom: 8px;\n}\n\n.feedGpsRow {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  margin-bottom: 10px;\n}\n\n.feedField {\n  min-width: 220px;\n  flex: 1 1 220px;\n}\n\n.nearbyList {\n  margin: 0;\n  padding-left: 18px;\n  font-size: 13px;\n  color: var(--txt);\n}\n\n.framePreview {\n  position: relative;\n  min-height: 120px;\n  max-height: 160px;\n  background: #0f172a;\n  border-radius: 8px;\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: 2px dashed #4c1d95;\n}\n\n.frameImg {\n  width: 100%;\n  height: 160px;\n  object-fit: cover;\n  display: block;\n}\n\n.framePlaceholder {\n  color: #c4b5fd;\n  font-size: 13px;\n  text-align: center;\n  padding: 12px;\n  line-height: 1.45;\n}\n\n.bbox {\n  position: absolute;\n  border: 2px solid #a78bfa;\n  border-radius: 2px;\n  pointer-events: none;\n}\n\n.bboxLabel {\n  position: absolute;\n  left: 10px;\n  bottom: 8px;\n  color: #c4b5fd;\n  font-size: 12px;\n  font-weight: 700;\n  background: rgba(15, 23, 42, 0.72);\n  padding: 2px 8px;\n  border-radius: 4px;\n}\n\n.modal {\n  position: fixed;\n  inset: 0;\n  z-index: 50;\n  background: rgba(15, 23, 42, 0.35);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 16px;\n}\n\n.modalCard {\n  background: #fff;\n  border-radius: 10px;\n  padding: 20px 22px;\n  max-width: 440px;\n  width: 100%;\n  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.18);\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.modalCard h3 {\n  margin: 0;\n}\n\n.modalCard p {\n  margin: 0;\n  color: var(--muted);\n  font-size: 13px;\n}\n\n.modalActions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n\n@media (max-width: 1100px) {\n  .mapHost {\n    min-height: 220px;\n  }\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"page": `page___om_93`,
	"listHost": `listHost___xkpaN`,
	"workspaceBar": `workspaceBar___TnLQs`,
	"mapPanel": `mapPanel___oC8gt`,
	"mapToolbar": `mapToolbar___IlHiM`,
	"mapHost": `mapHost___ed51Z`,
	"mapLoading": `mapLoading___HkosQ`,
	"mapError": `mapError___CHwm0`,
	"mapMsg": `mapMsg___irl9D`,
	"codeLink": `codeLink___g3Osd`,
	"empty": `empty___tpjhl`,
	"feedPanel": `feedPanel___zep28`,
	"feedHead": `feedHead___ZLD0I`,
	"feedMeta": `feedMeta___KNjBO`,
	"feedGps": `feedGps___PXr6W`,
	"feedRow": `feedRow___s8rXJ`,
	"feedGpsRow": `feedGpsRow___d_Fgi`,
	"feedField": `feedField___i1YeM`,
	"nearbyList": `nearbyList___CvNOK`,
	"framePreview": `framePreview___wX5pH`,
	"frameImg": `frameImg___ARFPx`,
	"framePlaceholder": `framePlaceholder___ieU73`,
	"bbox": `bbox___BZpa4`,
	"bboxLabel": `bboxLabel___dQ4ro`,
	"modal": `modal___IwjpH`,
	"modalCard": `modalCard___u9a8A`,
	"modalActions": `modalActions___wRLcW`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ }

}]);
//# sourceMappingURL=ai-asset-detect-list-page.6b8b4b80.linm-rmms-ai-vision.js.map