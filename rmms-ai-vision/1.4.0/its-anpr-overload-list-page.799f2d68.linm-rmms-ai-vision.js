"use strict";
(self["webpackChunkrmms_ai_vision"] = self["webpackChunkrmms_ai_vision"] || []).push([[89],{

/***/ 8495
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   z: () => (/* binding */ isPermissionsLocalModeActive)
/* harmony export */ });
/* unused harmony export isVoucherPermissionsLocalModeActive */
/**
 * ERP local dev: skip init-data / catalog permission gates (toolbar list + form).
 *
 * - `VITE_PERMISSIONS_LOCAL_MODE=true` in `.env` (webpack must inject VITE_* — mfe-setup-checklist § Env timing)
 * - Dev server (`import.meta.env.DEV`): enabled unless explicitly `VITE_PERMISSIONS_LOCAL_MODE=false`
 * - Legacy alias: `VITE_VOUCHER_PERMISSIONS_LOCAL_MODE` (deprecated — Finance only)
 */
function readPermissionsLocalFlag() {
  var _import$meta$env$VITE;
  return (_import$meta$env$VITE = "true") !== null && _import$meta$env$VITE !== void 0 ? _import$meta$env$VITE : undefined;
}
function isPermissionsLocalModeActive() {
  var flag = readPermissionsLocalFlag();
  if (flag === 'true') return true;
  if (flag === 'false') return false;
  return false === true;
}

/** @deprecated Use isPermissionsLocalModeActive */
var isVoucherPermissionsLocalModeActive = (/* unused pure expression or super */ null && (isPermissionsLocalModeActive));

/***/ },

/***/ 3457
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   k: () => (/* binding */ useCatalogUiSchema)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(467);
/* harmony import */ var _babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(296);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(4756);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4726);
/* harmony import */ var _services_catalogUiSchema_catalogUiSchemaService__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7676);





/**
 * Load catalog UI schema for list display.
 * Does **not** auto-PUT — first Save in LinCatalogUiSchemaEditorModal creates override
 * when `hasSavedOverride` is false (seed-only GET still shows full config grid).
 */
