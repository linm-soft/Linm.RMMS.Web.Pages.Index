"use strict";
(self["webpackChunkrmms_ai_vision"] = self["webpackChunkrmms_ai_vision"] || []).push([[210],{

/***/ 9727
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport */ EstimateListPage_EstimateListPage)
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
;// ./src/demo/estimateStore.ts
var KEY = 'rmms.ai-vision.estimates.v1';
var SEEDED = 'rmms.ai-vision.estimates.v1.seeded';
var DEFAULT_INIT = {
  statuses: [{
    value: 'Draft',
    label: 'Nháp'
  }, {
    value: 'Confirmed',
    label: 'Đã xác nhận'
  }],
  sourceTypes: [{
    value: 'from-incident',
    label: 'Từ sự cố'
  }, {
    value: 'from-defects',
    label: 'Từ detections'
  }],
  defectTypes: [{
    value: 'pothole',
    label: 'Ổ gà'
  }, {
    value: 'alligator_crack',
    label: 'Nứt mai rùa'
  }, {
    value: 'patching',
    label: 'Vá đường'
  }, {
    value: 'longitudinal_crack',
    label: 'Nứt dọc'
  }],
  severities: [{
    value: 'Critical',
    label: 'Critical'
  }, {
    value: 'High',
    label: 'High'
  }, {
    value: 'Medium',
    label: 'Medium'
  }, {
    value: 'Low',
    label: 'Low'
  }],
  unitCatalog: [{
    code: 'BTN',
    name: 'Bê tông nhựa nóng',
    unit: 'm2',
    unitPrice: 450000
  }, {
    code: 'BOC',
    name: 'Bóc dỡ mặt đường hỏng',
    unit: 'm2',
    unitPrice: 85000
  }, {
    code: 'CAT',
    name: 'Cát đệm',
    unit: 'm3',
    unitPrice: 320000
  }, {
    code: 'NC',
    name: 'Nhân công vá mặt',
    unit: 'công',
    unitPrice: 450000
  }],
  hostIncidents: [{
    id: 'INC-441',
    code: 'VD-441',
    title: 'Ổ gà Km12+100 — từ AI DET-901',
    route: 'QL1A · Km12+100',
    severity: 'Critical',
    area: 12.5,
    defectType: 'pothole',
    detections: ['DET-901']
  }, {
    id: 'INC-438',
    code: 'VD-438',
    title: 'Nứt mai rùa đoạn dốc',
    route: 'QL22 · Km3+200',
    severity: 'High',
    area: 28,
    defectType: 'alligator_crack',
    detections: ['DET-902']
  }, {
    id: 'INC-420',
    code: 'VD-420',
    title: 'Vá đường bong',
    route: 'QL1A · Km8+050',
    severity: 'Medium',
    area: 6,
    defectType: 'patching',
    detections: ['DET-903']
  }]
};
function formatMoneyVi(n) {
  return "".concat(new Intl.NumberFormat('vi-VN').format(Math.round(n || 0)), " \u20AB");
}
function lineAmount(qty, unitPrice) {
  return Math.round((Number(qty) || 0) * (Number(unitPrice) || 0) * 100) / 100;
}
function recalcTotal(lines) {
  return lines.reduce(function (s, l) {
    return s + lineAmount(l.qty, l.unitPrice);
  }, 0);
}
function seedLines(estimateId, area) {
  var _catalog$find, _ref, _catalog$find2, _catalog$find3, _boc$code, _boc$name, _boc$unit, _boc$unitPrice, _btn$code, _btn$name, _btn$unit, _btn$unitPrice, _nc$code, _nc$name, _nc$unit, _nc$unitPrice;
  var catalog = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : DEFAULT_INIT.unitCatalog;
  var boc = (_catalog$find = catalog.find(function (c) {
    return c.code === 'BOC';
  })) !== null && _catalog$find !== void 0 ? _catalog$find : catalog[0];
  var btn = (_ref = (_catalog$find2 = catalog.find(function (c) {
    return c.code === 'BTN';
  })) !== null && _catalog$find2 !== void 0 ? _catalog$find2 : catalog[1]) !== null && _ref !== void 0 ? _ref : catalog[0];
  var nc = (_catalog$find3 = catalog.find(function (c) {
    return c.code === 'NC';
  })) !== null && _catalog$find3 !== void 0 ? _catalog$find3 : catalog[catalog.length - 1];
  var specs = [{
    itemCode: (_boc$code = boc === null || boc === void 0 ? void 0 : boc.code) !== null && _boc$code !== void 0 ? _boc$code : 'BOC',
    itemName: (_boc$name = boc === null || boc === void 0 ? void 0 : boc.name) !== null && _boc$name !== void 0 ? _boc$name : 'Bóc dỡ mặt đường hỏng',
    qty: area,
    unit: (_boc$unit = boc === null || boc === void 0 ? void 0 : boc.unit) !== null && _boc$unit !== void 0 ? _boc$unit : 'm2',
    unitPrice: (_boc$unitPrice = boc === null || boc === void 0 ? void 0 : boc.unitPrice) !== null && _boc$unitPrice !== void 0 ? _boc$unitPrice : 85000,
    note: 'Bóc vùng hỏng'
  }, {
    itemCode: (_btn$code = btn === null || btn === void 0 ? void 0 : btn.code) !== null && _btn$code !== void 0 ? _btn$code : 'BTN',
    itemName: (_btn$name = btn === null || btn === void 0 ? void 0 : btn.name) !== null && _btn$name !== void 0 ? _btn$name : 'Bê tông nhựa nóng',
    qty: area,
    unit: (_btn$unit = btn === null || btn === void 0 ? void 0 : btn.unit) !== null && _btn$unit !== void 0 ? _btn$unit : 'm2',
    unitPrice: (_btn$unitPrice = btn === null || btn === void 0 ? void 0 : btn.unitPrice) !== null && _btn$unitPrice !== void 0 ? _btn$unitPrice : 450000,
    note: 'Vá ổ gà'
  }, {
    itemCode: (_nc$code = nc === null || nc === void 0 ? void 0 : nc.code) !== null && _nc$code !== void 0 ? _nc$code : 'NC',
    itemName: (_nc$name = nc === null || nc === void 0 ? void 0 : nc.name) !== null && _nc$name !== void 0 ? _nc$name : 'Nhân công vá mặt',
    qty: 2,
    unit: (_nc$unit = nc === null || nc === void 0 ? void 0 : nc.unit) !== null && _nc$unit !== void 0 ? _nc$unit : 'công',
    unitPrice: (_nc$unitPrice = nc === null || nc === void 0 ? void 0 : nc.unitPrice) !== null && _nc$unitPrice !== void 0 ? _nc$unitPrice : 450000,
    note: ''
  }];
  return specs.map(function (s, i) {
    return {
      id: crypto.randomUUID(),
      estimateId: estimateId,
      sortOrder: i + 1,
      itemCode: s.itemCode,
      itemName: s.itemName,
      qty: s.qty,
      unit: s.unit,
      unitPrice: s.unitPrice,
      amount: lineAmount(s.qty, s.unitPrice),
      note: s.note
    };
  });
}
function genCode(rows) {
  var day = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  var prefix = "EST-".concat(day, "-");
  var max = 0;
  rows.forEach(function (r) {
    if (r.code.startsWith(prefix)) {
      var n = Number(r.code.slice(prefix.length));
      if (!Number.isNaN(n) && n > max) max = n;
    }
  });
  return "".concat(prefix).concat(String(max + 1).padStart(4, '0'));
}
function buildSeedRows() {
  var now = new Date().toISOString();
  var day = now.slice(0, 10).replace(/-/g, '');
  var inc441 = DEFAULT_INIT.hostIncidents[0];
  var inc438 = DEFAULT_INIT.hostIncidents[1];
  var id1 = crypto.randomUUID();
  var id2 = crypto.randomUUID();
  var lines1 = seedLines(id1, inc441.area);
  var lines2 = seedLines(id2, inc438.area);
  return [{
    id: id1,
    code: "EST-".concat(day, "-0001"),
    incidentId: inc441.id,
    sourceType: 'from-incident',
    detectionIds: inc441.detections.join(', '),
    routeSection: inc441.route,
    defectType: inc441.defectType,
    defectArea: inc441.area,
    severity: inc441.severity,
    modelVersion: 'gpt-4o',
    laborHours: 16,
    equipment: 'lu, máy cắt',
    durationDays: 2,
    status: 'Draft',
    totalAmount: recalcTotal(lines1),
    isActive: true,
    createdAt: now,
    updatedAt: now,
    confirmedAt: null,
    lines: lines1
  }, {
    id: id2,
    code: "EST-".concat(day, "-0002"),
    incidentId: inc438.id,
    sourceType: 'from-incident',
    detectionIds: inc438.detections.join(', '),
    routeSection: inc438.route,
    defectType: inc438.defectType,
    defectArea: inc438.area,
    severity: inc438.severity,
    modelVersion: 'gpt-4o',
    laborHours: 24,
    equipment: 'lu, máy cắt',
    durationDays: 3,
    status: 'Draft',
    totalAmount: recalcTotal(lines2),
    isActive: true,
    createdAt: now,
    updatedAt: now,
    confirmedAt: null,
    lines: lines2
  }];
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
function filterRows(rows, f) {
  var _f$search;
  var s = ((_f$search = f.search) !== null && _f$search !== void 0 ? _f$search : '').trim().toLowerCase();
  return rows.filter(function (r) {
    if (!r.isActive) return false;
    if (f.status && r.status !== f.status) return false;
    if (f.sourceType && r.sourceType !== f.sourceType) return false;
    if (f.from) {
      var from = new Date(f.from);
      from.setUTCHours(0, 0, 0, 0);
      if (new Date(r.createdAt) < from) return false;
    }
    if (f.to) {
      var to = new Date(f.to);
      to.setUTCHours(23, 59, 59, 999);
      if (new Date(r.createdAt) > to) return false;
    }
    if (!s) return true;
    var bag = [r.code, r.incidentId, r.routeSection, r.defectType, r.detectionIds, r.modelVersion, r.severity, r.status].join(' ').toLowerCase();
    return bag.includes(s);
  });
}
function findHostIncident(incidentId) {
  return DEFAULT_INIT.hostIncidents.find(function (h) {
    return h.id.toLowerCase() === incidentId.trim().toLowerCase();
  });
}
// EXTERNAL MODULE: ./src/hooks/useCatalogUiSchema.ts
var useCatalogUiSchema = __webpack_require__(3457);
// EXTERNAL MODULE: ./src/services/catalogUiSchema/catalogUiSchemaService.ts
var catalogUiSchemaService = __webpack_require__(7676);
// EXTERNAL MODULE: ./src/services/api.ts
var api = __webpack_require__(8724);
;// ./src/services/estimate/endpoint.ts



var BASE = '/ai-vision/estimates';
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
var estimateEndpoint = {
  getList: function () {
    var _getList = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(params) {
      var _params$page, _params$pageSize;
      var qs, res;
      return regenerator_default().wrap(function (_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            qs = new URLSearchParams();
            if (params !== null && params !== void 0 && params.search) qs.set('search', params.search);
            if (params !== null && params !== void 0 && params.status) qs.set('status', params.status);
            if (params !== null && params !== void 0 && params.sourceType) qs.set('sourceType', params.sourceType);
            if (params !== null && params !== void 0 && params.from) qs.set('from', params.from);
            if (params !== null && params !== void 0 && params.to) qs.set('to', params.to);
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
  fromIncident: function () {
    var _fromIncident = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4(incidentId, data) {
      var res;
      return regenerator_default().wrap(function (_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            _context4.next = 1;
            return api/* apiClient */.u.post("".concat(BASE, "/from-incident/").concat(encodeURIComponent(incidentId)), data !== null && data !== void 0 ? data : {});
          case 1:
            res = _context4.sent;
            return _context4.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context4.stop();
        }
      }, _callee4);
    }));
    function fromIncident(_x3, _x4) {
      return _fromIncident.apply(this, arguments);
    }
    return fromIncident;
  }(),
  fromDefects: function () {
    var _fromDefects = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee5(data) {
      var res;
      return regenerator_default().wrap(function (_context5) {
        while (1) switch (_context5.prev = _context5.next) {
          case 0:
            _context5.next = 1;
            return api/* apiClient */.u.post("".concat(BASE, "/from-defects"), data);
          case 1:
            res = _context5.sent;
            return _context5.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context5.stop();
        }
      }, _callee5);
    }));
    function fromDefects(_x5) {
      return _fromDefects.apply(this, arguments);
    }
    return fromDefects;
  }(),
  update: function () {
    var _update = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee6(id, data) {
      var res;
      return regenerator_default().wrap(function (_context6) {
        while (1) switch (_context6.prev = _context6.next) {
          case 0:
            _context6.next = 1;
            return api/* apiClient */.u.put("".concat(BASE, "/").concat(id), data);
          case 1:
            res = _context6.sent;
            return _context6.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context6.stop();
        }
      }, _callee6);
    }));
    function update(_x6, _x7) {
      return _update.apply(this, arguments);
    }
    return update;
  }(),
  saveDraft: function () {
    var _saveDraft = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee7(id, data) {
      var res;
      return regenerator_default().wrap(function (_context7) {
        while (1) switch (_context7.prev = _context7.next) {
          case 0:
            _context7.next = 1;
            return api/* apiClient */.u.post("".concat(BASE, "/").concat(id, "/draft"), data !== null && data !== void 0 ? data : {});
          case 1:
            res = _context7.sent;
            return _context7.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context7.stop();
        }
      }, _callee7);
    }));
    function saveDraft(_x8, _x9) {
      return _saveDraft.apply(this, arguments);
    }
    return saveDraft;
  }(),
  confirm: function () {
    var _confirm = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee8(id, data) {
      var res;
      return regenerator_default().wrap(function (_context8) {
        while (1) switch (_context8.prev = _context8.next) {
          case 0:
            _context8.next = 1;
            return api/* apiClient */.u.post("".concat(BASE, "/").concat(id, "/confirm"), data !== null && data !== void 0 ? data : {});
          case 1:
            res = _context8.sent;
            return _context8.abrupt("return", (0,api/* unwrap */.o)(res));
          case 2:
          case "end":
            return _context8.stop();
        }
      }, _callee8);
    }));
    function confirm(_x0, _x1) {
      return _confirm.apply(this, arguments);
    }
    return confirm;
  }(),
  delete: function () {
    var _delete2 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee9(id) {
      return regenerator_default().wrap(function (_context9) {
        while (1) switch (_context9.prev = _context9.next) {
          case 0:
            _context9.next = 1;
            return api/* apiClient */.u.delete("".concat(BASE, "/").concat(id));
          case 1:
          case "end":
            return _context9.stop();
        }
      }, _callee9);
    }));
    function _delete(_x10) {
      return _delete2.apply(this, arguments);
    }
    return _delete;
  }(),
  searchIncidents: function () {
    var _searchIncidents = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee0(q) {
      var _raw$items2;
      var qs, res, raw;
      return regenerator_default().wrap(function (_context0) {
        while (1) switch (_context0.prev = _context0.next) {
          case 0:
            qs = new URLSearchParams();
            if (q) qs.set('search', q);
            qs.set('page', '1');
            qs.set('pageSize', '20');
            _context0.next = 1;
            return api/* apiClient */.u.get("/incident/incidents?".concat(qs));
          case 1:
            res = _context0.sent;
            raw = (0,api/* unwrap */.o)(res);
            if (!Array.isArray(raw)) {
              _context0.next = 2;
              break;
            }
            return _context0.abrupt("return", raw);
          case 2:
            return _context0.abrupt("return", (_raw$items2 = raw === null || raw === void 0 ? void 0 : raw.items) !== null && _raw$items2 !== void 0 ? _raw$items2 : []);
          case 3:
          case "end":
            return _context0.stop();
        }
      }, _callee0);
    }));
    function searchIncidents(_x11) {
      return _searchIncidents.apply(this, arguments);
    }
    return searchIncidents;
  }()
};
;// ./src/services/estimate/estimateService.ts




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
    status: params === null || params === void 0 ? void 0 : params.status,
    sourceType: params === null || params === void 0 ? void 0 : params.sourceType,
    from: params === null || params === void 0 ? void 0 : params.from,
    to: params === null || params === void 0 ? void 0 : params.to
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
function parseDetectionIds(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.map(function (x) {
    return String(x).trim();
  }).filter(Boolean);
  return raw.split(',').map(function (x) {
    return x.trim();
  }).filter(Boolean);
}
function applyLines(estimateId, lines, existing) {
  if (!lines) {
    return existing.map(function (l) {
      return _objectSpread(_objectSpread({}, l), {}, {
        amount: lineAmount(l.qty, l.unitPrice)
      });
    });
  }
  return lines.map(function (req, i) {
    var _req$note;
    var qty = Number(req.qty) || 0;
    var unitPrice = Number(req.unitPrice) || 0;
    return {
      id: req.id || crypto.randomUUID(),
      estimateId: estimateId,
      sortOrder: req.sortOrder > 0 ? req.sortOrder : i + 1,
      itemCode: (req.itemCode || 'ITEM').trim(),
      itemName: (req.itemName || req.itemCode || 'Hạng mục').trim(),
      qty: qty,
      unit: (req.unit || 'm2').trim(),
      unitPrice: unitPrice,
      amount: lineAmount(qty, unitPrice),
      note: ((_req$note = req.note) !== null && _req$note !== void 0 ? _req$note : '').trim()
    };
  });
}
function applyHeader(row, data) {
  var next = _objectSpread({}, row);
  if (data.incidentId !== undefined) next.incidentId = data.incidentId.trim();
  if (data.sourceType) {
    var st = data.sourceType.trim();
    if (st !== 'from-incident' && st !== 'from-defects') {
      throw new Error('sourceType phải là from-incident hoặc from-defects.');
    }
    next.sourceType = st;
  }
  if (data.detectionIds !== undefined) next.detectionIds = data.detectionIds.trim();
  if (data.routeSection !== undefined) next.routeSection = data.routeSection.trim();
  if (data.defectType !== undefined) next.defectType = data.defectType.trim();
  if (data.defectArea !== undefined) next.defectArea = Number(data.defectArea) || 0;
  if (data.severity !== undefined) next.severity = data.severity.trim();
  if (data.modelVersion !== undefined) next.modelVersion = data.modelVersion.trim();
  if (data.laborHours !== undefined) next.laborHours = Number(data.laborHours) || 0;
  if (data.equipment !== undefined) next.equipment = data.equipment.trim();
  if (data.durationDays !== undefined) next.durationDays = Number(data.durationDays) || 0;
  return next;
}
function createLocalFromIncident(incidentId, request) {
  var _ref, _request$defectArea, _request$detectionIds, _request$routeSection, _request$defectType, _request$severity, _request$modelVersion, _request$laborHours, _request$equipment, _request$durationDays;
  var stub = findHostIncident(incidentId);
  var area = (_ref = (_request$defectArea = request === null || request === void 0 ? void 0 : request.defectArea) !== null && _request$defectArea !== void 0 ? _request$defectArea : stub === null || stub === void 0 ? void 0 : stub.area) !== null && _ref !== void 0 ? _ref : 12.5;
  var rows = loadRows();
  var id = crypto.randomUUID();
  var lines = seedLines(id, area);
  var now = new Date().toISOString();
  var row = {
    id: id,
    code: genCode(rows),
    incidentId: incidentId.trim(),
    sourceType: 'from-incident',
    detectionIds: (request === null || request === void 0 || (_request$detectionIds = request.detectionIds) === null || _request$detectionIds === void 0 ? void 0 : _request$detectionIds.trim()) || (stub ? stub.detections.join(', ') : ''),
    routeSection: (request === null || request === void 0 || (_request$routeSection = request.routeSection) === null || _request$routeSection === void 0 ? void 0 : _request$routeSection.trim()) || (stub === null || stub === void 0 ? void 0 : stub.route) || 'QL1A · Km12+100',
    defectType: (request === null || request === void 0 || (_request$defectType = request.defectType) === null || _request$defectType === void 0 ? void 0 : _request$defectType.trim()) || (stub === null || stub === void 0 ? void 0 : stub.defectType) || 'pothole',
    defectArea: area,
    severity: (request === null || request === void 0 || (_request$severity = request.severity) === null || _request$severity === void 0 ? void 0 : _request$severity.trim()) || (stub === null || stub === void 0 ? void 0 : stub.severity) || 'Critical',
    modelVersion: (request === null || request === void 0 || (_request$modelVersion = request.modelVersion) === null || _request$modelVersion === void 0 ? void 0 : _request$modelVersion.trim()) || 'gpt-4o',
    laborHours: (_request$laborHours = request === null || request === void 0 ? void 0 : request.laborHours) !== null && _request$laborHours !== void 0 ? _request$laborHours : 16,
    equipment: (request === null || request === void 0 || (_request$equipment = request.equipment) === null || _request$equipment === void 0 ? void 0 : _request$equipment.trim()) || 'lu, máy cắt',
    durationDays: (_request$durationDays = request === null || request === void 0 ? void 0 : request.durationDays) !== null && _request$durationDays !== void 0 ? _request$durationDays : 2,
    status: 'Draft',
    totalAmount: recalcTotal(lines),
    isActive: true,
    createdAt: now,
    updatedAt: now,
    confirmedAt: null,
    lines: lines
  };
  saveRows([row].concat((0,toConsumableArray/* default */.A)(rows)));
  return row;
}
function createLocalFromDefects(request) {
  var _request$defectArea2, _request$routeSection2, _request$defectType2, _request$severity2, _request$modelVersion2, _request$laborHours2, _request$equipment2, _request$durationDays2;
  var ids = parseDetectionIds(request.detectionIds);
  if (ids.length === 0) throw new Error('Thiếu detectionIds.');
  var area = (_request$defectArea2 = request.defectArea) !== null && _request$defectArea2 !== void 0 ? _request$defectArea2 : 12.5;
  var rows = loadRows();
  var id = crypto.randomUUID();
  var lines = seedLines(id, area);
  var now = new Date().toISOString();
  var row = {
    id: id,
    code: genCode(rows),
    incidentId: '',
    sourceType: 'from-defects',
    detectionIds: ids.join(', '),
    routeSection: ((_request$routeSection2 = request.routeSection) === null || _request$routeSection2 === void 0 ? void 0 : _request$routeSection2.trim()) || 'QL1A · (từ detections)',
    defectType: ((_request$defectType2 = request.defectType) === null || _request$defectType2 === void 0 ? void 0 : _request$defectType2.trim()) || 'pothole',
    defectArea: area,
    severity: ((_request$severity2 = request.severity) === null || _request$severity2 === void 0 ? void 0 : _request$severity2.trim()) || 'Medium',
    modelVersion: ((_request$modelVersion2 = request.modelVersion) === null || _request$modelVersion2 === void 0 ? void 0 : _request$modelVersion2.trim()) || 'gpt-4o',
    laborHours: (_request$laborHours2 = request.laborHours) !== null && _request$laborHours2 !== void 0 ? _request$laborHours2 : 16,
    equipment: ((_request$equipment2 = request.equipment) === null || _request$equipment2 === void 0 ? void 0 : _request$equipment2.trim()) || 'lu, máy cắt',
    durationDays: (_request$durationDays2 = request.durationDays) !== null && _request$durationDays2 !== void 0 ? _request$durationDays2 : 2,
    status: 'Draft',
    totalAmount: recalcTotal(lines),
    isActive: true,
    createdAt: now,
    updatedAt: now,
    confirmedAt: null,
    lines: lines
  };
  saveRows([row].concat((0,toConsumableArray/* default */.A)(rows)));
  return row;
}
var estimateService = {
  getList: function getList(params) {
    return withFallback(function () {
      return estimateEndpoint.getList(params);
    }, function () {
      return localList(params);
    });
  },
  getInitData: function getInitData() {
    return withFallback(function () {
      return estimateEndpoint.getInitData();
    }, function () {
      return DEFAULT_INIT;
    });
  },
  getById: function getById(id) {
    return withFallback(function () {
      return estimateEndpoint.getById(id);
    }, function () {
      var row = loadRows().find(function (r) {
        return r.id === id || r.code === id;
      });
      if (!row || !row.isActive) throw new Error("Kh\xF4ng t\xECm th\u1EA5y estimate ".concat(id));
      return row;
    });
  },
  fromIncident: function fromIncident(incidentId, data) {
    return withFallback(function () {
      return estimateEndpoint.fromIncident(incidentId, data);
    }, function () {
      if (!incidentId.trim()) throw new Error('Thiếu incidentId.');
      return createLocalFromIncident(incidentId, data);
    });
  },
  fromDefects: function fromDefects(data) {
    return withFallback(function () {
      return estimateEndpoint.fromDefects(data);
    }, function () {
      return createLocalFromDefects(data);
    });
  },
  update: function update(id, data) {
    return withFallback(function () {
      return estimateEndpoint.update(id, data);
    }, function () {
      var rows = loadRows();
      var idx = rows.findIndex(function (r) {
        return r.id === id || r.code === id;
      });
      if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y estimate ".concat(id));
      if (rows[idx].status !== 'Draft') throw new Error('Chỉ được sửa estimate ở trạng thái Draft.');
      var next = applyHeader(rows[idx], data);
      next.lines = applyLines(next.id, data.lines, next.lines);
      next.totalAmount = recalcTotal(next.lines);
      next.updatedAt = new Date().toISOString();
      var copy = (0,toConsumableArray/* default */.A)(rows);
      copy[idx] = next;
      saveRows(copy);
      return next;
    });
  },
  saveDraft: function saveDraft(id, data) {
    return withFallback(function () {
      return estimateEndpoint.saveDraft(id, data);
    }, function () {
      var rows = loadRows();
      var idx = rows.findIndex(function (r) {
        return r.id === id || r.code === id;
      });
      if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y estimate ".concat(id));
      if (rows[idx].status !== 'Draft') {
        throw new Error('Chỉ được lưu nháp estimate ở trạng thái Draft.');
      }
      var next = _objectSpread({}, rows[idx]);
      if (data) {
        next = applyHeader(next, data);
        next.lines = applyLines(next.id, data.lines, next.lines);
        next.totalAmount = recalcTotal(next.lines);
      }
      next.status = 'Draft';
      next.confirmedAt = null;
      next.updatedAt = new Date().toISOString();
      var copy = (0,toConsumableArray/* default */.A)(rows);
      copy[idx] = next;
      saveRows(copy);
      return next;
    });
  },
  confirm: function confirm(id, data) {
    return withFallback(function () {
      return estimateEndpoint.confirm(id, data);
    }, function () {
      var _data$note;
      var rows = loadRows();
      var idx = rows.findIndex(function (r) {
        return r.id === id || r.code === id;
      });
      if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y estimate ".concat(id));
      if (rows[idx].status !== 'Draft') throw new Error('Chỉ Confirm được estimate Draft.');
      var note = data === null || data === void 0 || (_data$note = data.note) === null || _data$note === void 0 ? void 0 : _data$note.trim();
      var next = _objectSpread(_objectSpread({}, rows[idx]), {}, {
        status: 'Confirmed',
        confirmedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        equipment: note ? rows[idx].equipment ? "".concat(rows[idx].equipment, " \xB7 Confirm: ").concat(note) : "Confirm: ".concat(note) : rows[idx].equipment
      });
      var copy = (0,toConsumableArray/* default */.A)(rows);
      copy[idx] = next;
      saveRows(copy);
      return next;
    });
  },
  delete: function _delete(id) {
    return withFallback(function () {
      return estimateEndpoint.delete(id);
    }, function () {
      var rows = loadRows();
      var idx = rows.findIndex(function (r) {
        return r.id === id || r.code === id;
      });
      if (idx < 0) throw new Error("Kh\xF4ng t\xECm th\u1EA5y estimate ".concat(id));
      if (rows[idx].status !== 'Draft') {
        throw new Error('Chỉ được xoá soft estimate ở trạng thái Draft.');
      }
      var copy = (0,toConsumableArray/* default */.A)(rows);
      copy[idx] = _objectSpread(_objectSpread({}, copy[idx]), {}, {
        isActive: false,
        updatedAt: new Date().toISOString()
      });
      saveRows(copy);
    });
  },
  /** Local helper — reseed lines from unit catalog using current defect area. */
  buildSeedLines: function buildSeedLines(estimateId, area) {
    return seedLines(estimateId, area);
  }
};
// EXTERNAL MODULE: ./src/search/searchDropdownDefaults.ts + 1 modules
var searchDropdownDefaults = __webpack_require__(6415);
;// ./src/services/estimate/lookups.ts



