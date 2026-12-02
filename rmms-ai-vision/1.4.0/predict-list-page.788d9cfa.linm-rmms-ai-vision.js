"use strict";
(self["webpackChunkrmms_ai_vision"] = self["webpackChunkrmms_ai_vision"] || []).push([[269],{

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

/***/ 5236
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport */ PredictListPage_PredictListPage)
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js + 3 modules
var toConsumableArray = __webpack_require__(5458);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js
var asyncToGenerator = __webpack_require__(467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/defineProperty.js + 3 modules
var defineProperty = __webpack_require__(4705);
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
;// ./src/demo/predictStore.ts



function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
var KEY = 'rmms.ai-vision.predict.v1';
var SEEDED = 'rmms.ai-vision.predict.v1.seeded';
var NOTES_KEY = 'rmms.ai-vision.predict.notes.v1';
var AUDIT_KEY = 'rmms.ai-vision.predict.audits.v1';
var RECOMMEND_LABELS = {
  major_rehab: 'Ưu tiên đại tu',
  routine: 'BT thường xuyên',
  watch: 'Theo dõi'
};
var DRIVER_LABELS = {
  age: 'Tuổi công trình',
  traffic: 'Lưu lượng',
  pci: 'PCI',
  weather: 'Thời tiết',
  material: 'Vật liệu',
  repair: 'Lịch sử SC'
};
var DEFAULT_INIT = {
  routes: [{
    value: 'ALL',
    label: 'Tất cả tuyến'
  }, {
    value: 'QL1A',
    label: 'QL1A'
  }, {
    value: 'QL22',
    label: 'QL22'
  }, {
    value: 'QL14',
    label: 'QL14'
  }],
  recommends: [{
    value: 'major_rehab',
    label: RECOMMEND_LABELS.major_rehab
  }, {
    value: 'routine',
    label: RECOMMEND_LABELS.routine
  }, {
    value: 'watch',
    label: RECOMMEND_LABELS.watch
  }],
  drivers: Object.entries(DRIVER_LABELS).map(function (_ref) {
    var _ref2 = (0,slicedToArray/* default */.A)(_ref, 2),
      value = _ref2[0],
      label = _ref2[1];
    return {
      value: value,
      label: label
    };
  }),
  defaultHorizonMonths: 12,
  defaultTopN: 8
};
function formatLocal(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('vi-VN');
  } catch (_unused) {
    return iso;
  }
}
function scoreClass(score) {
  if (score >= 75) return 'stBad';
  if (score >= 55) return 'stWarn';
  return 'stOk';
}
function recommendLabel(value) {
  var _ref3, _RECOMMEND_LABELS$val;
  return (_ref3 = (_RECOMMEND_LABELS$val = RECOMMEND_LABELS[value]) !== null && _RECOMMEND_LABELS$val !== void 0 ? _RECOMMEND_LABELS$val : value) !== null && _ref3 !== void 0 ? _ref3 : '—';
}
function driverLabel(key, options) {
  var _DRIVER_LABELS$key;
  if (options !== null && options !== void 0 && options.length) {
    var hit = options.find(function (o) {
      return o.value === key;
    });
    if (hit !== null && hit !== void 0 && hit.label) return hit.label;
  }
  return (_DRIVER_LABELS$key = DRIVER_LABELS[key]) !== null && _DRIVER_LABELS$key !== void 0 ? _DRIVER_LABELS$key : key;
}
function seedSections() {
  var now = new Date().toISOString();
  var raw = [{
    sectionId: 'SEC-001',
    routeId: 'QL1A',
    name: 'QL1A · Km12+000–Km12+500',
    score: 88,
    remainingLifeMonths: 8,
    recommend: 'major_rehab',
    model: 'gpt-4o-mini',
    pci: 42,
    traffic: 22000,
    material: 'BTN',
    ageYears: 11,
    weatherAgg: 'mưa nhiều · nhiệt cao',
    repairHistory: '3 SC / 24 tháng',
    drivers: [{
      key: 'pci',
      weight: 32
    }, {
      key: 'traffic',
      weight: 28
    }, {
      key: 'age',
      weight: 22
    }, {
      key: 'weather',
      weight: 12
    }, {
      key: 'repair',
      weight: 6
    }],
    chart: [72, 68, 62, 55, 48, 42]
  }, {
    sectionId: 'SEC-002',
    routeId: 'QL1A',
    name: 'QL1A · Km8+050–Km8+400',
    score: 82,
    remainingLifeMonths: 12,
    recommend: 'major_rehab',
    model: 'gpt-4o-mini',
    pci: 48,
    traffic: 18500,
    material: 'BTN',
    ageYears: 9,
    weatherAgg: 'mưa vừa',
    repairHistory: '2 SC / 24 tháng',
    drivers: [{
      key: 'age',
      weight: 30
    }, {
      key: 'traffic',
      weight: 26
    }, {
      key: 'pci',
      weight: 24
    }, {
      key: 'material',
      weight: 12
    }, {
      key: 'weather',
      weight: 8
    }],
    chart: [78, 74, 70, 64, 56, 48]
  }, {
    sectionId: 'SEC-003',
    routeId: 'QL22',
    name: 'QL22 · Km3+200–Km3+800',
    score: 76,
    remainingLifeMonths: 14,
    recommend: 'major_rehab',
    model: 'gpt-4o-mini',
    pci: 52,
    traffic: 14200,
    material: 'BTM',
    ageYears: 8,
    weatherAgg: 'nhiệt cao',
    repairHistory: '1 SC / 18 tháng',
    drivers: [{
      key: 'weather',
      weight: 28
    }, {
      key: 'pci',
      weight: 26
    }, {
      key: 'traffic',
      weight: 22
    }, {
      key: 'age',
      weight: 16
    }, {
      key: 'repair',
      weight: 8
    }],
    chart: [80, 76, 70, 64, 58, 52]
  }, {
    sectionId: 'SEC-004',
    routeId: 'QL14',
    name: 'QL14 · Km1+000–Km1+600',
    score: 71,
    remainingLifeMonths: 18,
    recommend: 'routine',
    model: 'gpt-4o-mini',
    pci: 58,
    traffic: 9800,
    material: 'BTN',
    ageYears: 7,
    weatherAgg: 'ổn định',
    repairHistory: '1 SC / 36 tháng',
    drivers: [{
      key: 'pci',
      weight: 30
    }, {
      key: 'age',
      weight: 25
    }, {
      key: 'traffic',
      weight: 20
    }, {
      key: 'material',
      weight: 15
    }, {
      key: 'weather',
      weight: 10
    }],
    chart: [85, 80, 74, 68, 62, 58]
  }, {
    sectionId: 'SEC-005',
    routeId: 'QL1A',
    name: 'QL1A · Km20+100–Km20+500',
    score: 64,
    remainingLifeMonths: 22,
    recommend: 'routine',
    model: 'gpt-4o-mini',
    pci: 61,
    traffic: 16000,
    material: 'BTN',
    ageYears: 6,
    weatherAgg: 'mưa vừa',
    repairHistory: '0 SC / 12 tháng',
    drivers: [{
      key: 'traffic',
      weight: 34
    }, {
      key: 'pci',
      weight: 22
    }, {
      key: 'age',
      weight: 20
    }, {
      key: 'weather',
      weight: 14
    }, {
      key: 'material',
      weight: 10
    }],
    chart: [88, 84, 78, 72, 66, 61]
  }, {
    sectionId: 'SEC-006',
    routeId: 'QL22',
    name: 'QL22 · Km7+000–Km7+300',
    score: 58,
    remainingLifeMonths: 28,
    recommend: 'routine',
    model: 'gpt-4o-mini',
    pci: 65,
    traffic: 11000,
    material: 'Cấp phối',
    ageYears: 5,
    weatherAgg: 'ổn định',
    repairHistory: '1 SC / 30 tháng',
    drivers: [{
      key: 'material',
      weight: 30
    }, {
      key: 'pci',
      weight: 24
    }, {
      key: 'age',
      weight: 20
    }, {
      key: 'traffic',
      weight: 16
    }, {
      key: 'weather',
      weight: 10
    }],
    chart: [90, 86, 80, 74, 70, 65]
  }, {
    sectionId: 'SEC-007',
    routeId: 'QL14',
    name: 'QL14 · Km5+200–Km5+700',
    score: 49,
    remainingLifeMonths: 36,
    recommend: 'watch',
    model: 'gpt-4o-mini',
    pci: 72,
    traffic: 7200,
    material: 'BTN',
    ageYears: 4,
    weatherAgg: 'mưa ít',
    repairHistory: '0 SC / 24 tháng',
    drivers: [{
      key: 'age',
      weight: 28
    }, {
      key: 'pci',
      weight: 26
    }, {
      key: 'traffic',
      weight: 22
    }, {
      key: 'weather',
      weight: 14
    }, {
      key: 'repair',
      weight: 10
    }],
    chart: [92, 88, 84, 80, 76, 72]
  }, {
    sectionId: 'SEC-008',
    routeId: 'QL1A',
    name: 'QL1A · Km2+000–Km2+400',
    score: 41,
    remainingLifeMonths: 42,
    recommend: 'watch',
    model: 'gpt-4o-mini',
    pci: 78,
    traffic: 15000,
    material: 'BTN',
    ageYears: 3,
    weatherAgg: 'ổn định',
    repairHistory: '0 SC / 36 tháng',
    drivers: [{
      key: 'traffic',
      weight: 30
    }, {
      key: 'pci',
      weight: 24
    }, {
      key: 'age',
      weight: 18
    }, {
      key: 'material',
      weight: 16
    }, {
      key: 'weather',
      weight: 12
    }],
    chart: [95, 92, 88, 84, 80, 78]
  }];
  return raw.map(function (s) {
    return {
      id: s.sectionId,
      sectionId: s.sectionId,
      routeId: s.routeId,
      name: s.name,
      score: s.score,
      remainingLifeMonths: s.remainingLifeMonths,
      recommend: s.recommend,
      model: s.model,
      pci: s.pci,
      traffic: s.traffic,
      material: s.material,
      ageYears: s.ageYears,
      weatherAgg: s.weatherAgg,
      repairHistory: s.repairHistory,
      predictedAt: now,
      drivers: s.drivers,
      chart: s.chart,
      note: '',
      isActive: true,
      createdAt: now,
      updatedAt: now
    };
  });
}
function seedAudit(sectionId) {
  var t = Date.now();
  return [{
    at: new Date(t - 86400000 * 2).toISOString(),
    score: 80,
    model: 'gpt-4o-mini',
    raw: "{\"sectionId\":\"".concat(sectionId, "\",\"score\":80}")
  }, {
    at: new Date(t - 86400000 * 7).toISOString(),
    score: 76,
    model: 'gpt-4o-mini',
    raw: "{\"sectionId\":\"".concat(sectionId, "\",\"score\":76}")
  }, {
    at: new Date(t - 86400000 * 14).toISOString(),
    score: 71,
    model: 'gpt-4o-mini',
    raw: "{\"sectionId\":\"".concat(sectionId, "\",\"score\":71}")
  }];
}
function rePredict(section) {
  var delta = Math.floor(Math.random() * 7) - 2;
  var score = Math.max(0, Math.min(100, section.score + delta));
  var recommend = 'watch';
  if (score >= 70) recommend = 'major_rehab';else if (score >= 50) recommend = 'routine';
  return _objectSpread(_objectSpread({}, section), {}, {
    score: score,
    remainingLifeMonths: Math.max(3, section.remainingLifeMonths - Math.floor(Math.random() * 3)),
    recommend: recommend,
    predictedAt: new Date().toISOString(),
    model: 'gpt-4o-mini',
    updatedAt: new Date().toISOString()
  });
}
function loadNotesMap() {
  try {
    return JSON.parse(localStorage.getItem(NOTES_KEY) || '{}');
  } catch (_unused2) {
    return {};
  }
}
function saveNotesMap(map) {
  localStorage.setItem(NOTES_KEY, JSON.stringify(map));
}
function loadAuditsMap() {
  try {
    return JSON.parse(localStorage.getItem(AUDIT_KEY) || '{}');
  } catch (_unused3) {
    return {};
  }
}
function saveAuditsMap(map) {
  localStorage.setItem(AUDIT_KEY, JSON.stringify(map));
}
function ensureSeed() {
  if (typeof localStorage === 'undefined') return;
  if (localStorage.getItem(SEEDED) === '1') return;
  var existing = localStorage.getItem(KEY);
  if (!existing) {
    saveRows(seedSections());
    var audits = {};
    seedSections().forEach(function (s) {
      audits[s.sectionId] = seedAudit(s.sectionId);
    });
    saveAuditsMap(audits);
  }
  localStorage.setItem(SEEDED, '1');
}
function loadRows() {
  try {
    ensureSeed();
    var raw = localStorage.getItem(KEY);
    if (!raw) return [];
    var rows = JSON.parse(raw);
    var notes = loadNotesMap();
    return rows.map(function (r) {
      var _ref4, _notes$r$sectionId, _r$drivers, _r$chart;
      return _objectSpread(_objectSpread({}, r), {}, {
        id: r.id || r.sectionId,
        sectionId: r.sectionId || r.id,
        note: (_ref4 = (_notes$r$sectionId = notes[r.sectionId]) !== null && _notes$r$sectionId !== void 0 ? _notes$r$sectionId : r.note) !== null && _ref4 !== void 0 ? _ref4 : '',
        drivers: (_r$drivers = r.drivers) !== null && _r$drivers !== void 0 ? _r$drivers : [],
        chart: (_r$chart = r.chart) !== null && _r$chart !== void 0 ? _r$chart : [],
        isActive: r.isActive !== false
      });
    });
  } catch (_unused4) {
    return [];
  }
}
function saveRows(rows) {
  localStorage.setItem(KEY, JSON.stringify(rows));
}
function updateNoteLocal(sectionId, note) {
  var rows = loadRows();
  var idx = rows.findIndex(function (r) {
    return r.sectionId === sectionId || r.id === sectionId;
  });
  if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y \u0111o\u1EA1n ".concat(sectionId));
  var next = _objectSpread(_objectSpread({}, rows[idx]), {}, {
    note: note,
    updatedAt: new Date().toISOString()
  });
  var copy = (0,toConsumableArray/* default */.A)(rows);
  copy[idx] = next;
  saveRows(copy);
  var notes = loadNotesMap();
  notes[next.sectionId] = note;
  saveNotesMap(notes);
  return next;
}
function appendAudit(sectionId, entry) {
  var _map$sectionId;
  var map = loadAuditsMap();
  var list = (_map$sectionId = map[sectionId]) !== null && _map$sectionId !== void 0 ? _map$sectionId : seedAudit(sectionId);
  map[sectionId] = [entry].concat((0,toConsumableArray/* default */.A)(list));
  saveAuditsMap(map);
}
function getHistoryLocal(sectionId) {
  var _map$sectionId2;
  ensureSeed();
  var map = loadAuditsMap();
  if (!map[sectionId]) {
    map[sectionId] = seedAudit(sectionId);
    saveAuditsMap(map);
  }
  return (_map$sectionId2 = map[sectionId]) !== null && _map$sectionId2 !== void 0 ? _map$sectionId2 : [];
}
function filterRows(rows, f) {
  var _f$routeId;
  var routeId = ((_f$routeId = f.routeId) !== null && _f$routeId !== void 0 ? _f$routeId : 'ALL').trim();
  var scoreMin = Number(f.scoreMin) || 0;
  var list = rows.filter(function (r) {
    if (r.isActive === false) return false;
    if (routeId && routeId !== 'ALL' && r.routeId !== routeId) return false;
    if (r.score < scoreMin) return false;
    return true;
  });
  var sortDesc = f.sortDesc !== false;
  list = list.sort(function (a, b) {
    return sortDesc ? b.score - a.score : a.score - b.score;
  });
  var topN = Number(f.topN);
  if (topN > 0) list = list.slice(0, topN);
  return list.map(function (s, i) {
    return _objectSpread(_objectSpread({}, s), {}, {
      rank: i + 1
    });
  });
}
function computeKpi(list, horizonMonths) {
  var avg = list.length ? Math.round(list.reduce(function (s, x) {
    return s + x.score;
  }, 0) / list.length) : 0;
  return {
    count: list.length,
    avgScore: avg,
    majorRehabCount: list.filter(function (x) {
      return x.recommend === 'major_rehab';
    }).length,
    horizonMonths: horizonMonths || 12
  };
}
function nextSectionId(rows) {
  var max = 0;
  rows.forEach(function (r) {
    var m = /^SEC-(\d+)$/i.exec(r.sectionId);
    if (m) {
      var n = Number(m[1]);
      if (!Number.isNaN(n) && n > max) max = n;
    }
  });
  return "SEC-".concat(String(max + 1).padStart(3, '0'));
}
// EXTERNAL MODULE: ./src/hooks/useCatalogUiSchema.ts
var useCatalogUiSchema = __webpack_require__(3457);
// EXTERNAL MODULE: ./src/services/catalogUiSchema/catalogUiSchemaService.ts
var catalogUiSchemaService = __webpack_require__(7676);
// EXTERNAL MODULE: ./src/services/api.ts
var api = __webpack_require__(8724);
;// ./src/services/predict/endpoint.ts



var BASE = '/ai-vision/predict';
function normalizePaged(raw, params) {
  var _params$page, _params$pageSize, _raw$items, _raw$totalCount, _raw$page, _raw$pageSize, _raw$totalPages, _raw$kpi, _params$horizonMonths2;
  var page = (_params$page = params === null || params === void 0 ? void 0 : params.page) !== null && _params$page !== void 0 ? _params$page : 1;
  var pageSize = (_params$pageSize = params === null || params === void 0 ? void 0 : params.pageSize) !== null && _params$pageSize !== void 0 ? _params$pageSize : 50;
  if (Array.isArray(raw)) {
    var _params$horizonMonths;
    return {
      items: raw,
      totalCount: raw.length,
      page: 1,
      pageSize: raw.length || pageSize,
      totalPages: 1,
      kpi: {
        count: raw.length,
        avgScore: raw.length ? Math.round(raw.reduce(function (s, x) {
          return s + x.score;
        }, 0) / raw.length) : 0,
        majorRehabCount: raw.filter(function (x) {
          return x.recommend === 'major_rehab';
        }).length,
        horizonMonths: (_params$horizonMonths = params === null || params === void 0 ? void 0 : params.horizonMonths) !== null && _params$horizonMonths !== void 0 ? _params$horizonMonths : 12
      }
    };
  }
  var items = (_raw$items = raw === null || raw === void 0 ? void 0 : raw.items) !== null && _raw$items !== void 0 ? _raw$items : [];
  var totalCount = (_raw$totalCount = raw === null || raw === void 0 ? void 0 : raw.totalCount) !== null && _raw$totalCount !== void 0 ? _raw$totalCount : items.length;
  var p = (_raw$page = raw === null || raw === void 0 ? void 0 : raw.page) !== null && _raw$page !== void 0 ? _raw$page : page;
  var ps = (_raw$pageSize = raw === null || raw === void 0 ? void 0 : raw.pageSize) !== null && _raw$pageSize !== void 0 ? _raw$pageSize : pageSize;
  var totalPages = (_raw$totalPages = raw === null || raw === void 0 ? void 0 : raw.totalPages) !== null && _raw$totalPages !== void 0 ? _raw$totalPages : Math.max(1, Math.ceil(totalCount / Math.max(ps, 1)));
  return {
    items: items,
    totalCount: totalCount,
    page: p,
    pageSize: ps,
    totalPages: totalPages,
    kpi: (_raw$kpi = raw === null || raw === void 0 ? void 0 : raw.kpi) !== null && _raw$kpi !== void 0 ? _raw$kpi : {
      count: items.length,
      avgScore: items.length ? Math.round(items.reduce(function (s, x) {
        return s + x.score;
      }, 0) / items.length) : 0,
      majorRehabCount: items.filter(function (x) {
        return x.recommend === 'major_rehab';
      }).length,
      horizonMonths: (_params$horizonMonths2 = params === null || params === void 0 ? void 0 : params.horizonMonths) !== null && _params$horizonMonths2 !== void 0 ? _params$horizonMonths2 : 12
    }
  };
}
var predictEndpoint = {
  getPriorityList: function () {
    var _getPriorityList = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(params) {
      var _params$page2, _params$pageSize2;
      var qs, res;
      return regenerator_default().wrap(function (_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            qs = new URLSearchParams();
            if (params !== null && params !== void 0 && params.routeId) qs.set('routeId', params.routeId);
            if ((params === null || params === void 0 ? void 0 : params.horizonMonths) != null) qs.set('horizonMonths', String(params.horizonMonths));
            if ((params === null || params === void 0 ? void 0 : params.topN) != null) qs.set('topN', String(params.topN));
            if ((params === null || params === void 0 ? void 0 : params.scoreMin) != null) qs.set('scoreMin', String(params.scoreMin));
            qs.set('page', String((_params$page2 = params === null || params === void 0 ? void 0 : params.page) !== null && _params$page2 !== void 0 ? _params$page2 : 1));
            qs.set('pageSize', String((_params$pageSize2 = params === null || params === void 0 ? void 0 : params.pageSize) !== null && _params$pageSize2 !== void 0 ? _params$pageSize2 : 50));
            if ((params === null || params === void 0 ? void 0 : params.sortDesc) != null) qs.set('sortDesc', String(params.sortDesc));
            _context.next = 1;
            return api/* apiClient */.u.get("".concat(BASE, "/priority-list?").concat(qs));
          case 1:
            res = _context.sent;
            return _context.abrupt("return", normalizePaged((0,api/* unwrap */.o)(res), params));
          case 2:
          case "end":
            return _context.stop();
        }
      }, _callee);
    }));
    function getPriorityList(_x) {
      return _getPriorityList.apply(this, arguments);
    }
    return getPriorityList;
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
  getBySectionId: function () {
    var _getBySectionId = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3(sectionId) {
      var res;
      return regenerator_default().wrap(function (_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            _context3.next = 1;
            return api/* apiClient */.u.get("".concat(BASE, "/sections/").concat(encodeURIComponent(sectionId)));
          case 1:
            res = _context3.sent;
            return _context3.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context3.stop();
        }
      }, _callee3);
    }));
    function getBySectionId(_x2) {
      return _getBySectionId.apply(this, arguments);
    }
    return getBySectionId;
  }(),
  predictSection: function () {
    var _predictSection = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4(sectionId) {
      var res;
      return regenerator_default().wrap(function (_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            _context4.next = 1;
            return api/* apiClient */.u.post("".concat(BASE, "/sections/").concat(encodeURIComponent(sectionId)), {});
          case 1:
            res = _context4.sent;
            return _context4.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context4.stop();
        }
      }, _callee4);
    }));
    function predictSection(_x3) {
      return _predictSection.apply(this, arguments);
    }
    return predictSection;
  }(),
  batchPredict: function () {
    var _batchPredict = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee5(data) {
      var res;
      return regenerator_default().wrap(function (_context5) {
        while (1) switch (_context5.prev = _context5.next) {
          case 0:
            _context5.next = 1;
            return api/* apiClient */.u.post("".concat(BASE, "/batch"), data !== null && data !== void 0 ? data : {});
          case 1:
            res = _context5.sent;
            return _context5.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context5.stop();
        }
      }, _callee5);
    }));
    function batchPredict(_x4) {
      return _batchPredict.apply(this, arguments);
    }
    return batchPredict;
  }(),
  getHistory: function () {
    var _getHistory = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee6(sectionId) {
      var res;
      return regenerator_default().wrap(function (_context6) {
        while (1) switch (_context6.prev = _context6.next) {
          case 0:
            _context6.next = 1;
            return api/* apiClient */.u.get("".concat(BASE, "/sections/").concat(encodeURIComponent(sectionId), "/history"));
          case 1:
            res = _context6.sent;
            return _context6.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context6.stop();
        }
      }, _callee6);
    }));
    function getHistory(_x5) {
      return _getHistory.apply(this, arguments);
    }
    return getHistory;
  }(),
  updateNote: function () {
    var _updateNote = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee7(sectionId, data) {
      var res;
      return regenerator_default().wrap(function (_context7) {
        while (1) switch (_context7.prev = _context7.next) {
          case 0:
            _context7.next = 1;
            return api/* apiClient */.u.put("".concat(BASE, "/sections/").concat(encodeURIComponent(sectionId), "/note"), data);
          case 1:
            res = _context7.sent;
            return _context7.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context7.stop();
        }
      }, _callee7);
    }));
    function updateNote(_x6, _x7) {
      return _updateNote.apply(this, arguments);
    }
    return updateNote;
  }(),
  create: function () {
    var _create = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee8(data) {
      var res;
      return regenerator_default().wrap(function (_context8) {
        while (1) switch (_context8.prev = _context8.next) {
          case 0:
            _context8.next = 1;
            return api/* apiClient */.u.post("".concat(BASE, "/sections"), data);
          case 1:
            res = _context8.sent;
            return _context8.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context8.stop();
        }
      }, _callee8);
    }));
    function create(_x8) {
      return _create.apply(this, arguments);
    }
    return create;
  }(),
  delete: function () {
    var _delete2 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee9(sectionId) {
      return regenerator_default().wrap(function (_context9) {
        while (1) switch (_context9.prev = _context9.next) {
          case 0:
            _context9.next = 1;
            return api/* apiClient */.u.delete("".concat(BASE, "/sections/").concat(encodeURIComponent(sectionId)));
          case 1:
          case "end":
            return _context9.stop();
        }
      }, _callee9);
    }));
    function _delete(_x9) {
      return _delete2.apply(this, arguments);
    }
    return _delete;
  }()
};
;// ./src/services/predict/predictService.ts