function useCatalogUiSchema(catalogKind) {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)(null),
    _useState2 = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(_useState, 2),
    schema = _useState2[0],
    setSchema = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)(true),
    _useState4 = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(_useState3, 2),
    loading = _useState4[0],
    setLoading = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)(null),
    _useState6 = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(_useState5, 2),
    error = _useState6[0],
    setError = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)(0),
    _useState8 = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(_useState7, 2),
    reloadKey = _useState8[0],
    setReloadKey = _useState8[1];
  var reload = (0,react__WEBPACK_IMPORTED_MODULE_3__.useCallback)(function () {
    setReloadKey(function (k) {
      return k + 1;
    });
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_3__.useEffect)(function () {
    var cancelled = false;
    setLoading(true);
    setError(null);
    var t = window.setTimeout(function () {
      void (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_2___default().mark(function _callee() {
        var data, _t;
        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_2___default().wrap(function (_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _context.prev = 0;
              _context.next = 1;
              return _services_catalogUiSchema_catalogUiSchemaService__WEBPACK_IMPORTED_MODULE_4__/* .catalogUiSchemaService */ .w.get(catalogKind, false);
            case 1:
              data = _context.sent;
              if (!cancelled) setSchema(data);
              _context.next = 3;
              break;
            case 2:
              _context.prev = 2;
              _t = _context["catch"](0);
              if (!cancelled) {
                setError(_t instanceof Error ? _t.message : 'Lỗi tải cấu hình danh mục');
                setSchema(null);
              }
            case 3:
              _context.prev = 3;
              if (!cancelled) setLoading(false);
              return _context.finish(3);
            case 4:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [[0, 2, 3, 4]]);
      }))();
    }, 0);
    return function () {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [catalogKind, reloadKey]);
  (0,react__WEBPACK_IMPORTED_MODULE_3__.useEffect)(function () {
    var onCompanyChanged = function onCompanyChanged() {
      return setReloadKey(function (k) {
        return k + 1;
      });
    };
    window.addEventListener('linm:company:changed', onCompanyChanged);
    return function () {
      return window.removeEventListener('linm:company:changed', onCompanyChanged);
    };
  }, []);
  return (0,react__WEBPACK_IMPORTED_MODULE_3__.useMemo)(function () {
    return {
      schema: schema,
      loading: loading,
      error: error,
      reload: reload
    };
  }, [schema, loading, error, reload]);
}

/***/ },

/***/ 2513
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport */ ItsAnprOverloadListPage_ItsAnprOverloadListPage)
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/defineProperty.js + 3 modules
var defineProperty = __webpack_require__(4705);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js + 3 modules
var toConsumableArray = __webpack_require__(5458);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js
var asyncToGenerator = __webpack_require__(467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js + 3 modules
var slicedToArray = __webpack_require__(296);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/regenerator/index.js
var regenerator = __webpack_require__(4756);
var regenerator_default = /*#__PURE__*/__webpack_require__.n(regenerator);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(4726);
// EXTERNAL MODULE: ./node_modules/react-redux/dist/react-redux.mjs
var react_redux = __webpack_require__(1468);
// EXTERNAL MODULE: ./node_modules/@linm-soft-org/linm-web-common-components/dist/index.js + 593 modules
var dist = __webpack_require__(2348);
;// ./src/demo/itsAnprStore.ts

function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
var KEY = 'rmms.ai-vision.its-anpr-overload.v1';
var SEEDED = 'rmms.ai-vision.its-anpr-overload.v1.seeded';
var CAMERAS = [{
  id: 'CAM-QL1-286',
  label: 'CAM QL.1 Km286+200 (cầu cân)',
  km: '286+200',
  speedLimit: 80
}, {
  id: 'CAM-QL1-312',
  label: 'CAM QL.1 Km312 (đoạn thẳng)',
  km: '312+050',
  speedLimit: 80
}, {
  id: 'CAM-QL1-340',
  label: 'CAM QL.1 Km340+800 (dốc)',
  km: '340+800',
  speedLimit: 60
}];
var REGISTRY = {
  '29C-123.45': {
    plate: '29C-123.45',
    owner: 'Công ty TNHH Vận tải Bắc Trung',
    vehicleType: 'Xe tải thùng',
    brand: 'Hino 500',
    axleCount: 3,
    axleConfig: '1+2 (6×4)',
    gvwMaxKg: 25000,
    payloadMaxKg: 15000,
    curbWeightKg: 10000,
    inspectExpire: '2026-11-30',
    registrySource: 'Cục Đăng kiểm VN (mock)'
  },
  '30H-456.78': {
    plate: '30H-456.78',
    owner: 'Nguyễn Văn A',
    vehicleType: 'Xe đầu kéo + sơ mi',
    brand: 'Howo A7',
    axleCount: 5,
    axleConfig: '1+2+2 (kéo)',
    gvwMaxKg: 40000,
    payloadMaxKg: 28000,
    curbWeightKg: 12000,
    inspectExpire: '2026-08-15',
    registrySource: 'Cục Đăng kiểm VN (mock)'
  },
  '37A-111.22': {
    plate: '37A-111.22',
    owner: 'HTX Vận tải Thanh Hóa',
    vehicleType: 'Xe tải nhẹ',
    brand: 'Isuzu QKR',
    axleCount: 2,
    axleConfig: '1+1 (4×2)',
    gvwMaxKg: 7500,
    payloadMaxKg: 3500,
    curbWeightKg: 2800,
    inspectExpire: '2027-01-20',
    registrySource: 'Cục Đăng kiểm VN (mock)'
  },
  '51F-999.00': {
    plate: '51F-999.00',
    owner: 'Công ty CP Logistics Sài Gòn',
    vehicleType: "Container 40'",
    brand: 'Volvo FH',
    axleCount: 6,
    axleConfig: '1+2+3',
    gvwMaxKg: 48000,
    payloadMaxKg: 32000,
    curbWeightKg: 14000,
    inspectExpire: '2026-09-01',
    registrySource: 'Cục Đăng kiểm VN (mock)'
  }
};
var DEFAULT_INIT = {
  cameras: CAMERAS,
  statuses: [{
    value: 'Pending',
    label: 'Chờ xử lý'
  }, {
    value: 'Confirmed',
    label: 'Đã xác nhận'
  }, {
    value: 'Dismissed',
    label: 'Đã bỏ qua'
  }],
  severities: [{
    value: 'ok',
    label: 'OK'
  }, {
    value: 'warn',
    label: 'Cảnh báo'
  }, {
    value: 'critical',
    label: 'Nghiêm trọng'
  }]
};
function cameraOf(id) {
  var _CAMERAS$find;
  return (_CAMERAS$find = CAMERAS.find(function (c) {
    return c.id === id;
  })) !== null && _CAMERAS$find !== void 0 ? _CAMERAS$find : CAMERAS[0];
}
function lookupRegistry(plate) {
  var key = String(plate || '').trim().toUpperCase().replace(/\s+/g, '');
  var found = Object.keys(REGISTRY).find(function (p) {
    return p.replace(/\s+/g, '').toUpperCase() === key;
  });
  return found ? _objectSpread({}, REGISTRY[found]) : null;
}
function fmtKg(n) {
  return "".concat(Number(n).toLocaleString('vi-VN'), " kg");
}
function evaluateViolations(event, registry) {
  var cam = cameraOf(event.cameraId);
  var limit = event.speedLimit || cam.speedLimit;
  var codes = [];
  var labels = [];
  if (Number(event.speedKmh) > limit) {
    codes.push('SPEED');
    labels.push("V\u01B0\u1EE3t t\u1ED1c \u0111\u1ED9: ".concat(event.speedKmh, " km/h > gi\u1EDBi h\u1EA1n ").concat(limit, " km/h (").concat(event.cameraLabel || cam.label, ")"));
  }
  var wim = event.wimKg == null ? null : Number(event.wimKg);
  if (registry && wim != null && wim > registry.gvwMaxKg) {
    codes.push('OVERLOAD_GVW');
    labels.push("Qu\xE1 t\u1EA3i GVW: c\xE2n \u0111\u1ED9ng ".concat(fmtKg(wim), " > \u0111\u0103ng ki\u1EC3m ").concat(fmtKg(registry.gvwMaxKg), " (").concat(registry.axleCount, " tr\u1EE5c)"));
  }
  if (registry && wim != null && wim - registry.curbWeightKg > registry.payloadMaxKg) {
    codes.push('OVERLOAD_PAYLOAD');
    labels.push("Qu\xE1 t\u1EA3i h\xE0ng: \u01B0\u1EDBc t\xEDnh ".concat((wim - registry.curbWeightKg).toLocaleString('vi-VN'), " kg > payload ").concat(fmtKg(registry.payloadMaxKg)));
  }
  if (!registry) {
    codes.push('NO_REGISTRY');
    labels.push('Không tra cứu được Cục Đăng kiểm — cần xác minh thủ công');
  }
  var severity = 'ok';
  if (codes.includes('OVERLOAD_GVW') || codes.includes('SPEED') && Number(event.speedKmh) - limit >= 20) {
    severity = 'critical';
  } else if (codes.length) {
    severity = 'warn';
  }
  return {
    codes: codes,
    labels: labels,
    severity: severity
  };
}
function seedId(n) {
  return "00000000-0000-4000-8000-00000000240".concat(n);
}
function buildSeedRows() {
  var now = new Date().toISOString();
  var specs = [{
    n: 1,
    cameraId: 'CAM-QL1-286',
    plate: '29C-123.45',
    speedKmh: 92,
    wimKg: 26800,
    capturedAt: '2026-08-06T08:12:40+07:00',
    confidence: 0.96
  }, {
    n: 2,
    cameraId: 'CAM-QL1-312',
    plate: '30H-456.78',
    speedKmh: 74,
    wimKg: 41200,
    capturedAt: '2026-08-06T08:18:05+07:00',
    confidence: 0.91
  }, {
    n: 3,
    cameraId: 'CAM-QL1-340',
    plate: '37A-111.22',
    speedKmh: 68,
    wimKg: 4200,
    capturedAt: '2026-08-06T08:22:11+07:00',
    confidence: 0.88
  }, {
    n: 4,
    cameraId: 'CAM-QL1-286',
    plate: '51F-999.00',
    speedKmh: 105,
    wimKg: 51000,
    capturedAt: '2026-08-06T08:31:44+07:00',
    confidence: 0.94
  }, {
    n: 5,
    cameraId: 'CAM-QL1-312',
    plate: '29C-888.00',
    speedKmh: 55,
    wimKg: 12000,
    capturedAt: '2026-08-06T08:40:02+07:00',
    confidence: 0.72
  }];
  return specs.map(function (s) {
    var cam = cameraOf(s.cameraId);
    return {
      id: seedId(s.n),
      code: "ANPR-240".concat(s.n),
      cameraId: cam.id,
      cameraLabel: cam.label,
      cameraKm: cam.km,
      speedLimit: cam.speedLimit,
      plate: s.plate,
      speedKmh: s.speedKmh,
      wimKg: s.wimKg,
      confidence: s.confidence,
      status: 'Pending',
      severity: 'ok',
      capturedAt: s.capturedAt,
      registryJson: '',
      violationsJson: '',
      note: '',
      incidentId: '',
      incidentCode: '',
      resolvedAt: null,
      isActive: true,
      createdAt: now,
      updatedAt: now
    };
  });
}
function loadRows() {
  try {
    ensureSeed();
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
function ensureSeed() {
  if (typeof localStorage === 'undefined') return;
  if (localStorage.getItem(SEEDED) === '1') return;
  var existing = localStorage.getItem(KEY);
  if (!existing) {
    saveRows(buildSeedRows());
  }
  localStorage.setItem(SEEDED, '1');
}
function genCode(rows) {
  var day = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  var prefix = "ANPR-".concat(day, "-");
  var max = 0;
  rows.forEach(function (r) {
    if (r.code.startsWith(prefix)) {
      var n = Number(r.code.slice(prefix.length));
      if (!Number.isNaN(n) && n > max) max = n;
    }
  });
  return "".concat(prefix).concat(String(max + 1).padStart(4, '0'));
}
function genIncidentCode(rows) {
  var day = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  var prefix = "VI-ANPR-".concat(day, "-");
  var max = 0;
  rows.forEach(function (r) {
    var _r$incidentCode;
    if ((_r$incidentCode = r.incidentCode) !== null && _r$incidentCode !== void 0 && _r$incidentCode.startsWith(prefix)) {
      var n = Number(r.incidentCode.slice(prefix.length));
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
    if (f.cameraId && r.cameraId !== f.cameraId) return false;
    if (f.status && r.status !== f.status) return false;
    if (!s) return true;
    var bag = [r.code, r.plate, r.cameraId, r.cameraLabel, r.note, r.incidentCode].join(' ').toLowerCase();
    return bag.includes(s);
  });
}
function parseRegistry(json) {
  if (!(json !== null && json !== void 0 && json.trim())) return null;
  try {
    return JSON.parse(json);
  } catch (_unused2) {
    return null;
  }
}
function parseViolations(json) {
  if (!(json !== null && json !== void 0 && json.trim())) return null;
  try {
    return JSON.parse(json);
  } catch (_unused3) {
    return null;
  }
}
// EXTERNAL MODULE: ./src/hooks/useCatalogUiSchema.ts
var useCatalogUiSchema = __webpack_require__(3457);
// EXTERNAL MODULE: ./src/services/catalogUiSchema/catalogUiSchemaService.ts
var catalogUiSchemaService = __webpack_require__(7676);
// EXTERNAL MODULE: ./src/services/api.ts
var api = __webpack_require__(8724);
;// ./src/services/itsAnpr/endpoint.ts



var BASE = '/ai-vision/anpr/events';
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
var itsAnprEndpoint = {
  getList: function () {
    var _getList = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(params) {
      var _params$page, _params$pageSize;
      var qs, res;
      return regenerator_default().wrap(function (_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            qs = new URLSearchParams();
            if (params !== null && params !== void 0 && params.search) qs.set('search', params.search);
            if (params !== null && params !== void 0 && params.cameraId) qs.set('cameraId', params.cameraId);
            if (params !== null && params !== void 0 && params.status) qs.set('status', params.status);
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
  simulate: function () {
    var _simulate = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee7() {
      var res;
      return regenerator_default().wrap(function (_context7) {
        while (1) switch (_context7.prev = _context7.next) {
          case 0:
            _context7.next = 1;
            return api/* apiClient */.u.post("".concat(BASE, "/simulate"), {});
          case 1:
            res = _context7.sent;
            return _context7.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context7.stop();
        }
      }, _callee7);
    }));
    function simulate() {
      return _simulate.apply(this, arguments);
    }
    return simulate;
  }(),
  lookup: function () {
    var _lookup = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee8(id) {
      var res;
      return regenerator_default().wrap(function (_context8) {
        while (1) switch (_context8.prev = _context8.next) {
          case 0:
            _context8.next = 1;
            return api/* apiClient */.u.post("".concat(BASE, "/").concat(id, "/lookup"), {});
          case 1:
            res = _context8.sent;
            return _context8.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context8.stop();
        }
      }, _callee8);
    }));
    function lookup(_x7) {
      return _lookup.apply(this, arguments);
    }
    return lookup;
  }(),
  confirm: function () {
    var _confirm = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee9(id, data) {
      var res;
      return regenerator_default().wrap(function (_context9) {
        while (1) switch (_context9.prev = _context9.next) {
          case 0:
            _context9.next = 1;
            return api/* apiClient */.u.post("".concat(BASE, "/").concat(id, "/confirm"), data !== null && data !== void 0 ? data : {});
          case 1:
            res = _context9.sent;
            return _context9.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context9.stop();
        }
      }, _callee9);
    }));
    function confirm(_x8, _x9) {
      return _confirm.apply(this, arguments);
    }
    return confirm;
  }(),
  dismiss: function () {
    var _dismiss = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee0(id, data) {
      var res;
      return regenerator_default().wrap(function (_context0) {
        while (1) switch (_context0.prev = _context0.next) {
          case 0:
            _context0.next = 1;
            return api/* apiClient */.u.post("".concat(BASE, "/").concat(id, "/dismiss"), data !== null && data !== void 0 ? data : {});
          case 1:
            res = _context0.sent;
            return _context0.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context0.stop();
        }
      }, _callee0);
    }));
    function dismiss(_x0, _x1) {
      return _dismiss.apply(this, arguments);
    }
    return dismiss;
  }()
};
;// ./src/services/itsAnpr/itsAnprService.ts




function itsAnprService_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function itsAnprService_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? itsAnprService_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : itsAnprService_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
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
    cameraId: params === null || params === void 0 ? void 0 : params.cameraId,
    status: params === null || params === void 0 ? void 0 : params.status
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
function createLocal(data) {
  var _data$cameraLabel, _data$cameraKm, _data$confidence, _data$note;
  var cam = cameraOf(data.cameraId);
  var rows = loadRows();
  var now = new Date().toISOString();
  var row = {
    id: crypto.randomUUID(),
    code: genCode(rows),
    cameraId: cam.id,
    cameraLabel: ((_data$cameraLabel = data.cameraLabel) === null || _data$cameraLabel === void 0 ? void 0 : _data$cameraLabel.trim()) || cam.label,
    cameraKm: ((_data$cameraKm = data.cameraKm) === null || _data$cameraKm === void 0 ? void 0 : _data$cameraKm.trim()) || cam.km,
    speedLimit: data.speedLimit && data.speedLimit > 0 ? data.speedLimit : cam.speedLimit,
    plate: data.plate.trim().toUpperCase(),
    speedKmh: Number(data.speedKmh) || 0,
    wimKg: data.wimKg == null ? null : Number(data.wimKg),
    confidence: Math.min(1, Math.max(0, Number((_data$confidence = data.confidence) !== null && _data$confidence !== void 0 ? _data$confidence : 0.9))),
    status: 'Pending',
    severity: 'ok',
    capturedAt: data.capturedAt || now,
    registryJson: '',
    violationsJson: '',
    note: ((_data$note = data.note) === null || _data$note === void 0 ? void 0 : _data$note.trim()) || '',
    incidentId: '',
    incidentCode: '',
    resolvedAt: null,
    isActive: true,
    createdAt: now,
    updatedAt: now
  };
  saveRows([row].concat((0,toConsumableArray/* default */.A)(rows)));
  return row;
}
var itsAnprService = {
  getList: function getList(params) {
    return withFallback(function () {
      return itsAnprEndpoint.getList(params);
    }, function () {
      return localList(params);
    });
  },
  getInitData: function getInitData() {
    return withFallback(function () {
      return itsAnprEndpoint.getInitData();
    }, function () {
      return DEFAULT_INIT;
    });
  },
  getById: function getById(id) {
    return withFallback(function () {
      return itsAnprEndpoint.getById(id);
    }, function () {
      var row = loadRows().find(function (r) {
        return r.id === id || r.code === id;
      });
      if (!row || !row.isActive) throw new Error("Kh\xF4ng t\xECm th\u1EA5y s\u1EF1 ki\u1EC7n ".concat(id));
      return row;
    });
  },
  create: function create(data) {
    return withFallback(function () {
      return itsAnprEndpoint.create(data);
    }, function () {
      var _data$cameraId, _data$plate;
      if (!((_data$cameraId = data.cameraId) !== null && _data$cameraId !== void 0 && _data$cameraId.trim())) throw new Error('Thiếu cameraId.');
      if (!((_data$plate = data.plate) !== null && _data$plate !== void 0 && _data$plate.trim())) throw new Error('Thiếu biển số.');
      return createLocal(data);
    });
  },
  update: function update(id, data) {
    return withFallback(function () {
      return itsAnprEndpoint.update(id, data);
    }, function () {
      var _data$cameraLabel2, _data$cameraKm2, _data$note$trim, _data$note2;
      var rows = loadRows();
      var idx = rows.findIndex(function (r) {
        return r.id === id || r.code === id;
      });
      if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y s\u1EF1 ki\u1EC7n ".concat(id));
      if (rows[idx].status !== 'Pending') {
        throw new Error('Chỉ được sửa sự kiện ở trạng thái Pending.');
      }
      var cam = cameraOf(data.cameraId);
      var next = itsAnprService_objectSpread(itsAnprService_objectSpread({}, rows[idx]), {}, {
        cameraId: cam.id,
        cameraLabel: ((_data$cameraLabel2 = data.cameraLabel) === null || _data$cameraLabel2 === void 0 ? void 0 : _data$cameraLabel2.trim()) || cam.label,
        cameraKm: ((_data$cameraKm2 = data.cameraKm) === null || _data$cameraKm2 === void 0 ? void 0 : _data$cameraKm2.trim()) || cam.km,
        speedLimit: data.speedLimit && data.speedLimit > 0 ? data.speedLimit : cam.speedLimit,
        plate: data.plate.trim().toUpperCase(),
        speedKmh: Number(data.speedKmh) || 0,
        wimKg: data.wimKg == null ? null : Number(data.wimKg),
        confidence: data.confidence != null ? Math.min(1, Math.max(0, Number(data.confidence))) : rows[idx].confidence,
        capturedAt: data.capturedAt || rows[idx].capturedAt,
        note: (_data$note$trim = (_data$note2 = data.note) === null || _data$note2 === void 0 ? void 0 : _data$note2.trim()) !== null && _data$note$trim !== void 0 ? _data$note$trim : rows[idx].note,
        registryJson: '',
        violationsJson: '',
        severity: 'ok',
        updatedAt: new Date().toISOString()
      });
      var copy = (0,toConsumableArray/* default */.A)(rows);
      copy[idx] = next;
      saveRows(copy);
      return next;
    });
  },
  delete: function _delete(id) {
    return withFallback(function () {
      return itsAnprEndpoint.delete(id);
    }, function () {
      var rows = loadRows();
      var idx = rows.findIndex(function (r) {
        return r.id === id || r.code === id;
      });
      if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y s\u1EF1 ki\u1EC7n ".concat(id));
      var copy = (0,toConsumableArray/* default */.A)(rows);
      copy[idx] = itsAnprService_objectSpread(itsAnprService_objectSpread({}, copy[idx]), {}, {
        isActive: false,
        updatedAt: new Date().toISOString()
      });
      saveRows(copy);
    });
  },
  simulate: function simulate() {
    return withFallback(function () {
      return itsAnprEndpoint.simulate();
    }, function () {
      var cam = CAMERAS[Math.floor(Math.random() * CAMERAS.length)];
      var registryPlates = ['29C-123.45', '30H-456.78', '37A-111.22', '51F-999.00', '29C-888.00'];
      var plate = registryPlates[Math.floor(Math.random() * registryPlates.length)];
      return createLocal({
        cameraId: cam.id,
        plate: plate,
        speedKmh: cam.speedLimit + Math.floor(Math.random() * 50) - 15,
        wimKg: 5000 + Math.floor(Math.random() * 50000),
        confidence: 0.7 + Math.random() * 0.28
      });
    });
  },
  lookup: function lookup(id) {
    return withFallback(function () {
      return itsAnprEndpoint.lookup(id);
    }, function () {
      var rows = loadRows();
      var idx = rows.findIndex(function (r) {
        return r.id === id || r.code === id;
      });
      if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y s\u1EF1 ki\u1EC7n ".concat(id));
      var row = rows[idx];
      var registry = lookupRegistry(row.plate);
      var violations = evaluateViolations(row, registry);
      var next = itsAnprService_objectSpread(itsAnprService_objectSpread({}, row), {}, {
        registryJson: registry ? JSON.stringify(registry) : '',
        violationsJson: JSON.stringify(violations),
        severity: violations.severity,
        updatedAt: new Date().toISOString()
      });
      var copy = (0,toConsumableArray/* default */.A)(rows);
      copy[idx] = next;
      saveRows(copy);
      return {
        event: next,
        registry: registry,
        violations: violations
      };
    });
  },
  confirm: function confirm(id, data) {
    return withFallback(function () {
      return itsAnprEndpoint.confirm(id, data);
    }, function () {
      var _data$note3;
      var rows = loadRows();
      var idx = rows.findIndex(function (r) {
        return r.id === id || r.code === id;
      });
      if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y s\u1EF1 ki\u1EC7n ".concat(id));
      if (rows[idx].status !== 'Pending') throw new Error('Chỉ Confirm được sự kiện Pending.');
      var incidentCode = genIncidentCode(rows);
      var note = data === null || data === void 0 || (_data$note3 = data.note) === null || _data$note3 === void 0 ? void 0 : _data$note3.trim();
      var now = new Date().toISOString();
      var next = itsAnprService_objectSpread(itsAnprService_objectSpread({}, rows[idx]), {}, {
        status: 'Confirmed',
        incidentCode: incidentCode,
        incidentId: incidentCode,
        resolvedAt: now,
        updatedAt: now,
        note: note ? rows[idx].note ? "".concat(rows[idx].note, " \xB7 Confirm: ").concat(note) : note : rows[idx].note
      });
      var copy = (0,toConsumableArray/* default */.A)(rows);
      copy[idx] = next;
      saveRows(copy);
      return next;
    });
  },
  dismiss: function dismiss(id, data) {
    return withFallback(function () {
      return itsAnprEndpoint.dismiss(id, data);
    }, function () {
      var _data$note4;
      var rows = loadRows();
      var idx = rows.findIndex(function (r) {
        return r.id === id || r.code === id;
      });
      if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y s\u1EF1 ki\u1EC7n ".concat(id));
      if (rows[idx].status !== 'Pending') throw new Error('Chỉ Dismiss được sự kiện Pending.');
      var note = data === null || data === void 0 || (_data$note4 = data.note) === null || _data$note4 === void 0 ? void 0 : _data$note4.trim();
      var now = new Date().toISOString();
      var next = itsAnprService_objectSpread(itsAnprService_objectSpread({}, rows[idx]), {}, {
        status: 'Dismissed',
        resolvedAt: now,
        updatedAt: now,
        note: note ? rows[idx].note ? "".concat(rows[idx].note, " \xB7 Dismiss: ").concat(note) : note : rows[idx].note
      });
      var copy = (0,toConsumableArray/* default */.A)(rows);
      copy[idx] = next;
      saveRows(copy);
      return next;
    });
  }
};
// EXTERNAL MODULE: ./src/utils/bootstrapCatalogUiSchema.ts + 1 modules
var bootstrapCatalogUiSchema = __webpack_require__(8772);
// EXTERNAL MODULE: ./src/dev/isPermissionsLocalMode.ts
var isPermissionsLocalMode = __webpack_require__(8495);
;// ./src/services/itsAnpr/permissions.ts

var ITS_ANPR_PERMS = {
  read: 'rmms-ai-vision:anpr-events:read',
  create: 'rmms-ai-vision:anpr-events:write',
  update: 'rmms-ai-vision:anpr-events:write',
  delete: 'rmms-ai-vision:anpr-events:write',
  confirm: 'rmms-ai-vision:anpr-events:confirm',
  dismiss: 'rmms-ai-vision:anpr-events:write',
  simulate: 'rmms-ai-vision:anpr-events:simulate',
  lookup: 'rmms-ai-vision:anpr-events:read'
};
function hasItsAnprPermission(code) {
  if ((0,isPermissionsLocalMode/* isPermissionsLocalModeActive */.z)()) return true;
  var bag = window.__LINM_PERMS__;
  if (!bag) return true;
  return bag[code] === true;
}
function itsAnprPermissions() {
  return {
    canRead: hasItsAnprPermission(ITS_ANPR_PERMS.read),
    canCreate: hasItsAnprPermission(ITS_ANPR_PERMS.create),
    canUpdate: hasItsAnprPermission(ITS_ANPR_PERMS.update),
    canDelete: hasItsAnprPermission(ITS_ANPR_PERMS.delete),
    canConfirm: hasItsAnprPermission(ITS_ANPR_PERMS.confirm),
    canDismiss: hasItsAnprPermission(ITS_ANPR_PERMS.dismiss),
    canSimulate: hasItsAnprPermission(ITS_ANPR_PERMS.simulate),
    canLookup: hasItsAnprPermission(ITS_ANPR_PERMS.lookup)
  };
}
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./src/pages/ItsAnprOverloadListPage/ItsAnprFormSlideout.module.css
var ItsAnprFormSlideout_module = __webpack_require__(1054);
;// ./src/pages/ItsAnprOverloadListPage/ItsAnprFormSlideout.module.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(ItsAnprFormSlideout_module/* default */.A, options);




       /* harmony default export */ const ItsAnprOverloadListPage_ItsAnprFormSlideout_module = (ItsAnprFormSlideout_module/* default */.A && ItsAnprFormSlideout_module/* default */.A.locals ? ItsAnprFormSlideout_module/* default */.A.locals : undefined);

// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(4848);
;// ./src/pages/ItsAnprOverloadListPage/ItsAnprFormSlideout.tsx





function ItsAnprFormSlideout_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function ItsAnprFormSlideout_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ItsAnprFormSlideout_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ItsAnprFormSlideout_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;








var EMPTY = {
  code: '(tự sinh)',
  cameraId: '',
  plate: '',
  speedKmh: '80',
  wimKg: '',
  confidence: '0.9',
  capturedAt: '',
  note: '',
  status: 'Pending'
};
var MODE_TITLE = {
  create: 'Tạo sự kiện ANPR',
  edit: 'Sửa sự kiện ANPR',
  view: 'Xem sự kiện ANPR',
  copy: 'Sao chép sự kiện ANPR'
};
function toLocalInput(iso) {
  if (!iso) return '';
  var d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  var pad = function pad(n) {
    return String(n).padStart(2, '0');
  };
  return "".concat(d.getFullYear(), "-").concat(pad(d.getMonth() + 1), "-").concat(pad(d.getDate()), "T").concat(pad(d.getHours()), ":").concat(pad(d.getMinutes()));
}
function fromDto(dto, asCopy) {
  var _dto$speedKmh, _dto$confidence, _dto$note;
  return {
    code: asCopy ? '(tự sinh)' : dto.code,
    cameraId: dto.cameraId,
    plate: dto.plate,
    speedKmh: String((_dto$speedKmh = dto.speedKmh) !== null && _dto$speedKmh !== void 0 ? _dto$speedKmh : ''),
    wimKg: dto.wimKg == null ? '' : String(dto.wimKg),
    confidence: String((_dto$confidence = dto.confidence) !== null && _dto$confidence !== void 0 ? _dto$confidence : 0.9),
    capturedAt: toLocalInput(dto.capturedAt),
    note: asCopy ? '' : (_dto$note = dto.note) !== null && _dto$note !== void 0 ? _dto$note : '',
    status: asCopy ? 'Pending' : dto.status
  };
}
var ItsAnprFormSlideout = function ItsAnprFormSlideout(_ref) {
  var open = _ref.open,
    mode = _ref.mode,
    editing = _ref.editing,
    cameras = _ref.cameras,
    onClose = _ref.onClose,
    onSaved = _ref.onSaved,
    onModeChange = _ref.onModeChange;
  var dispatch = (0,react_redux/* useDispatch */.wA)();
  var perms = itsAnprPermissions();
  var readOnly = mode === 'view';
  var _useState = (0,external_react_.useState)(ItsAnprFormSlideout_objectSpread({}, EMPTY)),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    form = _useState2[0],
    setForm = _useState2[1];
  var _useState3 = (0,external_react_.useState)(null),
    _useState4 = (0,slicedToArray/* default */.A)(_useState3, 2),
    currentId = _useState4[0],
    setCurrentId = _useState4[1];
  var _useState5 = (0,external_react_.useState)(false),
    _useState6 = (0,slicedToArray/* default */.A)(_useState5, 2),
    showBanner = _useState6[0],
    setShowBanner = _useState6[1];
  var _useState7 = (0,external_react_.useState)(false),
    _useState8 = (0,slicedToArray/* default */.A)(_useState7, 2),
    loading = _useState8[0],
    setLoading = _useState8[1];
  var _useState9 = (0,external_react_.useState)(false),
    _useState0 = (0,slicedToArray/* default */.A)(_useState9, 2),
    saving = _useState0[0],
    setSaving = _useState0[1];
  var _useState1 = (0,external_react_.useState)(false),
    _useState10 = (0,slicedToArray/* default */.A)(_useState1, 2),
    dirty = _useState10[0],
    setDirty = _useState10[1];
  var _useLeaveConfirm = (0,dist/* useLeaveConfirm */.b5S)({
      isDirty: dirty && !readOnly
    }),
    guardedNavigate = _useLeaveConfirm.guardedNavigate,
    leaveConfirmModalProps = _useLeaveConfirm.leaveConfirmModalProps;
  var cameraOptions = (0,external_react_.useMemo)(function () {
    return [{
      value: '',
      label: 'Chọn camera…'
    }].concat((0,toConsumableArray/* default */.A)(cameras.map(function (c) {
      return {
        value: c.id,
        label: c.label
      };
    })));
  }, [cameras]);
  (0,external_react_.useEffect)(function () {
    if (!open) return;
    var cancelled = false;
    var boot = /*#__PURE__*/function () {
      var _ref2 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
        var _cameras$0$id, _cameras$, dto, _t;
        return regenerator_default().wrap(function (_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              setLoading(true);
              setShowBanner(false);
              setDirty(false);
              _context.prev = 1;
              if (!(mode === 'create')) {
                _context.next = 2;
                break;
              }
              setCurrentId(null);
              setForm(ItsAnprFormSlideout_objectSpread(ItsAnprFormSlideout_objectSpread({}, EMPTY), {}, {
                cameraId: (_cameras$0$id = (_cameras$ = cameras[0]) === null || _cameras$ === void 0 ? void 0 : _cameras$.id) !== null && _cameras$0$id !== void 0 ? _cameras$0$id : '',
                capturedAt: toLocalInput(new Date().toISOString())
              }));
              return _context.abrupt("return");
            case 2:
              if (editing) {
                _context.next = 3;
                break;
              }
              return _context.abrupt("return");
            case 3:
              if (!(mode === 'copy')) {
                _context.next = 4;
                break;
              }
              _t = editing;
              _context.next = 6;
              break;
            case 4:
              _context.next = 5;
              return itsAnprService.getById(editing.id).catch(function () {
                return editing;
              });
            case 5:
              _t = _context.sent;
            case 6:
              dto = _t;
              if (!cancelled) {
                _context.next = 7;
                break;
              }
              return _context.abrupt("return");
            case 7:
              setCurrentId(mode === 'copy' ? null : dto.id);
              setForm(fromDto(dto, mode === 'copy'));
            case 8:
              _context.prev = 8;
              if (!cancelled) setLoading(false);
              return _context.finish(8);
            case 9:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [[1,, 8, 9]]);
      }));
      return function boot() {
        return _ref2.apply(this, arguments);
      };
    }();
    void boot();
    return function () {
      cancelled = true;
    };
  }, [open, mode, editing, cameras]);
  var updateField = function updateField(key, value) {
    setForm(function (prev) {
      return ItsAnprFormSlideout_objectSpread(ItsAnprFormSlideout_objectSpread({}, prev), {}, (0,defineProperty/* default */.A)({}, key, value));
    });
    setDirty(true);
  };
  var buildPayload = function buildPayload() {
    var cam = cameraOf(form.cameraId);
    var captured = form.capturedAt ? new Date(form.capturedAt).toISOString() : new Date().toISOString();
    return {
      cameraId: form.cameraId,
      cameraLabel: cam.label,
      cameraKm: cam.km,
      speedLimit: cam.speedLimit,
      plate: form.plate.trim(),
      speedKmh: Number(form.speedKmh) || 0,
      wimKg: form.wimKg.trim() === '' ? null : Number(form.wimKg),
      confidence: Number(form.confidence) || 0.9,
      capturedAt: captured,
      note: form.note.trim() || undefined
    };
  };
  var validate = function validate() {
    var ok = Boolean(form.cameraId) && Boolean(form.plate.trim()) && Number(form.speedKmh) >= 0;
    setShowBanner(!ok);
    return ok;
  };
  var handleSave = /*#__PURE__*/function () {
    var _ref3 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2() {
      var payload, saved, _t2;
      return regenerator_default().wrap(function (_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            if (!readOnly) {
              _context2.next = 1;
              break;
            }
            return _context2.abrupt("return");
          case 1:
            if (validate()) {
              _context2.next = 2;
              break;
            }
            return _context2.abrupt("return");
          case 2:
            setSaving(true);
            _context2.prev = 3;
            payload = buildPayload();
            if (!(currentId && mode === 'edit')) {
              _context2.next = 5;
              break;
            }
            _context2.next = 4;
            return itsAnprService.update(currentId, payload);
          case 4:
            saved = _context2.sent;
            _context2.next = 7;
            break;
          case 5:
            _context2.next = 6;
            return itsAnprService.create(payload);
          case 6:
            saved = _context2.sent;
          case 7:
            setDirty(false);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: "\u0110\xE3 l\u01B0u ".concat(saved.code, "."),
              type: 'success'
            });
            onSaved(saved);
            _context2.next = 9;
            break;
          case 8:
            _context2.prev = 8;
            _t2 = _context2["catch"](3);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t2 instanceof Error ? _t2.message : 'Lưu thất bại.',
              type: 'error'
            });
          case 9:
            _context2.prev = 9;
            setSaving(false);
            return _context2.finish(9);
          case 10:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[3, 8, 9, 10]]);
    }));
    return function handleSave() {
      return _ref3.apply(this, arguments);
    };
  }();
  var requestClose = function requestClose() {
    guardedNavigate(function () {
      return onClose();
    });
  };
  var footer = /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: ItsAnprOverloadListPage_ItsAnprFormSlideout_module.footer,
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
      type: "button",
      variant: "secondary",
      title: readOnly ? 'Đóng' : 'Hủy',
      onClick: requestClose,
      children: readOnly ? 'Đóng' : 'Hủy'
    }), mode === 'view' && perms.canUpdate && form.status === 'Pending' ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
      type: "button",
      variant: "secondary",
      onClick: function onClick() {
        return onModeChange('edit');
      },
      children: "S\u1EEDa"
    }) : null, !readOnly && (mode === 'create' || mode === 'copy' ? perms.canCreate : perms.canUpdate) ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
      type: "button",
      variant: "primary",
      title: "L\u01B0u",
      loading: saving,
      onClick: function onClick() {
        return void handleSave();
      },
      children: "L\u01B0u"
    }) : null]
  });
  (0,useShellPageTitle/* useShellPageTitle */.D)(MODE_TITLE[mode]);
  return /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Slideout */.SZS, {
      isOpen: open,
      onClose: requestClose,
      title: MODE_TITLE[mode],
      width: 480,
      customFooter: footer,
      "data-testid": "rmms-its-anpr-form-slideout",
      children: loading ? /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
        className: ItsAnprOverloadListPage_ItsAnprFormSlideout_module.readonly,
        children: "\u0110ang t\u1EA3i\u2026"
      }) : /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: ItsAnprOverloadListPage_ItsAnprFormSlideout_module.formBody,
        children: [showBanner ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: ItsAnprOverloadListPage_ItsAnprFormSlideout_module.banner,
          children: "Vui l\xF2ng \u0111i\u1EC1n \u0111\u1EE7 c\xE1c tr\u01B0\u1EDDng b\u1EAFt bu\u1ED9c."
        }) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
          label: "M\xE3 s\u1EF1 ki\u1EC7n",
          value: form.code,
          readOnly: true,
          fullWidth: true
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
          label: "Camera *",
          value: form.cameraId,
          options: cameraOptions,
          disabled: readOnly,
          onChange: function onChange(e) {
            return updateField('cameraId', e.target.value);
          }
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
          label: "Bi\u1EC3n s\u1ED1 *",
          value: form.plate,
          onChange: function onChange(e) {
            return updateField('plate', e.target.value);
          },
          readOnly: readOnly,
          fullWidth: true
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: ItsAnprOverloadListPage_ItsAnprFormSlideout_module.row2,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
            label: "T\u1ED1c \u0111\u1ED9 (km/h) *",
            value: form.speedKmh,
            onChange: function onChange(e) {
              return updateField('speedKmh', e.target.value);
            },
            readOnly: readOnly,
            fullWidth: true
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
            label: "T\u1EA3i tr\u1ECDng (kg)",
            value: form.wimKg,
            onChange: function onChange(e) {
              return updateField('wimKg', e.target.value);
            },
            readOnly: readOnly,
            fullWidth: true
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: ItsAnprOverloadListPage_ItsAnprFormSlideout_module.row2,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
            label: "\u0110\u1ED9 tin c\u1EADy",
            value: form.confidence,
            onChange: function onChange(e) {
              return updateField('confidence', e.target.value);
            },
            readOnly: readOnly,
            fullWidth: true
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
            label: "Th\u1EDDi \u0111i\u1EC3m",
            type: "datetime-local",
            value: form.capturedAt,
            onChange: function onChange(e) {
              return updateField('capturedAt', e.target.value);
            },
            readOnly: readOnly,
            fullWidth: true
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
          label: "Ghi ch\xFA",
          value: form.note,
          onChange: function onChange(e) {
            return updateField('note', e.target.value);
          },
          readOnly: readOnly,
          fullWidth: true
        }), mode !== 'create' && mode !== 'copy' ? /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          className: ItsAnprOverloadListPage_ItsAnprFormSlideout_module.readonly,
          children: ["Tr\u1EA1ng th\xE1i: ", form.status]
        }) : null]
      })
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LeaveConfirmModal */.N24, ItsAnprFormSlideout_objectSpread({}, leaveConfirmModalProps))]
  });
};
/* harmony default export */ const ItsAnprOverloadListPage_ItsAnprFormSlideout = (ItsAnprFormSlideout);
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./src/pages/ItsAnprOverloadListPage/ItsAnprOverloadListPage.module.css
var ItsAnprOverloadListPage_module = __webpack_require__(5722);
;// ./src/pages/ItsAnprOverloadListPage/ItsAnprOverloadListPage.module.css

      
      
      
      
      
      
      
      
      

