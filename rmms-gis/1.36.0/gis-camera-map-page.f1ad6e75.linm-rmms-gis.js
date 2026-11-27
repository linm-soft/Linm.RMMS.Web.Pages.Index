"use strict";
(self["webpackChunkrmms_gis"] = self["webpackChunkrmms_gis"] || []).push([[841],{

/***/ 9312
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport */ GisCameraMapPage_GisCameraMapPage)
});

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js + 3 modules
var toConsumableArray = __webpack_require__(5458);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/defineProperty.js
var defineProperty = __webpack_require__(4467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js + 3 modules
var slicedToArray = __webpack_require__(296);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(4726);
// EXTERNAL MODULE: ./node_modules/@linm-soft-org/linm-web-common-components/dist/index.js + 583 modules
var dist = __webpack_require__(8755);
// EXTERNAL MODULE: ./src/demo/useLeaflet.ts + 2 modules
var useLeaflet = __webpack_require__(8522);
// EXTERNAL MODULE: ./src/shared/map/index.ts + 16 modules
var shared_map = __webpack_require__(645);
// EXTERNAL MODULE: ./src/shared/map/locateUserOnMap.ts
var locateUserOnMap = __webpack_require__(5126);
// EXTERNAL MODULE: ./src/dev/isStandalone.ts
var isStandalone = __webpack_require__(7024);
;// ./src/router/useShellPageTitle.ts




/** Form / sub-route title override for shell topbar (ROUTER-P1-08). */
function useShellPageTitle(title) {
  (0,external_react_.useEffect)(function () {
    if (isStandalone/* isStandalone */.Q) return;
    (0,dist/* setNavTitle */.OrN)(title);
    return function () {
      return (0,dist/* setNavTitle */.OrN)('');
    };
  }, [title]);
}
// EXTERNAL MODULE: ./src/shared/map/gisMapPageFill.ts
var gisMapPageFill = __webpack_require__(5153);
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./src/pages/GisCameraMapPage/GisCameraMapPage.module.css
var GisCameraMapPage_module = __webpack_require__(9138);
;// ./src/pages/GisCameraMapPage/GisCameraMapPage.module.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(GisCameraMapPage_module/* default */.A, options);




       /* harmony default export */ const GisCameraMapPage_GisCameraMapPage_module = (GisCameraMapPage_module/* default */.A && GisCameraMapPage_module/* default */.A.locals ? GisCameraMapPage_module/* default */.A.locals : undefined);

// EXTERNAL MODULE: ./src/shared/map/gisMapStack.css
var gisMapStack = __webpack_require__(8030);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js
var asyncToGenerator = __webpack_require__(467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/regenerator/index.js
var regenerator = __webpack_require__(4756);
var regenerator_default = /*#__PURE__*/__webpack_require__.n(regenerator);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/typeof.js
var esm_typeof = __webpack_require__(2284);
// EXTERNAL MODULE: ./src/services/api.ts
var api = __webpack_require__(8724);
;// ./src/services/camera/cameraMapClient.ts





function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;
var BASE = '/cameras';
function asCameraPayload(res) {
  if (res != null && (0,esm_typeof/* default */.A)(res) === 'object' && 'success' in res && ('data' in res || 'error' in res || 'errors' in res)) {
    var _rec = res;
    return _rec.data;
  }
  return res;
}
function strField(rec, camel, pascal) {
  var _rec$camel;
  var v = (_rec$camel = rec[camel]) !== null && _rec$camel !== void 0 ? _rec$camel : rec[pascal];
  return typeof v === 'string' && v.trim() ? v : undefined;
}
function numField(rec, camel, pascal) {
  var _rec$camel2;
  var v = (_rec$camel2 = rec[camel]) !== null && _rec$camel2 !== void 0 ? _rec$camel2 : rec[pascal];
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string' && v.trim()) {
    var n = Number(v);
    if (Number.isFinite(n)) return n;
  }
  return undefined;
}
function liveRecord(res) {
  var payload = asCameraPayload(res);
  if (payload == null || (0,esm_typeof/* default */.A)(payload) !== 'object') return {};
  var rec = payload;
  var data = rec.data != null && (0,esm_typeof/* default */.A)(rec.data) === 'object' && !Array.isArray(rec.data) ? rec.data : null;
  return data ? _objectSpread(_objectSpread({}, rec), data) : rec;
}
function asLiveStartResponse(res) {
  var _nested$ok, _strField;
  var nested = liveRecord(res);
  var okRaw = (_nested$ok = nested.ok) !== null && _nested$ok !== void 0 ? _nested$ok : nested.Ok;
  return {
    ok: okRaw === true,
    cameraId: strField(nested, 'cameraId', 'CameraId'),
    mode: strField(nested, 'mode', 'Mode'),
    profile: strField(nested, 'profile', 'Profile'),
    playUrl: strField(nested, 'playUrl', 'PlayUrl'),
    hlsUrl: strField(nested, 'hlsUrl', 'HlsUrl'),
    webrtcUrl: strField(nested, 'webrtcUrl', 'WebrtcUrl'),
    expiresAt: strField(nested, 'expiresAt', 'ExpiresAt'),
    token: strField(nested, 'token', 'Token'),
    connectionId: (_strField = strField(nested, 'connectionId', 'ConnectionId')) !== null && _strField !== void 0 ? _strField : strField(nested, 'token', 'Token'),
    viewerCount: numField(nested, 'viewerCount', 'ViewerCount'),
    heartbeatSeconds: numField(nested, 'heartbeatSeconds', 'HeartbeatSeconds'),
    fallback: strField(nested, 'fallback', 'Fallback'),
    message: strField(nested, 'message', 'Message'),
    pathName: strField(nested, 'pathName', 'PathName')
  };
}
function rec(v) {
  return v != null && (0,esm_typeof/* default */.A)(v) === 'object' ? v : {};
}
function mapDeviceDto(x) {
  var _ref, _r$id, _ref2, _r$code, _ref3, _r$name, _ref4, _r$modelCode, _ref5, _r$host, _numField, _numField2, _numField3, _ref6, _r$username, _ref7, _r$protocolMode, _strField2, _strField3, _strField4, _numField4, _numField5, _ref8, _r$createdAt, _ref9, _r$updatedAt;
  var r = rec(x);
  return {
    id: String((_ref = (_r$id = r.id) !== null && _r$id !== void 0 ? _r$id : r.Id) !== null && _ref !== void 0 ? _ref : ''),
    code: String((_ref2 = (_r$code = r.code) !== null && _r$code !== void 0 ? _r$code : r.Code) !== null && _ref2 !== void 0 ? _ref2 : ''),
    name: String((_ref3 = (_r$name = r.name) !== null && _r$name !== void 0 ? _r$name : r.Name) !== null && _ref3 !== void 0 ? _ref3 : ''),
    modelCode: String((_ref4 = (_r$modelCode = r.modelCode) !== null && _r$modelCode !== void 0 ? _r$modelCode : r.ModelCode) !== null && _ref4 !== void 0 ? _ref4 : ''),
    host: String((_ref5 = (_r$host = r.host) !== null && _r$host !== void 0 ? _r$host : r.Host) !== null && _ref5 !== void 0 ? _ref5 : ''),
    httpPort: (_numField = numField(r, 'httpPort', 'HttpPort')) !== null && _numField !== void 0 ? _numField : 80,
    rtspPort: (_numField2 = numField(r, 'rtspPort', 'RtspPort')) !== null && _numField2 !== void 0 ? _numField2 : 554,
    sdkPort: (_numField3 = numField(r, 'sdkPort', 'SdkPort')) !== null && _numField3 !== void 0 ? _numField3 : 8000,
    useHttps: r.useHttps === true || r.UseHttps === true,
    username: String((_ref6 = (_r$username = r.username) !== null && _r$username !== void 0 ? _r$username : r.Username) !== null && _ref6 !== void 0 ? _ref6 : ''),
    passwordSet: r.passwordSet === true || r.PasswordSet === true,
    protocolMode: String((_ref7 = (_r$protocolMode = r.protocolMode) !== null && _r$protocolMode !== void 0 ? _r$protocolMode : r.ProtocolMode) !== null && _ref7 !== void 0 ? _ref7 : 'auto'),
    protoRtsp: r.protoRtsp !== false && r.ProtoRtsp !== false,
    protoOnvif: r.protoOnvif !== false && r.ProtoOnvif !== false,
    protoIsapi: r.protoIsapi !== false && r.ProtoIsapi !== false,
    isapiNotifyUrl: (_strField2 = strField(r, 'isapiNotifyUrl', 'IsapiNotifyUrl')) !== null && _strField2 !== void 0 ? _strField2 : null,
    roadRouteCode: (_strField3 = strField(r, 'roadRouteCode', 'RoadRouteCode')) !== null && _strField3 !== void 0 ? _strField3 : null,
    kmMark: (_strField4 = strField(r, 'kmMark', 'KmMark')) !== null && _strField4 !== void 0 ? _strField4 : null,
    latitude: (_numField4 = numField(r, 'latitude', 'Latitude')) !== null && _numField4 !== void 0 ? _numField4 : null,
    longitude: (_numField5 = numField(r, 'longitude', 'Longitude')) !== null && _numField5 !== void 0 ? _numField5 : null,
    online: r.online === true || r.Online === true,
    isActive: r.isActive !== false && r.IsActive !== false,
    createdAt: String((_ref8 = (_r$createdAt = r.createdAt) !== null && _r$createdAt !== void 0 ? _r$createdAt : r.CreatedAt) !== null && _ref8 !== void 0 ? _ref8 : ''),
    updatedAt: String((_ref9 = (_r$updatedAt = r.updatedAt) !== null && _r$updatedAt !== void 0 ? _r$updatedAt : r.UpdatedAt) !== null && _ref9 !== void 0 ? _ref9 : '')
  };
}
function mapEventDto(x) {
  var _ref0, _r$id2, _ref1, _r$at;
  var r = rec(x);
  return {
    id: String((_ref0 = (_r$id2 = r.id) !== null && _r$id2 !== void 0 ? _r$id2 : r.Id) !== null && _ref0 !== void 0 ? _ref0 : ''),
    at: String((_ref1 = (_r$at = r.at) !== null && _r$at !== void 0 ? _r$at : r.At) !== null && _ref1 !== void 0 ? _ref1 : ''),
    plate: strField(r, 'plate', 'Plate'),
    speedKmh: numField(r, 'speedKmh', 'SpeedKmh'),
    vehicleType: strField(r, 'vehicleType', 'VehicleType'),
    vehicleTypeLabel: strField(r, 'vehicleTypeLabel', 'VehicleTypeLabel'),
    color: strField(r, 'color', 'Color'),
    direction: strField(r, 'direction', 'Direction'),
    directionLabel: strField(r, 'directionLabel', 'DirectionLabel'),
    source: strField(r, 'source', 'Source'),
    cameraHost: strField(r, 'cameraHost', 'CameraHost'),
    cameraDeviceId: function (_r$cameraDeviceId) {
      var v = (_r$cameraDeviceId = r.cameraDeviceId) !== null && _r$cameraDeviceId !== void 0 ? _r$cameraDeviceId : r.CameraDeviceId;
      if (v == null) return null;
      var s = String(v).trim();
      return s || null;
    }()
  };
}
function normalizePaged(raw) {
  var _data$totalPages;
  var data = asCameraPayload(raw);
  if (Array.isArray(data)) {
    return {
      items: data.map(mapDeviceDto).filter(function (d) {
        return d.id;
      }),
      totalPages: 1
    };
  }
  var items = Array.isArray(data === null || data === void 0 ? void 0 : data.items) ? data.items.map(mapDeviceDto).filter(function (d) {
    return d.id;
  }) : [];
  return {
    items: items,
    totalPages: Math.max(1, Number((_data$totalPages = data === null || data === void 0 ? void 0 : data.totalPages) !== null && _data$totalPages !== void 0 ? _data$totalPages : data === null || data === void 0 ? void 0 : data.TotalPages) || 1)
  };
}
function normalizeEvents(raw) {
  var _data$totalCount, _data$page, _data$pageSize, _data$totalPages2, _items$2;
  var data = asCameraPayload(raw);
  if (Array.isArray(data)) {
    var _items$;
    var _items = data.map(mapEventDto);
    return {
      items: _items,
      totalCount: _items.length,
      page: 1,
      pageSize: _items.length || 20,
      totalPages: 1,
      latest: (_items$ = _items[0]) !== null && _items$ !== void 0 ? _items$ : null,
      vehicleStats: []
    };
  }
  var items = (Array.isArray(data === null || data === void 0 ? void 0 : data.items) ? data.items : []).map(mapEventDto);
  var totalCount = (_data$totalCount = data === null || data === void 0 ? void 0 : data.totalCount) !== null && _data$totalCount !== void 0 ? _data$totalCount : items.length;
  var page = (_data$page = data === null || data === void 0 ? void 0 : data.page) !== null && _data$page !== void 0 ? _data$page : 1;
  var pageSize = (_data$pageSize = data === null || data === void 0 ? void 0 : data.pageSize) !== null && _data$pageSize !== void 0 ? _data$pageSize : 20;
  var statsRaw = Array.isArray(data === null || data === void 0 ? void 0 : data.vehicleStats) ? data.vehicleStats : [];
  return {
    items: items,
    totalCount: totalCount,
    page: page,
    pageSize: pageSize,
    totalPages: (_data$totalPages2 = data === null || data === void 0 ? void 0 : data.totalPages) !== null && _data$totalPages2 !== void 0 ? _data$totalPages2 : Math.max(1, Math.ceil(totalCount / Math.max(pageSize, 1))),
    latest: data !== null && data !== void 0 && data.latest ? mapEventDto(data.latest) : (_items$2 = items[0]) !== null && _items$2 !== void 0 ? _items$2 : null,
    vehicleStats: statsRaw.map(function (s) {
      var _ref10, _r$key, _ref11, _ref12, _ref13, _r$label, _numField6;
      var r = rec(s);
      return {
        key: String((_ref10 = (_r$key = r.key) !== null && _r$key !== void 0 ? _r$key : r.Key) !== null && _ref10 !== void 0 ? _ref10 : ''),
        label: String((_ref11 = (_ref12 = (_ref13 = (_r$label = r.label) !== null && _r$label !== void 0 ? _r$label : r.Label) !== null && _ref13 !== void 0 ? _ref13 : r.key) !== null && _ref12 !== void 0 ? _ref12 : r.Key) !== null && _ref11 !== void 0 ? _ref11 : ''),
        count: (_numField6 = numField(r, 'count', 'Count')) !== null && _numField6 !== void 0 ? _numField6 : 0
      };
    })
  };
}
function listAllCameraDevices() {
  return _listAllCameraDevices.apply(this, arguments);
}
function _listAllCameraDevices() {
  _listAllCameraDevices = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
    var pageSize, all, page, qs, res, paged;
    return regenerator_default().wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          pageSize = 200;
          all = [];
          page = 1;
        case 1:
          qs = new URLSearchParams();
          qs.set('page', String(page));
          qs.set('pageSize', String(pageSize));
          _context.next = 2;
          return api/* apiClient */.u.get("".concat(BASE, "?").concat(qs));
        case 2:
          res = _context.sent;
          paged = normalizePaged(res);
          all.push.apply(all, (0,toConsumableArray/* default */.A)(paged.items));
          if (!(page >= paged.totalPages || paged.items.length === 0)) {
            _context.next = 3;
            break;
          }
          return _context.abrupt("continue", 5);
        case 3:
          page += 1;
          if (!(page > 20)) {
            _context.next = 4;
            break;
          }
          return _context.abrupt("continue", 5);
        case 4:
          _context.next = 1;
          break;
        case 5:
          return _context.abrupt("return", all);
        case 6:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _listAllCameraDevices.apply(this, arguments);
}
function mapTotalDto(x) {
  var _r$cameraDeviceId2, _numField7, _numField8;
  var r = rec(x);
  var idRaw = (_r$cameraDeviceId2 = r.cameraDeviceId) !== null && _r$cameraDeviceId2 !== void 0 ? _r$cameraDeviceId2 : r.CameraDeviceId;
  var id = idRaw == null ? '' : String(idRaw).trim();
  var statsRaw = Array.isArray(r.vehicleStats) ? r.vehicleStats : Array.isArray(r.VehicleStats) ? r.VehicleStats : [];
  return {
    cameraDeviceId: id || null,
    cameraHost: strField(r, 'cameraHost', 'CameraHost'),
    vehicleCount: (_numField7 = numField(r, 'vehicleCount', 'VehicleCount')) !== null && _numField7 !== void 0 ? _numField7 : 0,
    speedingCount: (_numField8 = numField(r, 'speedingCount', 'SpeedingCount')) !== null && _numField8 !== void 0 ? _numField8 : 0,
    vehicleStats: statsRaw.map(function (s) {
      var _ref14, _row$key, _ref15, _ref16, _ref17, _row$label, _numField9;
      var row = rec(s);
      return {
        key: String((_ref14 = (_row$key = row.key) !== null && _row$key !== void 0 ? _row$key : row.Key) !== null && _ref14 !== void 0 ? _ref14 : ''),
        label: String((_ref15 = (_ref16 = (_ref17 = (_row$label = row.label) !== null && _row$label !== void 0 ? _row$label : row.Label) !== null && _ref17 !== void 0 ? _ref17 : row.key) !== null && _ref16 !== void 0 ? _ref16 : row.Key) !== null && _ref15 !== void 0 ? _ref15 : ''),
        count: (_numField9 = numField(row, 'count', 'Count')) !== null && _numField9 !== void 0 ? _numField9 : 0
      };
    })
  };
}
function listCameraEventsPaged(_x) {
  return _listCameraEventsPaged.apply(this, arguments);
}

/** One GET — totals grouped by camera for today (VN). Cấm walk mọi trang /events. */
function _listCameraEventsPaged() {
  _listCameraEventsPaged = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2(query) {
    var _query$host, _query$modelCode;
    var qs, res;
    return regenerator_default().wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          qs = new URLSearchParams();
          qs.set('page', String(query.page && query.page > 0 ? query.page : 1));
          qs.set('pageSize', String(query.pageSize && query.pageSize > 0 ? query.pageSize : 20));
          if ((_query$host = query.host) !== null && _query$host !== void 0 && _query$host.trim()) qs.set('host', query.host.trim());
          if ((_query$modelCode = query.modelCode) !== null && _query$modelCode !== void 0 && _query$modelCode.trim()) qs.set('modelCode', query.modelCode.trim());
          if (query.minSpeedKmh != null && query.minSpeedKmh > 0) {
            qs.set('minSpeedKmh', String(query.minSpeedKmh));
          }
          _context2.next = 1;
          return api/* apiClient */.u.get("".concat(BASE, "/events?").concat(qs));
        case 1:
          res = _context2.sent;
          return _context2.abrupt("return", normalizeEvents(res));
        case 2:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  }));
  return _listCameraEventsPaged.apply(this, arguments);
}
function listCameraEventTotals() {
  return _listCameraEventTotals.apply(this, arguments);
}
function _listCameraEventTotals() {
  _listCameraEventTotals = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3() {
    var speedLimitKmh,
      qs,
      res,
      data,
      rawItems,
      _args3 = arguments;
    return regenerator_default().wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          speedLimitKmh = _args3.length > 0 && _args3[0] !== undefined ? _args3[0] : 60;
          qs = new URLSearchParams();
          if (speedLimitKmh > 0) qs.set('speedLimitKmh', String(speedLimitKmh));
          _context3.next = 1;
          return api/* apiClient */.u.get("".concat(BASE, "/events/totals?").concat(qs));
        case 1:
          res = _context3.sent;
          data = asCameraPayload(res);
          rawItems = Array.isArray(data) ? data : Array.isArray(data === null || data === void 0 ? void 0 : data.items) ? data.items : Array.isArray(data === null || data === void 0 ? void 0 : data.Items) ? data.Items : [];
          return _context3.abrupt("return", rawItems.map(mapTotalDto));
        case 2:
        case "end":
          return _context3.stop();
      }
    }, _callee3);
  }));
  return _listCameraEventTotals.apply(this, arguments);
}
function liveStart(_x2, _x3) {
  return _liveStart.apply(this, arguments);
}
function _liveStart() {
  _liveStart = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4(id, req) {
    var res;
    return regenerator_default().wrap(function (_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          _context4.next = 1;
          return api/* apiClient */.u.post("".concat(BASE, "/").concat(id, "/live/start"), req);
        case 1:
          res = _context4.sent;
          return _context4.abrupt("return", asLiveStartResponse(res));
        case 2:
        case "end":
          return _context4.stop();
      }
    }, _callee4);
  }));
  return _liveStart.apply(this, arguments);
}
function liveHeartbeat(_x4, _x5) {
  return _liveHeartbeat.apply(this, arguments);
}
function _liveHeartbeat() {
  _liveHeartbeat = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee5(id, req) {
    var res;
    return regenerator_default().wrap(function (_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          _context5.next = 1;
          return api/* apiClient */.u.post("".concat(BASE, "/").concat(id, "/live/heartbeat"), req);
        case 1:
          res = _context5.sent;
          return _context5.abrupt("return", asLiveStartResponse(res));
        case 2:
        case "end":
          return _context5.stop();
      }
    }, _callee5);
  }));
  return _liveHeartbeat.apply(this, arguments);
}
function liveStop(_x6, _x7) {
  return _liveStop.apply(this, arguments);
}
function _liveStop() {
  _liveStop = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee6(id, req) {
    var res;
    return regenerator_default().wrap(function (_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          _context6.next = 1;
          return api/* apiClient */.u.post("".concat(BASE, "/").concat(id, "/live/stop"), req !== null && req !== void 0 ? req : {});
        case 1:
          res = _context6.sent;
          return _context6.abrupt("return", asLiveStartResponse(res));
        case 2:
        case "end":
          return _context6.stop();
      }
    }, _callee6);
  }));
  return _liveStop.apply(this, arguments);
}
;// ./src/pages/GisCameraMapPage/playHls.ts