function predictService_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function predictService_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? predictService_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : predictService_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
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
  var _params$page, _params$pageSize, _params$horizonMonths;
  var page = (_params$page = params === null || params === void 0 ? void 0 : params.page) !== null && _params$page !== void 0 ? _params$page : 1;
  var pageSize = (_params$pageSize = params === null || params === void 0 ? void 0 : params.pageSize) !== null && _params$pageSize !== void 0 ? _params$pageSize : 50;
  var horizonMonths = (_params$horizonMonths = params === null || params === void 0 ? void 0 : params.horizonMonths) !== null && _params$horizonMonths !== void 0 ? _params$horizonMonths : 12;
  var filtered = filterRows(loadRows(), {
    routeId: params === null || params === void 0 ? void 0 : params.routeId,
    horizonMonths: horizonMonths,
    topN: params === null || params === void 0 ? void 0 : params.topN,
    scoreMin: params === null || params === void 0 ? void 0 : params.scoreMin,
    sortDesc: params === null || params === void 0 ? void 0 : params.sortDesc
  });
  var start = (page - 1) * pageSize;
  var items = filtered.slice(start, start + pageSize);
  var totalCount = filtered.length;
  return {
    items: items,
    totalCount: totalCount,
    page: page,
    pageSize: pageSize,
    totalPages: Math.max(1, Math.ceil(totalCount / pageSize)),
    kpi: computeKpi(filtered, horizonMonths)
  };
}
function findRow(sectionId) {
  var row = loadRows().find(function (r) {
    return r.sectionId === sectionId || r.id === sectionId;
  });
  if (!row || row.isActive === false) {
    throw new Error("Kh\xF4ng t\xECm th\u1EA5y \u0111o\u1EA1n ".concat(sectionId));
  }
  return row;
}
function saveRePredict(sectionId) {
  var rows = loadRows();
  var idx = rows.findIndex(function (r) {
    return r.sectionId === sectionId || r.id === sectionId;
  });
  if (idx < 0 || rows[idx].isActive === false) {
    throw new Error("Kh\xF4ng t\xECm th\u1EA5y \u0111o\u1EA1n ".concat(sectionId));
  }
  var next = rePredict(rows[idx]);
  var copy = (0,toConsumableArray/* default */.A)(rows);
  copy[idx] = next;
  saveRows(copy);
  appendAudit(next.sectionId, {
    at: next.predictedAt,
    score: next.score,
    model: next.model,
    raw: JSON.stringify({
      sectionId: next.sectionId,
      score: next.score
    })
  });
  return next;
}
var predictService = {
  getPriorityList: function getPriorityList(params) {
    return withFallback(function () {
      return predictEndpoint.getPriorityList(params);
    }, function () {
      return localList(params);
    });
  },
  getInitData: function getInitData() {
    return withFallback(function () {
      return predictEndpoint.getInitData();
    }, function () {
      return DEFAULT_INIT;
    });
  },
  getBySectionId: function getBySectionId(sectionId) {
    return withFallback(function () {
      return predictEndpoint.getBySectionId(sectionId);
    }, function () {
      return findRow(sectionId);
    });
  },
  predictSection: function predictSection(sectionId) {
    return withFallback(function () {
      return predictEndpoint.predictSection(sectionId);
    }, function () {
      return saveRePredict(sectionId);
    });
  },
  batchPredict: function batchPredict(data) {
    return withFallback(function () {
      return predictEndpoint.batchPredict(data);
    }, function () {
      var rows = loadRows();
      var routeId = data === null || data === void 0 ? void 0 : data.routeId;
      var targets = rows.filter(function (r) {
        return r.isActive !== false;
      });
      if (routeId && routeId !== 'ALL') {
        targets = targets.filter(function (r) {
          return r.routeId === routeId;
        });
      }
      var topN = data === null || data === void 0 ? void 0 : data.topN;
      if (topN && topN > 0) {
        targets = (0,toConsumableArray/* default */.A)(targets).sort(function (a, b) {
          return b.score - a.score;
        }).slice(0, topN);
      }
      var ids = new Set(targets.map(function (t) {
        return t.sectionId;
      }));
      var nextRows = rows.map(function (r) {
        if (!ids.has(r.sectionId)) return r;
        var updated = rePredict(r);
        appendAudit(updated.sectionId, {
          at: updated.predictedAt,
          score: updated.score,
          model: updated.model,
          raw: JSON.stringify({
            sectionId: updated.sectionId,
            score: updated.score
          })
        });
        return updated;
      });
      saveRows(nextRows);
      return localList({
        routeId: data === null || data === void 0 ? void 0 : data.routeId,
        topN: data === null || data === void 0 ? void 0 : data.topN,
        page: 1,
        pageSize: 50
      });
    });
  },
  getHistory: function getHistory(sectionId) {
    return withFallback(function () {
      return predictEndpoint.getHistory(sectionId);
    }, function () {
      return getHistoryLocal(sectionId);
    });
  },
  updateNote: function updateNote(sectionId, data) {
    return withFallback(function () {
      return predictEndpoint.updateNote(sectionId, data);
    }, function () {
      var _data$note;
      return updateNoteLocal(sectionId, (_data$note = data.note) !== null && _data$note !== void 0 ? _data$note : '');
    });
  },
  create: function create(data) {
    return withFallback(function () {
      return predictEndpoint.create(data);
    }, function () {
      var _data$pci, _data$traffic, _data$material, _data$ageYears, _data$weatherAgg, _data$repairHistory, _data$note2;
      var rows = loadRows();
      var sectionId = (data.sectionId || nextSectionId(rows)).trim();
      if (rows.some(function (r) {
        return r.sectionId === sectionId && r.isActive !== false;
      })) {
        throw new Error("\u0110o\u1EA1n ".concat(sectionId, " \u0111\xE3 t\u1ED3n t\u1EA1i."));
      }
      var now = new Date().toISOString();
      var row = {
        id: sectionId,
        sectionId: sectionId,
        routeId: data.routeId.trim() || 'QL1A',
        name: data.name.trim() || "".concat(data.routeId, " \xB7 \u0111o\u1EA1n m\u1EDBi"),
        score: 50,
        remainingLifeMonths: 24,
        recommend: 'watch',
        model: 'gpt-4o-mini',
        pci: (_data$pci = data.pci) !== null && _data$pci !== void 0 ? _data$pci : 70,
        traffic: (_data$traffic = data.traffic) !== null && _data$traffic !== void 0 ? _data$traffic : 10000,
        material: ((_data$material = data.material) === null || _data$material === void 0 ? void 0 : _data$material.trim()) || 'BTN',
        ageYears: (_data$ageYears = data.ageYears) !== null && _data$ageYears !== void 0 ? _data$ageYears : 5,
        weatherAgg: ((_data$weatherAgg = data.weatherAgg) === null || _data$weatherAgg === void 0 ? void 0 : _data$weatherAgg.trim()) || 'ổn định',
        repairHistory: ((_data$repairHistory = data.repairHistory) === null || _data$repairHistory === void 0 ? void 0 : _data$repairHistory.trim()) || '0 SC / 24 tháng',
        predictedAt: now,
        drivers: [{
          key: 'pci',
          weight: 30
        }, {
          key: 'traffic',
          weight: 25
        }, {
          key: 'age',
          weight: 20
        }, {
          key: 'weather',
          weight: 15
        }, {
          key: 'material',
          weight: 10
        }],
        chart: [90, 85, 80, 75, 72, 70],
        note: ((_data$note2 = data.note) === null || _data$note2 === void 0 ? void 0 : _data$note2.trim()) || '',
        isActive: true,
        createdAt: now,
        updatedAt: now
      };
      saveRows([row].concat((0,toConsumableArray/* default */.A)(rows)));
      appendAudit(sectionId, {
        at: now,
        score: row.score,
        model: row.model,
        raw: JSON.stringify({
          sectionId: sectionId,
          score: row.score,
          created: true
        })
      });
      return row;
    });
  },
  delete: function _delete(sectionId) {
    return withFallback(function () {
      return predictEndpoint.delete(sectionId);
    }, function () {
      var rows = loadRows();
      var idx = rows.findIndex(function (r) {
        return r.sectionId === sectionId || r.id === sectionId;
      });
      if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y \u0111o\u1EA1n ".concat(sectionId));
      var copy = (0,toConsumableArray/* default */.A)(rows);
      copy[idx] = predictService_objectSpread(predictService_objectSpread({}, copy[idx]), {}, {
        isActive: false,
        updatedAt: new Date().toISOString()
      });
      saveRows(copy);
    });
  }
};
// EXTERNAL MODULE: ./src/dev/isPermissionsLocalMode.ts
var isPermissionsLocalMode = __webpack_require__(8495);
;// ./src/services/predict/permissions.ts