var ItsAnprOverloadListPage_module_options = {};

ItsAnprOverloadListPage_module_options.styleTagTransform = (styleTagTransform_default());
ItsAnprOverloadListPage_module_options.setAttributes = (setAttributesWithoutAttributes_default());
ItsAnprOverloadListPage_module_options.insert = insertBySelector_default().bind(null, "head");
ItsAnprOverloadListPage_module_options.domAPI = (styleDomAPI_default());
ItsAnprOverloadListPage_module_options.insertStyleElement = (insertStyleElement_default());

var ItsAnprOverloadListPage_module_update = injectStylesIntoStyleTag_default()(ItsAnprOverloadListPage_module/* default */.A, ItsAnprOverloadListPage_module_options);




       /* harmony default export */ const ItsAnprOverloadListPage_ItsAnprOverloadListPage_module = (ItsAnprOverloadListPage_module/* default */.A && ItsAnprOverloadListPage_module/* default */.A.locals ? ItsAnprOverloadListPage_module/* default */.A.locals : undefined);

// EXTERNAL MODULE: ./src/pages/buildRmmsGenericToolbar.tsx
var buildRmmsGenericToolbar = __webpack_require__(5503);
;// ./src/pages/ItsAnprOverloadListPage/ItsAnprOverloadListPage.tsx