/** MTX `hlsSegmentDuration: 1s` — same live edge as Camera form (`livePlayer.ts`). */
var HLS_SHARED_SYNC_SEGMENTS = 3;
var HLS_DRIFT_SNAP_SEC = 1.25;
var HLS_DRIFT_POLL_MS = 4000;
function snapToSharedLive(getTarget, video) {
  var minDrift = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : HLS_DRIFT_SNAP_SEC;
  var t = getTarget();
  if (t == null || !Number.isFinite(t)) return;
  var cur = video.currentTime;
  if (!Number.isFinite(cur) || Math.abs(cur - t) >= minDrift) {
    video.currentTime = t;
  }
}
function playHls(_x, _x2) {
  return _playHls.apply(this, arguments);
}
function _playHls() {
  _playHls = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(hlsUrl, video) {
    var Hls, hls, target, firstSnap, drift, onMeta, _drift;
    return regenerator_default().wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          video.srcObject = null;
          _context.next = 1;
          return __webpack_require__.e(/* import() */ 945).then(__webpack_require__.bind(__webpack_require__, 4945));
        case 1:
          Hls = _context.sent.default;
          if (!Hls.isSupported()) {
            _context.next = 2;
            break;
          }
          hls = new Hls({
            lowLatencyMode: false,
            enableWorker: true,
            liveSyncDurationCount: HLS_SHARED_SYNC_SEGMENTS,
            liveMaxLatencyDurationCount: HLS_SHARED_SYNC_SEGMENTS + 2,
            maxBufferLength: HLS_SHARED_SYNC_SEGMENTS + 5,
            maxMaxBufferLength: 12,
            backBufferLength: 6,
            maxLiveSyncPlaybackRate: 1
          });
          target = function target() {
            return hls.liveSyncPosition;
          };
          firstSnap = false;
          hls.attachMedia(video);
          hls.on(Hls.Events.MEDIA_ATTACHED, function () {
            return hls.loadSource(hlsUrl);
          });
          hls.on(Hls.Events.MANIFEST_PARSED, function () {
            snapToSharedLive(target, video, 0.4);
            void video.play().catch(function () {
              return undefined;
            });
          });
          hls.on(Hls.Events.FRAG_CHANGED, function () {
            if (firstSnap) return;
            firstSnap = true;
            snapToSharedLive(target, video, 0.4);
          });
          hls.on(Hls.Events.ERROR, function (_evt, data) {
            if (!data.fatal) return;
            if (data.type === Hls.ErrorTypes.NETWORK_ERROR) hls.startLoad();else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) hls.recoverMediaError();
          });
          drift = window.setInterval(function () {
            return snapToSharedLive(target, video);
          }, HLS_DRIFT_POLL_MS);
          return _context.abrupt("return", function () {
            window.clearInterval(drift);
            hls.destroy();
            video.removeAttribute('src');
            video.load();
          });
        case 2:
          if (!video.canPlayType('application/vnd.apple.mpegurl')) {
            _context.next = 4;
            break;
          }
          video.src = hlsUrl;
          onMeta = function onMeta() {
            if (video.seekable.length === 0) return;
            var end = video.seekable.end(video.seekable.length - 1);
            snapToSharedLive(function () {
              return Math.max(0, end - HLS_SHARED_SYNC_SEGMENTS);
            }, video, 0.4);
          };
          video.addEventListener('loadedmetadata', onMeta);
          _drift = window.setInterval(function () {
            if (video.seekable.length === 0) return;
            var end = video.seekable.end(video.seekable.length - 1);
            snapToSharedLive(function () {
              return Math.max(0, end - HLS_SHARED_SYNC_SEGMENTS);
            }, video);
          }, HLS_DRIFT_POLL_MS);
          _context.next = 3;
          return video.play().catch(function () {
            return undefined;
          });
        case 3:
          return _context.abrupt("return", function () {
            window.clearInterval(_drift);
            video.removeEventListener('loadedmetadata', onMeta);
            video.removeAttribute('src');
            video.load();
          });
        case 4:
          throw new Error('Browser không phát HLS');
        case 5:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _playHls.apply(this, arguments);
}
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(4848);
;// ./src/pages/GisCameraMapPage/CameraHlsTile.tsx








var CameraHlsTile = function CameraHlsTile(_ref) {
  var cameraId = _ref.cameraId,
    online = _ref.online,
    className = _ref.className;
  var videoRef = (0,external_react_.useRef)(null);
  var _useState = (0,external_react_.useState)(online ? 'Đang bật HLS…' : 'Mất tín hiệu'),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    status = _useState2[0],
    setStatus = _useState2[1];
  (0,external_react_.useEffect)(function () {
    if (!online || !cameraId) {
      setStatus('Mất tín hiệu');
      return undefined;
    }
    var cancelled = false;
    var connectionId = null;
    var streamCleanup = null;
    var beatTimer;
    var video = videoRef.current;
    var startTimer = window.setTimeout(function () {
      void (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
        var res, playUrl, streamOk, hb, lease, _t;
        return regenerator_default().wrap(function (_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              if (video) {
                _context.next = 1;
                break;
              }
              setStatus('Thiếu video');
              return _context.abrupt("return");
            case 1:
              _context.prev = 1;
              _context.next = 2;
              return liveStart(cameraId, {
                mode: 'hls',
                profile: 'sub'
              });
            case 2:
              res = _context.sent;
              if (!cancelled) {
                _context.next = 3;
                break;
              }
              if (res.connectionId) {
                void liveStop(cameraId, {
                  connectionId: res.connectionId
                }).catch(function () {
                  return undefined;
                });
              }
              return _context.abrupt("return");
            case 3:
              playUrl = res.hlsUrl;
              streamOk = res.ok && res.fallback !== 'jpeg' && !!playUrl;
              if (!(!streamOk || !playUrl)) {
                _context.next = 4;
                break;
              }
              setStatus(res.message || 'HLS chưa reach');
              return _context.abrupt("return");
            case 4:
              connectionId = res.connectionId || res.token || null;
              hb = typeof res.heartbeatSeconds === 'number' && res.heartbeatSeconds >= 8 ? Math.round(res.heartbeatSeconds) * 1000 : 12000;
              _context.next = 5;
              return playHls(playUrl, video);
            case 5:
              streamCleanup = _context.sent;
              if (!cancelled) {
                _context.next = 6;
                break;
              }
              streamCleanup();
              streamCleanup = null;
              return _context.abrupt("return");
            case 6:
              setStatus('LIVE · HLS');
              if (connectionId) {
                lease = connectionId;
                beatTimer = window.setInterval(function () {
                  void liveHeartbeat(cameraId, {
                    connectionId: lease
                  }).catch(function () {
                    return undefined;
                  });
                }, hb);
              }
              _context.next = 8;
              break;
            case 7:
              _context.prev = 7;
              _t = _context["catch"](1);
              if (connectionId) {
                void liveStop(cameraId, {
                  connectionId: connectionId
                }).catch(function () {
                  return undefined;
                });
                connectionId = null;
              }
              if (!cancelled) {
                setStatus(_t instanceof Error ? _t.message : 'Không bật HLS');
              }
            case 8:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [[1, 7]]);
      }))();
    }, 0);
    return function () {
      var _streamCleanup;
      cancelled = true;
      window.clearTimeout(startTimer);
      if (beatTimer != null) window.clearInterval(beatTimer);
      (_streamCleanup = streamCleanup) === null || _streamCleanup === void 0 || _streamCleanup();
      if (connectionId) {
        void liveStop(cameraId, {
          connectionId: connectionId
        }).catch(function () {
          return undefined;
        });
      }
    };
  }, [cameraId, online]);
  return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    className: "".concat(GisCameraMapPage_GisCameraMapPage_module.liveVideo, " ").concat(className !== null && className !== void 0 ? className : '').trim(),
    children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: GisCameraMapPage_GisCameraMapPage_module.videoFrame,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("video", {
        ref: videoRef,
        className: GisCameraMapPage_GisCameraMapPage_module.videoEl,
        muted: true,
        autoPlay: true,
        playsInline: true,
        controls: false
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: GisCameraMapPage_GisCameraMapPage_module.liveBadge,
        children: status
      })]
    })
  });
};
/* harmony default export */ const GisCameraMapPage_CameraHlsTile = (CameraHlsTile);
// EXTERNAL MODULE: ./src/services/gis/gisService.ts + 1 modules
var gisService = __webpack_require__(3422);
;// ./src/pages/GisCameraMapPage/gisCameraCoords.ts