var PREDICT_PERMS = {
  read: 'rmms-ai-vision:predict:read',
  create: 'rmms-ai-vision:predict:write',
  update: 'rmms-ai-vision:predict:write',
  delete: 'rmms-ai-vision:predict:write',
  run: 'rmms-ai-vision:predict:run'
};
function hasPredictPermission(code) {
  if ((0,isPermissionsLocalMode/* isPermissionsLocalModeActive */.z)()) return true;
  var bag = window.__LINM_PERMS__;
  if (!bag) return true;
  return bag[code] === true;
}
function predictPermissions() {
  return {
    canRead: hasPredictPermission(PREDICT_PERMS.read),
    canCreate: hasPredictPermission(PREDICT_PERMS.create),
    canUpdate: hasPredictPermission(PREDICT_PERMS.update),
    canDelete: hasPredictPermission(PREDICT_PERMS.delete),
    canRun: hasPredictPermission(PREDICT_PERMS.run)
  };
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./src/pages/PredictListPage/PredictFormSlideout.module.css
var PredictFormSlideout_module = __webpack_require__(1760);
;// ./src/pages/PredictListPage/PredictFormSlideout.module.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(PredictFormSlideout_module/* default */.A, options);




       /* harmony default export */ const PredictListPage_PredictFormSlideout_module = (PredictFormSlideout_module/* default */.A && PredictFormSlideout_module/* default */.A.locals ? PredictFormSlideout_module/* default */.A.locals : undefined);

// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(4848);
;// ./src/pages/PredictListPage/PredictFormSlideout.tsx




function PredictFormSlideout_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function PredictFormSlideout_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? PredictFormSlideout_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : PredictFormSlideout_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;









var MODE_TITLE = {
  view: 'Chi tiết dự báo đoạn',
  edit: 'Sửa ghi chú dự báo'
};
function ViewField(_ref) {
  var label = _ref.label,
    children = _ref.children;
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: PredictListPage_PredictFormSlideout_module.viewField,
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("dt", {
      className: PredictListPage_PredictFormSlideout_module.viewLabel,
      children: label
    }), /*#__PURE__*/(0,jsx_runtime.jsx)("dd", {
      className: PredictListPage_PredictFormSlideout_module.viewValue,
      children: children
    })]
  });
}
var PredictFormSlideout = function PredictFormSlideout(_ref2) {
  var _row$sectionId, _row$recommend, _row$drivers, _row$drivers2, _row$chart2;
  var open = _ref2.open,
    mode = _ref2.mode,
    editing = _ref2.editing,
    initOptions = _ref2.initOptions,
    onClose = _ref2.onClose,
    onSaved = _ref2.onSaved,
    onModeChange = _ref2.onModeChange,
    onPredictOne = _ref2.onPredictOne;
  var dispatch = (0,react_redux/* useDispatch */.wA)();
  var perms = predictPermissions();
  var readOnly = mode === 'view';
  var _useState = (0,external_react_.useState)(null),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    row = _useState2[0],
    setRow = _useState2[1];
  var _useState3 = (0,external_react_.useState)(''),
    _useState4 = (0,slicedToArray/* default */.A)(_useState3, 2),
    note = _useState4[0],
    setNote = _useState4[1];
  var _useState5 = (0,external_react_.useState)([]),
    _useState6 = (0,slicedToArray/* default */.A)(_useState5, 2),
    audits = _useState6[0],
    setAudits = _useState6[1];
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
    predicting = _useState10[0],
    setPredicting = _useState10[1];
  var _useState11 = (0,external_react_.useState)(false),
    _useState12 = (0,slicedToArray/* default */.A)(_useState11, 2),
    dirty = _useState12[0],
    setDirty = _useState12[1];
  var _useLeaveConfirm = (0,dist/* useLeaveConfirm */.b5S)({
      isDirty: dirty && !readOnly
    }),
    guardedNavigate = _useLeaveConfirm.guardedNavigate,
    leaveConfirmModalProps = _useLeaveConfirm.leaveConfirmModalProps;
  var labelDriver = function labelDriver(key) {
    return driverLabel(key, initOptions.drivers);
  };
  var labelRecommend = function labelRecommend(value) {
    var _hit$label;
    var hit = initOptions.recommends.find(function (o) {
      return o.value === value;
    });
    return (_hit$label = hit === null || hit === void 0 ? void 0 : hit.label) !== null && _hit$label !== void 0 ? _hit$label : recommendLabel(value);
  };
  (0,external_react_.useEffect)(function () {
    if (!open || !editing) return;
    var cancelled = false;
    var boot = /*#__PURE__*/function () {
      var _ref3 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
        var _dto$note, dto, history;
        return regenerator_default().wrap(function (_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              setLoading(true);
              setDirty(false);
              _context.prev = 1;
              _context.next = 2;
              return predictService.getBySectionId(editing.sectionId).catch(function () {
                return editing;
              });
            case 2:
              dto = _context.sent;
              _context.next = 3;
              return predictService.getHistory(editing.sectionId).catch(function () {
                return [];
              });
            case 3:
              history = _context.sent;
              if (!cancelled) {
                _context.next = 4;
                break;
              }
              return _context.abrupt("return");
            case 4:
              setRow(dto);
              setNote((_dto$note = dto.note) !== null && _dto$note !== void 0 ? _dto$note : '');
              setAudits(history);
            case 5:
              _context.prev = 5;
              if (!cancelled) setLoading(false);
              return _context.finish(5);
            case 6:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [[1,, 5, 6]]);
      }));
      return function boot() {
        return _ref3.apply(this, arguments);
      };
    }();
    void boot();
    return function () {
      cancelled = true;
    };
  }, [open, editing, mode]);
  var scoreCls = (0,external_react_.useMemo)(function () {
    if (!row) return PredictListPage_PredictFormSlideout_module.stOk;
    var c = scoreClass(row.score);
    if (c === 'stBad') return PredictListPage_PredictFormSlideout_module.stBad;
    if (c === 'stWarn') return PredictListPage_PredictFormSlideout_module.stWarn;
    return PredictListPage_PredictFormSlideout_module.stOk;
  }, [row]);
  var chartMax = (0,external_react_.useMemo)(function () {
    var _row$chart;
    var vals = (_row$chart = row === null || row === void 0 ? void 0 : row.chart) !== null && _row$chart !== void 0 ? _row$chart : [];
    return Math.max.apply(Math, (0,toConsumableArray/* default */.A)(vals).concat([1]));
  }, [row]);
  var handleClose = function handleClose() {
    guardedNavigate(function () {
      return onClose();
    });
  };
  var handleSaveNote = /*#__PURE__*/function () {
    var _ref4 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2() {
      var saved, _t;
      return regenerator_default().wrap(function (_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            if (row) {
              _context2.next = 1;
              break;
            }
            return _context2.abrupt("return");
          case 1:
            setSaving(true);
            _context2.prev = 2;
            _context2.next = 3;
            return predictService.updateNote(row.sectionId, {
              note: note
            });
          case 3:
            saved = _context2.sent;
            setDirty(false);
            setRow(saved);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Đã lưu ghi chú.',
              type: 'success'
            });
            onSaved(saved);
            _context2.next = 5;
            break;
          case 4:
            _context2.prev = 4;
            _t = _context2["catch"](2);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t instanceof Error ? _t.message : 'Lưu ghi chú thất bại.',
              type: 'error'
            });
          case 5:
            _context2.prev = 5;
            setSaving(false);
            return _context2.finish(5);
          case 6:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[2, 4, 5, 6]]);
    }));
    return function handleSaveNote() {
      return _ref4.apply(this, arguments);
    };
  }();
  var handleAttachPlan = function handleAttachPlan() {
    (0,dist/* dispatchAppToast */.tWi)(dispatch, {
      message: 'Gắn kế hoạch bảo trì sẽ có ở phiên bản sau.',
      type: 'info'
    });
  };
  var handleMajorRehab = function handleMajorRehab() {
    (0,dist/* dispatchAppToast */.tWi)(dispatch, {
      message: 'Đã ghi nhận ưu tiên đại tu (stub).',
      type: 'info'
    });
  };
  var handleRerun = /*#__PURE__*/function () {
    var _ref5 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3() {
      var dto, history;
      return regenerator_default().wrap(function (_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            if (!(!row || !perms.canRun)) {
              _context3.next = 1;
              break;
            }
            return _context3.abrupt("return");
          case 1:
            setPredicting(true);
            _context3.prev = 2;
            _context3.next = 3;
            return onPredictOne(row);
          case 3:
            _context3.next = 4;
            return predictService.getBySectionId(row.sectionId);
          case 4:
            dto = _context3.sent;
            _context3.next = 5;
            return predictService.getHistory(row.sectionId);
          case 5:
            history = _context3.sent;
            setRow(dto);
            setAudits(history);
          case 6:
            _context3.prev = 6;
            setPredicting(false);
            return _context3.finish(6);
          case 7:
          case "end":
            return _context3.stop();
        }
      }, _callee3, null, [[2,, 6, 7]]);
    }));
    return function handleRerun() {
      return _ref5.apply(this, arguments);
    };
  }();
  var handleCopyId = /*#__PURE__*/function () {
    var _ref6 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4() {
      var _t2;
      return regenerator_default().wrap(function (_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            if (row) {
              _context4.next = 1;
              break;
            }
            return _context4.abrupt("return");
          case 1:
            _context4.prev = 1;
            _context4.next = 2;
            return navigator.clipboard.writeText(row.sectionId);
          case 2:
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Đã copy mã đoạn.',
              type: 'success'
            });
            _context4.next = 4;
            break;
          case 3:
            _context4.prev = 3;
            _t2 = _context4["catch"](1);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Không copy được mã đoạn.',
              type: 'error'
            });
          case 4:
          case "end":
            return _context4.stop();
        }
      }, _callee4, null, [[1, 3]]);
    }));
    return function handleCopyId() {
      return _ref6.apply(this, arguments);
    };
  }();
  var titleNode = /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: PredictListPage_PredictFormSlideout_module.titleBlock,
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h2", {
      className: PredictListPage_PredictFormSlideout_module.title,
      children: MODE_TITLE[mode]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
      className: PredictListPage_PredictFormSlideout_module.modeHint,
      children: [(_row$sectionId = row === null || row === void 0 ? void 0 : row.sectionId) !== null && _row$sectionId !== void 0 ? _row$sectionId : '—', " \xB7 ", labelRecommend((_row$recommend = row === null || row === void 0 ? void 0 : row.recommend) !== null && _row$recommend !== void 0 ? _row$recommend : '')]
    }), /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
      className: PredictListPage_PredictFormSlideout_module.z1h,
      children: "D\u1EF1 b\xE1o b\u1EA3o tr\xEC \xB7 ghi ch\xFA th\u1EE7 c\xF4ng"
    })]
  });
  var sectionInfo = row ? readOnly ? /*#__PURE__*/(0,jsx_runtime.jsxs)("dl", {
    className: PredictListPage_PredictFormSlideout_module.viewList,
    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: "".concat(PredictListPage_PredictFormSlideout_module.viewField, " ").concat(PredictListPage_PredictFormSlideout_module.copyRow),
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("dt", {
        className: PredictListPage_PredictFormSlideout_module.viewLabel,
        children: "M\xE3 \u0111o\u1EA1n"
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("dd", {
        className: PredictListPage_PredictFormSlideout_module.viewValue,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("code", {
          children: row.sectionId
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
          type: "button",
          variant: "secondary",
          onClick: function onClick() {
            return void handleCopyId();
          },
          children: "Copy"
        })]
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "Tuy\u1EBFn",
      children: row.routeId
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "T\xEAn \u0111o\u1EA1n / Km",
      children: row.name
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "Score",
      children: /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: "".concat(PredictListPage_PredictFormSlideout_module.scoreBadge, " ").concat(scoreCls),
        children: row.score
      })
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "Tu\u1ED5i th\u1ECD c\xF2n l\u1EA1i (th\xE1ng)",
      children: row.remainingLifeMonths
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "Khuy\u1EBFn ngh\u1ECB",
      children: labelRecommend(row.recommend)
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "Model",
      children: row.model
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "D\u1EF1 b\xE1o l\xFAc",
      children: formatLocal(row.predictedAt)
    })]
  }) : /*#__PURE__*/(0,jsx_runtime.jsxs)("dl", {
    className: PredictListPage_PredictFormSlideout_module.viewList,
    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: "".concat(PredictListPage_PredictFormSlideout_module.viewField, " ").concat(PredictListPage_PredictFormSlideout_module.copyRow),
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("dt", {
        className: PredictListPage_PredictFormSlideout_module.viewLabel,
        children: "M\xE3 \u0111o\u1EA1n"
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("dd", {
        className: PredictListPage_PredictFormSlideout_module.viewValue,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("code", {
          children: row.sectionId
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
          type: "button",
          variant: "secondary",
          onClick: function onClick() {
            return void handleCopyId();
          },
          children: "Copy"
        })]
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "Tuy\u1EBFn",
      children: row.routeId
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "T\xEAn \u0111o\u1EA1n / Km",
      children: row.name
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "Score",
      children: /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: "".concat(PredictListPage_PredictFormSlideout_module.scoreBadge, " ").concat(scoreCls),
        children: row.score
      })
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "Tu\u1ED5i th\u1ECD c\xF2n l\u1EA1i (th\xE1ng)",
      children: row.remainingLifeMonths
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "Khuy\u1EBFn ngh\u1ECB",
      children: labelRecommend(row.recommend)
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "Model",
      children: row.model
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "D\u1EF1 b\xE1o l\xFAc",
      children: formatLocal(row.predictedAt)
    })]
  }) : null;
  var featureBlock = row ? readOnly ? /*#__PURE__*/(0,jsx_runtime.jsxs)("dl", {
    className: PredictListPage_PredictFormSlideout_module.viewList,
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "PCI",
      children: row.pci
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "L\u01B0u l\u01B0\u1EE3ng",
      children: row.traffic.toLocaleString('vi-VN')
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "V\u1EADt li\u1EC7u",
      children: row.material
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "Tu\u1ED5i CT (n\u0103m)",
      children: row.ageYears
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "Th\u1EDDi ti\u1EBFt",
      children: row.weatherAgg
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "L\u1ECBch s\u1EED SC",
      children: row.repairHistory
    })]
  }) : /*#__PURE__*/(0,jsx_runtime.jsxs)("dl", {
    className: PredictListPage_PredictFormSlideout_module.viewList,
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "PCI",
      children: row.pci
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "L\u01B0u l\u01B0\u1EE3ng",
      children: row.traffic.toLocaleString('vi-VN')
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "V\u1EADt li\u1EC7u",
      children: row.material
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "Tu\u1ED5i CT (n\u0103m)",
      children: row.ageYears
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "Th\u1EDDi ti\u1EBFt",
      children: row.weatherAgg
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(ViewField, {
      label: "L\u1ECBch s\u1EED SC",
      children: row.repairHistory
    })]
  }) : null;
  var body = loading || !row ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    className: PredictListPage_PredictFormSlideout_module.loading,
    children: "\u0110ang t\u1EA3i\u2026"
  }) : /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: PredictListPage_PredictFormSlideout_module.z2,
    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
        className: PredictListPage_PredictFormSlideout_module.sectionTitle,
        children: "Th\xF4ng tin \u0111o\u1EA1n"
      }), sectionInfo]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
        className: PredictListPage_PredictFormSlideout_module.sectionTitle,
        children: "\u0110\u1EB7c tr\u01B0ng \u0111o\u1EA1n"
      }), featureBlock]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
        className: PredictListPage_PredictFormSlideout_module.sectionTitle,
        children: "Drivers"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: PredictListPage_PredictFormSlideout_module.tableWrap,
        children: /*#__PURE__*/(0,jsx_runtime.jsxs)("table", {
          className: PredictListPage_PredictFormSlideout_module.dataTable,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("thead", {
            children: /*#__PURE__*/(0,jsx_runtime.jsxs)("tr", {
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                children: "Y\u1EBFu t\u1ED1"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                children: "Tr\u1ECDng s\u1ED1"
              })]
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("tbody", {
            children: ((_row$drivers = row.drivers) !== null && _row$drivers !== void 0 ? _row$drivers : []).length === 0 ? /*#__PURE__*/(0,jsx_runtime.jsx)("tr", {
              children: /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                colSpan: 2,
                children: "Kh\xF4ng c\xF3 drivers."
              })
            }) : ((_row$drivers2 = row.drivers) !== null && _row$drivers2 !== void 0 ? _row$drivers2 : []).map(function (d) {
              return /*#__PURE__*/(0,jsx_runtime.jsxs)("tr", {
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                  children: labelDriver(d.key)
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                  children: d.weight
                })]
              }, d.key);
            })
          })]
        })
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
        className: PredictListPage_PredictFormSlideout_module.sectionTitle,
        children: "Xu h\u01B0\u1EDBng PCI (stub)"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: PredictListPage_PredictFormSlideout_module.chartStub,
        children: ((_row$chart2 = row.chart) !== null && _row$chart2 !== void 0 ? _row$chart2 : []).map(function (v, i) {
          return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: PredictListPage_PredictFormSlideout_module.bar,
            style: {
              height: "".concat(Math.round(v / chartMax * 100), "%")
            },
            title: "T".concat(i + 1, ": PCI\u2248").concat(v),
            children: v
          }, "bar-".concat(i));
        })
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
        className: PredictListPage_PredictFormSlideout_module.sectionTitle,
        children: "Ghi ch\xFA khuy\u1EBFn ngh\u1ECB"
      }), readOnly ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: PredictListPage_PredictFormSlideout_module.noteDisplay,
        children: note.trim() ? note : '—'
      }) : /*#__PURE__*/(0,jsx_runtime.jsx)("textarea", {
        className: PredictListPage_PredictFormSlideout_module.noteArea,
        value: note,
        onChange: function onChange(e) {
          setNote(e.target.value);
          setDirty(true);
        },
        "data-testid": "rmms-predict-note"
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
        className: PredictListPage_PredictFormSlideout_module.sectionTitle,
        children: "L\u1ECBch s\u1EED d\u1EF1 b\xE1o"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: PredictListPage_PredictFormSlideout_module.tableWrap,
        children: /*#__PURE__*/(0,jsx_runtime.jsxs)("table", {
          className: PredictListPage_PredictFormSlideout_module.dataTable,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("thead", {
            children: /*#__PURE__*/(0,jsx_runtime.jsxs)("tr", {
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                children: "Th\u1EDDi \u0111i\u1EC3m"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                children: "Score"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                children: "Model"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                children: "Raw"
              })]
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("tbody", {
            children: audits.length === 0 ? /*#__PURE__*/(0,jsx_runtime.jsx)("tr", {
              children: /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                colSpan: 4,
                children: "Ch\u01B0a c\xF3 l\u1ECBch s\u1EED."
              })
            }) : audits.map(function (a, i) {
              return /*#__PURE__*/(0,jsx_runtime.jsxs)("tr", {
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                  children: formatLocal(a.at)
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                  children: a.score
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                  children: a.model
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                  children: /*#__PURE__*/(0,jsx_runtime.jsx)("code", {
                    children: a.raw
                  })
                })]
              }, "".concat(a.at, "-").concat(i));
            })
          })]
        })
      })]
    })]
  });
  var footer = /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    className: PredictListPage_PredictFormSlideout_module.z3,
    children: readOnly ? /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "secondary",
        onClick: handleClose,
        children: "\u0110\xF3ng"
      }), row && perms.canUpdate ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "primary",
        onClick: function onClick() {
          return onModeChange('edit');
        },
        children: "S\u1EEDa ghi ch\xFA"
      }) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "secondary",
        onClick: handleAttachPlan,
        children: "G\u1EAFn k\u1EBF ho\u1EA1ch BT"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "secondary",
        onClick: handleMajorRehab,
        children: "\u01AFu ti\xEAn \u0111\u1EA1i tu"
      }), row && perms.canRun ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "secondary",
        onClick: function onClick() {
          return void handleRerun();
        },
        loading: predicting,
        children: "Ch\u1EA1y l\u1EA1i"
      }) : null]
    }) : /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "secondary",
        onClick: handleClose,
        children: "H\u1EE7y"
      }), perms.canUpdate ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "primary",
        onClick: function onClick() {
          return void handleSaveNote();
        },
        loading: saving,
        children: "L\u01B0u ghi ch\xFA"
      }) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "secondary",
        onClick: handleAttachPlan,
        children: "G\u1EAFn k\u1EBF ho\u1EA1ch BT"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "secondary",
        onClick: handleMajorRehab,
        children: "\u01AFu ti\xEAn \u0111\u1EA1i tu"
      }), row && perms.canRun ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "secondary",
        onClick: function onClick() {
          return void handleRerun();
        },
        loading: predicting,
        children: "Ch\u1EA1y l\u1EA1i"
      }) : null]
    })
  });
  (0,useShellPageTitle/* useShellPageTitle */.D)(MODE_TITLE[mode]);
  return /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Slideout */.SZS, {
      isOpen: open,
      onClose: handleClose,
      title: titleNode,
      width: 820,
      customFooter: footer,
      "data-testid": "rmms-predict-form-slideout",
      children: body
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LeaveConfirmModal */.N24, PredictFormSlideout_objectSpread({}, leaveConfirmModalProps))]
  });
};
/* harmony default export */ const PredictListPage_PredictFormSlideout = (PredictFormSlideout);
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./src/pages/PredictListPage/PredictListPage.module.css
var PredictListPage_module = __webpack_require__(1158);
;// ./src/pages/PredictListPage/PredictListPage.module.css

      
      
      
      
      
      
      
      
      