function ItsAnprOverloadListPage_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function ItsAnprOverloadListPage_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ItsAnprOverloadListPage_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ItsAnprOverloadListPage_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;













var TEST_ID = 'rmms-its-anpr-overload-list';
var PAGE_ID = 'its-anpr-overload';
var CATALOG_KIND = 'its-anpr-overload';
var DEFAULT_PAGE_SIZE = 50;
function statusLabel(status) {
  if (status === 'Pending') return 'Chờ xử lý';
  if (status === 'Confirmed') return 'Đã xác nhận';
  if (status === 'Dismissed') return 'Đã bỏ qua';
  return status || '—';
}
function severityClass(sev) {
  if (sev === 'critical') return ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.sevCritical;
  if (sev === 'warn') return ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.sevWarn;
  return ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.sevOk;
}
function severityLabel(sev) {
  if (sev === 'critical') return 'Nghiêm trọng';
  if (sev === 'warn') return 'Cảnh báo';
  if (sev === 'ok') return 'OK';
  return sev || '—';
}
var ItsAnprOverloadListPage = function ItsAnprOverloadListPage() {
  var dispatch = (0,react_redux/* useDispatch */.wA)();
  var catalogHistory = (0,dist/* useCatalogHistoryModal */.Sfw)();
  var perms = itsAnprPermissions();
  var _useCatalogUiSchema = (0,useCatalogUiSchema/* useCatalogUiSchema */.k)(CATALOG_KIND),
    schema = _useCatalogUiSchema.schema,
    reloadSchema = _useCatalogUiSchema.reload;
  var _useState = (0,external_react_.useState)(''),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    searchDraft = _useState2[0],
    setSearchDraft = _useState2[1];
  var _useState3 = (0,external_react_.useState)(''),
    _useState4 = (0,slicedToArray/* default */.A)(_useState3, 2),
    cameraDraft = _useState4[0],
    setCameraDraft = _useState4[1];
  var _useState5 = (0,external_react_.useState)(''),
    _useState6 = (0,slicedToArray/* default */.A)(_useState5, 2),
    statusDraft = _useState6[0],
    setStatusDraft = _useState6[1];
  var _useState7 = (0,external_react_.useState)(''),
    _useState8 = (0,slicedToArray/* default */.A)(_useState7, 2),
    search = _useState8[0],
    setSearch = _useState8[1];
  var _useState9 = (0,external_react_.useState)(''),
    _useState0 = (0,slicedToArray/* default */.A)(_useState9, 2),
    cameraId = _useState0[0],
    setCameraId = _useState0[1];
  var _useState1 = (0,external_react_.useState)(''),
    _useState10 = (0,slicedToArray/* default */.A)(_useState1, 2),
    status = _useState10[0],
    setStatus = _useState10[1];
  var _useState11 = (0,external_react_.useState)(1),
    _useState12 = (0,slicedToArray/* default */.A)(_useState11, 2),
    page = _useState12[0],
    setPage = _useState12[1];
  var _useState13 = (0,external_react_.useState)(DEFAULT_PAGE_SIZE),
    _useState14 = (0,slicedToArray/* default */.A)(_useState13, 2),
    pageSize = _useState14[0],
    setPageSize = _useState14[1];
  var _useState15 = (0,external_react_.useState)([]),
    _useState16 = (0,slicedToArray/* default */.A)(_useState15, 2),
    items = _useState16[0],
    setItems = _useState16[1];
  var _useState17 = (0,external_react_.useState)(0),
    _useState18 = (0,slicedToArray/* default */.A)(_useState17, 2),
    totalCount = _useState18[0],
    setTotalCount = _useState18[1];
  var _useState19 = (0,external_react_.useState)({
      total: 0,
      pending: 0,
      critical: 0,
      confirmed: 0
    }),
    _useState20 = (0,slicedToArray/* default */.A)(_useState19, 2),
    kpi = _useState20[0],
    setKpi = _useState20[1];
  var _useState21 = (0,external_react_.useState)([]),
    _useState22 = (0,slicedToArray/* default */.A)(_useState21, 2),
    cameras = _useState22[0],
    setCameras = _useState22[1];
  var _useState23 = (0,external_react_.useState)([]),
    _useState24 = (0,slicedToArray/* default */.A)(_useState23, 2),
    initStatuses = _useState24[0],
    setInitStatuses = _useState24[1];
  var _useState25 = (0,external_react_.useState)(null),
    _useState26 = (0,slicedToArray/* default */.A)(_useState25, 2),
    rowMenu = _useState26[0],
    setRowMenu = _useState26[1];
  var _useState27 = (0,external_react_.useState)(false),
    _useState28 = (0,slicedToArray/* default */.A)(_useState27, 2),
    configOpen = _useState28[0],
    setConfigOpen = _useState28[1];
  var _useState29 = (0,external_react_.useState)(false),
    _useState30 = (0,slicedToArray/* default */.A)(_useState29, 2),
    formOpen = _useState30[0],
    setFormOpen = _useState30[1];
  var _useState31 = (0,external_react_.useState)('view'),
    _useState32 = (0,slicedToArray/* default */.A)(_useState31, 2),
    formMode = _useState32[0],
    setFormMode = _useState32[1];
  var _useState33 = (0,external_react_.useState)(null),
    _useState34 = (0,slicedToArray/* default */.A)(_useState33, 2),
    editing = _useState34[0],
    setEditing = _useState34[1];
  var _useState35 = (0,external_react_.useState)(null),
    _useState36 = (0,slicedToArray/* default */.A)(_useState35, 2),
    deleteTarget = _useState36[0],
    setDeleteTarget = _useState36[1];
  var _useState37 = (0,external_react_.useState)(null),
    _useState38 = (0,slicedToArray/* default */.A)(_useState37, 2),
    confirmTarget = _useState38[0],
    setConfirmTarget = _useState38[1];
  var _useState39 = (0,external_react_.useState)(''),
    _useState40 = (0,slicedToArray/* default */.A)(_useState39, 2),
    confirmNote = _useState40[0],
    setConfirmNote = _useState40[1];
  var _useState41 = (0,external_react_.useState)(false),
    _useState42 = (0,slicedToArray/* default */.A)(_useState41, 2),
    confirmBusy = _useState42[0],
    setConfirmBusy = _useState42[1];
  var _useState43 = (0,external_react_.useState)(null),
    _useState44 = (0,slicedToArray/* default */.A)(_useState43, 2),
    dismissTarget = _useState44[0],
    setDismissTarget = _useState44[1];
  var _useState45 = (0,external_react_.useState)(''),
    _useState46 = (0,slicedToArray/* default */.A)(_useState45, 2),
    dismissNote = _useState46[0],
    setDismissNote = _useState46[1];
  var _useState47 = (0,external_react_.useState)(false),
    _useState48 = (0,slicedToArray/* default */.A)(_useState47, 2),
    dismissBusy = _useState48[0],
    setDismissBusy = _useState48[1];
  var _useState49 = (0,external_react_.useState)(false),
    _useState50 = (0,slicedToArray/* default */.A)(_useState49, 2),
    lookupBusy = _useState50[0],
    setLookupBusy = _useState50[1];
  var _useState51 = (0,external_react_.useState)(false),
    _useState52 = (0,slicedToArray/* default */.A)(_useState51, 2),
    simBusy = _useState52[0],
    setSimBusy = _useState52[1];
  var _useState53 = (0,external_react_.useState)(null),
    _useState54 = (0,slicedToArray/* default */.A)(_useState53, 2),
    detailRegistry = _useState54[0],
    setDetailRegistry = _useState54[1];
  var _useState55 = (0,external_react_.useState)(null),
    _useState56 = (0,slicedToArray/* default */.A)(_useState55, 2),
    detailViolations = _useState56[0],
    setDetailViolations = _useState56[1];
  var _useServerPagedListLo = (0,dist/* useServerPagedListLoading */._W4)(),
    showTableLoading = _useServerPagedListLo.showTableLoading,
    pageLoading = _useServerPagedListLo.pageLoading,
    pulseSearch = _useServerPagedListLo.pulseSearch,
    setLoadingMode = _useServerPagedListLo.setLoadingMode,
    beginFetch = _useServerPagedListLo.beginFetch,
    endFetch = _useServerPagedListLo.endFetch;
  (0,external_react_.useEffect)(function () {
    void itsAnprService.getInitData().then(function (d) {
      var _d$cameras, _d$statuses;
      setCameras((_d$cameras = d.cameras) !== null && _d$cameras !== void 0 ? _d$cameras : []);
      setInitStatuses((_d$statuses = d.statuses) !== null && _d$statuses !== void 0 ? _d$statuses : []);
    });
  }, []);
  var refreshKpi = (0,external_react_.useCallback)(/*#__PURE__*/(0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
    var res, all, _t;
    return regenerator_default().wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 1;
          return itsAnprService.getList({
            page: 1,
            pageSize: 500
          });
        case 1:
          res = _context.sent;
          all = res.items;
          setKpi({
            total: res.totalCount,
            pending: all.filter(function (x) {
              return x.status === 'Pending';
            }).length,
            critical: all.filter(function (x) {
              return x.severity === 'critical';
            }).length,
            confirmed: all.filter(function (x) {
              return x.status === 'Confirmed';
            }).length
          });
          _context.next = 3;
          break;
        case 2:
          _context.prev = 2;
          _t = _context["catch"](0);
        case 3:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[0, 2]]);
  })), []);
  var load = (0,external_react_.useCallback)(function () {
    beginFetch();
    itsAnprService.getList({
      search: search.trim() || undefined,
      cameraId: cameraId || undefined,
      status: status || undefined,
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
  }, [search, cameraId, status, page, pageSize, beginFetch, endFetch]);
  (0,external_react_.useEffect)(function () {
    var cancelled = false;
    var t = window.setTimeout(function () {
      if (!cancelled) {
        load();
        void refreshKpi();
      }
    }, 0);
    return function () {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [load, refreshKpi]);
  var listSelection = (0,dist/* useErpListSelection */.tk)({
    rows: items,
    totalCount: totalCount,
    page: page,
    pageSize: pageSize,
    getRowId: function getRowId(r) {
      return r.id;
    }
  });
  var activeRow = listSelection.activeRow,
    selectActiveRow = listSelection.selectActiveRow;
  (0,external_react_.useEffect)(function () {
    if (!activeRow) {
      setDetailRegistry(null);
      setDetailViolations(null);
      return;
    }
    setDetailRegistry(parseRegistry(activeRow.registryJson));
    setDetailViolations(parseViolations(activeRow.violationsJson));
  }, [activeRow]);
  var applyFilters = (0,external_react_.useCallback)(function () {
    pulseSearch(function () {
      setSearch(searchDraft.trim());
      setCameraId(cameraDraft);
      setStatus(statusDraft);
      setPage(1);
    });
  }, [pulseSearch, searchDraft, cameraDraft, statusDraft]);
  var reloadAll = (0,external_react_.useCallback)(function () {
    setLoadingMode('filter');
    load();
    void refreshKpi();
  }, [load, setLoadingMode, refreshKpi]);
  var openForm = (0,external_react_.useCallback)(function (mode, row) {
    setFormMode(mode);
    setEditing(row !== null && row !== void 0 ? row : null);
    setFormOpen(true);
  }, []);
  var handleSimulate = /*#__PURE__*/function () {
    var _ref2 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2() {
      var created, _t2;
      return regenerator_default().wrap(function (_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            setSimBusy(true);
            _context2.prev = 1;
            _context2.next = 2;
            return itsAnprService.simulate();
          case 2:
            created = _context2.sent;
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: "\u0110\xE3 m\xF4 ph\u1ECFng b\u1EAFt m\u1EDBi ".concat(created.code, " \xB7 ").concat(created.plate, "."),
              type: 'success'
            });
            reloadAll();
            selectActiveRow(created);
            _context2.next = 4;
            break;
          case 3:
            _context2.prev = 3;
            _t2 = _context2["catch"](1);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t2 instanceof Error ? _t2.message : 'Mô phỏng thất bại.',
              type: 'error'
            });
          case 4:
            _context2.prev = 4;
            setSimBusy(false);
            return _context2.finish(4);
          case 5:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[1, 3, 4, 5]]);
    }));
    return function handleSimulate() {
      return _ref2.apply(this, arguments);
    };
  }();
  var handleLookup = /*#__PURE__*/function () {
    var _ref3 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3(row) {
      var target, result, _t3;
      return regenerator_default().wrap(function (_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            target = row !== null && row !== void 0 ? row : activeRow;
            if (target) {
              _context3.next = 1;
              break;
            }
            ;(0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Chọn một dòng rồi Tra cứu.',
              type: 'info'
            });
            return _context3.abrupt("return");
          case 1:
            setLookupBusy(true);
            _context3.prev = 2;
            _context3.next = 3;
            return itsAnprService.lookup(target.id);
          case 3:
            result = _context3.sent;
            setDetailRegistry(result.registry);
            setDetailViolations(result.violations);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: result.registry ? "\u0110\xE3 tra c\u1EE9u \u0111\u0103ng ki\u1EC3m ".concat(result.registry.plate, ".") : 'Không có trong đăng kiểm (NO_REGISTRY).',
              type: result.registry ? 'success' : 'info'
            });
            reloadAll();
            selectActiveRow(result.event);
            _context3.next = 5;
            break;
          case 4:
            _context3.prev = 4;
            _t3 = _context3["catch"](2);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t3 instanceof Error ? _t3.message : 'Tra cứu thất bại.',
              type: 'error'
            });
          case 5:
            _context3.prev = 5;
            setLookupBusy(false);
            return _context3.finish(5);
          case 6:
          case "end":
            return _context3.stop();
        }
      }, _callee3, null, [[2, 4, 5, 6]]);
    }));
    return function handleLookup(_x) {
      return _ref3.apply(this, arguments);
    };
  }();
  var submitConfirm = /*#__PURE__*/function () {
    var _ref4 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4() {
      var updated, _t4;
      return regenerator_default().wrap(function (_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            if (confirmTarget) {
              _context4.next = 1;
              break;
            }
            return _context4.abrupt("return");
          case 1:
            setConfirmBusy(true);
            _context4.prev = 2;
            _context4.next = 3;
            return itsAnprService.confirm(confirmTarget.id, {
              note: confirmNote.trim() || undefined
            });
          case 3:
            updated = _context4.sent;
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: "\u0110\xE3 x\xE1c nh\u1EADn ".concat(updated.code, " \u2192 ").concat(updated.incidentCode, "."),
              type: 'success'
            });
            setConfirmTarget(null);
            setConfirmNote('');
            setFormOpen(false);
            reloadAll();
            _context4.next = 5;
            break;
          case 4:
            _context4.prev = 4;
            _t4 = _context4["catch"](2);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t4 instanceof Error ? _t4.message : 'Xác nhận thất bại.',
              type: 'error'
            });
          case 5:
            _context4.prev = 5;
            setConfirmBusy(false);
            return _context4.finish(5);
          case 6:
          case "end":
            return _context4.stop();
        }
      }, _callee4, null, [[2, 4, 5, 6]]);
    }));
    return function submitConfirm() {
      return _ref4.apply(this, arguments);
    };
  }();
  var submitDismiss = /*#__PURE__*/function () {
    var _ref5 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee5() {
      var _t5;
      return regenerator_default().wrap(function (_context5) {
        while (1) switch (_context5.prev = _context5.next) {
          case 0:
            if (dismissTarget) {
              _context5.next = 1;
              break;
            }
            return _context5.abrupt("return");
          case 1:
            setDismissBusy(true);
            _context5.prev = 2;
            _context5.next = 3;
            return itsAnprService.dismiss(dismissTarget.id, {
              note: dismissNote.trim() || undefined
            });
          case 3:
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Đã bỏ qua sự kiện.',
              type: 'success'
            });
            setDismissTarget(null);
            setDismissNote('');
            setFormOpen(false);
            reloadAll();
            _context5.next = 5;
            break;
          case 4:
            _context5.prev = 4;
            _t5 = _context5["catch"](2);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t5 instanceof Error ? _t5.message : 'Bỏ qua thất bại.',
              type: 'error'
            });
          case 5:
            _context5.prev = 5;
            setDismissBusy(false);
            return _context5.finish(5);
          case 6:
          case "end":
            return _context5.stop();
        }
      }, _callee5, null, [[2, 4, 5, 6]]);
    }));
    return function submitDismiss() {
      return _ref5.apply(this, arguments);
    };
  }();
  var submitDelete = /*#__PURE__*/function () {
    var _ref6 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee6() {
      var _t6;
      return regenerator_default().wrap(function (_context6) {
        while (1) switch (_context6.prev = _context6.next) {
          case 0:
            if (deleteTarget) {
              _context6.next = 1;
              break;
            }
            return _context6.abrupt("return");
          case 1:
            _context6.prev = 1;
            _context6.next = 2;
            return itsAnprService.delete(deleteTarget.id);
          case 2:
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Đã xoá sự kiện.',
              type: 'success'
            });
            setDeleteTarget(null);
            setFormOpen(false);
            reloadAll();
            _context6.next = 4;
            break;
          case 3:
            _context6.prev = 3;
            _t6 = _context6["catch"](1);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t6 instanceof Error ? _t6.message : 'Xoá thất bại.',
              type: 'error'
            });
          case 4:
          case "end":
            return _context6.stop();
        }
      }, _callee6, null, [[1, 3]]);
    }));
    return function submitDelete() {
      return _ref6.apply(this, arguments);
    };
  }();
  var statusFilterOptions = (0,external_react_.useMemo)(function () {
    return [{
      value: '',
      label: 'Tất cả'
    }].concat((0,toConsumableArray/* default */.A)(initStatuses));
  }, [initStatuses]);
  var cameraFilterOptions = (0,external_react_.useMemo)(function () {
    return [{
      value: '',
      label: 'Tất cả'
    }].concat((0,toConsumableArray/* default */.A)(cameras.map(function (c) {
      return {
        value: c.id,
        label: c.label
      };
    })));
  }, [cameras]);
  var domainActions = /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.domainBar,
    "data-testid": "".concat(TEST_ID, "-domain"),
    children: [perms.canSimulate ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
      type: "button",
      variant: "secondary",
      loading: simBusy,
      onClick: function onClick() {
        return void handleSimulate();
      },
      "data-testid": "".concat(TEST_ID, "-simulate"),
      children: "M\xF4 ph\u1ECFng b\u1EAFt m\u1EDBi"
    }) : null, perms.canLookup ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
      type: "button",
      variant: "secondary",
      loading: lookupBusy,
      onClick: function onClick() {
        return void handleLookup();
      },
      "data-testid": "".concat(TEST_ID, "-lookup"),
      children: "Tra c\u1EE9u"
    }) : null, perms.canCreate ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
      type: "button",
      variant: "primary",
      title: "T\u1EA1o",
      onClick: function onClick() {
        return openForm('create');
      },
      "data-testid": "".concat(TEST_ID, "-create"),
      children: "T\u1EA1o"
    }) : null]
  });
  var kpiStrip = /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.kpiStrip,
    "data-testid": "".concat(TEST_ID, "-kpi"),
    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.kpi,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.kpiLabel,
        children: "T\u1ED5ng"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.kpiValue,
        children: kpi.total
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.kpi,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.kpiLabel,
        children: "Ch\u1EDD x\u1EED l\xFD"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.kpiValue,
        children: kpi.pending
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.kpi,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.kpiLabel,
        children: "Nghi\xEAm tr\u1ECDng"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: "".concat(ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.kpiValue, " ").concat(ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.sevCritical),
        children: kpi.critical
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.kpi,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.kpiLabel,
        children: "\u0110\xE3 x\xE1c nh\u1EADn"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.kpiValue,
        children: kpi.confirmed
      })]
    })]
  });
  var catalogToolbar = (0,external_react_.useMemo)(function () {
    return {
      testIdPrefix: TEST_ID,
      onRefresh: reloadAll,
      canAdd: false,
      canHistory: perms.canRead,
      onHistory: function onHistory() {
        if (!activeRow) {
          (0,dist/* dispatchAppToast */.tWi)(dispatch, {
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
      showEdit: Boolean(activeRow && perms.canUpdate && activeRow.status === 'Pending'),
      showView: Boolean(activeRow && perms.canRead),
      onEdit: activeRow ? function () {
        return openForm('edit', activeRow);
      } : undefined,
      onView: activeRow ? function () {
        return openForm('view', activeRow);
      } : undefined,
      canDelete: Boolean(activeRow && perms.canDelete),
      onDelete: activeRow ? function () {
        setDeleteTarget(activeRow);
      } : undefined
    };
  }, [reloadAll, perms, activeRow, openForm, catalogHistory.openHistory, dispatch]);
  var listFilters = (0,external_react_.useMemo)(function () {
    return /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinErpListFilterBar */.yEc, {
      testIdPrefix: TEST_ID,
      hideDateRange: true,
      onSearch: applyFilters,
      searchAriaLabel: "T\xECm",
      loading: showTableLoading,
      leading: /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          "data-testid": "".concat(TEST_ID, "-field-search"),
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* SearchTextInput */.UAT, {
            label: "T\xECm bi\u1EC3n s\u1ED1",
            placeholder: "Bi\u1EC3n s\u1ED1, m\xE3 ANPR\u2026",
            value: searchDraft,
            onChange: setSearchDraft,
            onSearch: applyFilters,
            testId: "".concat(TEST_ID, "-search-text")
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          "data-testid": "".concat(TEST_ID, "-field-camera"),
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
            label: "Camera",
            value: cameraDraft,
            options: cameraFilterOptions,
            onChange: function onChange(e) {
              return setCameraDraft(e.target.value);
            }
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          "data-testid": "".concat(TEST_ID, "-field-status"),
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
            label: "Tr\u1EA1ng th\xE1i",
            value: statusDraft,
            options: statusFilterOptions,
            onChange: function onChange(e) {
              return setStatusDraft(e.target.value);
            }
          })
        })]
      })
    });
  }, [searchDraft, cameraDraft, statusDraft, cameraFilterOptions, statusFilterOptions, applyFilters, showTableLoading]);
  var uiColumns = (0,external_react_.useMemo)(function () {
    return [{
      key: 'code',
      label: 'Mã',
      width: '9rem',
      allowSort: true,
      render: function render(row) {
        return /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
          type: "button",
          className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.codeLink,
          onClick: function onClick() {
            return openForm('view', row);
          },
          "data-testid": "".concat(TEST_ID, "-code-").concat(row.code),
          children: row.code
        });
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.code;
      }
    }, {
      key: 'plate',
      label: 'Biển số',
      width: '10rem',
      allowSort: true,
      render: function render(row) {
        return row.plate || '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.plate || '';
      }
    }, {
      key: 'speedKmh',
      label: 'Tốc độ',
      width: '7rem',
      render: function render(row) {
        return "".concat(row.speedKmh, " / ").concat(row.speedLimit);
      },
      getDisplayValue: function getDisplayValue(r) {
        return String(r.speedKmh);
      }
    }, {
      key: 'wimKg',
      label: 'Tải trọng',
      width: '7rem',
      render: function render(row) {
        return row.wimKg == null ? '—' : "".concat(Number(row.wimKg).toLocaleString('vi-VN'), " kg");
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.wimKg == null ? '' : String(r.wimKg);
      }
    }, {
      key: 'cameraLabel',
      label: 'Camera',
      width: '12rem',
      render: function render(row) {
        return row.cameraLabel || row.cameraId || '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.cameraLabel || r.cameraId || '';
      }
    }, {
      key: 'capturedAt',
      label: 'Lúc',
      width: '11rem',
      control: 'DATE',
      allowSort: true,
      render: function render(row) {
        return row.capturedAt ? new Date(row.capturedAt).toLocaleString('vi-VN') : '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.capturedAt || '';
      }
    }, {
      key: 'status',
      label: 'TT',
      width: '9rem',
      allowSort: true,
      render: function render(row) {
        return statusLabel(row.status);
      },
      getDisplayValue: function getDisplayValue(r) {
        return statusLabel(r.status);
      }
    }, {
      key: 'severity',
      label: 'Mức lỗi',
      width: '9rem',
      allowSort: true,
      render: function render(row) {
        return /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: severityClass(row.severity),
          children: severityLabel(row.severity)
        });
      },
      getDisplayValue: function getDisplayValue(r) {
        return severityLabel(r.severity);
      }
    }];
  }, [openForm]);
  var columns = (0,external_react_.useMemo)(function () {
    return (0,bootstrapCatalogUiSchema/* buildDynamicGridColumns */.fo)(schema, uiColumns);
  }, [schema, uiColumns]);
  var rowMenuItems = (0,external_react_.useMemo)(function () {
    var row = rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row;
    var base = (0,dist/* buildCatalogRowMenuItems */.ZNy)({
      showView: perms.canRead,
      showEdit: Boolean(row && perms.canUpdate && row.status === 'Pending'),
      showCopy: perms.canCreate,
      showHistory: perms.canRead,
      showDelete: Boolean(row && perms.canDelete)
    });
    var extra = [];
    if ((row === null || row === void 0 ? void 0 : row.status) === 'Pending' && perms.canConfirm) {
      extra.push({
        id: 'confirm',
        label: 'Xác nhận',
        icon: 'fas fa-check',
        separatorBefore: true
      });
    }
    if ((row === null || row === void 0 ? void 0 : row.status) === 'Pending' && perms.canDismiss) {
      extra.push({
        id: 'dismiss',
        label: 'Bỏ qua',
        icon: 'fas fa-times'
      });
    }
    if (row && perms.canLookup) {
      extra.push({
        id: 'lookup',
        label: 'Tra cứu',
        icon: 'fas fa-search',
        separatorBefore: extra.length === 0
      });
    }
    return [].concat((0,toConsumableArray/* default */.A)(base), extra);
  }, [perms, rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row]);
  var handleRowMenuSelect = (0,external_react_.useCallback)(/*#__PURE__*/function () {
    var _ref7 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee7(action) {
      var row, _t7;
      return regenerator_default().wrap(function (_context7) {
        while (1) switch (_context7.prev = _context7.next) {
          case 0:
            row = rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row;
            setRowMenu(null);
            if (row) {
              _context7.next = 1;
              break;
            }
            return _context7.abrupt("return");
          case 1:
            _t7 = action;
            _context7.next = _t7 === 'view' ? 2 : _t7 === 'edit' ? 3 : _t7 === 'copy' ? 4 : _t7 === 'history' ? 5 : _t7 === 'delete' ? 6 : _t7 === 'confirm' ? 7 : _t7 === 'dismiss' ? 8 : _t7 === 'lookup' ? 9 : 10;
            break;
          case 2:
            openForm('view', row);
            return _context7.abrupt("continue", 11);
          case 3:
            openForm('edit', row);
            return _context7.abrupt("continue", 11);
          case 4:
            openForm('copy', row);
            return _context7.abrupt("continue", 11);
          case 5:
            catalogHistory.openHistory({
              documentType: PAGE_ID,
              documentId: row.id,
              documentCode: row.code
            });
            return _context7.abrupt("continue", 11);
          case 6:
            setDeleteTarget(row);
            return _context7.abrupt("continue", 11);
          case 7:
            setConfirmNote('');
            setConfirmTarget(row);
            return _context7.abrupt("continue", 11);
          case 8:
            setDismissNote('');
            setDismissTarget(row);
            return _context7.abrupt("continue", 11);
          case 9:
            void handleLookup(row);
            return _context7.abrupt("continue", 11);
          case 10:
            return _context7.abrupt("continue", 11);
          case 11:
          case "end":
            return _context7.stop();
        }
      }, _callee7);
    }));
    return function (_x2) {
      return _ref7.apply(this, arguments);
    };
  }(), [rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row, openForm, catalogHistory.openHistory, handleLookup]);
  var emptyMessage = search || cameraId || status ? 'Không tìm thấy sự kiện phù hợp' : 'Không có dữ liệu ANPR.';
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.page,
    "data-catalog-list-page": true,
    "data-testid": "".concat(TEST_ID, "-page"),
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinPageLayout */.pYq, {
      kind: "catalog",
      filterBarLayout: "standard",
      testIdPrefix: TEST_ID,
      pageId: PAGE_ID,
      pageClassName: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.listHost,
      header: {
        title: 'ITS ANPR · Quá tải / tốc độ',
        titleIconClass: 'fas fa-car',
        pageId: PAGE_ID
      },
      beforeToolbar: /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
        children: [domainActions, kpiStrip]
      }),
      toolbar: (0,buildRmmsGenericToolbar/* fromCatalogToolbar */.F$)(catalogToolbar),
      listTitle: "Danh s\xE1ch s\u1EF1 ki\u1EC7n ANPR",
      listRowMenuHelp: true,
      filters: listFilters,
      filtersTestId: "".concat(TEST_ID, "-filters"),
      showTableLoading: showTableLoading,
      pageLoading: pageLoading,
      skeletonRows: 8,
      footer: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinCatalogListPagination */.nUj, {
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
      children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinCatalogDataGrid */.vEK, {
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
          className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.empty,
          children: emptyMessage
        }),
        onRowOpenActionMenu: function onRowOpenActionMenu(_ref8) {
          var row = _ref8.row,
            x = _ref8.x,
            y = _ref8.y;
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
    }), activeRow ? /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.detailPanel,
      "data-testid": "".concat(TEST_ID, "-detail"),
      children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.detailBlock,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h4", {
          children: "\u2460 Camera"
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          children: [activeRow.cameraLabel || activeRow.cameraId, " \xB7 Km ", activeRow.cameraKm || '—']
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          children: [activeRow.plate, " \xB7 ", activeRow.speedKmh, " km/h (gi\u1EDBi h\u1EA1n ", activeRow.speedLimit, ") \xB7 T\u1EA3i tr\u1ECDng", ' ', activeRow.wimKg == null ? '—' : "".concat(Number(activeRow.wimKg).toLocaleString('vi-VN'), " kg")]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.muted,
          children: ["\u0110\u1ED9 tin c\u1EADy ", (Number(activeRow.confidence) * 100).toFixed(0), "% \xB7", ' ', statusLabel(activeRow.status), activeRow.incidentCode ? " \xB7 ".concat(activeRow.incidentCode) : '']
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.detailBlock,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h4", {
          children: "\u2461 \u0110\u0103ng ki\u1EC3m"
        }), detailRegistry ? /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
            children: [detailRegistry.owner, " \xB7 ", detailRegistry.vehicleType, " \xB7 ", detailRegistry.brand]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
            children: [detailRegistry.axleCount, " tr\u1EE5c (", detailRegistry.axleConfig, ") \xB7 GVW max", ' ', detailRegistry.gvwMaxKg.toLocaleString('vi-VN'), " kg \xB7 Payload", ' ', detailRegistry.payloadMaxKg.toLocaleString('vi-VN'), " kg"]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
            className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.muted,
            children: ["H\u1EA1n ki\u1EC3m ", detailRegistry.inspectExpire, " \xB7 ", detailRegistry.registrySource]
          })]
        }) : /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
          className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.muted,
          children: "Ch\u01B0a tra c\u1EE9u \u2014 ch\u1ECDn d\xF2ng v\xE0 b\u1EA5m Tra c\u1EE9u."
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.detailBlock,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h4", {
          children: "\u2462 Violations"
        }), detailViolations ? /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
            className: severityClass(detailViolations.severity),
            children: [severityLabel(detailViolations.severity), detailViolations.codes.length ? " \xB7 ".concat(detailViolations.codes.join(', ')) : '']
          }), detailViolations.labels.length ? /*#__PURE__*/(0,jsx_runtime.jsx)("ul", {
            children: detailViolations.labels.map(function (l) {
              return /*#__PURE__*/(0,jsx_runtime.jsx)("li", {
                children: l
              }, l);
            })
          }) : /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
            className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.muted,
            children: "Kh\xF4ng c\xF3 vi ph\u1EA1m."
          })]
        }) : /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
          className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.muted,
          children: "Ch\u01B0a c\xF3 k\u1EBFt qu\u1EA3 rule."
        })]
      })]
    }) : null, rowMenu ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinCatalogRowActionMenu */.G42, {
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
    }) : null, catalogHistory.modalProps ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinCatalogHistoryModal */.s6Z, ItsAnprOverloadListPage_objectSpread(ItsAnprOverloadListPage_objectSpread({}, catalogHistory.modalProps), {}, {
      testIdPrefix: TEST_ID,
      onError: function onError(message) {
        return (0,dist/* dispatchAppToast */.tWi)(dispatch, {
          message: message,
          type: 'error'
        });
      }
    })) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(ItsAnprOverloadListPage_ItsAnprFormSlideout, {
      open: formOpen,
      mode: formMode,
      editing: editing,
      cameras: cameras,
      onClose: function onClose() {
        return setFormOpen(false);
      },
      onSaved: function onSaved(row) {
        setFormOpen(false);
        reloadAll();
        if (row) selectActiveRow(row);
      },
      onModeChange: setFormMode
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Modal */.aFV, {
      isOpen: Boolean(confirmTarget),
      onClose: function onClose() {
        return setConfirmTarget(null);
      },
      title: "X\xE1c nh\u1EADn vi ph\u1EA1m ANPR",
      size: "sm",
      stacked: true,
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.modalBody,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          children: ["X\xE1c nh\u1EADn ", /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
            children: confirmTarget === null || confirmTarget === void 0 ? void 0 : confirmTarget.code
          }), " \xB7 ", confirmTarget === null || confirmTarget === void 0 ? void 0 : confirmTarget.plate, "? H\u1EC7 th\u1ED1ng s\u1EBD t\u1EA1o m\xE3 v\u1EA5n \u0111\u1EC1 vi ph\u1EA1m t\u01B0\u01A1ng \u1EE9ng."]
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
          label: "Ghi ch\xFA HITL",
          value: confirmNote,
          onChange: function onChange(e) {
            return setConfirmNote(e.target.value);
          },
          fullWidth: true
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.modalActions,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
            variant: "secondary",
            onClick: function onClick() {
              return setConfirmTarget(null);
            },
            children: "H\u1EE7y"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
            variant: "primary",
            onClick: function onClick() {
              return void submitConfirm();
            },
            loading: confirmBusy,
            children: "X\xE1c nh\u1EADn"
          })]
        })]
      })
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Modal */.aFV, {
      isOpen: Boolean(dismissTarget),
      onClose: function onClose() {
        return setDismissTarget(null);
      },
      title: "B\u1ECF qua s\u1EF1 ki\u1EC7n",
      size: "sm",
      stacked: true,
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.modalBody,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          children: ["B\u1ECF qua ", /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
            children: dismissTarget === null || dismissTarget === void 0 ? void 0 : dismissTarget.code
          }), "?"]
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
          label: "Ghi ch\xFA HITL",
          value: dismissNote,
          onChange: function onChange(e) {
            return setDismissNote(e.target.value);
          },
          fullWidth: true
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.modalActions,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
            variant: "secondary",
            onClick: function onClick() {
              return setDismissTarget(null);
            },
            children: "H\u1EE7y"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
            variant: "primary",
            onClick: function onClick() {
              return void submitDismiss();
            },
            loading: dismissBusy,
            children: "B\u1ECF qua"
          })]
        })]
      })
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Modal */.aFV, {
      isOpen: Boolean(deleteTarget),
      onClose: function onClose() {
        return setDeleteTarget(null);
      },
      title: "Xo\xE1 s\u1EF1 ki\u1EC7n",
      size: "sm",
      stacked: true,
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.modalBody,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          children: ["Xo\xE1 ", /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
            children: deleteTarget === null || deleteTarget === void 0 ? void 0 : deleteTarget.code
          }), "? Thao t\xE1c soft-delete."]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: ItsAnprOverloadListPage_ItsAnprOverloadListPage_module.modalActions,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
            variant: "secondary",
            onClick: function onClick() {
              return setDeleteTarget(null);
            },
            children: "H\u1EE7y"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
            variant: "primary",
            onClick: function onClick() {
              return void submitDelete();
            },
            children: "Xo\xE1"
          })]
        })]
      })
    }), configOpen ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinCatalogUiSchemaEditorModal */.uwB, {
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
        return (0,dist/* dispatchAppToast */.tWi)(dispatch, {
          message: message,
          type: 'error'
        });
      },
      onSuccess: function onSuccess(message) {
        return (0,dist/* dispatchAppToast */.tWi)(dispatch, {
          message: message,
          type: 'success'
        });
      }
    }) : null]
  });
};
/* harmony default export */ const ItsAnprOverloadListPage_ItsAnprOverloadListPage = (ItsAnprOverloadListPage);
;// ./src/pages/ItsAnprOverloadListPage/index.ts