/** Corridor pins from GIS cameras layer seed (`GisMapSeed.Cameras`) — join by mã TS. */
var KNOWN_BY_CODE = {
  'CAM-QL1-12': {
    lat: 18.685,
    lng: 105.69,
    km: 12.35
  },
  'CAM-QL1-18': {
    lat: 18.706,
    lng: 105.714,
    km: 18.1
  },
  'CAM-QL1-22': {
    lat: 18.72,
    lng: 105.73,
    km: 22.04
  },
  'CAM-QL1-286': {
    lat: 18.699,
    lng: 105.706,
    km: 286.2
  },
  'CAM-QL1-312': {
    lat: 18.713,
    lng: 105.722,
    km: 312.05
  },
  'CAM-QL1-340': {
    lat: 18.727,
    lng: 105.738,
    km: 340.8
  }
};
function parseKmMark(raw) {
  if (!(raw !== null && raw !== void 0 && raw.trim())) return null;
  var s = raw.trim().replace(/^km\s*/i, '');
  var plus = s.match(/^(\d+)\s*\+\s*(\d+)/);
  if (plus) return Number(plus[1]) + Number(plus[2]) / 1000;
  var n = Number(s.replace(/[^\d.]/g, ''));
  return Number.isFinite(n) ? n : null;
}
function pointFromGeometry(geometry) {
  if (!geometry || geometry.type !== 'Point' || !Array.isArray(geometry.coordinates)) return null;
  var lng = Number(geometry.coordinates[0]);
  var lat = Number(geometry.coordinates[1]);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  return {
    lat: lat,
    lng: lng
  };
}
function loadGisCameraCoordIndex() {
  return _loadGisCameraCoordIndex.apply(this, arguments);
}
function _loadGisCameraCoordIndex() {
  _loadGisCameraCoordIndex = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
    var index, _fc$features, fc, _t;
    return regenerator_default().wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          index = new Map();
          Object.entries(KNOWN_BY_CODE).forEach(function (_ref) {
            var _ref2 = (0,slicedToArray/* default */.A)(_ref, 2),
              code = _ref2[0],
              p = _ref2[1];
            index.set(code, {
              lat: p.lat,
              lng: p.lng
            });
          });
          _context.prev = 1;
          _context.next = 2;
          return gisService/* gisService */.f.getGeoJson('cameras');
        case 2:
          fc = _context.sent;
          ((_fc$features = fc.features) !== null && _fc$features !== void 0 ? _fc$features : []).forEach(function (f) {
            var _f$properties, _ref3, _ref4, _props$code;
            var pt = pointFromGeometry(f.geometry);
            if (!pt) return;
            var props = (_f$properties = f.properties) !== null && _f$properties !== void 0 ? _f$properties : {};
            var code = String((_ref3 = (_ref4 = (_props$code = props.code) !== null && _props$code !== void 0 ? _props$code : props.id) !== null && _ref4 !== void 0 ? _ref4 : f.id) !== null && _ref3 !== void 0 ? _ref3 : '').trim();
            if (code) index.set(code, pt);
          });
          _context.next = 4;
          break;
        case 3:
          _context.prev = 3;
          _t = _context["catch"](1);
        case 4:
          return _context.abrupt("return", index);
        case 5:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[1, 3]]);
  }));
  return _loadGisCameraCoordIndex.apply(this, arguments);
}
function interpolateKnown(km) {
  var pts = Object.values(KNOWN_BY_CODE).sort(function (a, b) {
    return a.km - b.km;
  });
  if (!pts.length) return null;
  if (km <= pts[0].km) return {
    lat: pts[0].lat,
    lng: pts[0].lng
  };
  var last = pts[pts.length - 1];
  if (km >= last.km) return {
    lat: last.lat,
    lng: last.lng
  };
  for (var i = 0; i < pts.length - 1; i += 1) {
    var a = pts[i];
    var b = pts[i + 1];
    if (km < a.km || km > b.km) continue;
    var t = (km - a.km) / Math.max(b.km - a.km, 1e-6);
    return {
      lat: a.lat + (b.lat - a.lat) * t,
      lng: a.lng + (b.lng - a.lng) * t
    };
  }
  return {
    lat: last.lat,
    lng: last.lng
  };
}
function resolveCameraCoords(opts) {
  var lat = opts.latitude;
  var lng = opts.longitude;
  if (typeof lat === 'number' && typeof lng === 'number' && Number.isFinite(lat) && Number.isFinite(lng)) {
    return {
      lat: lat,
      lng: lng
    };
  }
  var hit = opts.index.get(opts.code);
  if (hit) return hit;
  var km = parseKmMark(opts.kmMark);
  if (km != null) return interpolateKnown(km);
  return null;
}
;// ./src/pages/GisCameraMapPage/cameraLocationName.ts
/** Tên pin camera = tuyến · Km. */

function formatCameraLocationName(route, km) {
  var r = (route !== null && route !== void 0 ? route : '').trim();
  var rawKm = (km !== null && km !== void 0 ? km : '').trim();
  if (r === '—') return formatCameraLocationName('', km);
  var kmClean = rawKm === '—' ? '' : rawKm;
  var kmLabel = !kmClean ? '' : /^km\b/i.test(kmClean) ? "Km ".concat(kmClean.replace(/^km\s*/i, '')) : "Km ".concat(kmClean);
  if (r && kmLabel) return "".concat(r, " \xB7 ").concat(kmLabel);
  return r || kmLabel;
}
;// ./src/pages/GisCameraMapPage/loadRealMapCameras.ts






var DEFAULT_SPEED_LIMIT = 60;
function fmtAt(iso) {
  var d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: '2-digit'
  });
}
function normHost(raw) {
  return (raw !== null && raw !== void 0 ? raw : '').trim().toLowerCase().replace(/^https?:\/\//, '').split('/')[0].split(':')[0];
}
function hostFromNotifyUrl(url) {
  var m = (url !== null && url !== void 0 ? url : '').match(/[?&]host=([^&]+)/i);
  if (!m) return '';
  try {
    return normHost(decodeURIComponent(m[1].replace(/\+/g, ' ')));
  } catch (_unused) {
    return normHost(m[1]);
  }
}
function hostsOf(d) {
  return new Set([normHost(d.host), hostFromNotifyUrl(d.isapiNotifyUrl)].filter(Boolean));
}
function emptyTotal() {
  return {
    vehicleCount: 0,
    speedingCount: 0,
    countByType: {}
  };
}
function addTotal(into, row) {
  into.vehicleCount += row.vehicleCount;
  into.speedingCount += row.speedingCount;
  row.vehicleStats.forEach(function (s) {
    var _into$countByType$lab;
    var label = (s.label || s.key || '').trim();
    if (!label) return;
    into.countByType[label] = ((_into$countByType$lab = into.countByType[label]) !== null && _into$countByType$lab !== void 0 ? _into$countByType$lab : 0) + s.count;
  });
}

/** Id match first. Host-only rows (no device id) attach to one camera — không cộng đôi. */
function assignTotals(devices, rows) {
  var byDevice = new Map();
  var claimed = new Set();
  devices.forEach(function (d) {
    var id = d.id.trim().toLowerCase();
    rows.forEach(function (row, i) {
      var _row$cameraDeviceId, _byDevice$get;
      var rowId = ((_row$cameraDeviceId = row.cameraDeviceId) !== null && _row$cameraDeviceId !== void 0 ? _row$cameraDeviceId : '').trim().toLowerCase();
      if (!id || !rowId || rowId !== id) return;
      var bucket = (_byDevice$get = byDevice.get(d.id)) !== null && _byDevice$get !== void 0 ? _byDevice$get : emptyTotal();
      addTotal(bucket, row);
      byDevice.set(d.id, bucket);
      claimed.add(i);
    });
  });
  devices.forEach(function (d) {
    var hosts = hostsOf(d);
    rows.forEach(function (row, i) {
      var _row$cameraDeviceId2, _byDevice$get2;
      if (claimed.has(i)) return;
      if (((_row$cameraDeviceId2 = row.cameraDeviceId) !== null && _row$cameraDeviceId2 !== void 0 ? _row$cameraDeviceId2 : '').trim()) return;
      var rowHost = normHost(row.cameraHost);
      if (!rowHost || !hosts.has(rowHost)) return;
      var bucket = (_byDevice$get2 = byDevice.get(d.id)) !== null && _byDevice$get2 !== void 0 ? _byDevice$get2 : emptyTotal();
      addTotal(bucket, row);
      byDevice.set(d.id, bucket);
      claimed.add(i);
    });
  });
  return byDevice;
}
function toSpeedEvents(items, limitKmh) {
  return items.filter(function (ev) {
    return typeof ev.speedKmh === 'number' && Number.isFinite(ev.speedKmh) && ev.speedKmh > limitKmh;
  }).map(function (ev) {
    var _ev$plate;
    return {
      id: ev.id,
      at: fmtAt(ev.at),
      plate: ((_ev$plate = ev.plate) === null || _ev$plate === void 0 ? void 0 : _ev$plate.trim()) || '—',
      vehicleType: ev.vehicleTypeLabel || ev.vehicleType || '—',
      speedKmh: ev.speedKmh,
      limitKmh: limitKmh
    };
  });
}
function mapDevice(d, total, index) {
  var _d$kmMark, _d$roadRouteCode, _coords$lat, _coords$lng, _total$countByType, _total$vehicleCount, _total$speedingCount;
  var coords = resolveCameraCoords({
    code: d.code,
    kmMark: d.kmMark,
    latitude: d.latitude,
    longitude: d.longitude,
    index: index
  });
  var title = formatCameraLocationName(d.roadRouteCode, d.kmMark) || d.name || d.code;
  var kmRaw = ((_d$kmMark = d.kmMark) === null || _d$kmMark === void 0 ? void 0 : _d$kmMark.trim()) || '';
  var kmDisp = kmRaw ? /^km\b/i.test(kmRaw) ? "Km ".concat(kmRaw.replace(/^km\s*/i, '')) : "Km ".concat(kmRaw) : '—';
  return {
    id: d.id,
    code: d.code,
    name: title,
    intersection: title,
    route: ((_d$roadRouteCode = d.roadRouteCode) === null || _d$roadRouteCode === void 0 ? void 0 : _d$roadRouteCode.trim()) || '—',
    km: kmDisp,
    lat: (_coords$lat = coords === null || coords === void 0 ? void 0 : coords.lat) !== null && _coords$lat !== void 0 ? _coords$lat : 16.0,
    lng: (_coords$lng = coords === null || coords === void 0 ? void 0 : coords.lng) !== null && _coords$lng !== void 0 ? _coords$lng : 108.0,
    hasCoords: !!coords,
    online: d.online,
    model: d.modelCode,
    host: d.host,
    httpPort: d.httpPort,
    speedLimitKmh: DEFAULT_SPEED_LIMIT,
    countByType: (_total$countByType = total === null || total === void 0 ? void 0 : total.countByType) !== null && _total$countByType !== void 0 ? _total$countByType : {},
    countToday: (_total$vehicleCount = total === null || total === void 0 ? void 0 : total.vehicleCount) !== null && _total$vehicleCount !== void 0 ? _total$vehicleCount : 0,
    speedingCount: (_total$speedingCount = total === null || total === void 0 ? void 0 : total.speedingCount) !== null && _total$speedingCount !== void 0 ? _total$speedingCount : 0,
    events: []
  };
}
function speedEventsFromItems(items) {
  var limitKmh = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : DEFAULT_SPEED_LIMIT;
  return toSpeedEvents(items, limitKmh);
}
function loadRealMapCameras() {
  return _loadRealMapCameras.apply(this, arguments);
}
function _loadRealMapCameras() {
  _loadRealMapCameras = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
    var _yield$Promise$all, _yield$Promise$all2, devices, index, totals, byDevice;
    return regenerator_default().wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.next = 1;
          return Promise.all([listAllCameraDevices(), loadGisCameraCoordIndex(), listCameraEventTotals(DEFAULT_SPEED_LIMIT).catch(function () {
            return [];
          })]);
        case 1:
          _yield$Promise$all = _context.sent;
          _yield$Promise$all2 = (0,slicedToArray/* default */.A)(_yield$Promise$all, 3);
          devices = _yield$Promise$all2[0];
          index = _yield$Promise$all2[1];
          totals = _yield$Promise$all2[2];
          byDevice = assignTotals(devices, totals);
          return _context.abrupt("return", devices.map(function (d) {
            return mapDevice(d, byDevice.get(d.id), index);
          }));
        case 2:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _loadRealMapCameras.apply(this, arguments);
}
;// ./src/pages/GisCameraMapPage/vinhAnprCameraSeed.ts

/** Wall/map camera model — data from `GET /cameras` + events, not VINH mock. */

var WALL_LAYOUT_OPTIONS = [{
  value: 'p22',
  label: 'Lưới 2×2'
}, {
  value: 'p32',
  label: 'Lưới 3×2'
}, {
  value: 'p1',
  label: '1 cam lớn'
}, {
  value: 'free',
  label: 'Thêm tự do'
}];
var MAP_SPLIT_OPTIONS = [{
  value: 'split50',
  label: 'Bản đồ 50/50'
}, {
  value: 'off',
  label: 'Ẩn bản đồ'
}];
var INSPECT_TABS = [{
  id: 'info',
  label: 'Thông tin camera'
}, {
  id: 'count',
  label: 'Đếm phương tiện'
}, {
  id: 'speed',
  label: 'Tốc độ'
}];
var LAYOUT_STORAGE_KEY = 'rmms:gis-camera-map:layout';
function slotCountOf(mode, slotLen) {
  if (mode === 'free') return Math.max(slotLen, 1);
  if (mode === 'p1') return 1;
  if (mode === 'p32') return 6;
  return 4;
}
function kpiOf(cameras) {
  var online = cameras.filter(function (c) {
    return c.online;
  }).length;
  return {
    online: online,
    total: cameras.length,
    vehicles: cameras.reduce(function (s, c) {
      return s + c.countToday;
    }, 0),
    speeding: cameras.reduce(function (s, c) {
      return s + c.speedingCount;
    }, 0),
    offline: cameras.length - online
  };
}
function defaultSlotsFor(cameras, mode) {
  var n = slotCountOf(mode, 0);
  var prefer = cameras.filter(function (c) {
    return c.online;
  });
  var rest = cameras.filter(function (c) {
    return !c.online;
  });
  var ordered = [].concat((0,toConsumableArray/* default */.A)(prefer), (0,toConsumableArray/* default */.A)(rest));
  var slots = ordered.slice(0, n).map(function (c) {
    return c.id;
  });
  while (slots.length < n) slots.push(null);
  return slots;
}
function loadLayout() {
  var fallback = {
    mode: 'p22',
    mapSplit: 'split50',
    mapWPct: 50,
    slots: [null, null, null, null]
  };
  try {
    var raw = JSON.parse(localStorage.getItem(LAYOUT_STORAGE_KEY) || '{}');
    var mode = WALL_LAYOUT_OPTIONS.some(function (o) {
      return o.value === raw.mode;
    }) ? raw.mode : fallback.mode;
    var mapSplit = MAP_SPLIT_OPTIONS.some(function (o) {
      return o.value === raw.mapSplit;
    }) ? raw.mapSplit : fallback.mapSplit;
    var mapWPct = typeof raw.mapWPct === 'number' ? raw.mapWPct : fallback.mapWPct;
    var slots = Array.isArray(raw.slots) ? raw.slots : fallback.slots;
    var n = slotCountOf(mode, slots.length);
    if (mode !== 'free') {
      while (slots.length < n) slots = [].concat((0,toConsumableArray/* default */.A)(slots), [null]);
      slots = slots.slice(0, n);
    } else if (!slots.length) {
      slots = [null, null];
    }
    return {
      mode: mode,
      mapSplit: mapSplit,
      mapWPct: mapWPct,
      slots: slots
    };
  } catch (_unused) {
    return fallback;
  }
}
function reconcileSlots(saved, cameras, mode) {
  var known = new Set(cameras.map(function (c) {
    return c.id;
  }));
  var kept = saved.map(function (id) {
    return id && known.has(id) ? id : null;
  });
  if (kept.some(Boolean)) return kept;
  return defaultSlotsFor(cameras, mode);
}
function saveLayout(layout) {
  localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(layout));
}
;// ./src/pages/GisCameraMapPage/GisCameraMapPage.tsx