var PredictListPage_module_options = {};

PredictListPage_module_options.styleTagTransform = (styleTagTransform_default());
PredictListPage_module_options.setAttributes = (setAttributesWithoutAttributes_default());
PredictListPage_module_options.insert = insertBySelector_default().bind(null, "head");
PredictListPage_module_options.domAPI = (styleDomAPI_default());
PredictListPage_module_options.insertStyleElement = (insertStyleElement_default());

var PredictListPage_module_update = injectStylesIntoStyleTag_default()(PredictListPage_module/* default */.A, PredictListPage_module_options);




       /* harmony default export */ const PredictListPage_PredictListPage_module = (PredictListPage_module/* default */.A && PredictListPage_module/* default */.A.locals ? PredictListPage_module/* default */.A.locals : undefined);

// EXTERNAL MODULE: ./src/pages/buildRmmsGenericToolbar.tsx
var buildRmmsGenericToolbar = __webpack_require__(5503);
;// ./src/pages/PredictListPage/PredictListPage.tsx





function PredictListPage_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function PredictListPage_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? PredictListPage_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : PredictListPage_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;












var TEST_ID = 'rmms-predict-list';
var PAGE_ID = 'predict';
var CATALOG_KIND = 'ai-predict';
var DEFAULT_PAGE_SIZE = 50;
var EMPTY_KPI = {
  count: 0,
  avgScore: 0,
  majorRehabCount: 0,
  horizonMonths: 12
};
var PredictListPage = function PredictListPage() {
  var dispatch = (0,react_redux/* useDispatch */.wA)();
  var catalogHistory = (0,dist/* useCatalogHistoryModal */.Sfw)();
  var perms = predictPermissions();
  var _useCatalogUiSchema = (0,useCatalogUiSchema/* useCatalogUiSchema */.k)(CATALOG_KIND),
    schema = _useCatalogUiSchema.schema,
    reloadSchema = _useCatalogUiSchema.reload;
  var _useState = (0,external_react_.useState)('ALL'),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    routeDraft = _useState2[0],
    setRouteDraft = _useState2[1];
  var _useState3 = (0,external_react_.useState)('12'),
    _useState4 = (0,slicedToArray/* default */.A)(_useState3, 2),
    horizonDraft = _useState4[0],
    setHorizonDraft = _useState4[1];
  var _useState5 = (0,external_react_.useState)('8'),
    _useState6 = (0,slicedToArray/* default */.A)(_useState5, 2),
    topNDraft = _useState6[0],
    setTopNDraft = _useState6[1];
  var _useState7 = (0,external_react_.useState)('0'),
    _useState8 = (0,slicedToArray/* default */.A)(_useState7, 2),
    scoreMinDraft = _useState8[0],
    setScoreMinDraft = _useState8[1];
  var _useState9 = (0,external_react_.useState)('ALL'),
    _useState0 = (0,slicedToArray/* default */.A)(_useState9, 2),
    routeId = _useState0[0],
    setRouteId = _useState0[1];
  var _useState1 = (0,external_react_.useState)(12),
    _useState10 = (0,slicedToArray/* default */.A)(_useState1, 2),
    horizonMonths = _useState10[0],
    setHorizonMonths = _useState10[1];
  var _useState11 = (0,external_react_.useState)(8),
    _useState12 = (0,slicedToArray/* default */.A)(_useState11, 2),
    topN = _useState12[0],
    setTopN = _useState12[1];
  var _useState13 = (0,external_react_.useState)(0),
    _useState14 = (0,slicedToArray/* default */.A)(_useState13, 2),
    scoreMin = _useState14[0],
    setScoreMin = _useState14[1];
  var _useState15 = (0,external_react_.useState)(true),
    _useState16 = (0,slicedToArray/* default */.A)(_useState15, 2),
    sortDesc = _useState16[0],
    setSortDesc = _useState16[1];
  var _useState17 = (0,external_react_.useState)(1),
    _useState18 = (0,slicedToArray/* default */.A)(_useState17, 2),
    page = _useState18[0],
    setPage = _useState18[1];
  var _useState19 = (0,external_react_.useState)(DEFAULT_PAGE_SIZE),
    _useState20 = (0,slicedToArray/* default */.A)(_useState19, 2),
    pageSize = _useState20[0],
    setPageSize = _useState20[1];
  var _useState21 = (0,external_react_.useState)([]),
    _useState22 = (0,slicedToArray/* default */.A)(_useState21, 2),
    items = _useState22[0],
    setItems = _useState22[1];
  var _useState23 = (0,external_react_.useState)(0),
    _useState24 = (0,slicedToArray/* default */.A)(_useState23, 2),
    totalCount = _useState24[0],
    setTotalCount = _useState24[1];
  var _useState25 = (0,external_react_.useState)(EMPTY_KPI),
    _useState26 = (0,slicedToArray/* default */.A)(_useState25, 2),
    kpi = _useState26[0],
    setKpi = _useState26[1];
  var _useState27 = (0,external_react_.useState)([]),
    _useState28 = (0,slicedToArray/* default */.A)(_useState27, 2),
    initRoutes = _useState28[0],
    setInitRoutes = _useState28[1];
  var _useState29 = (0,external_react_.useState)([]),
    _useState30 = (0,slicedToArray/* default */.A)(_useState29, 2),
    initRecommends = _useState30[0],
    setInitRecommends = _useState30[1];
  var _useState31 = (0,external_react_.useState)([]),
    _useState32 = (0,slicedToArray/* default */.A)(_useState31, 2),
    initDrivers = _useState32[0],
    setInitDrivers = _useState32[1];
  var _useState33 = (0,external_react_.useState)(null),
    _useState34 = (0,slicedToArray/* default */.A)(_useState33, 2),
    rowMenu = _useState34[0],
    setRowMenu = _useState34[1];
  var _useState35 = (0,external_react_.useState)(false),
    _useState36 = (0,slicedToArray/* default */.A)(_useState35, 2),
    configOpen = _useState36[0],
    setConfigOpen = _useState36[1];
  var _useState37 = (0,external_react_.useState)(false),
    _useState38 = (0,slicedToArray/* default */.A)(_useState37, 2),
    formOpen = _useState38[0],
    setFormOpen = _useState38[1];
  var _useState39 = (0,external_react_.useState)('view'),
    _useState40 = (0,slicedToArray/* default */.A)(_useState39, 2),
    formMode = _useState40[0],
    setFormMode = _useState40[1];
  var _useState41 = (0,external_react_.useState)(null),
    _useState42 = (0,slicedToArray/* default */.A)(_useState41, 2),
    editing = _useState42[0],
    setEditing = _useState42[1];
  var _useState43 = (0,external_react_.useState)(null),
    _useState44 = (0,slicedToArray/* default */.A)(_useState43, 2),
    deleteTarget = _useState44[0],
    setDeleteTarget = _useState44[1];
  var _useState45 = (0,external_react_.useState)(false),
    _useState46 = (0,slicedToArray/* default */.A)(_useState45, 2),
    batchBusy = _useState46[0],
    setBatchBusy = _useState46[1];
  var _useState47 = (0,external_react_.useState)(false),
    _useState48 = (0,slicedToArray/* default */.A)(_useState47, 2),
    createOpen = _useState48[0],
    setCreateOpen = _useState48[1];
  var _useState49 = (0,external_react_.useState)(''),
    _useState50 = (0,slicedToArray/* default */.A)(_useState49, 2),
    createRoute = _useState50[0],
    setCreateRoute = _useState50[1];
  var _useState51 = (0,external_react_.useState)(''),
    _useState52 = (0,slicedToArray/* default */.A)(_useState51, 2),
    createName = _useState52[0],
    setCreateName = _useState52[1];
  var _useState53 = (0,external_react_.useState)(false),
    _useState54 = (0,slicedToArray/* default */.A)(_useState53, 2),
    creating = _useState54[0],
    setCreating = _useState54[1];
  var _useServerPagedListLo = (0,dist/* useServerPagedListLoading */._W4)(),
    showTableLoading = _useServerPagedListLo.showTableLoading,
    pageLoading = _useServerPagedListLo.pageLoading,
    pulseSearch = _useServerPagedListLo.pulseSearch,
    setLoadingMode = _useServerPagedListLo.setLoadingMode,
    beginFetch = _useServerPagedListLo.beginFetch,
    endFetch = _useServerPagedListLo.endFetch;
  (0,external_react_.useEffect)(function () {
    void predictService.getInitData().then(function (d) {
      var _d$routes, _d$recommends, _d$drivers, _d$routes2;
      setInitRoutes((_d$routes = d.routes) !== null && _d$routes !== void 0 ? _d$routes : []);
      setInitRecommends((_d$recommends = d.recommends) !== null && _d$recommends !== void 0 ? _d$recommends : []);
      setInitDrivers((_d$drivers = d.drivers) !== null && _d$drivers !== void 0 ? _d$drivers : []);
      if (d.defaultHorizonMonths) setHorizonDraft(String(d.defaultHorizonMonths));
      if (d.defaultTopN) setTopNDraft(String(d.defaultTopN));
      var firstRoute = ((_d$routes2 = d.routes) !== null && _d$routes2 !== void 0 ? _d$routes2 : []).find(function (r) {
        return r.value !== 'ALL';
      });
      if (firstRoute) setCreateRoute(firstRoute.value);
    });
  }, []);
  var load = (0,external_react_.useCallback)(function () {
    beginFetch();
    predictService.getPriorityList({
      routeId: routeId || undefined,
      horizonMonths: horizonMonths,
      topN: topN,
      scoreMin: scoreMin,
      page: page,
      pageSize: pageSize,
      sortDesc: sortDesc
    }).then(function (res) {
      var _res$kpi;
      setItems(res.items);
      setTotalCount(res.totalCount);
      setKpi((_res$kpi = res.kpi) !== null && _res$kpi !== void 0 ? _res$kpi : PredictListPage_objectSpread(PredictListPage_objectSpread({}, EMPTY_KPI), {}, {
        horizonMonths: horizonMonths
      }));
    }).catch(function () {
      setItems([]);
      setTotalCount(0);
      setKpi(PredictListPage_objectSpread(PredictListPage_objectSpread({}, EMPTY_KPI), {}, {
        horizonMonths: horizonMonths
      }));
    }).finally(function () {
      return endFetch();
    });
  }, [routeId, horizonMonths, topN, scoreMin, page, pageSize, sortDesc, beginFetch, endFetch]);
  (0,external_react_.useEffect)(function () {
    var cancelled = false;
    var t = window.setTimeout(function () {
      if (!cancelled) load();
    }, 0);
    return function () {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [load]);
  var listSelection = (0,dist/* useErpListSelection */.tk)({
    rows: items,
    totalCount: totalCount,
    page: page,
    pageSize: pageSize,
    getRowId: function getRowId(r) {
      return r.sectionId || r.id;
    }
  });
  var activeRow = listSelection.activeRow,
    selectActiveRow = listSelection.selectActiveRow;
  var applyFilters = (0,external_react_.useCallback)(function () {
    pulseSearch(function () {
      setRouteId(routeDraft || 'ALL');
      setHorizonMonths(Math.max(1, Math.min(60, Number(horizonDraft) || 12)));
      setTopN(Math.max(1, Math.min(50, Number(topNDraft) || 8)));
      setScoreMin(Math.max(0, Math.min(100, Number(scoreMinDraft) || 0)));
      setPage(1);
    });
  }, [pulseSearch, routeDraft, horizonDraft, topNDraft, scoreMinDraft]);
  var clearFilters = (0,external_react_.useCallback)(function () {
    var defaultHorizon = horizonDraft || '12';
    var defaultTop = topNDraft || '8';
    setRouteDraft('ALL');
    setHorizonDraft(defaultHorizon);
    setTopNDraft(defaultTop);
    setScoreMinDraft('0');
    pulseSearch(function () {
      setRouteId('ALL');
      setHorizonMonths(Math.max(1, Math.min(60, Number(defaultHorizon) || 12)));
      setTopN(Math.max(1, Math.min(50, Number(defaultTop) || 8)));
      setScoreMin(0);
      setPage(1);
    });
  }, [pulseSearch, horizonDraft, topNDraft]);
  var reloadAll = (0,external_react_.useCallback)(function () {
    setLoadingMode('filter');
    load();
  }, [load, setLoadingMode]);
  var openForm = (0,external_react_.useCallback)(function (mode, row) {
    setFormMode(mode);
    setEditing(row !== null && row !== void 0 ? row : null);
    setFormOpen(true);
  }, []);
  var askDelete = (0,external_react_.useCallback)(function (row) {
    setDeleteTarget(row);
  }, []);
  var openPredictHistory = (0,external_react_.useCallback)(function (row) {
    catalogHistory.openHistory({
      documentType: PAGE_ID,
      documentId: row.id,
      documentCode: row.sectionId
    });
  }, [catalogHistory.openHistory]);
  var submitDelete = /*#__PURE__*/function () {
    var _ref = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
      var _t;
      return regenerator_default().wrap(function (_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            if (deleteTarget) {
              _context.next = 1;
              break;
            }
            return _context.abrupt("return");
          case 1:
            _context.prev = 1;
            _context.next = 2;
            return predictService.delete(deleteTarget.sectionId);
          case 2:
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Đã xoá đoạn dự báo.',
              type: 'success'
            });
            setDeleteTarget(null);
            setFormOpen(false);
            reloadAll();
            _context.next = 4;
            break;
          case 3:
            _context.prev = 3;
            _t = _context["catch"](1);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t instanceof Error ? _t.message : 'Xoá thất bại.',
              type: 'error'
            });
          case 4:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[1, 3]]);
    }));
    return function submitDelete() {
      return _ref.apply(this, arguments);
    };
  }();
  var handleBatchPredict = /*#__PURE__*/function () {
    var _ref2 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2() {
      var _t2;
      return regenerator_default().wrap(function (_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            setBatchBusy(true);
            _context2.prev = 1;
            _context2.next = 2;
            return predictService.batchPredict({
              routeId: routeId === 'ALL' ? undefined : routeId,
              topN: topN
            });
          case 2:
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Đã chạy dự báo hàng loạt.',
              type: 'success'
            });
            reloadAll();
            _context2.next = 4;
            break;
          case 3:
            _context2.prev = 3;
            _t2 = _context2["catch"](1);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t2 instanceof Error ? _t2.message : 'Batch dự báo thất bại.',
              type: 'error'
            });
          case 4:
            _context2.prev = 4;
            setBatchBusy(false);
            return _context2.finish(4);
          case 5:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[1, 3, 4, 5]]);
    }));
    return function handleBatchPredict() {
      return _ref2.apply(this, arguments);
    };
  }();
  var handlePredictOne = /*#__PURE__*/function () {
    var _ref3 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3(row) {
      var _t3;
      return regenerator_default().wrap(function (_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            _context3.prev = 0;
            _context3.next = 1;
            return predictService.predictSection(row.sectionId);
          case 1:
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: "\u0110\xE3 ch\u1EA1y d\u1EF1 b\xE1o \u0111o\u1EA1n ".concat(row.sectionId, "."),
              type: 'success'
            });
            reloadAll();
            _context3.next = 3;
            break;
          case 2:
            _context3.prev = 2;
            _t3 = _context3["catch"](0);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t3 instanceof Error ? _t3.message : 'Dự báo thất bại.',
              type: 'error'
            });
          case 3:
          case "end":
            return _context3.stop();
        }
      }, _callee3, null, [[0, 2]]);
    }));
    return function handlePredictOne(_x) {
      return _ref3.apply(this, arguments);
    };
  }();
  var handleCreate = /*#__PURE__*/function () {
    var _ref4 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4() {
      var created, _t4;
      return regenerator_default().wrap(function (_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            if (createName.trim()) {
              _context4.next = 1;
              break;
            }
            ;(0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Nhập tên đoạn.',
              type: 'error'
            });
            return _context4.abrupt("return");
          case 1:
            if (createRoute.trim()) {
              _context4.next = 2;
              break;
            }
            ;(0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Chọn tuyến.',
              type: 'error'
            });
            return _context4.abrupt("return");
          case 2:
            setCreating(true);
            _context4.prev = 3;
            _context4.next = 4;
            return predictService.create({
              routeId: createRoute,
              name: createName.trim()
            });
          case 4:
            created = _context4.sent;
            setCreateOpen(false);
            setCreateName('');
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: "\u0110\xE3 t\u1EA1o \u0111o\u1EA1n ".concat(created.sectionId, "."),
              type: 'success'
            });
            reloadAll();
            openForm('edit', created);
            _context4.next = 6;
            break;
          case 5:
            _context4.prev = 5;
            _t4 = _context4["catch"](3);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t4 instanceof Error ? _t4.message : 'Tạo đoạn thất bại.',
              type: 'error'
            });
          case 6:
            _context4.prev = 6;
            setCreating(false);
            return _context4.finish(6);
          case 7:
          case "end":
            return _context4.stop();
        }
      }, _callee4, null, [[3, 5, 6, 7]]);
    }));
    return function handleCreate() {
      return _ref4.apply(this, arguments);
    };
  }();
  var handleExportStub = function handleExportStub() {
    (0,dist/* dispatchAppToast */.tWi)(dispatch, {
      message: 'Chức năng xuất Excel đang phát triển.',
      type: 'info'
    });
  };
  var handleDashboardStub = function handleDashboardStub() {
    (0,dist/* dispatchAppToast */.tWi)(dispatch, {
      message: 'Dashboard dự báo đang phát triển.',
      type: 'info'
    });
  };
  var routeOptions = (0,external_react_.useMemo)(function () {
    return initRoutes;
  }, [initRoutes]);
  var createRouteOptions = (0,external_react_.useMemo)(function () {
    return routeOptions.filter(function (r) {
      return r.value !== 'ALL';
    });
  }, [routeOptions]);
  var scoreBadgeClass = function scoreBadgeClass(score) {
    var c = scoreClass(score);
    if (c === 'stBad') return PredictListPage_PredictListPage_module.stBad;
    if (c === 'stWarn') return PredictListPage_PredictListPage_module.stWarn;
    return PredictListPage_PredictListPage_module.stOk;
  };
  var domainActions = /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: PredictListPage_PredictListPage_module.domainBar,
    "data-testid": "".concat(TEST_ID, "-domain"),
    children: [perms.canCreate ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
      type: "button",
      variant: "secondary",
      onClick: function onClick() {
        return setCreateOpen(true);
      },
      "data-testid": "".concat(TEST_ID, "-create"),
      children: "Th\xEAm \u0111o\u1EA1n"
    }) : null, perms.canRun ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
      type: "button",
      variant: "primary",
      onClick: function onClick() {
        return void handleBatchPredict();
      },
      loading: batchBusy,
      "data-testid": "".concat(TEST_ID, "-batch"),
      children: "Ch\u1EA1y d\u1EF1 b\xE1o h\xE0ng lo\u1EA1t"
    }) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
      type: "button",
      variant: "secondary",
      onClick: handleExportStub,
      "data-testid": "".concat(TEST_ID, "-export"),
      children: "Xu\u1EA5t Excel"
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
      type: "button",
      variant: "secondary",
      onClick: handleDashboardStub,
      "data-testid": "".concat(TEST_ID, "-dashboard"),
      children: "M\u1EDF Dashboard"
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
      type: "button",
      variant: "secondary",
      onClick: function onClick() {
        setSortDesc(function (v) {
          return !v;
        });
        setPage(1);
      },
      title: sortDesc ? 'Sắp xếp điểm giảm' : 'Sắp xếp điểm tăng',
      "data-testid": "".concat(TEST_ID, "-sort"),
      children: sortDesc ? 'Sắp xếp điểm ↓' : 'Sắp xếp điểm ↑'
    })]
  });
  var kpiStrip = /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: PredictListPage_PredictListPage_module.kpiStrip,
    "data-testid": "".concat(TEST_ID, "-kpi"),
    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: PredictListPage_PredictListPage_module.kpi,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: PredictListPage_PredictListPage_module.kpiLabel,
        children: "S\u1ED1 \u0111o\u1EA1n"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: PredictListPage_PredictListPage_module.kpiValue,
        children: kpi.count
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: PredictListPage_PredictListPage_module.kpi,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: PredictListPage_PredictListPage_module.kpiLabel,
        children: "\u0110i\u1EC3m TB"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: PredictListPage_PredictListPage_module.kpiValue,
        children: kpi.avgScore
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: PredictListPage_PredictListPage_module.kpi,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: PredictListPage_PredictListPage_module.kpiLabel,
        children: "\u01AFu ti\xEAn \u0111\u1EA1i tu"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: PredictListPage_PredictListPage_module.kpiValue,
        children: kpi.majorRehabCount
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: PredictListPage_PredictListPage_module.kpi,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: PredictListPage_PredictListPage_module.kpiLabel,
        children: "K\u1EF3 h\u1EA1n (th\xE1ng)"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: PredictListPage_PredictListPage_module.kpiValue,
        children: kpi.horizonMonths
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
        openPredictHistory(activeRow);
      },
      showSchemaConfig: true,
      onEditConfig: function onEditConfig() {
        return setConfigOpen(true);
      },
      showEdit: Boolean(activeRow && perms.canUpdate),
      showView: Boolean(activeRow && perms.canRead),
      onEdit: activeRow ? function () {
        return openForm('edit', activeRow);
      } : undefined,
      onView: activeRow ? function () {
        return openForm('view', activeRow);
      } : undefined,
      canDelete: Boolean(activeRow && perms.canDelete),
      onDelete: activeRow ? function () {
        askDelete(activeRow);
      } : undefined
    };
  }, [reloadAll, perms, activeRow, openForm, askDelete, openPredictHistory, dispatch]);
  var listFilters = (0,external_react_.useMemo)(function () {
    return /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinErpListFilterBar */.yEc, {
      testIdPrefix: TEST_ID,
      hideDateRange: true,
      onSearch: applyFilters,
      searchAriaLabel: "T\xECm",
      loading: showTableLoading,
      leading: /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          "data-testid": "".concat(TEST_ID, "-field-route"),
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
            label: "Tuy\u1EBFn",
            value: routeDraft,
            options: routeOptions,
            onChange: function onChange(e) {
              return setRouteDraft(e.target.value);
            }
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          "data-testid": "".concat(TEST_ID, "-field-horizon"),
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
            label: "K\u1EF3 h\u1EA1n (th\xE1ng)",
            type: "number",
            value: horizonDraft,
            onChange: function onChange(e) {
              return setHorizonDraft(e.target.value);
            },
            fullWidth: true
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          "data-testid": "".concat(TEST_ID, "-field-topn"),
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
            label: "S\u1ED1 \u0111o\u1EA1n \u01B0u ti\xEAn",
            type: "number",
            value: topNDraft,
            onChange: function onChange(e) {
              return setTopNDraft(e.target.value);
            },
            fullWidth: true
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          "data-testid": "".concat(TEST_ID, "-field-scoremin"),
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
            label: "\u0110i\u1EC3m t\u1ED1i thi\u1EC3u",
            type: "number",
            value: scoreMinDraft,
            onChange: function onChange(e) {
              return setScoreMinDraft(e.target.value);
            },
            fullWidth: true
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          "data-testid": "".concat(TEST_ID, "-field-clear"),
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
            type: "button",
            variant: "secondary",
            onClick: clearFilters,
            "data-testid": "".concat(TEST_ID, "-clear"),
            children: "X\xF3a l\u1ECDc"
          })
        })]
      })
    });
  }, [routeDraft, horizonDraft, topNDraft, scoreMinDraft, routeOptions, applyFilters, clearFilters, showTableLoading]);
  var uiColumns = (0,external_react_.useMemo)(function () {
    return [{
      key: 'rank',
      label: 'Thứ hạng',
      width: '5.5rem',
      allowSort: true,
      render: function render(row) {
        var _row$rank;
        return (_row$rank = row.rank) !== null && _row$rank !== void 0 ? _row$rank : '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        var _r$rank;
        return String((_r$rank = r.rank) !== null && _r$rank !== void 0 ? _r$rank : '');
      }
    }, {
      key: 'sectionId',
      label: 'Mã đoạn',
      width: '7rem',
      allowSort: true,
      render: function render(row) {
        return /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
          type: "button",
          className: PredictListPage_PredictListPage_module.codeLink,
          onClick: function onClick() {
            return openForm('view', row);
          },
          "data-testid": "".concat(TEST_ID, "-code-").concat(row.sectionId),
          children: row.sectionId
        });
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.sectionId;
      }
    }, {
      key: 'name',
      label: 'Tên đoạn / Km',
      width: '14rem',
      render: function render(row) {
        return row.name || '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.name || '';
      }
    }, {
      key: 'score',
      label: 'Điểm',
      width: '5.5rem',
      allowSort: true,
      render: function render(row) {
        return /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: "".concat(PredictListPage_PredictListPage_module.scoreBadge, " ").concat(scoreBadgeClass(row.score)),
          children: row.score
        });
      },
      getDisplayValue: function getDisplayValue(r) {
        return String(r.score);
      }
    }, {
      key: 'remainingLifeMonths',
      label: 'Tuổi thọ còn lại',
      width: '9rem',
      render: function render(row) {
        return "".concat(row.remainingLifeMonths, " th\xE1ng");
      },
      getDisplayValue: function getDisplayValue(r) {
        return String(r.remainingLifeMonths);
      }
    }, {
      key: 'recommend',
      label: 'Khuyến nghị',
      width: '10rem',
      control: 'SELECT',
      render: function render(row) {
        return recommendLabel(row.recommend);
      },
      getDisplayValue: function getDisplayValue(r) {
        return recommendLabel(r.recommend);
      }
    }, {
      key: 'model',
      label: 'Mô hình',
      width: '8rem',
      render: function render(row) {
        return row.model || '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.model || '';
      }
    }, {
      key: 'predictedAt',
      label: 'Dự báo lúc',
      width: '11rem',
      control: 'DATE',
      allowSort: true,
      render: function render(row) {
        return formatLocal(row.predictedAt);
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.predictedAt || '';
      }
    }];
  }, [openForm]);
  var columns = (0,external_react_.useMemo)(function () {
    return (0,bootstrapCatalogUiSchema/* buildDynamicGridColumns */.fo)(schema, uiColumns);
  }, [schema, uiColumns]);
  var rowMenuItems = (0,external_react_.useMemo)(function () {
    var base = (0,dist/* buildCatalogRowMenuItems */.ZNy)({
      showView: perms.canRead,
      showEdit: perms.canUpdate,
      showCopy: false,
      showHistory: perms.canRead,
      showDelete: perms.canDelete
    });
    var extra = [];
    if (perms.canRun) {
      extra.push({
        id: 'predict-one',
        label: 'Chạy dự báo đoạn',
        icon: 'fas fa-bolt',
        separatorBefore: true
      });
    }
    extra.push({
      id: 'major',
      label: 'Ưu tiên đại tu',
      icon: 'fas fa-exclamation-triangle',
      separatorBefore: !perms.canRun
    });
    return [].concat((0,toConsumableArray/* default */.A)(base), extra);
  }, [perms]);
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
            _context5.next = _t5 === 'view' ? 2 : _t5 === 'edit' ? 3 : _t5 === 'history' ? 4 : _t5 === 'delete' ? 5 : _t5 === 'predict-one' ? 6 : _t5 === 'major' ? 8 : 9;
            break;
          case 2:
            openForm('view', row);
            return _context5.abrupt("continue", 10);
          case 3:
            openForm('edit', row);
            return _context5.abrupt("continue", 10);
          case 4:
            openPredictHistory(row);
            return _context5.abrupt("continue", 10);
          case 5:
            askDelete(row);
            return _context5.abrupt("continue", 10);
          case 6:
            _context5.next = 7;
            return handlePredictOne(row);
          case 7:
            return _context5.abrupt("continue", 10);
          case 8:
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: "\u0110\xE3 ghi nh\u1EADn \u01B0u ti\xEAn \u0111\u1EA1i tu cho ".concat(row.sectionId, " (stub)."),
              type: 'info'
            });
            return _context5.abrupt("continue", 10);
          case 9:
            return _context5.abrupt("continue", 10);
          case 10:
          case "end":
            return _context5.stop();
        }
      }, _callee5);
    }));
    return function (_x2) {
      return _ref5.apply(this, arguments);
    };
  }(), [rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row, openForm, askDelete, openPredictHistory, dispatch]);
  var emptyMessage = routeId !== 'ALL' || scoreMin > 0 ? 'Không tìm thấy đoạn phù hợp lọc' : 'Không có dữ liệu dự báo.';
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: PredictListPage_PredictListPage_module.page,
    "data-catalog-list-page": true,
    "data-lin-list-layout": "erp-filter-bar",
    "data-testid": "".concat(TEST_ID, "-page"),
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinPageLayout */.pYq, {
      kind: "catalog",
      testIdPrefix: TEST_ID,
      pageId: PAGE_ID,
      pageClassName: PredictListPage_PredictListPage_module.listHost,
      header: {
        title: 'AI dự báo bảo trì',
        titleIconClass: 'fas fa-road',
        pageId: PAGE_ID
      },
      beforeToolbar: /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
        children: [domainActions, kpiStrip]
      }),
      toolbar: (0,buildRmmsGenericToolbar/* fromCatalogToolbar */.F$)(catalogToolbar),
      listTitle: "Danh s\xE1ch \u01B0u ti\xEAn d\u1EF1 b\xE1o",
      listRowMenuHelp: true,
      filters: listFilters,
      filtersTestId: "".concat(TEST_ID, "-filters"),
      listLayoutVariant: "erp-filter-bar",
      listHeaderClassName: dist/* LIN_ERP_LIST_FILTER_LAYOUT */.j9$.header,
      listFiltersClassName: dist/* LIN_ERP_LIST_FILTER_LAYOUT */.j9$.filtersHost,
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
          return r.sectionId || r.id;
        },
        selection: listSelection,
        paginateClient: false,
        empty: /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: PredictListPage_PredictListPage_module.empty,
          children: emptyMessage
        }),
        onRowOpenActionMenu: function onRowOpenActionMenu(_ref6) {
          var row = _ref6.row,
            x = _ref6.x,
            y = _ref6.y;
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
    }), rowMenu ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinCatalogRowActionMenu */.G42, {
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
    }) : null, catalogHistory.modalProps ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinCatalogHistoryModal */.s6Z, PredictListPage_objectSpread(PredictListPage_objectSpread({}, catalogHistory.modalProps), {}, {
      testIdPrefix: TEST_ID,
      onError: function onError(message) {
        return (0,dist/* dispatchAppToast */.tWi)(dispatch, {
          message: message,
          type: 'error'
        });
      }
    })) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(PredictListPage_PredictFormSlideout, {
      open: formOpen,
      mode: formMode,
      editing: editing,
      initOptions: {
        drivers: initDrivers,
        recommends: initRecommends
      },
      onClose: function onClose() {
        return setFormOpen(false);
      },
      onSaved: function onSaved(row) {
        setFormOpen(false);
        reloadAll();
        if (row) selectActiveRow(row);
      },
      onModeChange: setFormMode,
      onPredictOne: handlePredictOne
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Modal */.aFV, {
      isOpen: createOpen,
      onClose: function onClose() {
        return setCreateOpen(false);
      },
      title: "Th\xEAm \u0111o\u1EA1n d\u1EF1 b\xE1o",
      size: "sm",
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: PredictListPage_PredictListPage_module.modalBody,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
          label: "Tuy\u1EBFn",
          value: createRoute,
          options: createRouteOptions,
          onChange: function onChange(e) {
            return setCreateRoute(e.target.value);
          }
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
          label: "T\xEAn \u0111o\u1EA1n / Km",
          value: createName,
          onChange: function onChange(e) {
            return setCreateName(e.target.value);
          },
          fullWidth: true
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: PredictListPage_PredictListPage_module.modalActions,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
            variant: "secondary",
            onClick: function onClick() {
              return setCreateOpen(false);
            },
            children: "H\u1EE7y"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
            variant: "primary",
            onClick: function onClick() {
              return void handleCreate();
            },
            loading: creating,
            disabled: !createRoute.trim(),
            children: "T\u1EA1o"
          })]
        })]
      })
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Modal */.aFV, {
      isOpen: Boolean(deleteTarget),
      onClose: function onClose() {
        return setDeleteTarget(null);
      },
      title: "Xo\xE1 \u0111o\u1EA1n d\u1EF1 b\xE1o",
      size: "sm",
      stacked: true,
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: PredictListPage_PredictListPage_module.modalBody,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          children: ["Xo\xE1 \u0111o\u1EA1n ", /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
            children: deleteTarget === null || deleteTarget === void 0 ? void 0 : deleteTarget.sectionId
          }), "? Thao t\xE1c kh\xF4ng ho\xE0n t\xE1c."]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: PredictListPage_PredictListPage_module.modalActions,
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
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinCatalogUiSchemaEditorModal */.uwB, {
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
    })]
  });
};
/* harmony default export */ const PredictListPage_PredictListPage = (PredictListPage);
;// ./src/pages/PredictListPage/index.ts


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