/***/ },

/***/ 5503
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   F$: () => (/* binding */ fromCatalogToolbar),
/* harmony export */   aX: () => (/* binding */ buildRmmsDetailToolbar)
/* harmony export */ });
/* unused harmony export buildRmmsGenericListToolbar */
/* harmony import */ var _babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5458);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4726);
/* harmony import */ var _linm_soft_org_linm_web_common_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(2348);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4848);




/** Catalog list objects may omit `onAdd` (read-only lists). */
function fromCatalogToolbar(tb) {
  return buildRmmsGenericListToolbar({
    testIdPrefix: tb.testIdPrefix,
    onRefresh: tb.onRefresh,
    onCreate: tb.onAdd,
    canCreate: tb.canAdd,
    createLabel: tb.createLabel,
    extraLeft: tb.extraLeft
  });
}

/** List chrome — `/platform-toolbar` generic (Làm mới trái · Tạo mới phải). */
function buildRmmsGenericListToolbar(p) {
  var _p$extraLeft;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_linm_soft_org_linm_web_common_components__WEBPACK_IMPORTED_MODULE_2__/* .LinListToolbar */ .fYf, {
    testIdPrefix: p.testIdPrefix,
    profile: "generic",
    actions: [{
      id: 'refresh',
      placement: 'left',
      action: 'refresh',
      testId: "".concat(p.testIdPrefix, "-refresh-btn"),
      onClick: p.onRefresh
    }].concat((0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(((_p$extraLeft = p.extraLeft) !== null && _p$extraLeft !== void 0 ? _p$extraLeft : []).map(function (a) {
      return {
        id: a.id,
        placement: 'left',
        testId: a.testId,
        render: function render() {
          var _a$title;
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_linm_soft_org_linm_web_common_components__WEBPACK_IMPORTED_MODULE_2__/* .Button */ .$nd, {
            variant: "secondary",
            size: "sm",
            title: (_a$title = a.title) !== null && _a$title !== void 0 ? _a$title : a.label,
            "data-testid": a.testId,
            disabled: a.disabled,
            onClick: a.onClick,
            children: a.label
          });
        }
      };
    })), [{
      id: 'create',
      placement: 'right',
      action: 'create',
      variant: 'primary',
      label: p.createLabel,
      testId: "".concat(p.testIdPrefix, "-create-btn"),
      onClick: p.onCreate,
      visible: Boolean(p.onCreate) && p.canCreate !== false
    }])
  });
}
/** Detail chrome — Quay lại trái · workflow phải · title/badge dưới toolbar. */
function buildRmmsDetailToolbar(p) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_linm_soft_org_linm_web_common_components__WEBPACK_IMPORTED_MODULE_2__/* .LinListToolbar */ .fYf, {
    testIdPrefix: p.testIdPrefix,
    profile: "generic",
    actions: [{
      id: 'back',
      placement: 'left',
      testId: "".concat(p.testIdPrefix, "-back-btn"),
      render: function render() {
        var _p$backLabel, _p$backLabel2;
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_linm_soft_org_linm_web_common_components__WEBPACK_IMPORTED_MODULE_2__/* .Button */ .$nd, {
          variant: "secondary",
          size: "sm",
          title: (_p$backLabel = p.backLabel) !== null && _p$backLabel !== void 0 ? _p$backLabel : 'Quay lại',
          "data-testid": "".concat(p.testIdPrefix, "-back-btn"),
          onClick: p.onBack,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("i", {
            className: "fas fa-arrow-left",
            "aria-hidden": true
          }), " ", (_p$backLabel2 = p.backLabel) !== null && _p$backLabel2 !== void 0 ? _p$backLabel2 : 'Quay lại']
        });
      }
    }].concat((0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(p.right ? [{
      id: 'right',
      placement: 'right',
      render: function render() {
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.Fragment, {
          children: p.right
        });
      }
    }] : []))
  });
}