function GisCameraMapPage_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function GisCameraMapPage_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? GisCameraMapPage_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : GisCameraMapPage_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;














function fmtNum(n) {
  return n.toLocaleString('vi-VN');
}
function boundsOf(cameras) {
  var pts = cameras.filter(function (c) {
    return c.hasCoords;
  });
  if (!pts.length) return null;
  var minLat = pts[0].lat;
  var maxLat = pts[0].lat;
  var minLng = pts[0].lng;
  var maxLng = pts[0].lng;
  pts.forEach(function (c) {
    minLat = Math.min(minLat, c.lat);
    maxLat = Math.max(maxLat, c.lat);
    minLng = Math.min(minLng, c.lng);
    maxLng = Math.max(maxLng, c.lng);
  });
  if (minLat === maxLat) {
    minLat -= 0.02;
    maxLat += 0.02;
  }
  if (minLng === maxLng) {
    minLng -= 0.02;
    maxLng += 0.02;
  }
  return [[minLat, minLng], [maxLat, maxLng]];
}
function popupFor(c) {
  return (0,shared_map/* buildMapPopupHtml */.Sr)({
    name: c.name,
    code: c.code,
    km: c.km,
    route: c.route,
    lat: c.lat,
    lng: c.lng,
    assetCode: 'CAM',
    extraRows: [{
      label: 'Tổng số phương tiện:',
      value: fmtNum(c.countToday)
    }, {
      label: 'Tổng số xe vượt tốc độ:',
      value: fmtNum(c.speedingCount)
    }],
    action: {
      label: 'Xem chi tiết',
      dataCamDetail: c.id
    }
  });
}
var GisCameraMapPage = function GisCameraMapPage() {
  var _cameras$find, _cameras$find2;
  useShellPageTitle('Bản đồ camera');
  var _useLeaflet = (0,useLeaflet/* useLeaflet */.j)(),
    ready = _useLeaflet.ready,
    leafletError = _useLeaflet.error;
  var mapRef = (0,external_react_.useRef)(null);
  var mapInstanceRef = (0,external_react_.useRef)(null);
  var clipLayerRef = (0,external_react_.useRef)(null);
  var pinLayerRef = (0,external_react_.useRef)(null);
  var markersRef = (0,external_react_.useRef)({});
  var myLocationHoldRef = (0,external_react_.useRef)({
    group: null
  });
  var dragRef = (0,external_react_.useRef)(null);
  var camerasRef = (0,external_react_.useRef)([]);
  var selectCamRef = (0,external_react_.useRef)(function () {
    return undefined;
  });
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
  var _useState7 = (0,external_react_.useState)('Đang tải camera ITS…'),
    _useState8 = (0,slicedToArray/* default */.A)(_useState7, 2),
    overlayStatus = _useState8[0],
    setOverlayStatus = _useState8[1];
  var _useState9 = (0,external_react_.useState)(true),
    _useState0 = (0,slicedToArray/* default */.A)(_useState9, 2),
    camerasLoading = _useState0[0],
    setCamerasLoading = _useState0[1];
  var _useState1 = (0,external_react_.useState)(false),
    _useState10 = (0,slicedToArray/* default */.A)(_useState1, 2),
    speedLoading = _useState10[0],
    setSpeedLoading = _useState10[1];
  var _useState11 = (0,external_react_.useState)([]),
    _useState12 = (0,slicedToArray/* default */.A)(_useState11, 2),
    cameras = _useState12[0],
    setCameras = _useState12[1];
  var _useState13 = (0,external_react_.useState)('p22'),
    _useState14 = (0,slicedToArray/* default */.A)(_useState13, 2),
    mode = _useState14[0],
    setMode = _useState14[1];
  var _useState15 = (0,external_react_.useState)('split50'),
    _useState16 = (0,slicedToArray/* default */.A)(_useState15, 2),
    mapSplit = _useState16[0],
    setMapSplit = _useState16[1];
  var _useState17 = (0,external_react_.useState)(50),
    _useState18 = (0,slicedToArray/* default */.A)(_useState17, 2),
    mapWPct = _useState18[0],
    setMapWPct = _useState18[1];
  var mapWPctRef = (0,external_react_.useRef)(50);
  var _useState19 = (0,external_react_.useState)([]),
    _useState20 = (0,slicedToArray/* default */.A)(_useState19, 2),
    slots = _useState20[0],
    setSlots = _useState20[1];
  var _useState21 = (0,external_react_.useState)(null),
    _useState22 = (0,slicedToArray/* default */.A)(_useState21, 2),
    selectedId = _useState22[0],
    setSelectedId = _useState22[1];
  var _useState23 = (0,external_react_.useState)('info'),
    _useState24 = (0,slicedToArray/* default */.A)(_useState23, 2),
    inspectTab = _useState24[0],
    setInspectTab = _useState24[1];
  var _useState25 = (0,external_react_.useState)(false),
    _useState26 = (0,slicedToArray/* default */.A)(_useState25, 2),
    inspectOpen = _useState26[0],
    setInspectOpen = _useState26[1];
  var _useState27 = (0,external_react_.useState)(null),
    _useState28 = (0,slicedToArray/* default */.A)(_useState27, 2),
    fsId = _useState28[0],
    setFsId = _useState28[1];
  var _useState29 = (0,external_react_.useState)(0),
    _useState30 = (0,slicedToArray/* default */.A)(_useState29, 2),
    mapEpoch = _useState30[0],
    setMapEpoch = _useState30[1];
  var _useState31 = (0,external_react_.useState)(false),
    _useState32 = (0,slicedToArray/* default */.A)(_useState31, 2),
    splitDrag = _useState32[0],
    setSplitDrag = _useState32[1];
  var fitKeyRef = (0,external_react_.useRef)('');
  var loadInflightRef = (0,external_react_.useRef)(false);
  var pinKey = cameras.map(function (c) {
    return "".concat(c.id, ":").concat(c.online, ":").concat(c.hasCoords, ":").concat(c.lat, ":").concat(c.lng);
  }).join('|');
  camerasRef.current = cameras;
  mapWPctRef.current = mapWPct;
  var kpi = (0,external_react_.useMemo)(function () {
    return kpiOf(cameras);
  }, [cameras]);
  var selected = (_cameras$find = cameras.find(function (c) {
    return c.id === selectedId;
  })) !== null && _cameras$find !== void 0 ? _cameras$find : null;
  var fsCam = (_cameras$find2 = cameras.find(function (c) {
    return c.id === fsId;
  })) !== null && _cameras$find2 !== void 0 ? _cameras$find2 : null;
  var used = (0,external_react_.useMemo)(function () {
    return new Set(slots.filter(Boolean));
  }, [slots]);
  var nSlots = slotCountOf(mode, slots.length);
  var persist = (0,external_react_.useCallback)(function (next) {
    var _next$mode, _next$mapSplit, _next$slots;
    var layout = {
      mode: (_next$mode = next.mode) !== null && _next$mode !== void 0 ? _next$mode : mode,
      mapSplit: (_next$mapSplit = next.mapSplit) !== null && _next$mapSplit !== void 0 ? _next$mapSplit : mapSplit,
      mapWPct: next.mapWPct !== undefined ? next.mapWPct : mapWPct,
      slots: (_next$slots = next.slots) !== null && _next$slots !== void 0 ? _next$slots : slots
    };
    saveLayout(layout);
  }, [mode, mapSplit, mapWPct, slots]);
  var selectCam = (0,external_react_.useCallback)(function (id) {
    var _leaflet$closePopup;
    var tab = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'info';
    setSelectedId(id);
    setInspectTab(tab);
    setInspectOpen(true);
    var leaflet = mapInstanceRef.current;
    leaflet === null || leaflet === void 0 || (_leaflet$closePopup = leaflet.closePopup) === null || _leaflet$closePopup === void 0 || _leaflet$closePopup.call(leaflet);
  }, []);
  selectCamRef.current = selectCam;
  var locateMe = (0,external_react_.useCallback)(function () {
    var map = mapInstanceRef.current;
    var Lf = window.L;
    if (!map || !Lf) return;
    setLocating(true);
    void (0,locateUserOnMap/* locateUserOnMap */.$1)(map, Lf, myLocationHoldRef.current).catch(function (err) {
      setOverlayStatus(err instanceof Error ? err.message : 'Không lấy được vị trí');
    }).finally(function () {
      return setLocating(false);
    });
  }, []);
  (0,external_react_.useEffect)(function () {
    var t = window.setTimeout(function () {
      return (0,gisMapPageFill/* ensureGisMapPageFill */.U)();
    }, 0);
    return function () {
      return window.clearTimeout(t);
    };
  }, []);
  (0,external_react_.useEffect)(function () {
    var cancelled = false;
    var saved = loadLayout();
    var applyRows = function applyRows(rows, keepSlots) {
      setCameras(function (prev) {
        return rows.map(function (row) {
          var old = prev.find(function (p) {
            return p.id === row.id;
          });
          return old && old.events.length > 0 ? GisCameraMapPage_objectSpread(GisCameraMapPage_objectSpread({}, row), {}, {
            events: old.events
          }) : row;
        });
      });
      if (keepSlots) {
        var nextSlots = reconcileSlots(saved.slots, rows, saved.mode);
        setSlots(nextSlots);
        saveLayout({
          mode: saved.mode,
          mapSplit: saved.mapSplit,
          mapWPct: saved.mapWPct,
          slots: nextSlots
        });
      }
      var pinned = rows.filter(function (c) {
        return c.hasCoords;
      }).length;
      var vehicles = rows.reduce(function (s, c) {
        return s + c.countToday;
      }, 0);
      setOverlayStatus(rows.length ? "".concat(rows.length, " camera ITS \xB7 ").concat(pinned, " pin \xB7 ").concat(vehicles, " xe h\xF4m nay \xB7 HLS \xB7 refresh 15s") : 'Chưa có camera ITS — thêm ở Kết nối camera');
      setCamerasLoading(false);
    };
    var run = function run(keepSlots) {
      if (loadInflightRef.current) return;
      loadInflightRef.current = true;
      void loadRealMapCameras().then(function (rows) {
        if (!cancelled) applyRows(rows, keepSlots);
      }).catch(function (err) {
        if (cancelled) return;
        setCamerasLoading(false);
        setOverlayStatus(err instanceof Error ? err.message : 'Không tải được camera ITS');
      }).finally(function () {
        loadInflightRef.current = false;
      });
    };
    var t = window.setTimeout(function () {
      setMode(saved.mode);
      setMapSplit(saved.mapSplit);
      setMapWPct(saved.mapWPct);
      run(true);
    }, 0);
    var intervalId = window.setInterval(function () {
      return run(false);
    }, 15000);
    return function () {
      cancelled = true;
      window.clearTimeout(t);
      window.clearInterval(intervalId);
    };
  }, []);
  (0,external_react_.useEffect)(function () {
    if (!inspectOpen || inspectTab !== 'speed' || !selectedId) return undefined;
    var cam = camerasRef.current.find(function (c) {
      return c.id === selectedId;
    });
    if (!(cam !== null && cam !== void 0 && cam.host)) return undefined;
    var cancelled = false;
    var t = window.setTimeout(function () {
      setSpeedLoading(true);
      void listCameraEventsPaged({
        host: cam.host,
        page: 1,
        pageSize: 100,
        minSpeedKmh: cam.speedLimitKmh || DEFAULT_SPEED_LIMIT
      }).then(function (paged) {
        if (cancelled) return;
        var events = speedEventsFromItems(paged.items, cam.speedLimitKmh || DEFAULT_SPEED_LIMIT);
        setCameras(function (prev) {
          return prev.map(function (c) {
            return c.id === selectedId ? GisCameraMapPage_objectSpread(GisCameraMapPage_objectSpread({}, c), {}, {
              events: events
            }) : c;
          });
        });
      }).catch(function () {
        return undefined;
      }).finally(function () {
        if (!cancelled) setSpeedLoading(false);
      });
    }, 0);
    return function () {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [inspectOpen, inspectTab, selectedId]);
  (0,external_react_.useEffect)(function () {
    var t = window.setTimeout(function () {
      var _map$invalidateSize;
      var host = document.querySelector('[data-gis-map-page]');
      if (host) window.dispatchEvent(new Event('resize'));
      var map = mapInstanceRef.current;
      if ((0,shared_map/* isVnClipMapAlive */.yc)(map)) (_map$invalidateSize = map.invalidateSize) === null || _map$invalidateSize === void 0 || _map$invalidateSize.call(map);
    }, 0);
    return function () {
      return window.clearTimeout(t);
    };
  }, [viewFull, mapSplit, mapWPct, mode]);
  (0,external_react_.useEffect)(function () {
    if (!ready || !mapRef.current) return undefined;
    var L = window.L;
    if (!(L !== null && L !== void 0 && L.map)) return undefined;
    var el = mapRef.current;
    var map = null;
    var onPopupAction = null;
    var timer = window.setTimeout(function () {
      var _map$setMinZoom, _map, _map$getContainer, _map2;
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove();
        } catch (_unused) {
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
      } catch (_unused2) {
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
      pinLayerRef.current = new L.FeatureGroup().addTo(map);
      mapInstanceRef.current = map;
      (_map$setMinZoom = (_map = map).setMinZoom) === null || _map$setMinZoom === void 0 || _map$setMinZoom.call(_map, shared_map/* VN_CLIP_MIN_ZOOM */.DA);
      onPopupAction = function onPopupAction(ev) {
        var _ev$target, _ev$target$closest, _selectCamRef$current;
        var hit = (_ev$target = ev.target) === null || _ev$target === void 0 || (_ev$target$closest = _ev$target.closest) === null || _ev$target$closest === void 0 ? void 0 : _ev$target$closest.call(_ev$target, '[data-cam-detail]');
        if (!hit) return;
        ev.preventDefault();
        ev.stopPropagation();
        var id = hit.getAttribute('data-cam-detail');
        if (id) (_selectCamRef$current = selectCamRef.current) === null || _selectCamRef$current === void 0 || _selectCamRef$current.call(selectCamRef, id, 'info');
      };
      var host = (_map$getContainer = (_map2 = map).getContainer) === null || _map$getContainer === void 0 ? void 0 : _map$getContainer.call(_map2);
      if (host && onPopupAction) host.addEventListener('click', onPopupAction, true);
      setMapEpoch(function (n) {
        return n + 1;
      });
    }, 0);
    return function () {
      window.clearTimeout(timer);
      try {
        var _map3, _map3$getContainer, _map4;
        var host = (_map3 = map) === null || _map3 === void 0 || (_map3$getContainer = _map3.getContainer) === null || _map3$getContainer === void 0 ? void 0 : _map3$getContainer.call(_map3);
        if (onPopupAction && host) {
          host.removeEventListener('click', onPopupAction, true);
        }
        (_map4 = map) === null || _map4 === void 0 || _map4.remove();
      } catch (_unused3) {
        /* gone */
      }
      mapInstanceRef.current = null;
      clipLayerRef.current = null;
      pinLayerRef.current = null;
      markersRef.current = {};
      myLocationHoldRef.current.group = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- init once when Leaflet ready
  }, [ready]);
  (0,external_react_.useEffect)(function () {
    var map = mapInstanceRef.current;
    var L = window.L;
    var layer = pinLayerRef.current;
    if (!map || !L || !layer) return undefined;
    var timer = window.setTimeout(function () {
      (0,shared_map/* ensureAssetIconStyles */.sW)();
      layer.clearLayers();
      markersRef.current = {};
      camerasRef.current.forEach(function (c) {
        if (!c.hasCoords) return;
        var icon = (0,shared_map/* createAssetLeafletIcon */.tu)(L, 'CAM', c.online ? 'ok' : 'broken');
        var marker = L.marker([c.lat, c.lng], icon ? {
          icon: icon,
          keyboard: false
        } : {
          keyboard: false
        });
        (0,shared_map/* bindAssetPopup */.yI)(marker, popupFor(c), L);
        layer.addLayer(marker);
        markersRef.current[c.id] = marker;
      });
      var fit = boundsOf(camerasRef.current);
      var fitKey = camerasRef.current.filter(function (c) {
        return c.hasCoords;
      }).map(function (c) {
        return c.id;
      }).join(',');
      if (fit && fitKey && fitKeyRef.current !== fitKey) {
        map.fitBounds(fit, {
          padding: [28, 28],
          maxZoom: 15
        });
        fitKeyRef.current = fitKey;
      }
    }, 0);
    return function () {
      return window.clearTimeout(timer);
    };
  }, [mapEpoch, pinKey]);
  (0,external_react_.useEffect)(function () {
    var L = window.L;
    if (!L) return;
    cameras.forEach(function (c) {
      var m = markersRef.current[c.id];
      if (m) (0,shared_map/* bindAssetPopup */.yI)(m, popupFor(c), L);
    });
  }, [cameras]);
  (0,external_react_.useEffect)(function () {
    var onKey = function onKey(e) {
      if (e.key !== 'Escape') return;
      setFsId(null);
      setInspectOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return function () {
      return window.removeEventListener('keydown', onKey);
    };
  }, []);
  var applySlots = (0,external_react_.useCallback)(function (nextSlots) {
    var nextMode = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : mode;
    var slotsNext = nextSlots;
    var n = slotCountOf(nextMode, slotsNext.length);
    if (nextMode !== 'free') {
      while (slotsNext.length < n) slotsNext = [].concat((0,toConsumableArray/* default */.A)(slotsNext), [null]);
      slotsNext = slotsNext.slice(0, n);
    } else if (!slotsNext.length) {
      slotsNext = [null, null];
    }
    setSlots(slotsNext);
    persist({
      slots: slotsNext,
      mode: nextMode
    });
  }, [mode, persist]);
  var onWallMode = function onWallMode(value) {
    var next = value;
    setMode(next);
    applySlots(slots, next);
    setOverlayStatus(next === 'free' ? 'Mode thêm tự do — kéo từ pool' : 'Mode lưới cố định');
  };
  var onMapSplit = function onMapSplit(value) {
    var next = value;
    setMapSplit(next);
    persist({
      mapSplit: next,
      mapWPct: next === 'off' ? mapWPct : mapWPct !== null && mapWPct !== void 0 ? mapWPct : 50
    });
    setOverlayStatus(next === 'off' ? 'Đã ẩn bản đồ' : 'Bản đồ 50/50');
  };
  var compactFree = function compactFree(list) {
    if (mode !== 'free') return list;
    var filled = list.filter(Boolean);
    var empties = list.filter(function (s) {
      return !s;
    });
    var next = [].concat((0,toConsumableArray/* default */.A)(filled), (0,toConsumableArray/* default */.A)(empties));
    while (next.length < 2) next.push(null);
    return next;
  };
  var dropOnSlot = function dropOnSlot(to) {
    var drag = dragRef.current;
    if (!drag) return;
    var from = slots.indexOf(drag.id);
    if (from === to) return;
    if (drag.fromPool && slots.includes(drag.id)) return;
    var next = (0,toConsumableArray/* default */.A)(slots);
    while (next.length <= to) next.push(null);
    var prev = next[to];
    next[to] = drag.id;
    if (from >= 0) next[from] = prev || null;
    applySlots(compactFree(next));
    setOverlayStatus(drag.fromPool ? 'Đã thêm từ pool' : 'Đã sắp xếp wall');
    dragRef.current = null;
  };
  var addFromPool = function addFromPool(id) {
    if (slots.includes(id)) return;
    var next = (0,toConsumableArray/* default */.A)(slots);
    var to = next.indexOf(null);
    if (to < 0) {
      if (mode !== 'free') {
        setOverlayStatus('Hết ô — đổi Thêm tự do hoặc lưới lớn hơn');
        return;
      }
      next.push(id);
    } else {
      next[to] = id;
    }
    applySlots(next);
    setOverlayStatus('Đã thêm từ pool');
  };
  var removeFromWall = function removeFromWall(id) {
    var from = slots.indexOf(id);
    if (from < 0) return;
    var next = (0,toConsumableArray/* default */.A)(slots);
    next[from] = null;
    applySlots(compactFree(next));
    setOverlayStatus('Đã gỡ khỏi wall');
  };
  var onSplitterDown = function onSplitterDown(e) {
    var _e$currentTarget$pare;
    if (mapSplit === 'off') return;
    e.preventDefault();
    setSplitDrag(true);
    var startX = e.clientX;
    var workspace = (_e$currentTarget$pare = e.currentTarget.parentElement) === null || _e$currentTarget$pare === void 0 ? void 0 : _e$currentTarget$pare.getBoundingClientRect();
    var startPct = mapWPct !== null && mapWPct !== void 0 ? mapWPct : 50;
    var onMove = function onMove(ev) {
      if (!workspace) return;
      var dx = ev.clientX - startX;
      var pct = Math.min(72, Math.max(28, startPct - dx / workspace.width * 100));
      mapWPctRef.current = pct;
      setMapWPct(pct);
    };
    var _onUp = function onUp() {
      var _mapWPctRef$current;
      setSplitDrag(false);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', _onUp);
      persist({
        mapWPct: (_mapWPctRef$current = mapWPctRef.current) !== null && _mapWPctRef$current !== void 0 ? _mapWPctRef$current : startPct
      });
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', _onUp);
  };
  var camById = function camById(id) {
    return cameras.find(function (c) {
      return c.id === id;
    });
  };
  var workspaceClass = "".concat(GisCameraMapPage_GisCameraMapPage_module.workspace, " ").concat(mapSplit === 'off' ? GisCameraMapPage_GisCameraMapPage_module.mapOff : '').trim();
  var workspaceStyle = viewFull ? {
    gridTemplateColumns: '1fr'
  } : mapSplit === 'split50' && mapWPct != null ? {
    gridTemplateColumns: "200px minmax(0,1fr) 6px minmax(180px, ".concat(mapWPct, "%)")
  } : undefined;
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: "".concat(GisDrawLivePage_module/* default */.A.page, " ").concat(viewFull ? GisDrawLivePage_module/* default */.A.full : GisDrawLivePage_module/* default */.A.dock),
    "data-testid": "rmms-gis-camera-map-page",
    "data-gis-map-page": true,
    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: "".concat(GisCameraMapPage_GisCameraMapPage_module.toolbar, " ").concat(GisDrawLivePage_module/* default */.A.dockOnly),
      children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: GisCameraMapPage_GisCameraMapPage_module.kpis,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: GisCameraMapPage_GisCameraMapPage_module.kpi,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: GisCameraMapPage_GisCameraMapPage_module.kpiLbl,
            children: "Camera online"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: GisCameraMapPage_GisCameraMapPage_module.kpiVal,
            children: camerasLoading ? /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: GisCameraMapPage_GisCameraMapPage_module.skelVal
            }) : "".concat(kpi.online, "/").concat(kpi.total)
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: GisCameraMapPage_GisCameraMapPage_module.kpi,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: GisCameraMapPage_GisCameraMapPage_module.kpiLbl,
            children: "T\u1ED5ng s\u1ED1 ph\u01B0\u01A1ng ti\u1EC7n"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: GisCameraMapPage_GisCameraMapPage_module.kpiVal,
            children: camerasLoading ? /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: GisCameraMapPage_GisCameraMapPage_module.skelVal
            }) : fmtNum(kpi.vehicles)
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: GisCameraMapPage_GisCameraMapPage_module.kpi,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: GisCameraMapPage_GisCameraMapPage_module.kpiLbl,
            children: "T\u1ED5ng s\u1ED1 xe v\u01B0\u1EE3t t\u1ED1c \u0111\u1ED9"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: GisCameraMapPage_GisCameraMapPage_module.kpiVal,
            children: camerasLoading ? /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: GisCameraMapPage_GisCameraMapPage_module.skelVal
            }) : fmtNum(kpi.speeding)
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: GisCameraMapPage_GisCameraMapPage_module.kpi,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: GisCameraMapPage_GisCameraMapPage_module.kpiLbl,
            children: "M\u1EA5t t\xEDn hi\u1EC7u"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: GisCameraMapPage_GisCameraMapPage_module.kpiVal,
            children: camerasLoading ? /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              className: GisCameraMapPage_GisCameraMapPage_module.skelVal
            }) : kpi.offline
          })]
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: GisCameraMapPage_GisCameraMapPage_module.selects,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
          label: "B\u1ED1 c\u1EE5c",
          options: WALL_LAYOUT_OPTIONS.map(function (o) {
            return {
              value: o.value,
              label: o.label
            };
          }),
          value: mode,
          onChange: function onChange(e) {
            return onWallMode(String(e.target.value));
          },
          size: "small",
          "data-testid": "rmms-gis-camera-layout"
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
          label: "B\u1EA3n \u0111\u1ED3",
          options: MAP_SPLIT_OPTIONS.map(function (o) {
            return {
              value: o.value,
              label: o.label
            };
          }),
          value: mapSplit,
          onChange: function onChange(e) {
            return onMapSplit(String(e.target.value));
          },
          size: "small",
          "data-testid": "rmms-gis-camera-map-split"
        })]
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: "".concat(GisCameraMapPage_GisCameraMapPage_module.status, " ").concat(GisDrawLivePage_module/* default */.A.dockOnly),
      children: [overlayStatus, " \xB7 k\xE9o pool v\xE0o wall \xB7 k\xE9o m\xE9p map \u0111\u1EC3 \u0111\u1ED5i 50/50"]
    }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: workspaceClass,
      style: workspaceStyle,
      "data-gis-map-app": true,
      children: [!viewFull && /*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
        className: GisCameraMapPage_GisCameraMapPage_module.panel,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("h2", {
          children: ["Pool camera ", /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
            className: GisCameraMapPage_GisCameraMapPage_module.meta,
            children: "k\xE9o v\xE0o wall"
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: GisCameraMapPage_GisCameraMapPage_module.pool,
          children: [camerasLoading && /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            "aria-busy": "true",
            "aria-label": "\u0110ang t\u1EA3i camera",
            children: Array.from({
              length: 4
            }, function (_, i) {
              return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                className: GisCameraMapPage_GisCameraMapPage_module.skelCard
              }, "pool-sk-".concat(i));
            })
          }), !camerasLoading && cameras.length === 0 && /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: GisCameraMapPage_GisCameraMapPage_module.meta,
            children: "Ch\u01B0a c\xF3 camera ITS \u2014 m\u1EDF K\u1EBFt n\u1ED1i camera \u0111\u1EC3 th\xEAm."
          }), cameras.map(function (c) {
            var inWall = used.has(c.id);
            return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "".concat(GisCameraMapPage_GisCameraMapPage_module.poolItem, " ").concat(inWall ? GisCameraMapPage_GisCameraMapPage_module.used : ''),
              draggable: !inWall,
              onDragStart: function onDragStart() {
                dragRef.current = {
                  id: c.id,
                  fromPool: true
                };
              },
              onDragEnd: function onDragEnd() {
                dragRef.current = null;
              },
              onClick: function onClick() {
                if (!inWall) addFromPool(c.id);
              },
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                className: GisCameraMapPage_GisCameraMapPage_module.poolId,
                children: c.code
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                className: GisCameraMapPage_GisCameraMapPage_module.meta,
                children: c.intersection
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: "".concat(GisCameraMapPage_GisCameraMapPage_module.st, " ").concat(c.online ? GisCameraMapPage_GisCameraMapPage_module.stOk : GisCameraMapPage_GisCameraMapPage_module.stOff),
                children: c.online ? 'Online' : 'Offline'
              })]
            }, c.id);
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: GisCameraMapPage_GisCameraMapPage_module.poolDrop,
            onDragOver: function onDragOver(e) {
              return e.preventDefault();
            },
            onDrop: function onDrop(e) {
              e.preventDefault();
              var drag = dragRef.current;
              if (!drag || drag.fromPool) return;
              removeFromWall(drag.id);
              dragRef.current = null;
            },
            children: "K\xE9o tile wall v\u1EC1 \u0111\xE2y \u0111\u1EC3 g\u1EE1"
          })]
        })]
      }), !viewFull && /*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
        className: GisCameraMapPage_GisCameraMapPage_module.panel,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("h2", {
          children: ["Wall nhi\u1EC1u camera ", /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
            className: GisCameraMapPage_GisCameraMapPage_module.meta,
            children: "k\xE9o-th\u1EA3 \xB7 persist"
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: "".concat(GisCameraMapPage_GisCameraMapPage_module.wall, " ").concat(GisCameraMapPage_GisCameraMapPage_module[mode === 'free' ? 'p22' : mode]),
          children: [camerasLoading && Array.from({
            length: 4
          }, function (_, i) {
            return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
              className: GisCameraMapPage_GisCameraMapPage_module.skelTile,
              "aria-hidden": true
            }, "wall-sk-".concat(i));
          }), !camerasLoading && Array.from({
            length: nSlots
          }, function (_, i) {
            var id = slots[i];
            var c = id ? camById(id) : null;
            if (!c) {
              return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                className: "".concat(GisCameraMapPage_GisCameraMapPage_module.tile, " ").concat(GisCameraMapPage_GisCameraMapPage_module.empty),
                onDragOver: function onDragOver(e) {
                  return e.preventDefault();
                },
                onDrop: function onDrop(e) {
                  e.preventDefault();
                  dropOnSlot(i);
                },
                children: "K\xE9o camera t\u1EEB pool v\xE0o \xF4"
              }, "empty-".concat(i));
            }
            return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "".concat(GisCameraMapPage_GisCameraMapPage_module.tile, " ").concat(c.online ? '' : GisCameraMapPage_GisCameraMapPage_module.off, " ").concat(selectedId === c.id ? GisCameraMapPage_GisCameraMapPage_module.sel : ''),
              draggable: true,
              onDragStart: function onDragStart() {
                dragRef.current = {
                  id: c.id,
                  fromPool: false
                };
              },
              onDragEnd: function onDragEnd() {
                dragRef.current = null;
              },
              onDragOver: function onDragOver(e) {
                return e.preventDefault();
              },
              onDrop: function onDrop(e) {
                e.preventDefault();
                dropOnSlot(i);
              },
              children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: GisCameraMapPage_GisCameraMapPage_module.hud,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  children: c.code
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  className: "".concat(GisCameraMapPage_GisCameraMapPage_module.st, " ").concat(c.online ? GisCameraMapPage_GisCameraMapPage_module.stOk : GisCameraMapPage_GisCameraMapPage_module.stOff),
                  children: c.online ? 'Online' : 'Offline'
                })]
              }), c.online ? /*#__PURE__*/(0,jsx_runtime.jsx)(GisCameraMapPage_CameraHlsTile, {
                cameraId: c.id,
                online: c.online
              }) : /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                className: GisCameraMapPage_GisCameraMapPage_module.live,
                children: /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                  className: GisCameraMapPage_GisCameraMapPage_module.videoFrame,
                  children: "M\u1EA5t t\xEDn hi\u1EC7u"
                })
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: GisCameraMapPage_GisCameraMapPage_module.tileMeta,
                children: [c.intersection, /*#__PURE__*/(0,jsx_runtime.jsx)("br", {}), fmtNum(c.countToday), " xe \xB7 ", c.speedingCount, " v\u01B0\u1EE3t t\u1ED1c"]
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: GisCameraMapPage_GisCameraMapPage_module.foot,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return selectCam(c.id, 'count');
                  },
                  children: "Chi ti\u1EBFt"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return setFsId(c.id);
                  },
                  children: "To\xE0n m\xE0n h\xECnh"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: function onClick() {
                    return removeFromWall(c.id);
                  },
                  children: "G\u1EE1"
                })]
              })]
            }, c.id);
          })]
        })]
      }), !viewFull && /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: "".concat(GisCameraMapPage_GisCameraMapPage_module.splitter, " ").concat(splitDrag ? GisCameraMapPage_GisCameraMapPage_module.on : ''),
        role: "separator",
        "aria-orientation": "vertical",
        title: "K\xE9o \u0111\u1EC3 \u0111\u1ED5i k\xEDch th\u01B0\u1EDBc b\u1EA3n \u0111\u1ED3",
        onMouseDown: onSplitterDown
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("main", {
        className: GisCameraMapPage_GisCameraMapPage_module.mapCol,
        "data-gis-map-main": true,
        children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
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
              "aria-label": "B\u1EA3n \u0111\u1ED3 camera"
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
        })
      })]
    }), inspectOpen && selected && /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: GisCameraMapPage_GisCameraMapPage_module.overlay,
        onClick: function onClick() {
          return setInspectOpen(false);
        },
        role: "presentation"
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("aside", {
        className: GisCameraMapPage_GisCameraMapPage_module.slide,
        "aria-label": "Chi ti\u1EBFt camera",
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: GisCameraMapPage_GisCameraMapPage_module.slideHead,
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("h3", {
            children: [selected.code, " \xB7 ", selected.intersection]
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
            type: "button",
            className: GisDrawLivePage_module/* default */.A.btn,
            onClick: function onClick() {
              return setFsId(selected.id);
            },
            children: "To\xE0n m\xE0n h\xECnh"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
            type: "button",
            className: GisDrawLivePage_module/* default */.A.btn,
            onClick: function onClick() {
              return setInspectOpen(false);
            },
            children: "\u0110\xF3ng"
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: GisCameraMapPage_GisCameraMapPage_module.tabs,
          role: "tablist",
          children: INSPECT_TABS.map(function (t) {
            return /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
              type: "button",
              role: "tab",
              "aria-selected": inspectTab === t.id,
              className: inspectTab === t.id ? GisCameraMapPage_GisCameraMapPage_module.tabOn : undefined,
              onClick: function onClick() {
                return setInspectTab(t.id);
              },
              children: t.label
            }, t.id);
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: GisCameraMapPage_GisCameraMapPage_module.slideBody,
          children: [inspectTab === 'info' && /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisCameraMapPage_GisCameraMapPage_module.row,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                children: "T\xEAn"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
                children: selected.name
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisCameraMapPage_GisCameraMapPage_module.row,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                children: "M\xE3 TS"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
                children: selected.code
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisCameraMapPage_GisCameraMapPage_module.row,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                children: "Model"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
                children: selected.model
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisCameraMapPage_GisCameraMapPage_module.row,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                children: "Tuy\u1EBFn"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
                children: selected.route
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisCameraMapPage_GisCameraMapPage_module.row,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                children: "KM"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
                children: selected.km
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisCameraMapPage_GisCameraMapPage_module.row,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                children: "GPS"
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("strong", {
                children: [selected.lat.toFixed(5), ", ", selected.lng.toFixed(5)]
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisCameraMapPage_GisCameraMapPage_module.row,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                children: "IP / HTTP"
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("strong", {
                children: [selected.host, ":", selected.httpPort]
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisCameraMapPage_GisCameraMapPage_module.row,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                children: "Tr\u1EA1ng th\xE1i"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
                children: selected.online ? 'Online' : 'Offline'
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisCameraMapPage_GisCameraMapPage_module.row,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                children: "Gi\u1EDBi h\u1EA1n t\u1ED1c \u0111\u1ED9"
              }), /*#__PURE__*/(0,jsx_runtime.jsxs)("strong", {
                children: [selected.speedLimitKmh, " km/h"]
              })]
            })]
          }), inspectTab === 'count' && /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: GisCameraMapPage_GisCameraMapPage_module.row,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                children: "T\u1ED5ng s\u1ED1 ph\u01B0\u01A1ng ti\u1EC7n (live)"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
                children: fmtNum(selected.countToday)
              })]
            }), Object.entries(selected.countByType).length === 0 ? /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
              className: GisCameraMapPage_GisCameraMapPage_module.meta,
              children: "Ch\u01B0a c\xF3 event h\xF4m nay"
            }) : Object.entries(selected.countByType).map(function (_ref) {
              var _ref2 = (0,slicedToArray/* default */.A)(_ref, 2),
                k = _ref2[0],
                n = _ref2[1];
              return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: GisCameraMapPage_GisCameraMapPage_module.row,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                  children: k
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
                  children: fmtNum(n)
                })]
              }, k);
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
              className: GisCameraMapPage_GisCameraMapPage_module.meta,
              children: "S\u1ED1 li\u1EC7u t\u1EEB event ISAPI h\xF4m nay (HLS kh\xF4ng \u0111\u1ECDc bi\u1EC3n t\u1EEB lu\u1ED3ng)"
            })]
          }), inspectTab === 'speed' && /*#__PURE__*/(0,jsx_runtime.jsxs)("table", {
            className: GisCameraMapPage_GisCameraMapPage_module.table,
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("thead", {
              children: /*#__PURE__*/(0,jsx_runtime.jsxs)("tr", {
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                  children: "Gi\u1EDD"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                  children: "BKS"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                  children: "Lo\u1EA1i"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                  children: "T\u1ED1c \u0111\u1ED9"
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("th", {
                  children: "GT"
                })]
              })
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("tbody", {
              children: speedLoading ? /*#__PURE__*/(0,jsx_runtime.jsx)("tr", {
                children: /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                  colSpan: 5,
                  children: /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                    className: GisCameraMapPage_GisCameraMapPage_module.skelRow,
                    "aria-busy": "true",
                    "aria-label": "\u0110ang t\u1EA3i s\u1EF1 ki\u1EC7n v\u01B0\u1EE3t t\u1ED1c"
                  })
                })
              }) : selected.events.length === 0 ? /*#__PURE__*/(0,jsx_runtime.jsx)("tr", {
                children: /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                  colSpan: 5,
                  className: GisCameraMapPage_GisCameraMapPage_module.meta,
                  children: "Ch\u01B0a c\xF3 xe v\u01B0\u1EE3t t\u1ED1c \u0111\u1ED9"
                })
              }) : selected.events.map(function (ev) {
                return /*#__PURE__*/(0,jsx_runtime.jsxs)("tr", {
                  children: [/*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                    children: ev.at
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                    children: ev.plate
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                    children: ev.vehicleType
                  }), /*#__PURE__*/(0,jsx_runtime.jsxs)("td", {
                    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
                      children: ev.speedKmh
                    }), " km/h"]
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("td", {
                    children: ev.limitKmh
                  })]
                }, ev.id);
              })
            })]
          })]
        })]
      })]
    }), fsCam && /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: GisCameraMapPage_GisCameraMapPage_module.fs,
      role: "dialog",
      "aria-label": "To\xE0n m\xE0n h\xECnh camera",
      children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: GisCameraMapPage_GisCameraMapPage_module.fsBar,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("strong", {
          children: [fsCam.code, " \xB7 ", fsCam.intersection]
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
          type: "button",
          className: GisDrawLivePage_module/* default */.A.btn,
          onClick: function onClick() {
            return setFsId(null);
          },
          children: "\u0110\xF3ng"
        })]
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: GisCameraMapPage_GisCameraMapPage_module.fsLive,
        children: fsCam.online ? /*#__PURE__*/(0,jsx_runtime.jsx)(GisCameraMapPage_CameraHlsTile, {
          cameraId: fsCam.id,
          online: fsCam.online
        }) : /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: GisCameraMapPage_GisCameraMapPage_module.live,
          children: /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: GisCameraMapPage_GisCameraMapPage_module.videoFrame,
            children: "M\u1EA5t t\xEDn hi\u1EC7u"
          })
        })
      })]
    })]
  });
};
/* harmony default export */ const GisCameraMapPage_GisCameraMapPage = (GisCameraMapPage);
;// ./src/pages/GisCameraMapPage/index.ts