function lookups_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function lookups_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? lookups_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : lookups_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;


var INCIDENT_SEED = [{
  value: 'INC-441',
  label: 'INC-441 — Ổ gà Km12+100',
  route: 'QL1A · Km12+100',
  severity: 'Critical'
}, {
  value: 'INC-438',
  label: 'INC-438 — Nứt mai rùa',
  route: 'QL22 · Km3+200',
  severity: 'High'
}, {
  value: 'INC-420',
  label: 'INC-420 — Vá đường bong',
  route: 'QL1A · Km8+050',
  severity: 'Medium'
}];
function searchSeed(search) {
  return (0,dist/* filterBySearch */.mdQ)(INCIDENT_SEED, search, function (i) {
    return [i.value, i.label, i.route];
  });
}
var INCIDENT_LOOKUP_CONFIG = lookups_objectSpread(lookups_objectSpread({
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
              return estimateEndpoint.searchIncidents(_search !== null && _search !== void 0 ? _search : '');
            case 2:
              rows = _context.sent;
              items = rows.map(function (r) {
                var _r$severity;
                return {
                  value: r.code || r.id,
                  label: r.title ? "".concat(r.code || r.id, " \u2014 ").concat(r.title) : r.code || r.id,
                  route: r.routeName,
                  severity: (_r$severity = r.severity) !== null && _r$severity !== void 0 ? _r$severity : undefined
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
      return i.label;
    },
    getSecondaryDisplay: function getSecondaryDisplay(i) {
      return i.label;
    },
    getSingleDisplay: function getSingleDisplay(i) {
      return i.label;
    }
  }
}, searchDropdownDefaults/* SEARCH_DROPDOWN_PORTAL */.AA), {}, {
  columns: (0,searchDropdownDefaults/* catalogLookupColumns */.zz)(),
  header: (0,searchDropdownDefaults/* catalogLookupHeader */.hH)(),
  pageSize: 50
});
function lookupIncidentLabel(code) {
  var _INCIDENT_SEED$find$l, _INCIDENT_SEED$find;
  if (!code) return '';
  return (_INCIDENT_SEED$find$l = (_INCIDENT_SEED$find = INCIDENT_SEED.find(function (i) {
    return i.value === code;
  })) === null || _INCIDENT_SEED$find === void 0 ? void 0 : _INCIDENT_SEED$find.label) !== null && _INCIDENT_SEED$find$l !== void 0 ? _INCIDENT_SEED$find$l : code;
}
function estimateSourceLabel(_modelVersion) {
  return 'Trực tuyến';
}
// EXTERNAL MODULE: ./src/dev/isPermissionsLocalMode.ts
var isPermissionsLocalMode = __webpack_require__(8495);
;// ./src/services/estimate/permissions.ts

var ESTIMATE_PERMS = {
  read: 'rmms-ai-vision:estimates:read',
  create: 'rmms-ai-vision:estimates:write',
  update: 'rmms-ai-vision:estimates:write',
  delete: 'rmms-ai-vision:estimates:write',
  confirm: 'rmms-ai-vision:estimates:confirm'
};
function hasEstimatePermission(code) {
  if ((0,isPermissionsLocalMode/* isPermissionsLocalModeActive */.z)()) return true;
  var bag = window.__LINM_PERMS__;
  if (!bag) return true;
  return bag[code] === true;
}
function estimatePermissions() {
  return {
    canRead: hasEstimatePermission(ESTIMATE_PERMS.read),
    canCreate: hasEstimatePermission(ESTIMATE_PERMS.create),
    canUpdate: hasEstimatePermission(ESTIMATE_PERMS.update),
    canDelete: hasEstimatePermission(ESTIMATE_PERMS.delete),
    canConfirm: hasEstimatePermission(ESTIMATE_PERMS.confirm)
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./src/pages/EstimateListPage/EstimateFormSlideout.module.css
var EstimateFormSlideout_module = __webpack_require__(8284);
;// ./src/pages/EstimateListPage/EstimateFormSlideout.module.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(EstimateFormSlideout_module/* default */.A, options);




       /* harmony default export */ const EstimateListPage_EstimateFormSlideout_module = (EstimateFormSlideout_module/* default */.A && EstimateFormSlideout_module/* default */.A.locals ? EstimateFormSlideout_module/* default */.A.locals : undefined);

// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(4848);
;// ./src/pages/EstimateListPage/EstimateFormSlideout.tsx





function EstimateFormSlideout_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function EstimateFormSlideout_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? EstimateFormSlideout_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : EstimateFormSlideout_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;









var EMPTY = {
  code: '(tự sinh)',
  incidentId: '',
  sourceType: 'from-incident',
  detectionIds: '',
  routeSection: '',
  defectType: '',
  defectArea: '12.5',
  severity: '',
  modelVersion: 'online',
  status: 'Draft',
  laborHours: '16',
  equipment: 'lu, máy cắt',
  durationDays: '2',
  lines: []
};
var MODE_TITLE = {
  create: 'Tạo ước lượng',
  edit: 'Sửa ước lượng',
  view: 'Xem ước lượng',
  copy: 'Sao chép ước lượng'
};
function statusLabel(status) {
  if (status === 'Draft') return 'Nháp';
  if (status === 'Confirmed') return 'Đã xác nhận';
  return status || '—';
}
function toLineForm(l) {
  var _l$note;
  return {
    id: l.id,
    sortOrder: l.sortOrder,
    itemCode: l.itemCode,
    itemName: l.itemName,
    qty: String(l.qty),
    unit: l.unit,
    unitPrice: String(l.unitPrice),
    note: (_l$note = l.note) !== null && _l$note !== void 0 ? _l$note : ''
  };
}
function fromDto(dto, asCopy) {
  var _dto$incidentId, _dto$detectionIds, _dto$routeSection, _dto$defectType, _dto$defectArea, _dto$severity, _dto$modelVersion, _dto$laborHours, _dto$equipment, _dto$durationDays, _dto$lines;
  return {
    code: asCopy ? '(tự sinh)' : dto.code,
    incidentId: (_dto$incidentId = dto.incidentId) !== null && _dto$incidentId !== void 0 ? _dto$incidentId : '',
    sourceType: dto.sourceType || 'from-incident',
    detectionIds: (_dto$detectionIds = dto.detectionIds) !== null && _dto$detectionIds !== void 0 ? _dto$detectionIds : '',
    routeSection: (_dto$routeSection = dto.routeSection) !== null && _dto$routeSection !== void 0 ? _dto$routeSection : '',
    defectType: (_dto$defectType = dto.defectType) !== null && _dto$defectType !== void 0 ? _dto$defectType : '',
    defectArea: String((_dto$defectArea = dto.defectArea) !== null && _dto$defectArea !== void 0 ? _dto$defectArea : 0),
    severity: (_dto$severity = dto.severity) !== null && _dto$severity !== void 0 ? _dto$severity : '',
    modelVersion: (_dto$modelVersion = dto.modelVersion) !== null && _dto$modelVersion !== void 0 ? _dto$modelVersion : 'online',
    status: asCopy ? 'Draft' : dto.status,
    laborHours: String((_dto$laborHours = dto.laborHours) !== null && _dto$laborHours !== void 0 ? _dto$laborHours : 0),
    equipment: (_dto$equipment = dto.equipment) !== null && _dto$equipment !== void 0 ? _dto$equipment : '',
    durationDays: String((_dto$durationDays = dto.durationDays) !== null && _dto$durationDays !== void 0 ? _dto$durationDays : 0),
    lines: ((_dto$lines = dto.lines) !== null && _dto$lines !== void 0 ? _dto$lines : []).map(function (l) {
      return asCopy ? EstimateFormSlideout_objectSpread(EstimateFormSlideout_objectSpread({}, toLineForm(l)), {}, {
        id: crypto.randomUUID()
      }) : toLineForm(l);
    })
  };
}
function optList(options) {
  var emptyLabel = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'Chọn…';
  return [{
    value: '',
    label: emptyLabel
  }].concat((0,toConsumableArray/* default */.A)(options));
}
var EstimateFormSlideout = function EstimateFormSlideout(_ref) {
  var open = _ref.open,
    mode = _ref.mode,
    editing = _ref.editing,
    initOptions = _ref.initOptions,
    onClose = _ref.onClose,
    onSaved = _ref.onSaved,
    onModeChange = _ref.onModeChange;
  var dispatch = (0,react_redux/* useDispatch */.wA)();
  var perms = estimatePermissions();
  var readOnly = mode === 'view';
  var _useState = (0,external_react_.useState)(EstimateFormSlideout_objectSpread({}, EMPTY)),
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
    dirty = _useState12[0],
    setDirty = _useState12[1];
  var _useState13 = (0,external_react_.useState)(false),
    _useState14 = (0,slicedToArray/* default */.A)(_useState13, 2),
    confirmOpen = _useState14[0],
    setConfirmOpen = _useState14[1];
  var _useLeaveConfirm = (0,dist/* useLeaveConfirm */.b5S)({
      isDirty: dirty && !readOnly
    }),
    guardedNavigate = _useLeaveConfirm.guardedNavigate,
    leaveConfirmModalProps = _useLeaveConfirm.leaveConfirmModalProps;
  (0,external_react_.useEffect)(function () {
    if (!open) return;
    var cancelled = false;
    var boot = /*#__PURE__*/function () {
      var _ref2 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
        var _initOptions$sourceTy, _initOptions$sourceTy2, _initOptions$defectTy, _initOptions$defectTy2, _initOptions$severiti, _initOptions$severiti2, dto, _t;
        return regenerator_default().wrap(function (_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              setLoading(true);
              setInvalid(new Set());
              setShowBanner(false);
              setDirty(false);
              setConfirmOpen(false);
              _context.prev = 1;
              if (!(mode === 'create')) {
                _context.next = 2;
                break;
              }
              setCurrentId(null);
              setForm(EstimateFormSlideout_objectSpread(EstimateFormSlideout_objectSpread({}, EMPTY), {}, {
                sourceType: (_initOptions$sourceTy = (_initOptions$sourceTy2 = initOptions.sourceTypes[0]) === null || _initOptions$sourceTy2 === void 0 ? void 0 : _initOptions$sourceTy2.value) !== null && _initOptions$sourceTy !== void 0 ? _initOptions$sourceTy : 'from-incident',
                defectType: (_initOptions$defectTy = (_initOptions$defectTy2 = initOptions.defectTypes[0]) === null || _initOptions$defectTy2 === void 0 ? void 0 : _initOptions$defectTy2.value) !== null && _initOptions$defectTy !== void 0 ? _initOptions$defectTy : '',
                severity: (_initOptions$severiti = (_initOptions$severiti2 = initOptions.severities[0]) === null || _initOptions$severiti2 === void 0 ? void 0 : _initOptions$severiti2.value) !== null && _initOptions$severiti !== void 0 ? _initOptions$severiti : '',
                lines: []
              }));
              return _context.abrupt("return");
            case 2:
              if (editing) {
                _context.next = 3;
                break;
              }
              return _context.abrupt("return");
            case 3:
              if (!(mode === 'view' || mode === 'edit' || mode === 'copy')) {
                _context.next = 8;
                break;
              }
              if (!(mode === 'copy')) {
                _context.next = 4;
                break;
              }
              _t = editing;
              _context.next = 6;
              break;
            case 4:
              _context.next = 5;
              return estimateService.getById(editing.id).catch(function () {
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
  }, [open, mode, editing, initOptions.sourceTypes, initOptions.defectTypes, initOptions.severities]);
  var totalAmount = (0,external_react_.useMemo)(function () {
    var lines = form.lines.map(function (l, i) {
      return {
        id: l.id,
        estimateId: currentId !== null && currentId !== void 0 ? currentId : '',
        sortOrder: l.sortOrder || i + 1,
        itemCode: l.itemCode,
        itemName: l.itemName,
        qty: Number(l.qty) || 0,
        unit: l.unit,
        unitPrice: Number(l.unitPrice) || 0,
        amount: lineAmount(Number(l.qty) || 0, Number(l.unitPrice) || 0),
        note: l.note
      };
    });
    return recalcTotal(lines);
  }, [form.lines, currentId]);
  var updateField = function updateField(key, value) {
    setForm(function (prev) {
      return EstimateFormSlideout_objectSpread(EstimateFormSlideout_objectSpread({}, prev), {}, (0,defineProperty/* default */.A)({}, key, value));
    });
    setDirty(true);
  };
  var updateLine = function updateLine(id, patch) {
    setForm(function (prev) {
      return EstimateFormSlideout_objectSpread(EstimateFormSlideout_objectSpread({}, prev), {}, {
        lines: prev.lines.map(function (l) {
          return l.id === id ? EstimateFormSlideout_objectSpread(EstimateFormSlideout_objectSpread({}, l), patch) : l;
        })
      });
    });
    setDirty(true);
  };
  var addLine = function addLine() {
    var _cat$code, _cat$name, _cat$unit, _cat$unitPrice;
    var cat = initOptions.unitCatalog[0];
    var line = {
      id: crypto.randomUUID(),
      sortOrder: form.lines.length + 1,
      itemCode: (_cat$code = cat === null || cat === void 0 ? void 0 : cat.code) !== null && _cat$code !== void 0 ? _cat$code : 'ITEM',
      itemName: (_cat$name = cat === null || cat === void 0 ? void 0 : cat.name) !== null && _cat$name !== void 0 ? _cat$name : 'Hạng mục',
      qty: '1',
      unit: (_cat$unit = cat === null || cat === void 0 ? void 0 : cat.unit) !== null && _cat$unit !== void 0 ? _cat$unit : 'm2',
      unitPrice: String((_cat$unitPrice = cat === null || cat === void 0 ? void 0 : cat.unitPrice) !== null && _cat$unitPrice !== void 0 ? _cat$unitPrice : 0),
      note: ''
    };
    setForm(function (prev) {
      return EstimateFormSlideout_objectSpread(EstimateFormSlideout_objectSpread({}, prev), {}, {
        lines: [].concat((0,toConsumableArray/* default */.A)(prev.lines), [line])
      });
    });
    setDirty(true);
  };
  var removeLine = function removeLine(id) {
    setForm(function (prev) {
      return EstimateFormSlideout_objectSpread(EstimateFormSlideout_objectSpread({}, prev), {}, {
        lines: prev.lines.filter(function (l) {
          return l.id !== id;
        }).map(function (l, i) {
          return EstimateFormSlideout_objectSpread(EstimateFormSlideout_objectSpread({}, l), {}, {
            sortOrder: i + 1
          });
        })
      });
    });
    setDirty(true);
  };
  var handleRerun = function handleRerun() {
    var area = Number(form.defectArea) || 12.5;
    var seeded = estimateService.buildSeedLines(currentId !== null && currentId !== void 0 ? currentId : crypto.randomUUID(), area);
    setForm(function (prev) {
      return EstimateFormSlideout_objectSpread(EstimateFormSlideout_objectSpread({}, prev), {}, {
        lines: seeded.map(toLineForm),
        modelVersion: prev.modelVersion || 'online'
      });
    });
    setDirty(true);
    (0,dist/* dispatchAppToast */.tWi)(dispatch, {
      message: 'Đã chạy lại ước lượng dòng chi phí.',
      type: 'success'
    });
  };
  var buildPayload = function buildPayload() {
    return {
      incidentId: form.incidentId.trim(),
      sourceType: form.sourceType,
      detectionIds: form.detectionIds.trim(),
      routeSection: form.routeSection.trim(),
      defectType: form.defectType,
      defectArea: Number(form.defectArea) || 0,
      severity: form.severity,
      modelVersion: form.modelVersion.trim(),
      laborHours: Number(form.laborHours) || 0,
      equipment: form.equipment.trim(),
      durationDays: Number(form.durationDays) || 0,
      lines: form.lines.map(function (l, i) {
        return {
          id: l.id,
          sortOrder: l.sortOrder || i + 1,
          itemCode: l.itemCode.trim(),
          itemName: l.itemName.trim(),
          qty: Number(l.qty) || 0,
          unit: l.unit.trim() || 'm2',
          unitPrice: Number(l.unitPrice) || 0,
          note: l.note.trim() || undefined
        };
      })
    };
  };
  var validate = function validate() {
    var bad = new Set();
    if (!form.sourceType) bad.add('sourceType');
    if (!form.defectType) bad.add('defectType');
    if (!form.severity) bad.add('severity');
    if (!(Number(form.defectArea) > 0)) bad.add('defectArea');
    if (form.sourceType === 'from-incident' && !form.incidentId.trim()) {
      bad.add('incidentId');
    }
    if (form.sourceType === 'from-defects' && !form.detectionIds.trim()) {
      bad.add('detectionIds');
    }
    if (form.lines.length === 0) bad.add('lines');
    setInvalid(bad);
    setShowBanner(bad.size > 0);
    return bad.size === 0;
  };
  var ensureCreated = /*#__PURE__*/function () {
    var _ref3 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2() {
      var payload, created, incidentId, updated;
      return regenerator_default().wrap(function (_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            if (!currentId) {
              _context2.next = 1;
              break;
            }
            return _context2.abrupt("return", currentId);
          case 1:
            payload = buildPayload();
            if (!(form.sourceType === 'from-defects')) {
              _context2.next = 3;
              break;
            }
            _context2.next = 2;
            return estimateService.fromDefects({
              detectionIds: form.detectionIds,
              routeSection: payload.routeSection,
              defectType: payload.defectType,
              defectArea: payload.defectArea,
              severity: payload.severity,
              modelVersion: payload.modelVersion,
              laborHours: payload.laborHours,
              equipment: payload.equipment,
              durationDays: payload.durationDays
            });
          case 2:
            created = _context2.sent;
            _context2.next = 5;
            break;
          case 3:
            incidentId = form.incidentId.trim() || 'INC-441';
            _context2.next = 4;
            return estimateService.fromIncident(incidentId, {
              routeSection: payload.routeSection,
              defectType: payload.defectType,
              defectArea: payload.defectArea,
              severity: payload.severity,
              detectionIds: payload.detectionIds,
              modelVersion: payload.modelVersion,
              laborHours: payload.laborHours,
              equipment: payload.equipment,
              durationDays: payload.durationDays
            });
          case 4:
            created = _context2.sent;
          case 5:
            _context2.next = 6;
            return estimateService.saveDraft(created.id, EstimateFormSlideout_objectSpread(EstimateFormSlideout_objectSpread({}, payload), {}, {
              lines: payload.lines
            }));
          case 6:
            updated = _context2.sent;
            setCurrentId(updated.id);
            setForm(function (prev) {
              return EstimateFormSlideout_objectSpread(EstimateFormSlideout_objectSpread({}, prev), {}, {
                code: updated.code,
                status: updated.status
              });
            });
            return _context2.abrupt("return", updated.id);
          case 7:
          case "end":
            return _context2.stop();
        }
      }, _callee2);
    }));
    return function ensureCreated() {
      return _ref3.apply(this, arguments);
    };
  }();
  var handleSaveDraft = /*#__PURE__*/function () {
    var _ref4 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3() {
      var id, saved, _t2;
      return regenerator_default().wrap(function (_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            if (validate()) {
              _context3.next = 1;
              break;
            }
            return _context3.abrupt("return");
          case 1:
            setSaving(true);
            _context3.prev = 2;
            _context3.next = 3;
            return ensureCreated();
          case 3:
            id = _context3.sent;
            _context3.next = 4;
            return estimateService.saveDraft(id, buildPayload());
          case 4:
            saved = _context3.sent;
            setDirty(false);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Đã lưu nháp.',
              type: 'success'
            });
            onSaved(saved);
            _context3.next = 6;
            break;
          case 5:
            _context3.prev = 5;
            _t2 = _context3["catch"](2);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t2 instanceof Error ? _t2.message : 'Lưu nháp thất bại.',
              type: 'error'
            });
          case 6:
            _context3.prev = 6;
            setSaving(false);
            return _context3.finish(6);
          case 7:
          case "end":
            return _context3.stop();
        }
      }, _callee3, null, [[2, 5, 6, 7]]);
    }));
    return function handleSaveDraft() {
      return _ref4.apply(this, arguments);
    };
  }();
  var handleConfirm = /*#__PURE__*/function () {
    var _ref5 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4() {
      var id, confirmed, _t3;
      return regenerator_default().wrap(function (_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            if (validate()) {
              _context4.next = 1;
              break;
            }
            return _context4.abrupt("return");
          case 1:
            setSaving(true);
            _context4.prev = 2;
            _context4.next = 3;
            return ensureCreated();
          case 3:
            id = _context4.sent;
            _context4.next = 4;
            return estimateService.saveDraft(id, buildPayload());
          case 4:
            _context4.next = 5;
            return estimateService.confirm(id);
          case 5:
            confirmed = _context4.sent;
            setDirty(false);
            setConfirmOpen(false);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Đã xác nhận số liệu ước lượng.',
              type: 'success'
            });
            onSaved(confirmed);
            _context4.next = 7;
            break;
          case 6:
            _context4.prev = 6;
            _t3 = _context4["catch"](2);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t3 instanceof Error ? _t3.message : 'Xác nhận thất bại.',
              type: 'error'
            });
          case 7:
            _context4.prev = 7;
            setSaving(false);
            return _context4.finish(7);
          case 8:
          case "end":
            return _context4.stop();
        }
      }, _callee4, null, [[2, 6, 7, 8]]);
    }));
    return function handleConfirm() {
      return _ref5.apply(this, arguments);
    };
  }();
  var handleAttachWo = function handleAttachWo() {
    (0,dist/* dispatchAppToast */.tWi)(dispatch, {
      message: 'Gắn Công việc sẽ có ở phiên bản sau (không tự tạo WO).',
      type: 'info'
    });
  };
  var handleClose = function handleClose() {
    guardedNavigate(function () {
      return onClose();
    });
  };
  var fieldClass = function fieldClass(key) {
    return "".concat(EstimateListPage_EstimateFormSlideout_module.field).concat(invalid.has(key) ? " ".concat(EstimateListPage_EstimateFormSlideout_module.fieldInvalid) : '');
  };
  var locked = form.status !== 'Draft' && mode !== 'copy';
  var editable = !readOnly && !locked;
  var titleNode = /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: EstimateListPage_EstimateFormSlideout_module.titleBlock,
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h2", {
      className: EstimateListPage_EstimateFormSlideout_module.title,
      children: MODE_TITLE[mode]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
      className: EstimateListPage_EstimateFormSlideout_module.modeHint,
      children: [statusLabel(form.status), " \xB7 ", form.code]
    }), /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
      className: EstimateListPage_EstimateFormSlideout_module.z1h,
      children: "\u01AF\u1EDBc l\u01B0\u1EE3ng s\u1EEDa ch\u1EEFa \xB7 x\xE1c nh\u1EADn th\u1EE7 c\xF4ng"
    })]
  });
  var body = loading ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    className: EstimateListPage_EstimateFormSlideout_module.loading,
    children: "\u0110ang t\u1EA3i\u2026"
  }) : /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: "".concat(EstimateListPage_EstimateFormSlideout_module.banner).concat(showBanner ? " ".concat(EstimateListPage_EstimateFormSlideout_module.bannerOn) : ''),
      role: "alert",
      children: "Vui l\xF2ng ki\u1EC3m tra c\xE1c tr\u01B0\u1EDDng b\u1EAFt bu\u1ED9c v\xE0 \xEDt nh\u1EA5t m\u1ED9t d\xF2ng chi ph\xED."
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: EstimateListPage_EstimateFormSlideout_module.z2,
      children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
          className: EstimateListPage_EstimateFormSlideout_module.sectionTitle,
          children: "Th\xF4ng tin chung"
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: EstimateListPage_EstimateFormSlideout_module.fields,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: EstimateListPage_EstimateFormSlideout_module.field,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
              label: "M\xE3 \u01B0\u1EDBc l\u01B0\u1EE3ng",
              value: form.code,
              readOnly: true,
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: fieldClass('incidentId'),
            children: editable ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* SearchInput */.DOo, {
              label: "S\u1EF1 c\u1ED1 / V\u1EA5n \u0111\u1EC1",
              required: form.sourceType === 'from-incident',
              config: INCIDENT_LOOKUP_CONFIG,
              value: form.incidentId,
              primaryDisplay: lookupIncidentLabel(form.incidentId),
              showSecondaryInput: false,
              onChange: function onChange(item) {
                return updateField('incidentId', item.value);
              },
              onClear: function onClear() {
                return updateField('incidentId', '');
              },
              error: invalid.has('incidentId') ? 'Bắt buộc' : undefined,
              "data-testid": "rmms-estimate-form-incident"
            }) : /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
              label: "S\u1EF1 c\u1ED1 / V\u1EA5n \u0111\u1EC1",
              value: form.incidentId ? lookupIncidentLabel(form.incidentId) : '—',
              readOnly: true,
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: fieldClass('sourceType'),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
              label: "Ngu\u1ED3n *",
              value: form.sourceType,
              options: optList(initOptions.sourceTypes),
              disabled: !editable,
              onChange: function onChange(e) {
                return updateField('sourceType', e.target.value);
              }
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: fieldClass('detectionIds'),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
              label: "Detection IDs",
              value: form.detectionIds,
              readOnly: !editable,
              onChange: function onChange(e) {
                return updateField('detectionIds', e.target.value);
              },
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: "".concat(EstimateListPage_EstimateFormSlideout_module.field, " ").concat(EstimateListPage_EstimateFormSlideout_module.span2),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
              label: "Tuy\u1EBFn / \u0111o\u1EA1n",
              value: form.routeSection,
              readOnly: !editable,
              onChange: function onChange(e) {
                return updateField('routeSection', e.target.value);
              },
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: fieldClass('defectType'),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
              label: "Lo\u1EA1i h\u01B0 h\u1ECFng *",
              value: form.defectType,
              options: optList(initOptions.defectTypes),
              disabled: !editable,
              onChange: function onChange(e) {
                return updateField('defectType', e.target.value);
              }
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: fieldClass('defectArea'),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
              label: "Di\u1EC7n t\xEDch (m\xB2) *",
              type: "number",
              step: "0.1",
              value: form.defectArea,
              readOnly: !editable,
              onChange: function onChange(e) {
                return updateField('defectArea', e.target.value);
              },
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: fieldClass('severity'),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
              label: "M\u1EE9c \u0111\u1ED9 *",
              value: form.severity,
              options: optList(initOptions.severities),
              disabled: !editable,
              onChange: function onChange(e) {
                return updateField('severity', e.target.value);
              }
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: EstimateListPage_EstimateFormSlideout_module.field,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
              label: "Ngu\u1ED3n \u01B0\u1EDBc l\u01B0\u1EE3ng",
              value: estimateSourceLabel(form.modelVersion),
              readOnly: true,
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: EstimateListPage_EstimateFormSlideout_module.field,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
              label: "Tr\u1EA1ng th\xE1i",
              value: statusLabel(form.status),
              readOnly: true,
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: EstimateListPage_EstimateFormSlideout_module.field,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
              label: "Gi\u1EDD nh\xE2n c\xF4ng",
              type: "number",
              value: form.laborHours,
              readOnly: !editable,
              onChange: function onChange(e) {
                return updateField('laborHours', e.target.value);
              },
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: EstimateListPage_EstimateFormSlideout_module.field,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
              label: "Thi\u1EBFt b\u1ECB",
              value: form.equipment,
              readOnly: !editable,
              onChange: function onChange(e) {
                return updateField('equipment', e.target.value);
              },
              fullWidth: true
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: EstimateListPage_EstimateFormSlideout_module.field,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
              label: "Th\u1EDDi gian thi c\xF4ng (ng\xE0y)",
              type: "number",
              value: form.durationDays,
              readOnly: !editable,
              onChange: function onChange(e) {
                return updateField('durationDays', e.target.value);
              },
              fullWidth: true
            })
          })]
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("h3", {
          className: EstimateListPage_EstimateFormSlideout_module.sectionTitle,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
            children: "D\xF2ng chi ph\xED"
          }), editable ? /*#__PURE__*/(0,jsx_runtime.jsxs)("span", {
            style: {
              display: 'flex',
              gap: 8
            },
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
              type: "button",
              variant: "secondary",
              onClick: handleRerun,
              children: "Ch\u1EA1y l\u1EA1i \u01B0\u1EDBc l\u01B0\u1EE3ng"
            }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
              type: "button",
              variant: "secondary",
              onClick: addLine,
              children: "Th\xEAm d\xF2ng"
            })]
          }) : null]
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: EstimateListPage_EstimateFormSlideout_module.linesWrap,
          children: /*#__PURE__*/(0,jsx_runtime.jsxs)("table", {
            className: EstimateListPage_EstimateFormSlideout_module.linesTable,
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("thead", {
              children: /*#__PURE__*/(0,jsx_runtime.jsxs)("tr", {
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                  children: "M\xE3"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                  children: "H\u1EA1ng m\u1EE5c"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                  children: "KL"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                  children: "\u0110VT"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                  children: "\u0110\u01A1n gi\xE1"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                  children: "Th\xE0nh ti\u1EC1n"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                  children: "Ghi ch\xFA"
                }), editable ? /*#__PURE__*/(0,jsx_runtime.jsx)("th", {}) : null]
              })
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("tbody", {
              children: form.lines.length === 0 ? /*#__PURE__*/(0,jsx_runtime.jsx)("tr", {
                children: /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                  colSpan: editable ? 8 : 7,
                  children: "Ch\u01B0a c\xF3 d\xF2ng chi ph\xED."
                })
              }) : form.lines.map(function (l) {
                var amount = lineAmount(Number(l.qty) || 0, Number(l.unitPrice) || 0);
                return /*#__PURE__*/(0,jsx_runtime.jsxs)("tr", {
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                    children: editable ? /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                      value: l.itemCode,
                      onChange: function onChange(e) {
                        return updateLine(l.id, {
                          itemCode: e.target.value
                        });
                      }
                    }) : l.itemCode
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                    children: editable ? /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                      value: l.itemName,
                      onChange: function onChange(e) {
                        return updateLine(l.id, {
                          itemName: e.target.value
                        });
                      }
                    }) : l.itemName
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                    children: editable ? /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                      type: "number",
                      value: l.qty,
                      onChange: function onChange(e) {
                        return updateLine(l.id, {
                          qty: e.target.value
                        });
                      }
                    }) : l.qty
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                    children: editable ? /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                      value: l.unit,
                      onChange: function onChange(e) {
                        return updateLine(l.id, {
                          unit: e.target.value
                        });
                      }
                    }) : l.unit
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                    children: editable ? /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                      type: "number",
                      value: l.unitPrice,
                      onChange: function onChange(e) {
                        return updateLine(l.id, {
                          unitPrice: e.target.value
                        });
                      }
                    }) : formatMoneyVi(Number(l.unitPrice) || 0)
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                    className: EstimateListPage_EstimateFormSlideout_module.amountCell,
                    children: formatMoneyVi(amount)
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                    children: editable ? /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                      value: l.note,
                      onChange: function onChange(e) {
                        return updateLine(l.id, {
                          note: e.target.value
                        });
                      }
                    }) : l.note || '—'
                  }), editable ? /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                    children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
                      type: "button",
                      variant: "secondary",
                      onClick: function onClick() {
                        return removeLine(l.id);
                      },
                      children: "X\xF3a"
                    })
                  }) : null]
                }, l.id);
              })
            })]
          })
        })]
      })]
    })]
  });
  var footer = /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: EstimateListPage_EstimateFormSlideout_module.z3,
    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: EstimateListPage_EstimateFormSlideout_module.totalBar,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        children: "T\u1ED5ng ti\u1EC1n"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        children: formatMoneyVi(totalAmount)
      })]
    }), readOnly ? /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "secondary",
        onClick: handleClose,
        children: "\u0110\xF3ng"
      }), currentId && perms.canCreate ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "secondary",
        onClick: function onClick() {
          return onModeChange('copy');
        },
        children: "Sao ch\xE9p"
      }) : null, currentId && perms.canUpdate && form.status === 'Draft' ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "primary",
        onClick: function onClick() {
          return onModeChange('edit');
        },
        children: "S\u1EEDa"
      }) : null]
    }) : /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "secondary",
        onClick: handleClose,
        children: "H\u1EE7y"
      }), perms.canUpdate || perms.canCreate ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "secondary",
        onClick: function onClick() {
          return void handleSaveDraft();
        },
        loading: saving,
        disabled: locked,
        children: "L\u01B0u nh\xE1p"
      }) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "secondary",
        onClick: handleAttachWo,
        disabled: locked,
        children: "G\u1EAFn C\xF4ng vi\u1EC7c"
      }), perms.canConfirm ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        variant: "primary",
        onClick: function onClick() {
          return setConfirmOpen(true);
        },
        disabled: locked || saving,
        children: "X\xE1c nh\u1EADn s\u1ED1 li\u1EC7u"
      }) : null]
    })]
  });
  (0,useShellPageTitle/* useShellPageTitle */.D)(MODE_TITLE[mode]);
  return /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Slideout */.SZS, {
      isOpen: open,
      onClose: handleClose,
      title: titleNode,
      width: 820,
      customFooter: footer,
      "data-testid": "rmms-estimate-form-slideout",
      children: body
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LeaveConfirmModal */.N24, EstimateFormSlideout_objectSpread({}, leaveConfirmModalProps)), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Modal */.aFV, {
      isOpen: confirmOpen,
      onClose: function onClose() {
        return setConfirmOpen(false);
      },
      title: "X\xE1c nh\u1EADn s\u1ED1 li\u1EC7u",
      size: "sm",
      stacked: true,
      closeOnOverlayClick: false,
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: EstimateListPage_EstimateFormSlideout_module.confirmBody,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          children: ["X\xE1c nh\u1EADn s\u1ED1 li\u1EC7u \u01B0\u1EDBc l\u01B0\u1EE3ng ", /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
            children: form.code
          }), "? Sau khi x\xE1c nh\u1EADn s\u1EBD kh\xF4ng s\u1EEDa \u0111\u01B0\u1EE3c n\u1EEFa."]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: EstimateListPage_EstimateFormSlideout_module.confirmActions,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
            variant: "secondary",
            onClick: function onClick() {
              return setConfirmOpen(false);
            },
            children: "H\u1EE7y"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
            variant: "primary",
            onClick: function onClick() {
              return void handleConfirm();
            },
            loading: saving,
            children: "X\xE1c nh\u1EADn"
          })]
        })]
      })
    })]
  });
};
/* harmony default export */ const EstimateListPage_EstimateFormSlideout = (EstimateFormSlideout);
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./src/pages/EstimateListPage/EstimateListPage.module.css
var EstimateListPage_module = __webpack_require__(7338);
;// ./src/pages/EstimateListPage/EstimateListPage.module.css

      
      
      
      
      
      
      
      
      