/***/ },

/***/ 7619
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   D: () => (/* binding */ useShellPageTitle)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4726);
/* harmony import */ var _linm_soft_org_linm_web_common_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2348);
/* harmony import */ var _dev_isStandalone__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7024);




/** Form / sub-route title override for shell topbar (ROUTER-P1-08). */
function useShellPageTitle(title) {
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    if (_dev_isStandalone__WEBPACK_IMPORTED_MODULE_2__/* .isStandalone */ .Q) return;
    (0,_linm_soft_org_linm_web_common_components__WEBPACK_IMPORTED_MODULE_1__/* .setNavTitle */ .OrN)(title);
    return function () {
      return (0,_linm_soft_org_linm_web_common_components__WEBPACK_IMPORTED_MODULE_1__/* .setNavTitle */ .OrN)('');
    };
  }, [title]);
}

/***/ },

/***/ 7676
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   w: () => (/* binding */ catalogUiSchemaService)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(467);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4756);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(8724);



var base = function base(catalogKind) {
  return "/integration/catalogs/".concat(encodeURIComponent(catalogKind), "/ui-schema");
};
var catalogUiSchemaService = {
  get: function () {
    var _get = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_1___default().mark(function _callee(catalogKind) {
      var configMode,
        qs,
        res,
        _args = arguments;
      return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_1___default().wrap(function (_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            configMode = _args.length > 1 && _args[1] !== undefined ? _args[1] : false;
            qs = configMode ? '?configMode=true' : '';
            _context.next = 1;
            return _api__WEBPACK_IMPORTED_MODULE_2__/* .apiClient */ .u.get("".concat(base(catalogKind)).concat(qs));
          case 1:
            res = _context.sent;
            return _context.abrupt("return", (0,_api__WEBPACK_IMPORTED_MODULE_2__/* .unwrap */ .o)(res));
          case 2:
          case "end":
            return _context.stop();
        }
      }, _callee);
    }));
    function get(_x) {
      return _get.apply(this, arguments);
    }
    return get;
  }(),
  save: function () {
    var _save = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_1___default().mark(function _callee2(catalogKind, body) {
      var res;
      return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_1___default().wrap(function (_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            _context2.next = 1;
            return _api__WEBPACK_IMPORTED_MODULE_2__/* .apiClient */ .u.put(base(catalogKind), body);
          case 1:
            res = _context2.sent;
            return _context2.abrupt("return", (0,_api__WEBPACK_IMPORTED_MODULE_2__/* .unwrap */ .o)(res));
          case 2:
          case "end":
            return _context2.stop();
        }
      }, _callee2);
    }));
    function save(_x2, _x3) {
      return _save.apply(this, arguments);
    }
    return save;
  }()
};