/***/ },

/***/ 9138
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.toolbar___dfuwW {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: flex-end;
  padding: 8px 12px;
  background: #fff;
  border-bottom: 1px solid #e2e8f0;
  flex-shrink: 0;
}

.kpis___nlGco {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  flex: 1;
  min-width: 0;
}

.kpi___V7pun {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 6px 10px;
  min-width: 108px;
}

.kpiLbl___ab8O4 {
  font-size: 0.62rem;
  color: #64748b;
  font-weight: 600;
}

.kpiVal___ymJSE {
  font-size: 1.05rem;
  font-weight: 800;
  color: #0f766e;
}

.skelVal___kFoNs,
.skelCard___LxxM_,
.skelTile___BOFSH,
.skelRow___Fp74W {
  background: #e2e8f0;
  animation: camSkel___Qz1Ik 1.2s ease-in-out infinite;
}

.skelVal___kFoNs {
  display: block;
  height: 18px;
  width: 72px;
  margin-top: 4px;
  border-radius: 4px;
}

.skelCard___LxxM_ {
  height: 64px;
  border-radius: 8px;
  margin-bottom: 8px;
}

.skelTile___BOFSH {
  border-radius: 10px;
  min-height: 140px;
}

.skelRow___Fp74W {
  display: block;
  height: 14px;
  border-radius: 4px;
}