var EstimateListPage_module_options = {};

EstimateListPage_module_options.styleTagTransform = (styleTagTransform_default());
EstimateListPage_module_options.setAttributes = (setAttributesWithoutAttributes_default());
EstimateListPage_module_options.insert = insertBySelector_default().bind(null, "head");
EstimateListPage_module_options.domAPI = (styleDomAPI_default());
EstimateListPage_module_options.insertStyleElement = (insertStyleElement_default());

var EstimateListPage_module_update = injectStylesIntoStyleTag_default()(EstimateListPage_module/* default */.A, EstimateListPage_module_options);




       /* harmony default export */ const EstimateListPage_EstimateListPage_module = (EstimateListPage_module/* default */.A && EstimateListPage_module/* default */.A.locals ? EstimateListPage_module/* default */.A.locals : undefined);

// EXTERNAL MODULE: ./src/pages/buildRmmsGenericToolbar.tsx
var buildRmmsGenericToolbar = __webpack_require__(5503);
;// ./src/pages/EstimateListPage/EstimateListPage.tsx




function EstimateListPage_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function EstimateListPage_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? EstimateListPage_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : EstimateListPage_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;














var TEST_ID = 'rmms-estimate-list';
var PAGE_ID = 'estimate';
var CATALOG_KIND = 'ai-estimates';
var DEFAULT_PAGE_SIZE = 50;
function EstimateListPage_statusLabel(status) {
  if (status === 'Draft') return 'Nháp';
  if (status === 'Confirmed') return 'Đã xác nhận';
  return status || '—';
}
function defectLabel(value, options) {
  var _options$find$label, _options$find;
  return (_options$find$label = (_options$find = options.find(function (o) {
    return o.value === value;
  })) === null || _options$find === void 0 ? void 0 : _options$find.label) !== null && _options$find$label !== void 0 ? _options$find$label : value || '—';
}
var EstimateListPage = function EstimateListPage() {
  var dispatch = (0,react_redux/* useDispatch */.wA)();
  var catalogHistory = (0,dist/* useCatalogHistoryModal */.Sfw)();
  var perms = estimatePermissions();
  var _useCatalogUiSchema = (0,useCatalogUiSchema/* useCatalogUiSchema */.k)(CATALOG_KIND),
    schema = _useCatalogUiSchema.schema,
    reloadSchema = _useCatalogUiSchema.reload;
  var _useState = (0,external_react_.useState)(''),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    searchDraft = _useState2[0],
    setSearchDraft = _useState2[1];
  var _useState3 = (0,external_react_.useState)(''),
    _useState4 = (0,slicedToArray/* default */.A)(_useState3, 2),
    statusDraft = _useState4[0],
    setStatusDraft = _useState4[1];
  var _useState5 = (0,external_react_.useState)(''),
    _useState6 = (0,slicedToArray/* default */.A)(_useState5, 2),
    sourceTypeDraft = _useState6[0],
    setSourceTypeDraft = _useState6[1];
  var _useState7 = (0,external_react_.useState)(''),
    _useState8 = (0,slicedToArray/* default */.A)(_useState7, 2),
    fromDraft = _useState8[0],
    setFromDraft = _useState8[1];
  var _useState9 = (0,external_react_.useState)(''),
    _useState0 = (0,slicedToArray/* default */.A)(_useState9, 2),
    toDraft = _useState0[0],
    setToDraft = _useState0[1];
  var _useState1 = (0,external_react_.useState)(''),
    _useState10 = (0,slicedToArray/* default */.A)(_useState1, 2),
    search = _useState10[0],
    setSearch = _useState10[1];
  var _useState11 = (0,external_react_.useState)(''),
    _useState12 = (0,slicedToArray/* default */.A)(_useState11, 2),
    status = _useState12[0],
    setStatus = _useState12[1];
  var _useState13 = (0,external_react_.useState)(''),
    _useState14 = (0,slicedToArray/* default */.A)(_useState13, 2),
    sourceType = _useState14[0],
    setSourceType = _useState14[1];
  var _useState15 = (0,external_react_.useState)(''),
    _useState16 = (0,slicedToArray/* default */.A)(_useState15, 2),
    fromDate = _useState16[0],
    setFromDate = _useState16[1];
  var _useState17 = (0,external_react_.useState)(''),
    _useState18 = (0,slicedToArray/* default */.A)(_useState17, 2),
    toDate = _useState18[0],
    setToDate = _useState18[1];
  var _useState19 = (0,external_react_.useState)(1),
    _useState20 = (0,slicedToArray/* default */.A)(_useState19, 2),
    page = _useState20[0],
    setPage = _useState20[1];
  var _useState21 = (0,external_react_.useState)(DEFAULT_PAGE_SIZE),
    _useState22 = (0,slicedToArray/* default */.A)(_useState21, 2),
    pageSize = _useState22[0],
    setPageSize = _useState22[1];
  var _useState23 = (0,external_react_.useState)([]),
    _useState24 = (0,slicedToArray/* default */.A)(_useState23, 2),
    items = _useState24[0],
    setItems = _useState24[1];
  var _useState25 = (0,external_react_.useState)(0),
    _useState26 = (0,slicedToArray/* default */.A)(_useState25, 2),
    totalCount = _useState26[0],
    setTotalCount = _useState26[1];
  var _useState27 = (0,external_react_.useState)([]),
    _useState28 = (0,slicedToArray/* default */.A)(_useState27, 2),
    initStatuses = _useState28[0],
    setInitStatuses = _useState28[1];
  var _useState29 = (0,external_react_.useState)([]),
    _useState30 = (0,slicedToArray/* default */.A)(_useState29, 2),
    initSourceTypes = _useState30[0],
    setInitSourceTypes = _useState30[1];
  var _useState31 = (0,external_react_.useState)([]),
    _useState32 = (0,slicedToArray/* default */.A)(_useState31, 2),
    initDefectTypes = _useState32[0],
    setInitDefectTypes = _useState32[1];
  var _useState33 = (0,external_react_.useState)([]),
    _useState34 = (0,slicedToArray/* default */.A)(_useState33, 2),
    initSeverities = _useState34[0],
    setInitSeverities = _useState34[1];
  var _useState35 = (0,external_react_.useState)([]),
    _useState36 = (0,slicedToArray/* default */.A)(_useState35, 2),
    unitCatalog = _useState36[0],
    setUnitCatalog = _useState36[1];
  var _useState37 = (0,external_react_.useState)(''),
    _useState38 = (0,slicedToArray/* default */.A)(_useState37, 2),
    pickerIncidentId = _useState38[0],
    setPickerIncidentId = _useState38[1];
  var _useState39 = (0,external_react_.useState)(''),
    _useState40 = (0,slicedToArray/* default */.A)(_useState39, 2),
    pickerIncidentLabel = _useState40[0],
    setPickerIncidentLabel = _useState40[1];
  var _useState41 = (0,external_react_.useState)(null),
    _useState42 = (0,slicedToArray/* default */.A)(_useState41, 2),
    rowMenu = _useState42[0],
    setRowMenu = _useState42[1];
  var _useState43 = (0,external_react_.useState)(false),
    _useState44 = (0,slicedToArray/* default */.A)(_useState43, 2),
    configOpen = _useState44[0],
    setConfigOpen = _useState44[1];
  var _useState45 = (0,external_react_.useState)(false),
    _useState46 = (0,slicedToArray/* default */.A)(_useState45, 2),
    formOpen = _useState46[0],
    setFormOpen = _useState46[1];
  var _useState47 = (0,external_react_.useState)('view'),
    _useState48 = (0,slicedToArray/* default */.A)(_useState47, 2),
    formMode = _useState48[0],
    setFormMode = _useState48[1];
  var _useState49 = (0,external_react_.useState)(null),
    _useState50 = (0,slicedToArray/* default */.A)(_useState49, 2),
    editing = _useState50[0],
    setEditing = _useState50[1];
  var _useState51 = (0,external_react_.useState)(null),
    _useState52 = (0,slicedToArray/* default */.A)(_useState51, 2),
    deleteTarget = _useState52[0],
    setDeleteTarget = _useState52[1];
  var _useState53 = (0,external_react_.useState)(null),
    _useState54 = (0,slicedToArray/* default */.A)(_useState53, 2),
    confirmTarget = _useState54[0],
    setConfirmTarget = _useState54[1];
  var _useState55 = (0,external_react_.useState)(false),
    _useState56 = (0,slicedToArray/* default */.A)(_useState55, 2),
    confirmBusy = _useState56[0],
    setConfirmBusy = _useState56[1];
  var _useState57 = (0,external_react_.useState)(false),
    _useState58 = (0,slicedToArray/* default */.A)(_useState57, 2),
    incidentPickerOpen = _useState58[0],
    setIncidentPickerOpen = _useState58[1];
  var _useState59 = (0,external_react_.useState)(false),
    _useState60 = (0,slicedToArray/* default */.A)(_useState59, 2),
    defectsOpen = _useState60[0],
    setDefectsOpen = _useState60[1];
  var _useState61 = (0,external_react_.useState)('DET-901, DET-902'),
    _useState62 = (0,slicedToArray/* default */.A)(_useState61, 2),
    defectsInput = _useState62[0],
    setDefectsInput = _useState62[1];
  var _useState63 = (0,external_react_.useState)(false),
    _useState64 = (0,slicedToArray/* default */.A)(_useState63, 2),
    creating = _useState64[0],
    setCreating = _useState64[1];
  var _useServerPagedListLo = (0,dist/* useServerPagedListLoading */._W4)(),
    showTableLoading = _useServerPagedListLo.showTableLoading,
    pageLoading = _useServerPagedListLo.pageLoading,
    pulseSearch = _useServerPagedListLo.pulseSearch,
    setLoadingMode = _useServerPagedListLo.setLoadingMode,
    beginFetch = _useServerPagedListLo.beginFetch,
    endFetch = _useServerPagedListLo.endFetch;
  (0,external_react_.useEffect)(function () {
    void estimateService.getInitData().then(function (d) {
      var _d$statuses, _d$sourceTypes, _d$defectTypes, _d$severities, _d$unitCatalog;
      setInitStatuses((_d$statuses = d.statuses) !== null && _d$statuses !== void 0 ? _d$statuses : []);
      setInitSourceTypes((_d$sourceTypes = d.sourceTypes) !== null && _d$sourceTypes !== void 0 ? _d$sourceTypes : []);
      setInitDefectTypes((_d$defectTypes = d.defectTypes) !== null && _d$defectTypes !== void 0 ? _d$defectTypes : []);
      setInitSeverities((_d$severities = d.severities) !== null && _d$severities !== void 0 ? _d$severities : []);
      setUnitCatalog((_d$unitCatalog = d.unitCatalog) !== null && _d$unitCatalog !== void 0 ? _d$unitCatalog : []);
    });
  }, []);
  var load = (0,external_react_.useCallback)(function () {
    beginFetch();
    estimateService.getList({
      search: search.trim() || undefined,
      status: status || undefined,
      sourceType: sourceType || undefined,
      from: fromDate || undefined,
      to: toDate || undefined,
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
  }, [search, status, sourceType, fromDate, toDate, page, pageSize, beginFetch, endFetch]);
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
      return r.id;
    }
  });
  var activeRow = listSelection.activeRow,
    selectActiveRow = listSelection.selectActiveRow;
  var applyFilters = (0,external_react_.useCallback)(function () {
    pulseSearch(function () {
      setSearch(searchDraft.trim());
      setStatus(statusDraft);
      setSourceType(sourceTypeDraft);
      setFromDate(fromDraft);
      setToDate(toDraft);
      setPage(1);
    });
  }, [pulseSearch, searchDraft, statusDraft, sourceTypeDraft, fromDraft, toDraft]);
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
  var submitConfirm = /*#__PURE__*/function () {
    var _ref = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
      var _t;
      return regenerator_default().wrap(function (_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            if (confirmTarget) {
              _context.next = 1;
              break;
            }
            return _context.abrupt("return");
          case 1:
            setConfirmBusy(true);
            _context.prev = 2;
            _context.next = 3;
            return estimateService.confirm(confirmTarget.id);
          case 3:
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Đã xác nhận số liệu ước lượng.',
              type: 'success'
            });
            setConfirmTarget(null);
            setFormOpen(false);
            reloadAll();
            _context.next = 5;
            break;
          case 4:
            _context.prev = 4;
            _t = _context["catch"](2);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t instanceof Error ? _t.message : 'Xác nhận thất bại.',
              type: 'error'
            });
          case 5:
            _context.prev = 5;
            setConfirmBusy(false);
            return _context.finish(5);
          case 6:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[2, 4, 5, 6]]);
    }));
    return function submitConfirm() {
      return _ref.apply(this, arguments);
    };
  }();
  var submitDelete = /*#__PURE__*/function () {
    var _ref2 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2() {
      var _t2;
      return regenerator_default().wrap(function (_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            if (deleteTarget) {
              _context2.next = 1;
              break;
            }
            return _context2.abrupt("return");
          case 1:
            _context2.prev = 1;
            _context2.next = 2;
            return estimateService.delete(deleteTarget.id);
          case 2:
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Đã xoá ước lượng nháp.',
              type: 'success'
            });
            setDeleteTarget(null);
            setFormOpen(false);
            reloadAll();
            _context2.next = 4;
            break;
          case 3:
            _context2.prev = 3;
            _t2 = _context2["catch"](1);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t2 instanceof Error ? _t2.message : 'Xoá thất bại.',
              type: 'error'
            });
          case 4:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[1, 3]]);
    }));
    return function submitDelete() {
      return _ref2.apply(this, arguments);
    };
  }();
  var handleFromIncident = /*#__PURE__*/function () {
    var _ref3 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3(incidentId) {
      var id, created, _t3;
      return regenerator_default().wrap(function (_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            id = incidentId.trim();
            if (id) {
              _context3.next = 1;
              break;
            }
            ;(0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Chọn một sự cố trước khi tạo.',
              type: 'error'
            });
            return _context3.abrupt("return");
          case 1:
            setCreating(true);
            _context3.prev = 2;
            _context3.next = 3;
            return estimateService.fromIncident(id);
          case 3:
            created = _context3.sent;
            setIncidentPickerOpen(false);
            setPickerIncidentId('');
            setPickerIncidentLabel('');
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: "\u0110\xE3 t\u1EA1o ".concat(created.code, " t\u1EEB s\u1EF1 c\u1ED1 ").concat(id, "."),
              type: 'success'
            });
            reloadAll();
            openForm('edit', created);
            _context3.next = 5;
            break;
          case 4:
            _context3.prev = 4;
            _t3 = _context3["catch"](2);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t3 instanceof Error ? _t3.message : 'Tạo từ sự cố thất bại.',
              type: 'error'
            });
          case 5:
            _context3.prev = 5;
            setCreating(false);
            return _context3.finish(5);
          case 6:
          case "end":
            return _context3.stop();
        }
      }, _callee3, null, [[2, 4, 5, 6]]);
    }));
    return function handleFromIncident(_x) {
      return _ref3.apply(this, arguments);
    };
  }();
  var handleFromDefects = /*#__PURE__*/function () {
    var _ref4 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4() {
      var ids, created, _t4;
      return regenerator_default().wrap(function (_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            ids = defectsInput.split(',').map(function (x) {
              return x.trim();
            }).filter(Boolean);
            if (!(ids.length === 0)) {
              _context4.next = 1;
              break;
            }
            ;(0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: 'Nhập ít nhất một Detection ID.',
              type: 'error'
            });
            return _context4.abrupt("return");
          case 1:
            setCreating(true);
            _context4.prev = 2;
            _context4.next = 3;
            return estimateService.fromDefects({
              detectionIds: ids
            });
          case 3:
            created = _context4.sent;
            setDefectsOpen(false);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: "\u0110\xE3 t\u1EA1o ".concat(created.code, " t\u1EEB ph\xE1t hi\u1EC7n."),
              type: 'success'
            });
            reloadAll();
            openForm('edit', created);
            _context4.next = 5;
            break;
          case 4:
            _context4.prev = 4;
            _t4 = _context4["catch"](2);
            (0,dist/* dispatchAppToast */.tWi)(dispatch, {
              message: _t4 instanceof Error ? _t4.message : 'Tạo từ phát hiện thất bại.',
              type: 'error'
            });
          case 5:
            _context4.prev = 5;
            setCreating(false);
            return _context4.finish(5);
          case 6:
          case "end":
            return _context4.stop();
        }
      }, _callee4, null, [[2, 4, 5, 6]]);
    }));
    return function handleFromDefects() {
      return _ref4.apply(this, arguments);
    };
  }();
  var handleExportStub = function handleExportStub() {
    (0,dist/* dispatchAppToast */.tWi)(dispatch, {
      message: 'Chức năng xuất Excel đang phát triển.',
      type: 'info'
    });
  };
  var statusFilterOptions = (0,external_react_.useMemo)(function () {
    return [{
      value: '',
      label: 'Tất cả'
    }].concat((0,toConsumableArray/* default */.A)(initStatuses));
  }, [initStatuses]);
  var sourceTypeFilterOptions = (0,external_react_.useMemo)(function () {
    return [{
      value: '',
      label: 'Tất cả'
    }].concat((0,toConsumableArray/* default */.A)(initSourceTypes));
  }, [initSourceTypes]);
  var domainActions = /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: EstimateListPage_EstimateListPage_module.domainBar,
    "data-testid": "".concat(TEST_ID, "-domain"),
    children: [perms.canCreate ? /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        type: "button",
        variant: "secondary",
        onClick: function onClick() {
          return setIncidentPickerOpen(true);
        },
        "data-testid": "".concat(TEST_ID, "-from-incident"),
        children: "T\u1EA1o t\u1EEB s\u1EF1 c\u1ED1"
      }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
        type: "button",
        variant: "secondary",
        onClick: function onClick() {
          return setDefectsOpen(true);
        },
        "data-testid": "".concat(TEST_ID, "-from-defects"),
        children: "T\u1EA1o t\u1EEB ph\xE1t hi\u1EC7n"
      })]
    }) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
      type: "button",
      variant: "secondary",
      onClick: handleExportStub,
      "data-testid": "".concat(TEST_ID, "-export"),
      children: "Xu\u1EA5t Excel"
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
    return /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinErpListFilterBar */.yEc, {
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
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* SearchTextInput */.UAT, {
            label: "T\xECm ki\u1EBFm",
            placeholder: "M\xE3, s\u1EF1 c\u1ED1, tuy\u1EBFn, lo\u1EA1i\u2026",
            value: searchDraft,
            onChange: setSearchDraft,
            testId: "".concat(TEST_ID, "-search-text")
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
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          "data-testid": "".concat(TEST_ID, "-field-sourceType"),
          children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
            label: "Ngu\u1ED3n",
            value: sourceTypeDraft,
            options: sourceTypeFilterOptions,
            onChange: function onChange(e) {
              return setSourceTypeDraft(e.target.value);
            }
          })
        })]
      })
    });
  }, [searchDraft, statusDraft, sourceTypeDraft, fromDraft, toDraft, statusFilterOptions, sourceTypeFilterOptions, applyFilters, handleDateRangeChange, showTableLoading]);
  var uiColumns = (0,external_react_.useMemo)(function () {
    return [{
      key: 'code',
      label: 'Mã',
      width: '9rem',
      allowSort: true,
      render: function render(row) {
        return /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
          type: "button",
          className: EstimateListPage_EstimateListPage_module.codeLink,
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
      key: 'incidentId',
      label: 'Sự cố',
      width: '10rem',
      render: function render(row) {
        return row.incidentId || '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.incidentId || '';
      }
    }, {
      key: 'routeSection',
      label: 'Tuyến / đoạn',
      width: '12rem',
      render: function render(row) {
        return row.routeSection || '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.routeSection || '';
      }
    }, {
      key: 'defectType',
      label: 'Loại hư hỏng',
      width: '10rem',
      control: 'SELECT',
      render: function render(row) {
        return defectLabel(row.defectType, initDefectTypes);
      },
      getDisplayValue: function getDisplayValue(r) {
        return defectLabel(r.defectType, initDefectTypes);
      }
    }, {
      key: 'severity',
      label: 'Mức độ',
      width: '8rem',
      control: 'SELECT',
      render: function render(row) {
        return row.severity || '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.severity || '';
      }
    }, {
      key: 'status',
      label: 'Trạng thái',
      width: '9rem',
      control: 'SELECT',
      render: function render(row) {
        return EstimateListPage_statusLabel(row.status);
      },
      getDisplayValue: function getDisplayValue(r) {
        return EstimateListPage_statusLabel(r.status);
      }
    }, {
      key: 'totalAmount',
      label: 'Tổng tiền',
      width: '9rem',
      control: 'NUMBER',
      render: function render(row) {
        return /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: EstimateListPage_EstimateListPage_module.money,
          children: formatMoneyVi(row.totalAmount)
        });
      },
      getDisplayValue: function getDisplayValue(r) {
        return String(r.totalAmount);
      }
    }, {
      key: 'updatedAt',
      label: 'Cập nhật',
      width: '11rem',
      control: 'DATE',
      render: function render(row) {
        return row.updatedAt ? new Date(row.updatedAt).toLocaleString('vi-VN') : '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.updatedAt || '';
      }
    }];
  }, [openForm, initDefectTypes]);
  var columns = (0,external_react_.useMemo)(function () {
    return (0,bootstrapCatalogUiSchema/* buildDynamicGridColumns */.fo)(schema, uiColumns);
  }, [schema, uiColumns]);
  var rowMenuItems = (0,external_react_.useMemo)(function () {
    var row = rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row;
    var base = (0,dist/* buildCatalogRowMenuItems */.ZNy)({
      showView: perms.canRead,
      showEdit: Boolean(row && perms.canUpdate && row.status === 'Draft'),
      showCopy: perms.canCreate,
      showHistory: perms.canRead,
      showDelete: Boolean(row && perms.canDelete && row.status === 'Draft')
    });
    var extra = [];
    if ((row === null || row === void 0 ? void 0 : row.status) === 'Draft' && perms.canConfirm) {
      extra.push({
        id: 'confirm',
        label: 'Xác nhận',
        icon: 'fas fa-check',
        separatorBefore: true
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
            _context5.next = _t5 === 'view' ? 2 : _t5 === 'edit' ? 3 : _t5 === 'copy' ? 4 : _t5 === 'history' ? 5 : _t5 === 'delete' ? 6 : _t5 === 'confirm' ? 7 : 8;
            break;
          case 2:
            openForm('view', row);
            return _context5.abrupt("continue", 9);
          case 3:
            openForm('edit', row);
            return _context5.abrupt("continue", 9);
          case 4:
            openForm('copy', row);
            return _context5.abrupt("continue", 9);
          case 5:
            catalogHistory.openHistory({
              documentType: PAGE_ID,
              documentId: row.id,
              documentCode: row.code
            });
            return _context5.abrupt("continue", 9);
          case 6:
            askDelete(row);
            return _context5.abrupt("continue", 9);
          case 7:
            setConfirmTarget(row);
            return _context5.abrupt("continue", 9);
          case 8:
            return _context5.abrupt("continue", 9);
          case 9:
          case "end":
            return _context5.stop();
        }
      }, _callee5);
    }));
    return function (_x2) {
      return _ref5.apply(this, arguments);
    };
  }(), [rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row, openForm, askDelete, catalogHistory.openHistory]);
  var emptyMessage = search || status || sourceType || fromDate || toDate ? 'Không tìm thấy ước lượng phù hợp' : 'Không có dữ liệu ước lượng.';
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: EstimateListPage_EstimateListPage_module.page,
    "data-catalog-list-page": true,
    "data-lin-list-layout": "erp-filter-bar",
    "data-testid": "".concat(TEST_ID, "-page"),
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinPageLayout */.pYq, {
      kind: "catalog",
      testIdPrefix: TEST_ID,
      pageId: PAGE_ID,
      pageClassName: EstimateListPage_EstimateListPage_module.listHost,
      header: {
        title: 'Ước lượng sửa chữa',
        titleIconClass: 'fas fa-calculator',
        pageId: PAGE_ID
      },
      beforeToolbar: domainActions,
      toolbar: (0,buildRmmsGenericToolbar/* fromCatalogToolbar */.F$)(catalogToolbar),
      listTitle: "Danh s\xE1ch \u01B0\u1EDBc l\u01B0\u1EE3ng",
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
          return r.id;
        },
        selection: listSelection,
        paginateClient: false,
        empty: /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: EstimateListPage_EstimateListPage_module.empty,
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
    }) : null, catalogHistory.modalProps ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinCatalogHistoryModal */.s6Z, EstimateListPage_objectSpread(EstimateListPage_objectSpread({}, catalogHistory.modalProps), {}, {
      testIdPrefix: TEST_ID,
      onError: function onError(message) {
        return (0,dist/* dispatchAppToast */.tWi)(dispatch, {
          message: message,
          type: 'error'
        });
      }
    })) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(EstimateListPage_EstimateFormSlideout, {
      open: formOpen,
      mode: formMode,
      editing: editing,
      initOptions: {
        sourceTypes: initSourceTypes,
        defectTypes: initDefectTypes,
        severities: initSeverities,
        unitCatalog: unitCatalog
      },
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
      isOpen: incidentPickerOpen,
      onClose: function onClose() {
        setIncidentPickerOpen(false);
        setPickerIncidentId('');
        setPickerIncidentLabel('');
      },
      title: "Ch\u1ECDn s\u1EF1 c\u1ED1",
      size: "md",
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: EstimateListPage_EstimateListPage_module.defectsBody,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* SearchInput */.DOo, {
          label: "S\u1EF1 c\u1ED1 / V\u1EA5n \u0111\u1EC1",
          required: true,
          config: INCIDENT_LOOKUP_CONFIG,
          value: pickerIncidentId,
          primaryDisplay: pickerIncidentLabel || lookupIncidentLabel(pickerIncidentId),
          showSecondaryInput: false,
          onChange: function onChange(item) {
            setPickerIncidentId(item.value);
            setPickerIncidentLabel(item.label);
          },
          onClear: function onClear() {
            setPickerIncidentId('');
            setPickerIncidentLabel('');
          },
          "data-testid": "".concat(TEST_ID, "-incident-picker")
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: EstimateListPage_EstimateListPage_module.modalActions,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
            variant: "secondary",
            onClick: function onClick() {
              setIncidentPickerOpen(false);
              setPickerIncidentId('');
              setPickerIncidentLabel('');
            },
            children: "H\u1EE7y"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
            variant: "primary",
            onClick: function onClick() {
              return void handleFromIncident(pickerIncidentId);
            },
            loading: creating,
            disabled: !pickerIncidentId.trim(),
            "data-testid": "".concat(TEST_ID, "-from-incident-confirm"),
            children: "T\u1EA1o"
          })]
        })]
      })
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Modal */.aFV, {
      isOpen: defectsOpen,
      onClose: function onClose() {
        return setDefectsOpen(false);
      },
      title: "T\u1EA1o t\u1EEB ph\xE1t hi\u1EC7n",
      size: "sm",
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: EstimateListPage_EstimateListPage_module.defectsBody,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("p", {
          children: "Nh\u1EADp Detection IDs (ph\xE2n t\xE1ch b\u1EB1ng d\u1EA5u ph\u1EA9y)."
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Input */.pde, {
          label: "Detection IDs",
          value: defectsInput,
          onChange: function onChange(e) {
            return setDefectsInput(e.target.value);
          },
          fullWidth: true
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: EstimateListPage_EstimateListPage_module.modalActions,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
            variant: "secondary",
            onClick: function onClick() {
              return setDefectsOpen(false);
            },
            children: "H\u1EE7y"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
            variant: "primary",
            onClick: function onClick() {
              return void handleFromDefects();
            },
            loading: creating,
            children: "T\u1EA1o"
          })]
        })]
      })
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Modal */.aFV, {
      isOpen: Boolean(confirmTarget),
      onClose: function onClose() {
        return setConfirmTarget(null);
      },
      title: "X\xE1c nh\u1EADn s\u1ED1 li\u1EC7u",
      size: "sm",
      stacked: true,
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: EstimateListPage_EstimateListPage_module.defectsBody,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          children: ["X\xE1c nh\u1EADn s\u1ED1 li\u1EC7u \u01B0\u1EDBc l\u01B0\u1EE3ng ", /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
            children: confirmTarget === null || confirmTarget === void 0 ? void 0 : confirmTarget.code
          }), "? Sau khi x\xE1c nh\u1EADn s\u1EBD kh\xF4ng s\u1EEDa \u0111\u01B0\u1EE3c n\u1EEFa."]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: EstimateListPage_EstimateListPage_module.modalActions,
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
      isOpen: Boolean(deleteTarget),
      onClose: function onClose() {
        return setDeleteTarget(null);
      },
      title: "Xo\xE1 \u01B0\u1EDBc l\u01B0\u1EE3ng",
      size: "sm",
      stacked: true,
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: EstimateListPage_EstimateListPage_module.defectsBody,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          children: ["Xo\xE1 nh\xE1p ", /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
            children: deleteTarget === null || deleteTarget === void 0 ? void 0 : deleteTarget.code
          }), "? Thao t\xE1c kh\xF4ng ho\xE0n t\xE1c."]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: EstimateListPage_EstimateListPage_module.modalActions,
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
/* harmony default export */ const EstimateListPage_EstimateListPage = (EstimateListPage);
;// ./src/pages/EstimateListPage/index.ts