/***/ },

/***/ 8772
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  fo: () => (/* binding */ buildDynamicGridColumns)
});

// UNUSED EXPORTS: buildSaveBodyFromUiColumns, needsUiSchemaBootstrap

;// ./src/utils/catalogUiSchemaGrid.ts
/** List-surface visible fields ordered by schema (display mode). */
function listVisibleFields(schema) {
  var _schema$fields;
  if (!(schema !== null && schema !== void 0 && (_schema$fields = schema.fields) !== null && _schema$fields !== void 0 && _schema$fields.length)) return [];
  return schema.fields.filter(function (f) {
    var _f$list;
    return ((_f$list = f.list) === null || _f$list === void 0 ? void 0 : _f$list.visible) === true;
  }).sort(function (a, b) {
    var _a$list$order, _a$list, _b$list$order, _b$list;
    return ((_a$list$order = (_a$list = a.list) === null || _a$list === void 0 ? void 0 : _a$list.order) !== null && _a$list$order !== void 0 ? _a$list$order : 999) - ((_b$list$order = (_b$list = b.list) === null || _b$list === void 0 ? void 0 : _b$list.order) !== null && _b$list$order !== void 0 ? _b$list$order : 999);
  });
}
;// ./src/utils/bootstrapCatalogUiSchema.ts


/** UI column used to bootstrap BE schema + bind renderers for dynamic grid. */

function buildSaveBodyFromUiColumns(columns, opts) {
  var _opts$schemaVersion, _opts$hintText, _ref, _columns$find$key, _columns$find, _columns$, _columns$find$key2, _columns$find2;
  var fields = columns.map(function (c, i) {
    var _c$control, _c$width, _c$showFilter, _c$allowSort, _c$width2;
    return {
      key: c.key,
      control: (_c$control = c.control) !== null && _c$control !== void 0 ? _c$control : 'TEXT',
      label: c.label,
      configurable: true,
      systemOnly: false,
      list: {
        visible: true,
        order: i + 1,
        width: (_c$width = c.width) !== null && _c$width !== void 0 ? _c$width : null,
        showFilter: (_c$showFilter = c.showFilter) !== null && _c$showFilter !== void 0 ? _c$showFilter : false,
        allowSort: (_c$allowSort = c.allowSort) !== null && _c$allowSort !== void 0 ? _c$allowSort : false
      },
      lookup: {
        visible: c.key === 'code' || c.key === 'name',
        order: i + 1,
        width: (_c$width2 = c.width) !== null && _c$width2 !== void 0 ? _c$width2 : null
      },
      proposal: {
        editable: false,
        order: i + 1
      }
    };
  });
  var searchKeys = columns.map(function (c) {
    return c.key;
  }).filter(function (k) {
    return k === 'code' || k === 'name';
  });
  return {
    schemaVersion: (_opts$schemaVersion = opts === null || opts === void 0 ? void 0 : opts.schemaVersion) !== null && _opts$schemaVersion !== void 0 ? _opts$schemaVersion : 1,
    bootstrapFromUi: true,
    hintText: (_opts$hintText = opts === null || opts === void 0 ? void 0 : opts.hintText) !== null && _opts$hintText !== void 0 ? _opts$hintText : null,
    fields: fields,
    lookup: {
      searchFieldKeys: searchKeys.length ? searchKeys : columns.slice(0, 2).map(function (c) {
        return c.key;
      }),
      primaryDisplayKey: (_ref = (_columns$find$key = (_columns$find = columns.find(function (c) {
        return c.key === 'name';
      })) === null || _columns$find === void 0 ? void 0 : _columns$find.key) !== null && _columns$find$key !== void 0 ? _columns$find$key : (_columns$ = columns[0]) === null || _columns$ === void 0 ? void 0 : _columns$.key) !== null && _ref !== void 0 ? _ref : 'name',
      secondaryDisplayKey: (_columns$find$key2 = (_columns$find2 = columns.find(function (c) {
        return c.key === 'code';
      })) === null || _columns$find2 === void 0 ? void 0 : _columns$find2.key) !== null && _columns$find$key2 !== void 0 ? _columns$find$key2 : null
    },
    list: {
      searchFieldKeys: searchKeys.length ? searchKeys : columns.map(function (c) {
        return c.key;
      }),
      defaultPageSize: 50,
      stickyHeader: true,
      heightMode: 'auto',
      height: null,
      resizableColumns: true
    }
  };
}