@keyframes camSkel___Qz1Ik {
  50% {
    opacity: 0.42;
  }
}

.selects___wmQF4 {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  min-width: 280px;
}

.selects___wmQF4 .lin-select,
.selects___wmQF4 .MuiFormControl-root {
  min-width: 160px;
}

.workspace___dsO9x {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr) 6px minmax(0, 1fr);
  flex: 1 1 auto;
  min-height: 0;
  height: 100%;
}

.workspace___dsO9x.mapOff___u4To8 {
  grid-template-columns: 200px minmax(0, 1fr);
}

.workspace___dsO9x.mapOff___u4To8 .mapCol___DPLMk,
.workspace___dsO9x.mapOff___u4To8 .splitter___EVa8m {
  display: none;
}

.panel___lFJPZ {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-right: 1px solid #e2e8f0;
  overflow: hidden;
}

.panel___lFJPZ h2 {
  margin: 0;
  padding: 8px 10px;
  font-size: 0.78rem;
  font-weight: 800;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  gap: 8px;
}

.meta___QRdpJ {
  font-weight: 600;
  color: #64748b;
  font-size: 0.68rem;
}

.pool___Ro4dI {
  flex: 1;
  overflow: auto;
  padding: 8px;
}

.poolItem___hHnL6 {
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 8px;
  margin-bottom: 8px;
  cursor: grab;
  background: #fff;
}