/***/ },

/***/ 8284
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.z1h___DTjp0 {
  margin: 0 0 12px;
  font-size: 12px;
  color: #6c757d;
}

.titleBlock___oyWXk {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 12px;
}

.title___mfUfA {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: #212529;
}

.modeHint___Bev1Y {
  display: inline-block;
  align-self: flex-start;
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 4px;
  background: #e2e8f0;
  color: #334155;
}

.banner___KAxtF {
  display: none;
  margin: 0 0 12px;
  padding: 10px 12px;
  border-radius: 4px;
  background: #fef2f2;
  color: #b91c1c;
  font-size: 13px;
}

.bannerOn___N5WaM {
  display: block;
}

.z2___ffZ4r {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sectionTitle___w7Erv {
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fields___aABrr {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.span2___btIEl {
  grid-column: span 2;
}

.field___SPDKo {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.fieldInvalid___NRi8f input,
.fieldInvalid___NRi8f select {
  border-color: #b91c1c !important;
}

.loading___OGNKF {
  padding: 24px;
  color: #64748b;
}

.linesWrap___cMwX5 {
  overflow: auto;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
}

.linesTable___oDZJ8 {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}

.linesTable___oDZJ8 th,
.linesTable___oDZJ8 td {
  padding: 6px 8px;
  border-bottom: 1px solid #e2e8f0;
  text-align: left;
  vertical-align: middle;
}

.linesTable___oDZJ8 th {
  background: #f8fafc;
  color: #64748b;
  font-weight: 600;
  white-space: nowrap;
}

.linesTable___oDZJ8 input {
  width: 100%;
  min-width: 64px;
  padding: 4px 6px;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  font-size: 12px;
  box-sizing: border-box;
}

.amountCell___QSpLo {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  text-align: right;
}

.totalBar___x_BRV {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 700;
}

.z3___dsQxU {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  flex-wrap: wrap;
  align-items: center;
}

.confirmBody___RyyVX {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.confirmBody___RyyVX p {
  margin: 0;
  font-size: 13px;
  color: #64748b;
}

.confirmActions___URw59 {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

@media (max-width: 720px) {
  .fields___aABrr {
    grid-template-columns: 1fr;
  }
  .span2___btIEl {
    grid-column: span 1;
  }
}
`, "",{"version":3,"sources":["webpack://./src/pages/EstimateListPage/EstimateFormSlideout.module.css"],"names":[],"mappings":"AAAA;EACE,gBAAgB;EAChB,eAAe;EACf,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;EACR,mBAAmB;AACrB;;AAEA;EACE,SAAS;EACT,eAAe;EACf,gBAAgB;EAChB,cAAc;AAChB;;AAEA;EACE,qBAAqB;EACrB,sBAAsB;EACtB,eAAe;EACf,gBAAgB;EAChB,gBAAgB;EAChB,kBAAkB;EAClB,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,gBAAgB;EAChB,kBAAkB;EAClB,kBAAkB;EAClB,mBAAmB;EACnB,cAAc;EACd,eAAe;AACjB;;AAEA;EACE,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;;AAEA;EACE,gBAAgB;EAChB,eAAe;EACf,gBAAgB;EAChB,aAAa;EACb,mBAAmB;EACnB,8BAA8B;EAC9B,QAAQ;AACV;;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,SAAS;AACX;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;AACV;;AAEA;;EAEE,gCAAgC;AAClC;;AAEA;EACE,aAAa;EACb,cAAc;AAChB;;AAEA;EACE,cAAc;EACd,yBAAyB;EACzB,kBAAkB;AACpB;;AAEA;EACE,WAAW;EACX,yBAAyB;EACzB,eAAe;AACjB;;AAEA;;EAEE,gBAAgB;EAChB,gCAAgC;EAChC,gBAAgB;EAChB,sBAAsB;AACxB;;AAEA;EACE,mBAAmB;EACnB,cAAc;EACd,gBAAgB;EAChB,mBAAmB;AACrB;;AAEA;EACE,WAAW;EACX,eAAe;EACf,gBAAgB;EAChB,yBAAyB;EACzB,kBAAkB;EAClB,eAAe;EACf,sBAAsB;AACxB;;AAEA;EACE,kCAAkC;EAClC,mBAAmB;EACnB,iBAAiB;AACnB;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,8BAA8B;EAC9B,SAAS;EACT,eAAe;EACf,kBAAkB;EAClB,eAAe;EACf,gBAAgB;AAClB;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,yBAAyB;EACzB,eAAe;EACf,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;;AAEA;EACE,SAAS;EACT,eAAe;EACf,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,yBAAyB;EACzB,QAAQ;AACV;;AAEA;EACE;IACE,0BAA0B;EAC5B;EACA;IACE,mBAAmB;EACrB;AACF","sourcesContent":[".z1h {\n  margin: 0 0 12px;\n  font-size: 12px;\n  color: #6c757d;\n}\n\n.titleBlock {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin-bottom: 12px;\n}\n\n.title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n  color: #212529;\n}\n\n.modeHint {\n  display: inline-block;\n  align-self: flex-start;\n  font-size: 11px;\n  font-weight: 600;\n  padding: 2px 8px;\n  border-radius: 4px;\n  background: #e2e8f0;\n  color: #334155;\n}\n\n.banner {\n  display: none;\n  margin: 0 0 12px;\n  padding: 10px 12px;\n  border-radius: 4px;\n  background: #fef2f2;\n  color: #b91c1c;\n  font-size: 13px;\n}\n\n.bannerOn {\n  display: block;\n}\n\n.z2 {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.sectionTitle {\n  margin: 0 0 10px;\n  font-size: 13px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.fields {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n\n.span2 {\n  grid-column: span 2;\n}\n\n.field {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.fieldInvalid :global(input),\n.fieldInvalid :global(select) {\n  border-color: #b91c1c !important;\n}\n\n.loading {\n  padding: 24px;\n  color: #64748b;\n}\n\n.linesWrap {\n  overflow: auto;\n  border: 1px solid #e2e8f0;\n  border-radius: 6px;\n}\n\n.linesTable {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 12px;\n}\n\n.linesTable th,\n.linesTable td {\n  padding: 6px 8px;\n  border-bottom: 1px solid #e2e8f0;\n  text-align: left;\n  vertical-align: middle;\n}\n\n.linesTable th {\n  background: #f8fafc;\n  color: #64748b;\n  font-weight: 600;\n  white-space: nowrap;\n}\n\n.linesTable input {\n  width: 100%;\n  min-width: 64px;\n  padding: 4px 6px;\n  border: 1px solid #e2e8f0;\n  border-radius: 4px;\n  font-size: 12px;\n  box-sizing: border-box;\n}\n\n.amountCell {\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n  text-align: right;\n}\n\n.totalBar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-bottom: 8px;\n  font-size: 14px;\n  font-weight: 700;\n}\n\n.z3 {\n  display: flex;\n  gap: 8px;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  align-items: center;\n}\n\n.confirmBody {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.confirmBody p {\n  margin: 0;\n  font-size: 13px;\n  color: #64748b;\n}\n\n.confirmActions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n\n@media (max-width: 720px) {\n  .fields {\n    grid-template-columns: 1fr;\n  }\n  .span2 {\n    grid-column: span 1;\n  }\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"z1H": `z1h___DTjp0`,
	"titleBlock": `titleBlock___oyWXk`,
	"title": `title___mfUfA`,
	"modeHint": `modeHint___Bev1Y`,
	"banner": `banner___KAxtF`,
	"bannerOn": `bannerOn___N5WaM`,
	"z2": `z2___ffZ4r`,
	"sectionTitle": `sectionTitle___w7Erv`,
	"fields": `fields___aABrr`,
	"span2": `span2___btIEl`,
	"field": `field___SPDKo`,
	"fieldInvalid": `fieldInvalid___NRi8f`,
	"loading": `loading___OGNKF`,
	"linesWrap": `linesWrap___cMwX5`,
	"linesTable": `linesTable___oDZJ8`,
	"amountCell": `amountCell___QSpLo`,
	"totalBar": `totalBar___x_BRV`,
	"z3": `z3___dsQxU`,
	"confirmBody": `confirmBody___RyyVX`,
	"confirmActions": `confirmActions___URw59`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ },

/***/ 7338
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.page___RZWRj {
  --bg: #f1f5f9;
  --border: #e2e8f0;
  --txt: #0f172a;
  --muted: #64748b;
  --primary: #0f766e;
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

.listHost___R6clC {
  flex: 1 1 auto;
  min-height: 0;
}

.domainBar___RmTOL {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: 0 0 10px;
}

.codeLink____JXch {
  border: 0;
  background: transparent;
  color: var(--primary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
}

.empty___COi4B {
  padding: 32px 16px;
  text-align: center;
  color: var(--muted);
}

.money___wLMiZ {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.modalList___HOKRQ {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 360px;
  overflow: auto;
}

.incidentBtn___IerqW {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  width: 100%;
  text-align: left;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: #fff;
  padding: 10px 12px;
  cursor: pointer;
  color: var(--txt);
}

.incidentBtn___IerqW:hover {
  border-color: var(--primary);
  background: #f0fdfa;
}

.incidentCode___Mftl4 {
  font-weight: 700;
  font-size: 13px;
}

.incidentMeta___VMhAw {
  font-size: 12px;
  color: var(--muted);
}

.defectsBody___rbU8t {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.defectsBody___rbU8t p {
  margin: 0;
  font-size: 13px;
  color: var(--muted);
}

.modalActions___zxo8x {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
`, "",{"version":3,"sources":["webpack://./src/pages/EstimateListPage/EstimateListPage.module.css"],"names":[],"mappings":"AAAA;EACE,aAAa;EACb,iBAAiB;EACjB,cAAc;EACd,gBAAgB;EAChB,kBAAkB;EAClB,YAAY;EACZ,aAAa;EACb,aAAa;EACb,sBAAsB;EACtB,qBAAqB;EACrB,iBAAiB;EACjB,UAAU;EACV,sBAAsB;EACtB,gBAAgB;AAClB;;AAEA;EACE,cAAc;EACd,aAAa;AACf;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,eAAe;EACf,gBAAgB;AAClB;;AAEA;EACE,SAAS;EACT,uBAAuB;EACvB,qBAAqB;EACrB,qEAAqE;EACrE,eAAe;EACf,eAAe;EACf,UAAU;EACV,0BAA0B;AAC5B;;AAEA;EACE,kBAAkB;EAClB,kBAAkB;EAClB,mBAAmB;AACrB;;AAEA;EACE,kCAAkC;EAClC,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;EACR,iBAAiB;EACjB,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,uBAAuB;EACvB,QAAQ;EACR,WAAW;EACX,gBAAgB;EAChB,+BAA+B;EAC/B,kBAAkB;EAClB,gBAAgB;EAChB,kBAAkB;EAClB,eAAe;EACf,iBAAiB;AACnB;;AAEA;EACE,4BAA4B;EAC5B,mBAAmB;AACrB;;AAEA;EACE,gBAAgB;EAChB,eAAe;AACjB;;AAEA;EACE,eAAe;EACf,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;;AAEA;EACE,SAAS;EACT,eAAe;EACf,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,yBAAyB;EACzB,QAAQ;AACV","sourcesContent":[".page {\n  --bg: #f1f5f9;\n  --border: #e2e8f0;\n  --txt: #0f172a;\n  --muted: #64748b;\n  --primary: #0f766e;\n  height: 100%;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  background: var(--bg);\n  color: var(--txt);\n  padding: 0;\n  box-sizing: border-box;\n  overflow: hidden;\n}\n\n.listHost {\n  flex: 1 1 auto;\n  min-height: 0;\n}\n\n.domainBar {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin: 0 0 10px;\n}\n\n.codeLink {\n  border: 0;\n  background: transparent;\n  color: var(--primary);\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 13px;\n  cursor: pointer;\n  padding: 0;\n  text-decoration: underline;\n}\n\n.empty {\n  padding: 32px 16px;\n  text-align: center;\n  color: var(--muted);\n}\n\n.money {\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\n.modalList {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  max-height: 360px;\n  overflow: auto;\n}\n\n.incidentBtn {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 2px;\n  width: 100%;\n  text-align: left;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: #fff;\n  padding: 10px 12px;\n  cursor: pointer;\n  color: var(--txt);\n}\n\n.incidentBtn:hover {\n  border-color: var(--primary);\n  background: #f0fdfa;\n}\n\n.incidentCode {\n  font-weight: 700;\n  font-size: 13px;\n}\n\n.incidentMeta {\n  font-size: 12px;\n  color: var(--muted);\n}\n\n.defectsBody {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.defectsBody p {\n  margin: 0;\n  font-size: 13px;\n  color: var(--muted);\n}\n\n.modalActions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"page": `page___RZWRj`,
	"listHost": `listHost___R6clC`,
	"domainBar": `domainBar___RmTOL`,
	"codeLink": `codeLink____JXch`,
	"empty": `empty___COi4B`,
	"money": `money___wLMiZ`,
	"modalList": `modalList___HOKRQ`,
	"incidentBtn": `incidentBtn___IerqW`,
	"incidentCode": `incidentCode___Mftl4`,
	"incidentMeta": `incidentMeta___VMhAw`,
	"defectsBody": `defectsBody___rbU8t`,
	"modalActions": `modalActions___zxo8x`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ }

}]);
//# sourceMappingURL=estimate-list-page.30839d83.linm-rmms-ai-vision.js.map