/***/ 1760
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.modalActions___htPyh {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.viewList___Swste {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin: 0;
}

.viewField___c4PbX {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
}

.viewLabel___aNiam {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
}

.viewValue___zdMCW {
  margin: 0;
  font-size: 14px;
  color: #0f172a;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.noteDisplay___K7PfJ {
  min-height: 88px;
  padding: 8px 10px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: #f8fafc;
  font-size: 13px;
  color: #334155;
  white-space: pre-wrap;
}

.z1h___Ncsiu {
  margin: 0 0 12px;
  font-size: 12px;
  color: #6c757d;
}

.titleBlock___n6gag {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 12px;
}

.title___tJbeR {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: #212529;
}

.modeHint___dr0g5 {
  display: inline-block;
  align-self: flex-start;
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 4px;
  background: #e2e8f0;
  color: #334155;
}

.z2___WN266 {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sectionTitle___IoSGe {
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fields___FCZeg {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.span2___KlQyt {
  grid-column: span 2;
}

.field___yEPTK {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.loading___CuXr9 {
  padding: 24px;
  color: #64748b;
}

.tableWrap___pU3WA {
  overflow: auto;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
}

.dataTable___sLt2v {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}

.dataTable___sLt2v th,
.dataTable___sLt2v td {
  padding: 6px 8px;
  border-bottom: 1px solid #e2e8f0;
  text-align: left;
  vertical-align: middle;
}

.dataTable___sLt2v th {
  background: #f8fafc;
  color: #64748b;
  font-weight: 600;
  white-space: nowrap;
}

.chartStub___f1mBP {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  height: 120px;
  padding: 8px 4px 0;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: #f8fafc;
}

.bar___ELLhJ {
  flex: 1;
  min-width: 24px;
  background: #0f766e;
  border-radius: 4px 4px 0 0;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  color: #fff;
  font-size: 10px;
  font-weight: 600;
  padding-top: 4px;
  position: relative;
}

.noteArea___HPEgS {
  width: 100%;
  min-height: 88px;
  padding: 8px 10px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 13px;
  font-family: inherit;
  resize: vertical;
  box-sizing: border-box;
}

.noteArea___HPEgS:read-only {
  background: #f8fafc;
  color: #334155;
}

.scoreBadge___YVQYl {
  display: inline-block;
  min-width: 36px;
  text-align: center;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 700;
  font-size: 13px;
}

.stBad____S9vk {
  background: #fee2e2;
  color: #b91c1c;
}

.stWarn___OAq6i {
  background: #ffedd5;
  color: #b45309;
}

.stOk___n7kBk {
  background: #dcfce7;
  color: #15803d;
}

.z3___vmjxq {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  flex-wrap: wrap;
  align-items: center;
}

.copyRow___Q7oBm {
  display: flex;
  gap: 8px;
  align-items: flex-end;
}

@media (max-width: 720px) {
  .fields___FCZeg {
    grid-template-columns: 1fr;
  }
  .span2___KlQyt {
    grid-column: span 1;
  }
}
`, "",{"version":3,"sources":["webpack://./src/pages/PredictListPage/PredictFormSlideout.module.css"],"names":[],"mappings":"AAAA;EACE,aAAa;EACb,yBAAyB;EACzB,QAAQ;AACV;;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,SAAS;EACT,SAAS;AACX;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;EACR,SAAS;AACX;;AAEA;EACE,SAAS;EACT,eAAe;EACf,gBAAgB;EAChB,cAAc;AAChB;;AAEA;EACE,SAAS;EACT,eAAe;EACf,cAAc;EACd,aAAa;EACb,mBAAmB;EACnB,QAAQ;EACR,eAAe;AACjB;;AAEA;EACE,gBAAgB;EAChB,iBAAiB;EACjB,yBAAyB;EACzB,kBAAkB;EAClB,mBAAmB;EACnB,eAAe;EACf,cAAc;EACd,qBAAqB;AACvB;;AAEA;EACE,gBAAgB;EAChB,eAAe;EACf,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;EACR,mBAAmB;AACrB;;AAEA;EACE,SAAS;EACT,eAAe;EACf,gBAAgB;EAChB,cAAc;AAChB;;AAEA;EACE,qBAAqB;EACrB,sBAAsB;EACtB,eAAe;EACf,gBAAgB;EAChB,gBAAgB;EAChB,kBAAkB;EAClB,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;;AAEA;EACE,gBAAgB;EAChB,eAAe;EACf,gBAAgB;EAChB,aAAa;EACb,mBAAmB;EACnB,8BAA8B;EAC9B,QAAQ;AACV;;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,SAAS;AACX;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;AACV;;AAEA;EACE,aAAa;EACb,cAAc;AAChB;;AAEA;EACE,cAAc;EACd,yBAAyB;EACzB,kBAAkB;AACpB;;AAEA;EACE,WAAW;EACX,yBAAyB;EACzB,eAAe;AACjB;;AAEA;;EAEE,gBAAgB;EAChB,gCAAgC;EAChC,gBAAgB;EAChB,sBAAsB;AACxB;;AAEA;EACE,mBAAmB;EACnB,cAAc;EACd,gBAAgB;EAChB,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,qBAAqB;EACrB,QAAQ;EACR,aAAa;EACb,kBAAkB;EAClB,yBAAyB;EACzB,kBAAkB;EAClB,mBAAmB;AACrB;;AAEA;EACE,OAAO;EACP,eAAe;EACf,mBAAmB;EACnB,0BAA0B;EAC1B,aAAa;EACb,uBAAuB;EACvB,uBAAuB;EACvB,WAAW;EACX,eAAe;EACf,gBAAgB;EAChB,gBAAgB;EAChB,kBAAkB;AACpB;;AAEA;EACE,WAAW;EACX,gBAAgB;EAChB,iBAAiB;EACjB,yBAAyB;EACzB,kBAAkB;EAClB,eAAe;EACf,oBAAoB;EACpB,gBAAgB;EAChB,sBAAsB;AACxB;;AAEA;EACE,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,qBAAqB;EACrB,eAAe;EACf,kBAAkB;EAClB,gBAAgB;EAChB,kBAAkB;EAClB,gBAAgB;EAChB,eAAe;AACjB;;AAEA;EACE,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,yBAAyB;EACzB,eAAe;EACf,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,qBAAqB;AACvB;;AAEA;EACE;IACE,0BAA0B;EAC5B;EACA;IACE,mBAAmB;EACrB;AACF","sourcesContent":[".modalActions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n\n.viewList {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n  margin: 0;\n}\n\n.viewField {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin: 0;\n}\n\n.viewLabel {\n  margin: 0;\n  font-size: 12px;\n  font-weight: 600;\n  color: #64748b;\n}\n\n.viewValue {\n  margin: 0;\n  font-size: 14px;\n  color: #0f172a;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n\n.noteDisplay {\n  min-height: 88px;\n  padding: 8px 10px;\n  border: 1px solid #e2e8f0;\n  border-radius: 6px;\n  background: #f8fafc;\n  font-size: 13px;\n  color: #334155;\n  white-space: pre-wrap;\n}\n\n.z1h {\n  margin: 0 0 12px;\n  font-size: 12px;\n  color: #6c757d;\n}\n\n.titleBlock {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin-bottom: 12px;\n}\n\n.title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n  color: #212529;\n}\n\n.modeHint {\n  display: inline-block;\n  align-self: flex-start;\n  font-size: 11px;\n  font-weight: 600;\n  padding: 2px 8px;\n  border-radius: 4px;\n  background: #e2e8f0;\n  color: #334155;\n}\n\n.z2 {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.sectionTitle {\n  margin: 0 0 10px;\n  font-size: 13px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.fields {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n\n.span2 {\n  grid-column: span 2;\n}\n\n.field {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.loading {\n  padding: 24px;\n  color: #64748b;\n}\n\n.tableWrap {\n  overflow: auto;\n  border: 1px solid #e2e8f0;\n  border-radius: 6px;\n}\n\n.dataTable {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 12px;\n}\n\n.dataTable th,\n.dataTable td {\n  padding: 6px 8px;\n  border-bottom: 1px solid #e2e8f0;\n  text-align: left;\n  vertical-align: middle;\n}\n\n.dataTable th {\n  background: #f8fafc;\n  color: #64748b;\n  font-weight: 600;\n  white-space: nowrap;\n}\n\n.chartStub {\n  display: flex;\n  align-items: flex-end;\n  gap: 8px;\n  height: 120px;\n  padding: 8px 4px 0;\n  border: 1px solid #e2e8f0;\n  border-radius: 6px;\n  background: #f8fafc;\n}\n\n.bar {\n  flex: 1;\n  min-width: 24px;\n  background: #0f766e;\n  border-radius: 4px 4px 0 0;\n  display: flex;\n  align-items: flex-start;\n  justify-content: center;\n  color: #fff;\n  font-size: 10px;\n  font-weight: 600;\n  padding-top: 4px;\n  position: relative;\n}\n\n.noteArea {\n  width: 100%;\n  min-height: 88px;\n  padding: 8px 10px;\n  border: 1px solid #e2e8f0;\n  border-radius: 6px;\n  font-size: 13px;\n  font-family: inherit;\n  resize: vertical;\n  box-sizing: border-box;\n}\n\n.noteArea:read-only {\n  background: #f8fafc;\n  color: #334155;\n}\n\n.scoreBadge {\n  display: inline-block;\n  min-width: 36px;\n  text-align: center;\n  padding: 2px 8px;\n  border-radius: 4px;\n  font-weight: 700;\n  font-size: 13px;\n}\n\n.stBad {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n\n.stWarn {\n  background: #ffedd5;\n  color: #b45309;\n}\n\n.stOk {\n  background: #dcfce7;\n  color: #15803d;\n}\n\n.z3 {\n  display: flex;\n  gap: 8px;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  align-items: center;\n}\n\n.copyRow {\n  display: flex;\n  gap: 8px;\n  align-items: flex-end;\n}\n\n@media (max-width: 720px) {\n  .fields {\n    grid-template-columns: 1fr;\n  }\n  .span2 {\n    grid-column: span 1;\n  }\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"modalActions": `modalActions___htPyh`,
	"viewList": `viewList___Swste`,
	"viewField": `viewField___c4PbX`,
	"viewLabel": `viewLabel___aNiam`,
	"viewValue": `viewValue___zdMCW`,
	"noteDisplay": `noteDisplay___K7PfJ`,
	"z1H": `z1h___Ncsiu`,
	"titleBlock": `titleBlock___n6gag`,
	"title": `title___tJbeR`,
	"modeHint": `modeHint___dr0g5`,
	"z2": `z2___WN266`,
	"sectionTitle": `sectionTitle___IoSGe`,
	"fields": `fields___FCZeg`,
	"span2": `span2___KlQyt`,
	"field": `field___yEPTK`,
	"loading": `loading___CuXr9`,
	"tableWrap": `tableWrap___pU3WA`,
	"dataTable": `dataTable___sLt2v`,
	"chartStub": `chartStub___f1mBP`,
	"bar": `bar___ELLhJ`,
	"noteArea": `noteArea___HPEgS`,
	"scoreBadge": `scoreBadge___YVQYl`,
	"stBad": `stBad____S9vk`,
	"stWarn": `stWarn___OAq6i`,
	"stOk": `stOk___n7kBk`,
	"z3": `z3___vmjxq`,
	"copyRow": `copyRow___Q7oBm`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ },

/***/ 1158
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.page___cl816 {
  --bg: #f1f5f9;
  --border: #e2e8f0;
  --txt: #0f172a;
  --muted: #64748b;
  --primary: #0f766e;
  --warn: #b45309;
  --critical: #b91c1c;
  --ok: #15803d;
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

.listHost___S9S_P {
  flex: 1 1 auto;
  min-height: 0;
}

/* UD-P0-21 — list card title full */
.page___cl816 [class*='tableTitle'] {
  overflow: visible !important;
  text-overflow: unset !important;
  white-space: normal !important;
}

.page___cl816 [class*='tableTitleBlock'] {
  overflow: visible !important;
  max-width: none !important;
}

.domainBar___oK7PP {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: 0 0 10px;
}

.kpiStrip___NGvdr {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 0 0 10px;
}

.kpi___Osova {
  min-width: 110px;
  padding: 8px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: #fff;
}

.kpiLabel___uXEMy {
  display: block;
  font-size: 11px;
  color: var(--muted);
}

.kpiValue___UtIUN {
  font-size: 18px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.codeLink___ThUw7 {
  border: 0;
  background: transparent;
  color: var(--primary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
}

.scoreBadge___Ug0Lw {
  display: inline-block;
  min-width: 36px;
  text-align: center;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  font-size: 13px;
}

.stBad___GyV2E {
  background: #fee2e2;
  color: var(--critical);
}

.stWarn___mT0FV {
  background: #ffedd5;
  color: var(--warn);
}

.stOk___Es1em {
  background: #dcfce7;
  color: var(--ok);
}

.empty___JNTfL {
  padding: 32px 16px;
  text-align: center;
  color: var(--muted);
}

.filterRow___ZjYNE {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: flex-end;
}

.filterField___Zz42a {
  min-width: 140px;
  flex: 0 1 180px;
}

.filterActions___zzkhb {
  display: flex;
  gap: 8px;
  align-items: flex-end;
  flex: 0 0 auto;
  padding-bottom: 2px;
}

.modalBody___gtnjr {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.modalBody___gtnjr p {
  margin: 0;
  font-size: 13px;
  color: var(--muted);
}

.modalActions___K_7iA {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
`, "",{"version":3,"sources":["webpack://./src/pages/PredictListPage/PredictListPage.module.css"],"names":[],"mappings":"AAAA;EACE,aAAa;EACb,iBAAiB;EACjB,cAAc;EACd,gBAAgB;EAChB,kBAAkB;EAClB,eAAe;EACf,mBAAmB;EACnB,aAAa;EACb,YAAY;EACZ,aAAa;EACb,aAAa;EACb,sBAAsB;EACtB,qBAAqB;EACrB,iBAAiB;EACjB,UAAU;EACV,sBAAsB;EACtB,gBAAgB;AAClB;;AAEA;EACE,cAAc;EACd,aAAa;AACf;;AAEA,oCAAoC;AACpC;EACE,4BAA4B;EAC5B,+BAA+B;EAC/B,8BAA8B;AAChC;;AAEA;EACE,4BAA4B;EAC5B,0BAA0B;AAC5B;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,eAAe;EACf,gBAAgB;AAClB;;AAEA;EACE,aAAa;EACb,SAAS;EACT,eAAe;EACf,gBAAgB;AAClB;;AAEA;EACE,gBAAgB;EAChB,iBAAiB;EACjB,+BAA+B;EAC/B,kBAAkB;EAClB,gBAAgB;AAClB;;AAEA;EACE,cAAc;EACd,eAAe;EACf,mBAAmB;AACrB;;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,kCAAkC;AACpC;;AAEA;EACE,SAAS;EACT,uBAAuB;EACvB,qBAAqB;EACrB,qEAAqE;EACrE,eAAe;EACf,eAAe;EACf,UAAU;EACV,0BAA0B;AAC5B;;AAEA;EACE,qBAAqB;EACrB,eAAe;EACf,kBAAkB;EAClB,gBAAgB;EAChB,kBAAkB;EAClB,gBAAgB;EAChB,kCAAkC;EAClC,eAAe;AACjB;;AAEA;EACE,mBAAmB;EACnB,sBAAsB;AACxB;;AAEA;EACE,mBAAmB;EACnB,kBAAkB;AACpB;;AAEA;EACE,mBAAmB;EACnB,gBAAgB;AAClB;;AAEA;EACE,kBAAkB;EAClB,kBAAkB;EAClB,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,SAAS;EACT,eAAe;EACf,qBAAqB;AACvB;;AAEA;EACE,gBAAgB;EAChB,eAAe;AACjB;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,qBAAqB;EACrB,cAAc;EACd,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;;AAEA;EACE,SAAS;EACT,eAAe;EACf,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,yBAAyB;EACzB,QAAQ;AACV","sourcesContent":[".page {\n  --bg: #f1f5f9;\n  --border: #e2e8f0;\n  --txt: #0f172a;\n  --muted: #64748b;\n  --primary: #0f766e;\n  --warn: #b45309;\n  --critical: #b91c1c;\n  --ok: #15803d;\n  height: 100%;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  background: var(--bg);\n  color: var(--txt);\n  padding: 0;\n  box-sizing: border-box;\n  overflow: hidden;\n}\n\n.listHost {\n  flex: 1 1 auto;\n  min-height: 0;\n}\n\n/* UD-P0-21 — list card title full */\n.page :global([class*='tableTitle']) {\n  overflow: visible !important;\n  text-overflow: unset !important;\n  white-space: normal !important;\n}\n\n.page :global([class*='tableTitleBlock']) {\n  overflow: visible !important;\n  max-width: none !important;\n}\n\n.domainBar {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin: 0 0 10px;\n}\n\n.kpiStrip {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin: 0 0 10px;\n}\n\n.kpi {\n  min-width: 110px;\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: #fff;\n}\n\n.kpiLabel {\n  display: block;\n  font-size: 11px;\n  color: var(--muted);\n}\n\n.kpiValue {\n  font-size: 18px;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n}\n\n.codeLink {\n  border: 0;\n  background: transparent;\n  color: var(--primary);\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 13px;\n  cursor: pointer;\n  padding: 0;\n  text-decoration: underline;\n}\n\n.scoreBadge {\n  display: inline-block;\n  min-width: 36px;\n  text-align: center;\n  padding: 2px 8px;\n  border-radius: 4px;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  font-size: 13px;\n}\n\n.stBad {\n  background: #fee2e2;\n  color: var(--critical);\n}\n\n.stWarn {\n  background: #ffedd5;\n  color: var(--warn);\n}\n\n.stOk {\n  background: #dcfce7;\n  color: var(--ok);\n}\n\n.empty {\n  padding: 32px 16px;\n  text-align: center;\n  color: var(--muted);\n}\n\n.filterRow {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  align-items: flex-end;\n}\n\n.filterField {\n  min-width: 140px;\n  flex: 0 1 180px;\n}\n\n.filterActions {\n  display: flex;\n  gap: 8px;\n  align-items: flex-end;\n  flex: 0 0 auto;\n  padding-bottom: 2px;\n}\n\n.modalBody {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.modalBody p {\n  margin: 0;\n  font-size: 13px;\n  color: var(--muted);\n}\n\n.modalActions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"page": `page___cl816`,
	"listHost": `listHost___S9S_P`,
	"domainBar": `domainBar___oK7PP`,
	"kpiStrip": `kpiStrip___NGvdr`,
	"kpi": `kpi___Osova`,
	"kpiLabel": `kpiLabel___uXEMy`,
	"kpiValue": `kpiValue___UtIUN`,
	"codeLink": `codeLink___ThUw7`,
	"scoreBadge": `scoreBadge___Ug0Lw`,
	"stBad": `stBad___GyV2E`,
	"stWarn": `stWarn___mT0FV`,
	"stOk": `stOk___Es1em`,
	"empty": `empty___JNTfL`,
	"filterRow": `filterRow___ZjYNE`,
	"filterField": `filterField___Zz42a`,
	"filterActions": `filterActions___zzkhb`,
	"modalBody": `modalBody___gtnjr`,
	"modalActions": `modalActions___K_7iA`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ }

}]);
//# sourceMappingURL=predict-list-page.788d9cfa.linm-rmms-ai-vision.js.map