/**
 * Dynamic grid columns from BE schema order/visibility/width.
 * Fallback = UI columns when schema not ready.
 */
function buildDynamicGridColumns(schema, uiColumns) {
  var byKey = new Map(uiColumns.map(function (c) {
    return [c.key, c];
  }));
  var visible = listVisibleFields(schema);
  if (!visible.length) {
    return uiColumns.map(function (c) {
      var _c$showFilter2, _c$allowSort2;
      return {
        key: c.key,
        label: c.label,
        width: c.width,
        treeIndent: c.treeIndent,
        showFilter: (_c$showFilter2 = c.showFilter) !== null && _c$showFilter2 !== void 0 ? _c$showFilter2 : false,
        allowSort: (_c$allowSort2 = c.allowSort) !== null && _c$allowSort2 !== void 0 ? _c$allowSort2 : false,
        getDisplayValue: c.getDisplayValue,
        render: c.render
      };
    });
  }
  return visible.map(function (field) {
    var _field$list$width2, _field$list4, _ref2, _field$list$showFilte, _field$list5, _ref3, _field$list$allowSort, _field$list6;
    var ui = byKey.get(field.key);
    if (!ui) {
      var _field$list$width, _field$list, _field$list2, _field$list3;
      return {
        key: field.key,
        label: field.label,
        width: (_field$list$width = (_field$list = field.list) === null || _field$list === void 0 ? void 0 : _field$list.width) !== null && _field$list$width !== void 0 ? _field$list$width : undefined,
        showFilter: (_field$list2 = field.list) === null || _field$list2 === void 0 ? void 0 : _field$list2.showFilter,
        allowSort: (_field$list3 = field.list) === null || _field$list3 === void 0 ? void 0 : _field$list3.allowSort,
        getDisplayValue: function getDisplayValue(row) {
          var rec = row;
          var v = rec[field.key];
          return v == null ? '' : String(v);
        },
        render: function render(row) {
          var rec = row;
          var v = rec[field.key];
          return v == null || v === '' ? '—' : String(v);
        }
      };
    }
    return {
      key: field.key,
      label: ui.label || field.label,
      width: (_field$list$width2 = (_field$list4 = field.list) === null || _field$list4 === void 0 ? void 0 : _field$list4.width) !== null && _field$list$width2 !== void 0 ? _field$list$width2 : ui.width,
      treeIndent: ui.treeIndent,
      showFilter: (_ref2 = (_field$list$showFilte = (_field$list5 = field.list) === null || _field$list5 === void 0 ? void 0 : _field$list5.showFilter) !== null && _field$list$showFilte !== void 0 ? _field$list$showFilte : ui.showFilter) !== null && _ref2 !== void 0 ? _ref2 : false,
      allowSort: (_ref3 = (_field$list$allowSort = (_field$list6 = field.list) === null || _field$list6 === void 0 ? void 0 : _field$list6.allowSort) !== null && _field$list$allowSort !== void 0 ? _field$list$allowSort : ui.allowSort) !== null && _ref3 !== void 0 ? _ref3 : false,
      getDisplayValue: ui.getDisplayValue,
      render: ui.render
    };
  });
}

/** No tenant override yet → first Save = create/register (not edit). */
function needsUiSchemaBootstrap(schema) {
  if (!schema) return true;
  if (schema.hasSavedOverride === true) return false;
  return true;
}

/***/ },

/***/ 1054
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.formBody___gIpeh {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 4px 0 12px;
}

.row2___gwZy9 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

@media (max-width: 640px) {
  .row2___gwZy9 {
    grid-template-columns: 1fr;
  }
}

.banner___NohlI {
  padding: 8px 10px;
  border-radius: 6px;
  background: #fef2f2;
  color: #991b1b;
  font-size: 13px;
}

.footer___Mm0Fe {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  flex-wrap: wrap;
}

.readonly___dXyTI {
  font-size: 13px;
  color: #64748b;
}
`, "",{"version":3,"sources":["webpack://./src/pages/ItsAnprOverloadListPage/ItsAnprFormSlideout.module.css"],"names":[],"mappings":"AAAA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;EACT,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,SAAS;AACX;;AAEA;EACE;IACE,0BAA0B;EAC5B;AACF;;AAEA;EACE,iBAAiB;EACjB,kBAAkB;EAClB,mBAAmB;EACnB,cAAc;EACd,eAAe;AACjB;;AAEA;EACE,aAAa;EACb,yBAAyB;EACzB,QAAQ;EACR,eAAe;AACjB;;AAEA;EACE,eAAe;EACf,cAAc;AAChB","sourcesContent":[".formBody {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 4px 0 12px;\n}\n\n.row2 {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n}\n\n@media (max-width: 640px) {\n  .row2 {\n    grid-template-columns: 1fr;\n  }\n}\n\n.banner {\n  padding: 8px 10px;\n  border-radius: 6px;\n  background: #fef2f2;\n  color: #991b1b;\n  font-size: 13px;\n}\n\n.footer {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n\n.readonly {\n  font-size: 13px;\n  color: #64748b;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"formBody": `formBody___gIpeh`,
	"row2": `row2___gwZy9`,
	"banner": `banner___NohlI`,
	"footer": `footer___Mm0Fe`,
	"readonly": `readonly___dXyTI`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ },

/***/ 5722
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.page___u2X5N {
  --bg: #f1f5f9;
  --border: #e2e8f0;
  --txt: #0f172a;
  --muted: #64748b;
  --primary: #0f766e;
  --warn: #b45309;
  --critical: #b91c1c;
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

.listHost___sMcFN {
  flex: 1 1 auto;
  min-height: 0;
}

.domainBar___ZFMhU {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: 0 0 10px;
}

.kpiStrip___jMX4k {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 0 0 10px;
}

.kpi___jxafw {
  min-width: 110px;
  padding: 8px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: #fff;
}

.kpiLabel___SNuJn {
  display: block;
  font-size: 11px;
  color: var(--muted);
}

.kpiValue___xz9lj {
  font-size: 18px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.codeLink___eKokJ {
  border: 0;
  background: transparent;
  color: var(--primary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
}

.empty___PSMGg {
  padding: 32px 16px;
  text-align: center;
  color: var(--muted);
}

.sevOk___JxuiK {
  color: #047857;
}

.sevWarn___DhC4c {
  color: var(--warn);
  font-weight: 600;
}

.sevCritical___semY_ {
  color: var(--critical);
  font-weight: 700;
}

.detailPanel___kHMRP {
  margin: 0 8px 8px;
  padding: 12px 14px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: #fff;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}

.detailBlock___bfrTw h4 {
  margin: 0 0 6px;
  font-size: 13px;
}

.detailBlock___bfrTw p,
.detailBlock___bfrTw li {
  margin: 0;
  font-size: 12px;
  color: var(--txt);
  line-height: 1.45;
}

.detailBlock___bfrTw ul {
  margin: 0;
  padding-left: 16px;
}

.muted___KIMzs {
  color: var(--muted);
}

.modalBody___QaOmO {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.modalBody___QaOmO p {
  margin: 0;
  font-size: 13px;
  color: var(--muted);
}

.modalActions___Wv2w1 {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
`, "",{"version":3,"sources":["webpack://./src/pages/ItsAnprOverloadListPage/ItsAnprOverloadListPage.module.css"],"names":[],"mappings":"AAAA;EACE,aAAa;EACb,iBAAiB;EACjB,cAAc;EACd,gBAAgB;EAChB,kBAAkB;EAClB,eAAe;EACf,mBAAmB;EACnB,YAAY;EACZ,aAAa;EACb,aAAa;EACb,sBAAsB;EACtB,qBAAqB;EACrB,iBAAiB;EACjB,UAAU;EACV,sBAAsB;EACtB,gBAAgB;AAClB;;AAEA;EACE,cAAc;EACd,aAAa;AACf;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,eAAe;EACf,gBAAgB;AAClB;;AAEA;EACE,aAAa;EACb,SAAS;EACT,eAAe;EACf,gBAAgB;AAClB;;AAEA;EACE,gBAAgB;EAChB,iBAAiB;EACjB,+BAA+B;EAC/B,kBAAkB;EAClB,gBAAgB;AAClB;;AAEA;EACE,cAAc;EACd,eAAe;EACf,mBAAmB;AACrB;;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,kCAAkC;AACpC;;AAEA;EACE,SAAS;EACT,uBAAuB;EACvB,qBAAqB;EACrB,qEAAqE;EACrE,eAAe;EACf,eAAe;EACf,UAAU;EACV,0BAA0B;AAC5B;;AAEA;EACE,kBAAkB;EAClB,kBAAkB;EAClB,mBAAmB;AACrB;;AAEA;EACE,cAAc;AAChB;;AAEA;EACE,kBAAkB;EAClB,gBAAgB;AAClB;;AAEA;EACE,sBAAsB;EACtB,gBAAgB;AAClB;;AAEA;EACE,iBAAiB;EACjB,kBAAkB;EAClB,+BAA+B;EAC/B,kBAAkB;EAClB,gBAAgB;EAChB,aAAa;EACb,2DAA2D;EAC3D,SAAS;AACX;;AAEA;EACE,eAAe;EACf,eAAe;AACjB;;AAEA;;EAEE,SAAS;EACT,eAAe;EACf,iBAAiB;EACjB,iBAAiB;AACnB;;AAEA;EACE,SAAS;EACT,kBAAkB;AACpB;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;;AAEA;EACE,SAAS;EACT,eAAe;EACf,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,yBAAyB;EACzB,QAAQ;AACV","sourcesContent":[".page {\n  --bg: #f1f5f9;\n  --border: #e2e8f0;\n  --txt: #0f172a;\n  --muted: #64748b;\n  --primary: #0f766e;\n  --warn: #b45309;\n  --critical: #b91c1c;\n  height: 100%;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  background: var(--bg);\n  color: var(--txt);\n  padding: 0;\n  box-sizing: border-box;\n  overflow: hidden;\n}\n\n.listHost {\n  flex: 1 1 auto;\n  min-height: 0;\n}\n\n.domainBar {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin: 0 0 10px;\n}\n\n.kpiStrip {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin: 0 0 10px;\n}\n\n.kpi {\n  min-width: 110px;\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: #fff;\n}\n\n.kpiLabel {\n  display: block;\n  font-size: 11px;\n  color: var(--muted);\n}\n\n.kpiValue {\n  font-size: 18px;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n}\n\n.codeLink {\n  border: 0;\n  background: transparent;\n  color: var(--primary);\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 13px;\n  cursor: pointer;\n  padding: 0;\n  text-decoration: underline;\n}\n\n.empty {\n  padding: 32px 16px;\n  text-align: center;\n  color: var(--muted);\n}\n\n.sevOk {\n  color: #047857;\n}\n\n.sevWarn {\n  color: var(--warn);\n  font-weight: 600;\n}\n\n.sevCritical {\n  color: var(--critical);\n  font-weight: 700;\n}\n\n.detailPanel {\n  margin: 0 8px 8px;\n  padding: 12px 14px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: #fff;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 12px;\n}\n\n.detailBlock h4 {\n  margin: 0 0 6px;\n  font-size: 13px;\n}\n\n.detailBlock p,\n.detailBlock li {\n  margin: 0;\n  font-size: 12px;\n  color: var(--txt);\n  line-height: 1.45;\n}\n\n.detailBlock ul {\n  margin: 0;\n  padding-left: 16px;\n}\n\n.muted {\n  color: var(--muted);\n}\n\n.modalBody {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.modalBody p {\n  margin: 0;\n  font-size: 13px;\n  color: var(--muted);\n}\n\n.modalActions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"page": `page___u2X5N`,
	"listHost": `listHost___sMcFN`,
	"domainBar": `domainBar___ZFMhU`,
	"kpiStrip": `kpiStrip___jMX4k`,
	"kpi": `kpi___jxafw`,
	"kpiLabel": `kpiLabel___SNuJn`,
	"kpiValue": `kpiValue___xz9lj`,
	"codeLink": `codeLink___eKokJ`,
	"empty": `empty___PSMGg`,
	"sevOk": `sevOk___JxuiK`,
	"sevWarn": `sevWarn___DhC4c`,
	"sevCritical": `sevCritical___semY_`,
	"detailPanel": `detailPanel___kHMRP`,
	"detailBlock": `detailBlock___bfrTw`,
	"muted": `muted___KIMzs`,
	"modalBody": `modalBody___QaOmO`,
	"modalActions": `modalActions___Wv2w1`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ }

}]);
//# sourceMappingURL=its-anpr-overload-list-page.799f2d68.linm-rmms-ai-vision.js.map