.poolItem___hHnL6.used___ubgJ6 {
  opacity: 0.45;
  cursor: default;
}

.poolId___RWpWo {
  font-weight: 800;
  font-size: 0.78rem;
}

.poolDrop___xLvzF {
  border: 1px dashed #94a3b8;
  border-radius: 8px;
  padding: 12px 8px;
  text-align: center;
  font-size: 0.72rem;
  color: #64748b;
  background: #f8fafc;
}

.st___OaqpT {
  display: inline-block;
  margin-top: 4px;
  font-size: 0.62rem;
  font-weight: 800;
  padding: 1px 6px;
  border-radius: 999px;
}

.stOk___JUQyk {
  background: #dcfce7;
  color: #166534;
}

.stOff___uurM3 {
  background: #fee2e2;
  color: #991b1b;
}

.wall___BK9fz {
  flex: 1;
  min-height: 0;
  display: grid;
  gap: 8px;
  padding: 8px;
  overflow: auto;
}

.wall___BK9fz.p22___SYT8T {
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
}

.wall___BK9fz.p32___tJ5Tr {
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: 1fr 1fr;
}

.wall___BK9fz.p1___QtKdt {
  grid-template-columns: 1fr;
  grid-template-rows: 1fr;
}

.tile___UN2OG {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  background: #0f172a;
  color: #e2e8f0;
  display: flex;
  flex-direction: column;
  min-height: 120px;
  overflow: hidden;
  cursor: grab;
}

.tile___UN2OG.empty___WyHyT {
  background: #f8fafc;
  color: #64748b;
  align-items: center;
  justify-content: center;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: default;
  border-style: dashed;
}

.tile___UN2OG.off___mPYcV {
  background: #1e293b;
}

.tile___UN2OG.sel___Iqi8B {
  outline: 2px solid #2dd4bf;
}

.hud___EYkRz {
  display: flex;
  justify-content: space-between;
  padding: 6px 8px;
  font-size: 0.72rem;
  font-weight: 800;
  background: rgba(15, 23, 42, 0.55);
}

.live___syjEb,
.liveVideo___ecAu4 {
  flex: 1 1 auto;
  min-height: 88px;
  min-width: 0;
  container-type: size;
  display: grid;
  place-items: center;
  position: relative;
  background: #020617;
  overflow: hidden;
  color: #94a3b8;
  font-size: 0.78rem;
  line-height: 1.35;
  font-weight: 600;
}

.videoFrame___Ttwog {
  position: relative;
  width: min(100cqw, calc(100cqh * 16 / 9));
  height: min(100cqh, calc(100cqw * 9 / 16));
  aspect-ratio: 16 / 9;
  background: #020617;
  overflow: hidden;
  display: grid;
  place-items: center;
}

@supports not (container-type: size) {
  .videoFrame___Ttwog {
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
  }
}

.videoEl___VRRpL {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  background: #020617;
}

.liveBadge___o3ed4 {
  position: absolute;
  left: 8px;
  top: 8px;
  font-size: 0.62rem;
  font-weight: 800;
  color: #bbf7d0;
  text-shadow: 0 1px 2px #020617;
}

.tileMeta___jrFQV {
  padding: 4px 8px 6px;
  font-size: 0.68rem;
  color: #94a3b8;
  line-height: 1.35;
}

.foot___g8P2J {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
  padding: 6px;
  background: #fff;
}

.foot___g8P2J button {
  flex: 1;
  min-width: 72px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: #fff;
  font-size: 0.68rem;
  font-weight: 700;
  padding: 5px 6px;
  cursor: pointer;
}

.splitter___EVa8m {
  background: #e2e8f0;
  cursor: col-resize;
  width: 6px;
}

.splitter___EVa8m:hover,
.splitter___EVa8m.on___ByqB1 {
  background: #99f6e4;
}

.mapCol___DPLMk {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: #fff;
}

.hint___J6LIS {
  font-size: 0.7rem;
  color: #64748b;
  padding: 0 4px 4px;
}

.overlay___IgtTd {
  position: fixed;
  top: var(--topbar-slide-height, var(--topbar-height, 48px));
  right: 0;
  bottom: 0;
  left: 0;
  background: rgba(15, 23, 42, 0.45);
  z-index: 1050;
}

.slide___t2OK6 {
  position: fixed;
  top: var(--topbar-slide-height, var(--topbar-height, 48px));
  right: 0;
  bottom: 0;
  width: min(420px, 100vw);
  height: auto;
  background: #fff;
  z-index: 1051;
  display: flex;
  flex-direction: column;
  box-shadow: -8px 0 24px rgba(15, 23, 42, 0.18);
}

.slideHead___zZ9dp {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 10px 12px;
  border-bottom: 1px solid #e2e8f0;
}

.slideHead___zZ9dp h3 {
  margin: 0;
  flex: 1;
  font-size: 0.9rem;
}

.tabs___2vRlb {
  display: flex;
  border-bottom: 1px solid #e2e8f0;
}

.tabs___2vRlb button {
  flex: 1;
  border: none;
  background: transparent;
  padding: 10px 6px;
  font-size: 0.72rem;
  font-weight: 700;
  color: #64748b;
  cursor: pointer;
  border-bottom: 2px solid transparent;
}

.tabOn___EjhYF {
  color: #0f766e !important;
  border-bottom-color: #0f766e !important;
  background: #f8fafc !important;
}

.slideBody___A5_4i {
  flex: 1;
  overflow: auto;
  padding: 12px;
  font-size: 0.82rem;
}

.row___pTgyO {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 0;
  border-bottom: 1px solid #f1f5f9;
}

.row___pTgyO span:first-child {
  color: #64748b;
}

.table___8nfuo {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.75rem;
}

.table___8nfuo th,
.table___8nfuo td {
  border-bottom: 1px solid #e2e8f0;
  text-align: left;
  padding: 6px 4px;
}

.fs___QONxL {
  position: fixed;
  top: var(--topbar-slide-height, var(--topbar-height, 48px));
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1060;
  background: #0f172a;
  color: #e2e8f0;
  display: flex;
  flex-direction: column;
}

.fsBar___yYOlC {
  display: flex;
  justify-content: space-between;
  padding: 10px 12px;
  background: #020617;
}

.fsLive___ba6nZ {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: stretch;
  font-size: 1.1rem;
  font-weight: 800;
  background: #020617;
}

.fsLive___ba6nZ .liveVideo___ecAu4,
.fsLive___ba6nZ .live___syjEb {
  flex: 1;
  width: 100%;
  min-height: 0;
}

.status___BgKnd {
  font-size: 0.7rem;
  color: #64748b;
  padding: 4px 12px;
  background: #fff;
  border-bottom: 1px solid #e2e8f0;
}

@media (max-width: 960px) {
  .workspace___dsO9x,
  .workspace___dsO9x.mapOff___u4To8 {
    grid-template-columns: 1fr;
    grid-template-rows: minmax(120px, 28%) minmax(160px, 36%) minmax(0, 1fr);
  }

  .workspace___dsO9x.mapOff___u4To8 {
    grid-template-rows: minmax(120px, 32%) minmax(0, 1fr);
  }

  .splitter___EVa8m {
    display: none;
  }

  .mapCol___DPLMk {
    min-height: 220px;
  }
}
`, "",{"version":3,"sources":["webpack://./src/pages/GisCameraMapPage/GisCameraMapPage.module.css"],"names":[],"mappings":"AAAA;EACE,aAAa;EACb,eAAe;EACf,SAAS;EACT,qBAAqB;EACrB,iBAAiB;EACjB,gBAAgB;EAChB,gCAAgC;EAChC,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,eAAe;EACf,OAAO;EACP,YAAY;AACd;;AAEA;EACE,mBAAmB;EACnB,yBAAyB;EACzB,kBAAkB;EAClB,iBAAiB;EACjB,gBAAgB;AAClB;;AAEA;EACE,kBAAkB;EAClB,cAAc;EACd,gBAAgB;AAClB;;AAEA;EACE,kBAAkB;EAClB,gBAAgB;EAChB,cAAc;AAChB;;AAEA;;;;EAIE,mBAAmB;EACnB,oDAA4C;AAC9C;;AAEA;EACE,cAAc;EACd,YAAY;EACZ,WAAW;EACX,eAAe;EACf,kBAAkB;AACpB;;AAEA;EACE,YAAY;EACZ,kBAAkB;EAClB,kBAAkB;AACpB;;AAEA;EACE,mBAAmB;EACnB,iBAAiB;AACnB;;AAEA;EACE,cAAc;EACd,YAAY;EACZ,kBAAkB;AACpB;;AAEA;EACE;IACE,aAAa;EACf;AACF;;AAEA;EACE,aAAa;EACb,SAAS;EACT,eAAe;EACf,gBAAgB;AAClB;;AAEA;;EAEE,gBAAgB;AAClB;;AAEA;EACE,aAAa;EACb,8DAA8D;EAC9D,cAAc;EACd,aAAa;EACb,YAAY;AACd;;AAEA;EACE,2CAA2C;AAC7C;;AAEA;;EAEE,aAAa;AACf;;AAEA;EACE,YAAY;EACZ,aAAa;EACb,aAAa;EACb,sBAAsB;EACtB,gBAAgB;EAChB,+BAA+B;EAC/B,gBAAgB;AAClB;;AAEA;EACE,SAAS;EACT,iBAAiB;EACjB,kBAAkB;EAClB,gBAAgB;EAChB,gCAAgC;EAChC,aAAa;EACb,8BAA8B;EAC9B,QAAQ;AACV;;AAEA;EACE,gBAAgB;EAChB,cAAc;EACd,kBAAkB;AACpB;;AAEA;EACE,OAAO;EACP,cAAc;EACd,YAAY;AACd;;AAEA;EACE,yBAAyB;EACzB,kBAAkB;EAClB,YAAY;EACZ,kBAAkB;EAClB,YAAY;EACZ,gBAAgB;AAClB;;AAEA;EACE,aAAa;EACb,eAAe;AACjB;;AAEA;EACE,gBAAgB;EAChB,kBAAkB;AACpB;;AAEA;EACE,0BAA0B;EAC1B,kBAAkB;EAClB,iBAAiB;EACjB,kBAAkB;EAClB,kBAAkB;EAClB,cAAc;EACd,mBAAmB;AACrB;;AAEA;EACE,qBAAqB;EACrB,eAAe;EACf,kBAAkB;EAClB,gBAAgB;EAChB,gBAAgB;EAChB,oBAAoB;AACtB;;AAEA;EACE,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,mBAAmB;EACnB,cAAc;AAChB;;AAEA;EACE,OAAO;EACP,aAAa;EACb,aAAa;EACb,QAAQ;EACR,YAAY;EACZ,cAAc;AAChB;;AAEA;EACE,8BAA8B;EAC9B,2BAA2B;AAC7B;;AAEA;EACE,kCAAkC;EAClC,2BAA2B;AAC7B;;AAEA;EACE,0BAA0B;EAC1B,uBAAuB;AACzB;;AAEA;EACE,yBAAyB;EACzB,mBAAmB;EACnB,mBAAmB;EACnB,cAAc;EACd,aAAa;EACb,sBAAsB;EACtB,iBAAiB;EACjB,gBAAgB;EAChB,YAAY;AACd;;AAEA;EACE,mBAAmB;EACnB,cAAc;EACd,mBAAmB;EACnB,uBAAuB;EACvB,kBAAkB;EAClB,gBAAgB;EAChB,eAAe;EACf,oBAAoB;AACtB;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,0BAA0B;AAC5B;;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,gBAAgB;EAChB,kBAAkB;EAClB,gBAAgB;EAChB,kCAAkC;AACpC;;AAEA;;EAEE,cAAc;EACd,gBAAgB;EAChB,YAAY;EACZ,oBAAoB;EACpB,aAAa;EACb,mBAAmB;EACnB,kBAAkB;EAClB,mBAAmB;EACnB,gBAAgB;EAChB,cAAc;EACd,kBAAkB;EAClB,iBAAiB;EACjB,gBAAgB;AAClB;;AAEA;EACE,kBAAkB;EAClB,yCAAyC;EACzC,0CAA0C;EAC1C,oBAAoB;EACpB,mBAAmB;EACnB,gBAAgB;EAChB,aAAa;EACb,mBAAmB;AACrB;;AAEA;EACE;IACE,WAAW;IACX,YAAY;IACZ,oBAAoB;EACtB;AACF;;AAEA;EACE,WAAW;EACX,YAAY;EACZ,mBAAmB;EACnB,cAAc;EACd,mBAAmB;AACrB;;AAEA;EACE,kBAAkB;EAClB,SAAS;EACT,QAAQ;EACR,kBAAkB;EAClB,gBAAgB;EAChB,cAAc;EACd,8BAA8B;AAChC;;AAEA;EACE,oBAAoB;EACpB,kBAAkB;EAClB,cAAc;EACd,iBAAiB;AACnB;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,eAAe;EACf,YAAY;EACZ,gBAAgB;AAClB;;AAEA;EACE,OAAO;EACP,eAAe;EACf,yBAAyB;EACzB,kBAAkB;EAClB,gBAAgB;EAChB,kBAAkB;EAClB,gBAAgB;EAChB,gBAAgB;EAChB,eAAe;AACjB;;AAEA;EACE,mBAAmB;EACnB,kBAAkB;EAClB,UAAU;AACZ;;AAEA;;EAEE,mBAAmB;AACrB;;AAEA;EACE,YAAY;EACZ,aAAa;EACb,aAAa;EACb,sBAAsB;EACtB,gBAAgB;AAClB;;AAEA;EACE,iBAAiB;EACjB,cAAc;EACd,kBAAkB;AACpB;;AAEA;EACE,eAAe;EACf,2DAA2D;EAC3D,QAAQ;EACR,SAAS;EACT,OAAO;EACP,kCAAkC;EAClC,aAAa;AACf;;AAEA;EACE,eAAe;EACf,2DAA2D;EAC3D,QAAQ;EACR,SAAS;EACT,wBAAwB;EACxB,YAAY;EACZ,gBAAgB;EAChB,aAAa;EACb,aAAa;EACb,sBAAsB;EACtB,8CAA8C;AAChD;;AAEA;EACE,aAAa;EACb,QAAQ;EACR,mBAAmB;EACnB,kBAAkB;EAClB,gCAAgC;AAClC;;AAEA;EACE,SAAS;EACT,OAAO;EACP,iBAAiB;AACnB;;AAEA;EACE,aAAa;EACb,gCAAgC;AAClC;;AAEA;EACE,OAAO;EACP,YAAY;EACZ,uBAAuB;EACvB,iBAAiB;EACjB,kBAAkB;EAClB,gBAAgB;EAChB,cAAc;EACd,eAAe;EACf,oCAAoC;AACtC;;AAEA;EACE,yBAAyB;EACzB,uCAAuC;EACvC,8BAA8B;AAChC;;AAEA;EACE,OAAO;EACP,cAAc;EACd,aAAa;EACb,kBAAkB;AACpB;;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,QAAQ;EACR,cAAc;EACd,gCAAgC;AAClC;;AAEA;EACE,cAAc;AAChB;;AAEA;EACE,WAAW;EACX,yBAAyB;EACzB,kBAAkB;AACpB;;AAEA;;EAEE,gCAAgC;EAChC,gBAAgB;EAChB,gBAAgB;AAClB;;AAEA;EACE,eAAe;EACf,2DAA2D;EAC3D,QAAQ;EACR,SAAS;EACT,OAAO;EACP,aAAa;EACb,mBAAmB;EACnB,cAAc;EACd,aAAa;EACb,sBAAsB;AACxB;;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,kBAAkB;EAClB,mBAAmB;AACrB;;AAEA;EACE,OAAO;EACP,aAAa;EACb,aAAa;EACb,oBAAoB;EACpB,iBAAiB;EACjB,gBAAgB;EAChB,mBAAmB;AACrB;;AAEA;;EAEE,OAAO;EACP,WAAW;EACX,aAAa;AACf;;AAEA;EACE,iBAAiB;EACjB,cAAc;EACd,iBAAiB;EACjB,gBAAgB;EAChB,gCAAgC;AAClC;;AAEA;EACE;;IAEE,0BAA0B;IAC1B,wEAAwE;EAC1E;;EAEA;IACE,qDAAqD;EACvD;;EAEA;IACE,aAAa;EACf;;EAEA;IACE,iBAAiB;EACnB;AACF","sourcesContent":[".toolbar {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  align-items: flex-end;\n  padding: 8px 12px;\n  background: #fff;\n  border-bottom: 1px solid #e2e8f0;\n  flex-shrink: 0;\n}\n\n.kpis {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  flex: 1;\n  min-width: 0;\n}\n\n.kpi {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 6px 10px;\n  min-width: 108px;\n}\n\n.kpiLbl {\n  font-size: 0.62rem;\n  color: #64748b;\n  font-weight: 600;\n}\n\n.kpiVal {\n  font-size: 1.05rem;\n  font-weight: 800;\n  color: #0f766e;\n}\n\n.skelVal,\n.skelCard,\n.skelTile,\n.skelRow {\n  background: #e2e8f0;\n  animation: camSkel 1.2s ease-in-out infinite;\n}\n\n.skelVal {\n  display: block;\n  height: 18px;\n  width: 72px;\n  margin-top: 4px;\n  border-radius: 4px;\n}\n\n.skelCard {\n  height: 64px;\n  border-radius: 8px;\n  margin-bottom: 8px;\n}\n\n.skelTile {\n  border-radius: 10px;\n  min-height: 140px;\n}\n\n.skelRow {\n  display: block;\n  height: 14px;\n  border-radius: 4px;\n}\n\n@keyframes camSkel {\n  50% {\n    opacity: 0.42;\n  }\n}\n\n.selects {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  min-width: 280px;\n}\n\n.selects :global(.lin-select),\n.selects :global(.MuiFormControl-root) {\n  min-width: 160px;\n}\n\n.workspace {\n  display: grid;\n  grid-template-columns: 200px minmax(0, 1fr) 6px minmax(0, 1fr);\n  flex: 1 1 auto;\n  min-height: 0;\n  height: 100%;\n}\n\n.workspace.mapOff {\n  grid-template-columns: 200px minmax(0, 1fr);\n}\n\n.workspace.mapOff .mapCol,\n.workspace.mapOff .splitter {\n  display: none;\n}\n\n.panel {\n  min-width: 0;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  background: #fff;\n  border-right: 1px solid #e2e8f0;\n  overflow: hidden;\n}\n\n.panel h2 {\n  margin: 0;\n  padding: 8px 10px;\n  font-size: 0.78rem;\n  font-weight: 800;\n  border-bottom: 1px solid #e2e8f0;\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.meta {\n  font-weight: 600;\n  color: #64748b;\n  font-size: 0.68rem;\n}\n\n.pool {\n  flex: 1;\n  overflow: auto;\n  padding: 8px;\n}\n\n.poolItem {\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 8px;\n  margin-bottom: 8px;\n  cursor: grab;\n  background: #fff;\n}\n\n.poolItem.used {\n  opacity: 0.45;\n  cursor: default;\n}\n\n.poolId {\n  font-weight: 800;\n  font-size: 0.78rem;\n}\n\n.poolDrop {\n  border: 1px dashed #94a3b8;\n  border-radius: 8px;\n  padding: 12px 8px;\n  text-align: center;\n  font-size: 0.72rem;\n  color: #64748b;\n  background: #f8fafc;\n}\n\n.st {\n  display: inline-block;\n  margin-top: 4px;\n  font-size: 0.62rem;\n  font-weight: 800;\n  padding: 1px 6px;\n  border-radius: 999px;\n}\n\n.stOk {\n  background: #dcfce7;\n  color: #166534;\n}\n\n.stOff {\n  background: #fee2e2;\n  color: #991b1b;\n}\n\n.wall {\n  flex: 1;\n  min-height: 0;\n  display: grid;\n  gap: 8px;\n  padding: 8px;\n  overflow: auto;\n}\n\n.wall.p22 {\n  grid-template-columns: 1fr 1fr;\n  grid-template-rows: 1fr 1fr;\n}\n\n.wall.p32 {\n  grid-template-columns: 1fr 1fr 1fr;\n  grid-template-rows: 1fr 1fr;\n}\n\n.wall.p1 {\n  grid-template-columns: 1fr;\n  grid-template-rows: 1fr;\n}\n\n.tile {\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  background: #0f172a;\n  color: #e2e8f0;\n  display: flex;\n  flex-direction: column;\n  min-height: 120px;\n  overflow: hidden;\n  cursor: grab;\n}\n\n.tile.empty {\n  background: #f8fafc;\n  color: #64748b;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: default;\n  border-style: dashed;\n}\n\n.tile.off {\n  background: #1e293b;\n}\n\n.tile.sel {\n  outline: 2px solid #2dd4bf;\n}\n\n.hud {\n  display: flex;\n  justify-content: space-between;\n  padding: 6px 8px;\n  font-size: 0.72rem;\n  font-weight: 800;\n  background: rgba(15, 23, 42, 0.55);\n}\n\n.live,\n.liveVideo {\n  flex: 1 1 auto;\n  min-height: 88px;\n  min-width: 0;\n  container-type: size;\n  display: grid;\n  place-items: center;\n  position: relative;\n  background: #020617;\n  overflow: hidden;\n  color: #94a3b8;\n  font-size: 0.78rem;\n  line-height: 1.35;\n  font-weight: 600;\n}\n\n.videoFrame {\n  position: relative;\n  width: min(100cqw, calc(100cqh * 16 / 9));\n  height: min(100cqh, calc(100cqw * 9 / 16));\n  aspect-ratio: 16 / 9;\n  background: #020617;\n  overflow: hidden;\n  display: grid;\n  place-items: center;\n}\n\n@supports not (container-type: size) {\n  .videoFrame {\n    width: 100%;\n    height: auto;\n    aspect-ratio: 16 / 9;\n  }\n}\n\n.videoEl {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  display: block;\n  background: #020617;\n}\n\n.liveBadge {\n  position: absolute;\n  left: 8px;\n  top: 8px;\n  font-size: 0.62rem;\n  font-weight: 800;\n  color: #bbf7d0;\n  text-shadow: 0 1px 2px #020617;\n}\n\n.tileMeta {\n  padding: 4px 8px 6px;\n  font-size: 0.68rem;\n  color: #94a3b8;\n  line-height: 1.35;\n}\n\n.foot {\n  display: flex;\n  gap: 4px;\n  flex-wrap: wrap;\n  padding: 6px;\n  background: #fff;\n}\n\n.foot button {\n  flex: 1;\n  min-width: 72px;\n  border: 1px solid #e2e8f0;\n  border-radius: 6px;\n  background: #fff;\n  font-size: 0.68rem;\n  font-weight: 700;\n  padding: 5px 6px;\n  cursor: pointer;\n}\n\n.splitter {\n  background: #e2e8f0;\n  cursor: col-resize;\n  width: 6px;\n}\n\n.splitter:hover,\n.splitter.on {\n  background: #99f6e4;\n}\n\n.mapCol {\n  min-width: 0;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  background: #fff;\n}\n\n.hint {\n  font-size: 0.7rem;\n  color: #64748b;\n  padding: 0 4px 4px;\n}\n\n.overlay {\n  position: fixed;\n  top: var(--topbar-slide-height, var(--topbar-height, 48px));\n  right: 0;\n  bottom: 0;\n  left: 0;\n  background: rgba(15, 23, 42, 0.45);\n  z-index: 1050;\n}\n\n.slide {\n  position: fixed;\n  top: var(--topbar-slide-height, var(--topbar-height, 48px));\n  right: 0;\n  bottom: 0;\n  width: min(420px, 100vw);\n  height: auto;\n  background: #fff;\n  z-index: 1051;\n  display: flex;\n  flex-direction: column;\n  box-shadow: -8px 0 24px rgba(15, 23, 42, 0.18);\n}\n\n.slideHead {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  padding: 10px 12px;\n  border-bottom: 1px solid #e2e8f0;\n}\n\n.slideHead h3 {\n  margin: 0;\n  flex: 1;\n  font-size: 0.9rem;\n}\n\n.tabs {\n  display: flex;\n  border-bottom: 1px solid #e2e8f0;\n}\n\n.tabs button {\n  flex: 1;\n  border: none;\n  background: transparent;\n  padding: 10px 6px;\n  font-size: 0.72rem;\n  font-weight: 700;\n  color: #64748b;\n  cursor: pointer;\n  border-bottom: 2px solid transparent;\n}\n\n.tabOn {\n  color: #0f766e !important;\n  border-bottom-color: #0f766e !important;\n  background: #f8fafc !important;\n}\n\n.slideBody {\n  flex: 1;\n  overflow: auto;\n  padding: 12px;\n  font-size: 0.82rem;\n}\n\n.row {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 6px 0;\n  border-bottom: 1px solid #f1f5f9;\n}\n\n.row span:first-child {\n  color: #64748b;\n}\n\n.table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.75rem;\n}\n\n.table th,\n.table td {\n  border-bottom: 1px solid #e2e8f0;\n  text-align: left;\n  padding: 6px 4px;\n}\n\n.fs {\n  position: fixed;\n  top: var(--topbar-slide-height, var(--topbar-height, 48px));\n  right: 0;\n  bottom: 0;\n  left: 0;\n  z-index: 1060;\n  background: #0f172a;\n  color: #e2e8f0;\n  display: flex;\n  flex-direction: column;\n}\n\n.fsBar {\n  display: flex;\n  justify-content: space-between;\n  padding: 10px 12px;\n  background: #020617;\n}\n\n.fsLive {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  align-items: stretch;\n  font-size: 1.1rem;\n  font-weight: 800;\n  background: #020617;\n}\n\n.fsLive .liveVideo,\n.fsLive .live {\n  flex: 1;\n  width: 100%;\n  min-height: 0;\n}\n\n.status {\n  font-size: 0.7rem;\n  color: #64748b;\n  padding: 4px 12px;\n  background: #fff;\n  border-bottom: 1px solid #e2e8f0;\n}\n\n@media (max-width: 960px) {\n  .workspace,\n  .workspace.mapOff {\n    grid-template-columns: 1fr;\n    grid-template-rows: minmax(120px, 28%) minmax(160px, 36%) minmax(0, 1fr);\n  }\n\n  .workspace.mapOff {\n    grid-template-rows: minmax(120px, 32%) minmax(0, 1fr);\n  }\n\n  .splitter {\n    display: none;\n  }\n\n  .mapCol {\n    min-height: 220px;\n  }\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"toolbar": `toolbar___dfuwW`,
	"kpis": `kpis___nlGco`,
	"kpi": `kpi___V7pun`,
	"kpiLbl": `kpiLbl___ab8O4`,
	"kpiVal": `kpiVal___ymJSE`,
	"skelVal": `skelVal___kFoNs`,
	"skelCard": `skelCard___LxxM_`,
	"skelTile": `skelTile___BOFSH`,
	"skelRow": `skelRow___Fp74W`,
	"camSkel": `camSkel___Qz1Ik`,
	"selects": `selects___wmQF4`,
	"workspace": `workspace___dsO9x`,
	"mapOff": `mapOff___u4To8`,
	"mapCol": `mapCol___DPLMk`,
	"splitter": `splitter___EVa8m`,
	"panel": `panel___lFJPZ`,
	"meta": `meta___QRdpJ`,
	"pool": `pool___Ro4dI`,
	"poolItem": `poolItem___hHnL6`,
	"used": `used___ubgJ6`,
	"poolId": `poolId___RWpWo`,
	"poolDrop": `poolDrop___xLvzF`,
	"st": `st___OaqpT`,
	"stOk": `stOk___JUQyk`,
	"stOff": `stOff___uurM3`,
	"wall": `wall___BK9fz`,
	"p22": `p22___SYT8T`,
	"p32": `p32___tJ5Tr`,
	"p1": `p1___QtKdt`,
	"tile": `tile___UN2OG`,
	"empty": `empty___WyHyT`,
	"off": `off___mPYcV`,
	"sel": `sel___Iqi8B`,
	"hud": `hud___EYkRz`,
	"live": `live___syjEb`,
	"liveVideo": `liveVideo___ecAu4`,
	"videoFrame": `videoFrame___Ttwog`,
	"videoEl": `videoEl___VRRpL`,
	"liveBadge": `liveBadge___o3ed4`,
	"tileMeta": `tileMeta___jrFQV`,
	"foot": `foot___g8P2J`,
	"on": `on___ByqB1`,
	"hint": `hint___J6LIS`,
	"overlay": `overlay___IgtTd`,
	"slide": `slide___t2OK6`,
	"slideHead": `slideHead___zZ9dp`,
	"tabs": `tabs___2vRlb`,
	"tabOn": `tabOn___EjhYF`,
	"slideBody": `slideBody___A5_4i`,
	"row": `row___pTgyO`,
	"table": `table___8nfuo`,
	"fs": `fs___QONxL`,
	"fsBar": `fsBar___yYOlC`,
	"fsLive": `fsLive___ba6nZ`,
	"status": `status___BgKnd`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ }

}]);
//# sourceMappingURL=gis-camera-map-page.f1ad6e75.linm-rmms-gis.js.map