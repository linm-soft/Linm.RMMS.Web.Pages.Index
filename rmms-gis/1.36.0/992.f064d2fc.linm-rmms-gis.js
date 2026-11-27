"use strict";
(self["webpackChunkrmms_gis"] = self["webpackChunkrmms_gis"] || []).push([[992],{

/***/ 5992
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  oW: () => (/* binding */ LAYER_COLOR),
  wp: () => (/* binding */ ROUTE_LAYER_CODE),
  Lh: () => (/* binding */ buildGisInspectModel),
  WQ: () => (/* binding */ canonRouteKey),
  au: () => (/* binding */ clipPathToView),
  nH: () => (/* binding */ drawingIdOf),
  a$: () => (/* binding */ drawingToSaved),
  y8: () => (/* binding */ emptyRoutedLines),
  yH: () => (/* binding */ enrichOsrmByRouteForPins),
  yE: () => (/* binding */ expandLineItemsOnJump),
  hD: () => (/* binding */ featureToSaved),
  dd: () => (/* binding */ geometryToPath),
  YC: () => (/* binding */ hydrateRoutedLinesFromIndex),
  Um: () => (/* binding */ inVietnamMainland),
  YE: () => (/* binding */ inventoryPopupHtml),
  Cm: () => (/* binding */ isCoarseDegreeGrid),
  q$: () => (/* binding */ isDbInventoryItem),
  GZ: () => (/* binding */ isOsrmBakedItem),
  _$: () => (/* binding */ isRouteLayerCode),
  $o: () => (/* reexport */ osrmCenterline/* isSparseGpsChord */.$o),
  f0: () => (/* binding */ itemAssetCode),
  Mv: () => (/* binding */ itemIsVisible),
  Qu: () => (/* binding */ itemRouteKey),
  CS: () => (/* binding */ itemRouteSnapped),
  dn: () => (/* binding */ itemTypeCode),
  TY: () => (/* binding */ itemUseStatus),
  gD: () => (/* binding */ landReadyPath),
  nb: () => (/* binding */ layersFromApi),
  YP: () => (/* binding */ osrmPinPlacement),
  Qt: () => (/* binding */ pathBboxOverlapsBounds),
  _A: () => (/* binding */ pathFullyInView),
  e0: () => (/* binding */ routeSavedLines),
  ZD: () => (/* binding */ seedBakedRoutedLines),
  yA: () => (/* binding */ seedCorridorByRoute),
  o7: () => (/* binding */ shouldShowInventoryPin),
  dT: () => (/* binding */ simplifyPathForLod),
  tT: () => (/* binding */ snappedLinePath),
  FW: () => (/* reexport */ osrmCenterline/* splitPathOnJump */.FW),
  mo: () => (/* binding */ tagDrawingLayer)
});

// UNUSED EXPORTS: LAYER_ASSET_CODE, assetCodeForLayerOrType, bearingDeg, bindDrawEditPersist, compassLabel, disableLeafletDrawUi, geometryOfLayer, inspectDisplayName, inspectKm, inspectRoutePopup, itemGps, layerAssetCode, measureGeometry, mergeLineGeometries, mergeRouteCorridors, normRouteKey, pathToLineString, propText, snapDraftBeforeShow, snapDraftLayer, snapInventoryPoint, snapLatLngToCorridors, splitPathEveryMeters, startLeafletDraw

// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js
var asyncToGenerator = __webpack_require__(467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js + 3 modules
var toConsumableArray = __webpack_require__(5458);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js + 3 modules
var slicedToArray = __webpack_require__(296);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/defineProperty.js
var defineProperty = __webpack_require__(4467);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/regenerator/index.js
var regenerator = __webpack_require__(4756);
var regenerator_default = /*#__PURE__*/__webpack_require__.n(regenerator);
;// ./src/shared/gov/dumpSpecLabels.ts
/* unused harmony import specifier */ var _defineProperty;
/* unused harmony import specifier */ var _typeof;
/* unused harmony import specifier */ var _slicedToArray;



function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
/** Nhãn VN cột dump moc — khớp dòng label xlsx, không bịa key.
 * Mirror SSOT Asset `services/asset/dumpSpecLabels.ts` — GIS inspect tab. */

var DUMP_SPEC_LABELS = {
  sign_code_number: 'Số hiệu biển báo',
  road_sign_content: 'Nội dung biển báo',
  shape_sign_id: 'Hình dạng biển',
  material_sign_id: 'Vật liệu biển',
  area: 'Diện tích (m2)',
  location_id: 'Vị trí đặt',
  ngaylapdat: 'Ngày lắp đặt',
  name_km_post: 'Tên cột Km',
  materials_id: 'Vật liệu cột',
  distance_next_post: 'Khoảng cách tới cột kế tiếp (m)',
  /** Dump VN label `tbl_guide_post`: Loại kiểu cọc */
  h_post_type_id: 'Loại kiểu cọc',
  /** Dump VN label: Loại vật liệu (cọc tiêu) */
  guide_post_type_id: 'Loại vật liệu',
  /** Dump VN label: Loại vật liệu (cọc H) */
  h_guide_post_type_id: 'Loại vật liệu cọc H',
  installed_location_id: 'Vị trí mặt cắt ngang đường',
  average_installation_interval: 'Khoảng cách lắp đặt TB — cọc tiêu (m)',
  h_average_installation_interval: 'Khoảng cách lắp đặt TB — cọc H (m)',
  length: 'Chiều dài cọc tiêu (m)',
  width: 'Chiều rộng cọc tiêu (m)',
  height: 'Chiều cao cọc tiêu (m)',
  h_length: 'Chiều dài cọc H (m)',
  h_width: 'Chiều rộng cọc H (m)',
  h_height: 'Chiều cao cọc H (m)',
  total_number_within_section: 'Tổng số cọc tiêu trong đoạn',
  h_total_number_within_section: 'Tổng số cọc H trong đoạn',
  from_coordinatex: 'Tọa độ điểm đầu X',
  from_coordinatey: 'Tọa độ điểm đầu Y',
  to_coordinatex: 'Tọa độ điểm cuối X',
  to_coordinatey: 'Tọa độ điểm cuối Y',
  town_from_id: 'Xã / phường đầu',
  town_to_id: 'Xã / phường cuối',
  donvinhaplieu: 'Đơn vị nhập liệu',
  type_guardrail: 'Loại hộ lan',
  material_id: 'Vật liệu',
  reflective: 'Phản quang',
  actual_length: 'Chiều dài thực tế',
  name_work: 'Tên công trình',
  type_work_id: 'Loại công trình',
  spillway_type_id: 'Loại công trình',
  width_spillway: 'Chiều rộng mặt tràn (m)',
  length_spillway: 'Chiều dài tràn (m)',
  no_span: 'Số nhịp',
  span_length: 'Chiều dài nhịp (m)',
  structure_type_spillway_id: 'Loại kết cấu mặt tràn',
  with_water_level_measuring_pole: 'Có cột thủy chí hay không',
  location_where_water_level_id: 'Vị trí đặt cột thủy chí',
  floods_usually_duration_year: 'Thời điểm thường xuất hiện lũ trong năm (tháng)',
  average_number_flood_day: 'Số ngày lũ trung bình hàng năm',
  average_number_flooded_day: 'Số ngày trung bình bị ngập trong năm',
  operational_load: 'Tải trọng cho phép',
  station_name: 'Tên trạm',
  name_intersection: 'Tên nút giao',
  intersection_type_id: 'Loại nút giao',
  intersect_with_id: 'Giao với',
  intersection_shape_id: 'Hình dạng nút giao',
  ketcau: 'Kết cấu',
  traffic_signal_lights: 'Đèn tín hiệu',
  median_strip: 'Dải phân cách',
  khoangcachvoinuttruoc: 'Khoảng cách với nút trước (m)',
  phuongthucdieukhien: 'Phương thức điều khiển',
  differential_island_height: 'Chiều cao đảo (mm)',
  name_terminal: 'Tên bến',
  owner_id: 'Chủ sở hữu',
  main_transportation_route: 'Tuyến vận tải chính',
  total_area_floors: 'Tổng DT mặt sàn (m²)',
  building_grade_id: 'Cấp nhà',
  classification: 'Phân loại',
  name_building: 'Tên công trình',
  build_location: 'Vị trí mặt cắt ngang đường',
  office_building_grade_id: 'Cấp nhà làm việc',
  total_area_office_building: 'Tổng DT nhà làm việc (m²)',
  site_area_using_land: 'DT khuôn viên sử dụng đất (m²)',
  auxiliary_works_grade_id: 'Cấp công trình phụ',
  total_area_auxiliary_works: 'Tổng DT CT phụ (m²)',
  materials_in_office: 'Vật tư trong nhà hạt',
  materials_in_store: 'Vật tư chứa trong kho',
  stored_building_grade_id: 'Cấp nhà kho',
  total_area_stored_building: 'Tổng DT nhà kho (m²)',
  vitri: 'Vị trí',
  name_pontoon_bridge: 'Tên cầu phao',
  name_underpass: 'Tên hầm chui',
  name_crossing: 'Tên giao cắt',
  name_ferry_terminal: 'Tên bến phà',
  loaibenpha: 'Loại bến phà',
  level_worlk_id: 'Cấp công trình',
  river_channel_name_id: 'Tên sông / luồng',
  number_of_ferries_at_terminal: 'Số phà tại bến',
  operation_time: 'Thời gian hoạt động',
  is_project_replacement: 'Thay thế dự án',
  chieurongben: 'Chiều rộng bến (m)',
  chieudailuoiben: 'Chiều dài luồng bến (m)',
  name_river: 'Tên sông',
  tinhthanhpho: 'Tỉnh / thành phố',
  xaphuong: 'Xã / phường',
  province_from_id: 'Tỉnh đầu',
  province_to_id: 'Tỉnh cuối',
  roadtype: 'Loại công trình đường bộ',
  road_class_id: 'Cấp đường',
  road_structure_type_id: 'Kết cấu mặt đường',
  embankment_type_id: 'Loại nền',
  traffic_flow_direction_id: 'Chiều xe chạy',
  design_speed: 'Tốc độ thiết kế',
  max_service_speed: 'Tốc độ khai thác tối đa',
  min_service_speed: 'Tốc độ khai thác tối thiểu',
  right_way_marking: 'Hành lang / vạch giới hạn',
  terrain_classification_id: 'Phân loại địa hình',
  construction_month: 'Tháng hoàn thành XD',
  construction_year: 'Năm hoàn thành XD',
  latest_repair_update_year: 'Năm sửa chữa / nâng cấp gần nhất',
  design_life: 'Tuổi thọ thiết kế',
  initial_construction_cost: 'Giá trị xây dựng ban đầu',
  'giatritaisan-construction_month': 'Tháng XD (giá trị TS)',
  'giatritaisan-construction_completion_year': 'Năm HTXD (giá trị TS)',
  'giatritaisan-design_life': 'Tuổi thọ TK (giá trị TS)',
  'giatritaisan-initial_construction_icost': 'Giá trị XD ban đầu',
  'lichsudungkhaithac-ngaythangnam': 'Ngày sự cố / khai thác',
  'lichsudungkhaithac-sucoxayra': 'Sự cố xảy ra',
  'lichsudungkhaithac-nguyennhan': 'Nguyên nhân sự cố',
  name_vi: 'Tên (VI)'
};
var DELINEATOR_TIEU = ['guide_post_type_id', 'average_installation_interval', 'length', 'width', 'height', 'total_number_within_section'];
var DELINEATOR_H = ['h_post_type_id', 'h_guide_post_type_id', 'h_average_installation_interval', 'h_length', 'h_width', 'h_height', 'h_total_number_within_section'];
var DELINEATOR_POS = ['installed_location_id', 'from_coordinatex', 'from_coordinatey', 'to_coordinatex', 'to_coordinatey', 'province_from_id', 'town_from_id', 'province_to_id', 'town_to_id'];
function dumpSpecLabel(key) {
  var _ref, _DUMP_SPEC_LABELS$k;
  var k = key.trim().toLowerCase();
  return (_ref = (_DUMP_SPEC_LABELS$k = DUMP_SPEC_LABELS[k]) !== null && _DUMP_SPEC_LABELS$k !== void 0 ? _DUMP_SPEC_LABELS$k : DUMP_SPEC_LABELS[k.replace(/_/g, '-')]) !== null && _ref !== void 0 ? _ref : key.replace(/_/g, ' ');
}
function parseDumpSpecs(raw) {
  if (!raw || !raw.trim()) return [];
  try {
    var obj = JSON.parse(raw);
    return Object.entries(obj).filter(function (_ref2) {
      var _ref3 = (0,slicedToArray/* default */.A)(_ref2, 2),
        v = _ref3[1];
      return v != null && String(v).trim() !== '';
    }).map(function (_ref4) {
      var _ref5 = (0,slicedToArray/* default */.A)(_ref4, 2),
        key = _ref5[0],
        v = _ref5[1];
      return {
        key: key,
        label: dumpSpecLabel(key),
        value: String(v)
      };
    });
  } catch (_unused) {
    return [];
  }
}
function getDumpSpecValue(raw, key) {
  var _hit$value;
  var want = key.trim().toLowerCase();
  var hit = parseDumpSpecs(raw).find(function (r) {
    return r.key.toLowerCase() === want;
  });
  return (_hit$value = hit === null || hit === void 0 ? void 0 : hit.value) !== null && _hit$value !== void 0 ? _hit$value : '';
}

/** Merge patch into dumpSpecs JSON; empty/null removes key. */
function mergeDumpSpecs(raw, patch) {
  var obj = {};
  if (raw && raw.trim()) {
    try {
      var parsed = JSON.parse(raw);
      if (parsed && _typeof(parsed) === 'object' && !Array.isArray(parsed)) {
        obj = _objectSpread({}, parsed);
      }
    } catch (_unused2) {
      obj = {};
    }
  }
  for (var _i = 0, _Object$entries = Object.entries(patch); _i < _Object$entries.length; _i++) {
    var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
      k = _Object$entries$_i[0],
      v = _Object$entries$_i[1];
    if (v == null || String(v).trim() === '') {
      delete obj[k];
    } else {
      obj[k] = String(v).trim();
    }
  }
  return Object.keys(obj).length ? JSON.stringify(obj) : '';
}
function takeKeys(byKey, keys) {
  return keys.map(function (k) {
    return byKey.get(k);
  }).filter(function (r) {
    return r != null;
  });
}

/** Nhóm hộ chiếu theo loại — cọc tiêu / cọc H tách 2 bộ đúng dump. */
function groupDumpSpecs(type, rows) {
  if (!rows.length) return [];
  if (type !== 'DELINEATOR') {
    return [{
      title: 'Thông số theo loại',
      rows: rows
    }];
  }
  var byKey = new Map(rows.map(function (r) {
    return [r.key.toLowerCase(), r];
  }));
  var used = new Set([].concat(DELINEATOR_TIEU, DELINEATOR_H, DELINEATOR_POS));
  var groups = [];
  var pos = takeKeys(byKey, DELINEATOR_POS);
  var tieu = takeKeys(byKey, DELINEATOR_TIEU);
  var h = takeKeys(byKey, DELINEATOR_H);
  var rest = rows.filter(function (r) {
    return !used.has(r.key.toLowerCase());
  });
  if (pos.length) groups.push({
    title: 'Vị trí (dump)',
    rows: pos
  });
  if (tieu.length) groups.push({
    title: 'Cọc tiêu',
    rows: tieu
  });
  if (h.length) groups.push({
    title: 'Cọc H / cột H',
    rows: h
  });
  if (rest.length) groups.push({
    title: 'Thông số khác',
    rows: rest
  });
  return groups;
}
// EXTERNAL MODULE: ./src/shared/map/mapAssetIcons.ts
var mapAssetIcons = __webpack_require__(4924);
// EXTERNAL MODULE: ./src/shared/map/osrmCenterline.ts
var osrmCenterline = __webpack_require__(5014);
// EXTERNAL MODULE: ./src/shared/map/rmmsAssetColorSsot.ts
var rmmsAssetColorSsot = __webpack_require__(6441);
// EXTERNAL MODULE: ./src/shared/map/osrmLineIndex.ts
var osrmLineIndex = __webpack_require__(6739);
;// ./src/pages/GisDrawGoogleDemoPage/gisDrawHelpers.ts
/* unused harmony import specifier */ var _asyncToGenerator;
/* unused harmony import specifier */ var gisDrawHelpers_slicedToArray;
/* unused harmony import specifier */ var _regeneratorRuntime;
/* unused harmony import specifier */ var assetCodeForType;
/* unused harmony import specifier */ var snapPointToStreet;
/* unused harmony import specifier */ var routeAlongStreets;





function gisDrawHelpers_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function gisDrawHelpers_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? gisDrawHelpers_ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : gisDrawHelpers_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
;






/** GIS draw layerCode → mã TS QCVN (`mapAssetIcons`) — SSOT OMS MFE. */
var ROUTE_LAYER_CODE = 'tuyen-duong';
function isRouteLayerCode(layerCode) {
  return layerCode === ROUTE_LAYER_CODE;
}
var LAYER_ASSET_CODE = {
  'tuyen-duong': 'TD',
  'cot-km': 'KM',
  'bien-bao': 'BB',
  cau: 'CAU',
  ham: 'HAM',
  'ho-lan': 'HL',
  cong: 'CN',
  'ta-luy': 'TL',
  'mat-duong': 'DD'
};
function layerAssetCode(layerCode) {
  return LAYER_ASSET_CODE[layerCode] || 'TS';
}
function assetCodeForLayerOrType(code) {
  var fromType = assetCodeForType(code);
  if (fromType !== 'TS') return fromType;
  return layerAssetCode(code);
}
function itemIsVisible(item, layersVisible, isolatedLayer) {
  var type = itemTypeCode(item);
  var isRoute = isRouteLayerCode(item.layerCode);
  var vis = isRoute ? layersVisible[ROUTE_LAYER_CODE] === true : layersVisible[type] === true || layersVisible[item.layerCode] === true;
  if (!vis) return false;
  if (!isolatedLayer) return true;
  if (isolatedLayer === ROUTE_LAYER_CODE) return isRoute;
  return isolatedLayer === type || isolatedLayer === item.layerCode;
}
function itemTypeCode(item) {
  var _item$props, _item$props2;
  return String(((_item$props = item.props) === null || _item$props === void 0 ? void 0 : _item$props.type) || ((_item$props2 = item.props) === null || _item$props2 === void 0 ? void 0 : _item$props2.topType) || '').trim().toUpperCase();
}
function itemAssetCode(item) {
  var _item$props3;
  var fromProp = String(((_item$props3 = item.props) === null || _item$props3 === void 0 ? void 0 : _item$props3.assetCode) || '').trim().toUpperCase();
  if (fromProp && fromProp !== 'TS') return fromProp;
  var fromType = itemTypeCode(item);
  if (fromType) {
    var mapped = (0,mapAssetIcons/* assetCodeForType */.fj)(fromType);
    if (mapped !== 'TS') return mapped;
  }
  return layerAssetCode(item.layerCode);
}
function propText(item, keys) {
  var _iterator = _createForOfIteratorHelper(keys),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _item$props4;
      var k = _step.value;
      var v = (_item$props4 = item.props) === null || _item$props4 === void 0 ? void 0 : _item$props4[k];
      if (v == null) continue;
      var s = String(v).trim();
      if (s) return s;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return '';
}
function isLayerSlugName(s, layerCode) {
  var t = s.trim();
  if (!t) return true;
  if (t === layerCode) return true;
  if (LAYER_ASSET_CODE[t]) return true;
  return /^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(t);
}
function isKmChainage(s) {
  return /^km\s*[\d]/i.test(s.trim());
}

/** Lý trình 1 cọc (`Km 98`, `Km 12+500`). Cấm đoạn `Km 374 – Km 387` (GAP-DELIM-SPEC-01). */
function isKmPostLabel(s) {
  var t = s.trim();
  if (!isKmChainage(t)) return false;
  if (/-.*km\s*[\d]/i.test(t)) return false;
  return true;
}

/** Tên official / catalog — cùng rule popup (cấm slug lớp / Km* làm tên). */
function inspectDisplayName(item) {
  var type = itemTypeCode(item);
  var assetCode = itemAssetCode(item);
  var catalogName = type ? (0,mapAssetIcons/* typeLabel */.Dd)(type) : '';
  var fallbackType = catalogName || (0,mapAssetIcons/* assetMeta */.MA)(assetCode).label;
  var rawName = String(item.name || '').trim();
  var nameIsKm = isKmChainage(rawName);
  var nameIsSlug = isLayerSlugName(rawName, item.layerCode);
  return rawName && !nameIsSlug && !nameIsKm ? rawName : fallbackType;
}
function inspectKm(item) {
  var rawName = String(item.name || '').trim();
  var kmFrom = propText(item, ['kmFrom', 'km', 'lyTrinh', 'tenCotKm']);
  var kmRaw = kmFrom || (isKmChainage(rawName) ? rawName : '');
  return isKmPostLabel(kmRaw) || /^\d+(\.\d+)?$/.test(kmRaw.trim()) ? kmRaw : '';
}

/** Popup 1 dòng Tuyến — named rồi mã chính. */
function inspectRoutePopup(item) {
  return propText(item, ['routeNamedName', 'routeNamed', 'routeName', 'route', 'roadCode']);
}
function itemGps(item) {
  var g = item.geometry;
  if (!g) return null;
  if (g.type === 'Point' && Array.isArray(g.coordinates) && g.coordinates.length >= 2) {
    var lng = Number(g.coordinates[0]);
    var lat = Number(g.coordinates[1]);
    if (Number.isFinite(lat) && Number.isFinite(lng)) return {
      lat: lat,
      lng: lng
    };
  }
  var path = geometryToPath(g);
  if (!path.length) return null;
  var mid = path[Math.floor(path.length / 2)];
  return {
    lat: mid[0],
    lng: mid[1]
  };
}
function statusLabel(raw) {
  var s = raw.trim().toLowerCase();
  if (s === 'can_bao_tri' || s === 'broken' || s === 'high') return 'Cần bảo trì';
  if (s === 'theo_doi' || s === 'medium') return 'Theo dõi';
  if (s === 'tot' || s === 'ok' || s === 'low' || s === '') return 'Đang dùng';
  return raw.trim();
}

/**
 * Popup click tài sản: Tên = catalog gov (`TYPE_LABEL`) khi name = Km* / slug lớp;
 * tên công trình import khi khác lý trình. Không hiện slug `cot-km`.
 */
function inventoryPopupHtml(item, lat, lng, snapped, extra) {
  return (0,mapAssetIcons/* buildMapPopupHtml */.Sr)({
    name: inspectDisplayName(item),
    code: item.code || item.id,
    km: inspectKm(item),
    route: inspectRoutePopup(item),
    lat: lat,
    lng: lng,
    assetCode: itemAssetCode(item),
    snapped: snapped,
    extra: extra
  });
}
var SKIP_DUMP_KEYS = new Set(['parentid']);
function buildGisInspectModel(item, opts) {
  var _item$props5, _item$props$clusterCo, _item$props6, _item$props7;
  var gps = itemGps(item);
  var mapLat = opts === null || opts === void 0 ? void 0 : opts.mapLat;
  var mapLng = opts === null || opts === void 0 ? void 0 : opts.mapLng;
  var useMap = (opts === null || opts === void 0 ? void 0 : opts.snapped) === true && mapLat != null && mapLng != null && Number.isFinite(mapLat) && Number.isFinite(mapLng);
  var gpsText = useMap ? "".concat(mapLat.toFixed(5), ", ").concat(mapLng.toFixed(5)) : gps && Number.isFinite(gps.lat) && Number.isFinite(gps.lng) ? "".concat(gps.lat.toFixed(5), ", ").concat(gps.lng.toFixed(5)) : '';
  var type = itemTypeCode(item);
  var typeName = type ? (0,mapAssetIcons/* typeLabel */.Dd)(type) : (0,mapAssetIcons/* assetMeta */.MA)(itemAssetCode(item)).label;
  var routeMain = propText(item, ['routeName', 'route', 'roadCode']);
  var routeNamed = propText(item, ['routeNamedName', 'routeNamed']);
  var routeSeg = propText(item, ['routeSegmentName', 'routeSegment']);
  var kmTo = propText(item, ['kmTo']);
  var qty = propText(item, ['quantity']);
  var unit = propText(item, ['unitCode']);
  var note = propText(item, ['note']);
  var status = statusLabel(propText(item, ['status']));
  var isCluster = String(((_item$props5 = item.props) === null || _item$props5 === void 0 ? void 0 : _item$props5.kind) || '') === 'cluster';
  var clusterCount = Number((_item$props$clusterCo = (_item$props6 = item.props) === null || _item$props6 === void 0 ? void 0 : _item$props6.clusterCount) !== null && _item$props$clusterCo !== void 0 ? _item$props$clusterCo : (_item$props7 = item.props) === null || _item$props7 === void 0 ? void 0 : _item$props7.count) || 0;
  var rows = [{
    label: 'Tên:',
    value: inspectDisplayName(item),
    name: true
  }];
  if (isCluster && clusterCount > 0) {
    rows.push({
      label: 'Cụm:',
      value: "".concat(clusterCount, " t\xE0i s\u1EA3n trong \xF4 l\u01B0\u1EDBi")
    });
  }
  rows.push({
    label: 'Mã TS:',
    value: item.code || item.id
  }, {
    label: 'KM:',
    value: inspectKm(item)
  }, {
    label: 'GPS:',
    value: gpsText
  }, {
    label: 'Tuyến:',
    value: inspectRoutePopup(item)
  }, {
    label: 'Loại:',
    value: typeName
  }, {
    label: 'Tuyến chính:',
    value: routeMain
  }, {
    label: 'Tuyến named:',
    value: routeNamed
  }, {
    label: 'Đoạn:',
    value: routeSeg
  });
  if (kmTo) rows.push({
    label: 'KM đến:',
    value: kmTo
  });
  if (qty && !isCluster) rows.push({
    label: 'Số lượng:',
    value: unit ? "".concat(qty, " ").concat(unit) : qty
  });
  if (qty && isCluster) rows.push({
    label: 'SL mẫu:',
    value: unit ? "".concat(qty, " ").concat(unit) : qty
  });
  if (status) rows.push({
    label: 'Trạng thái:',
    value: status
  });
  if (note) rows.push({
    label: 'Ghi chú:',
    value: note
  });
  var specRaw = propText(item, ['dumpSpecs', 'dump_specs']);
  var specRows = parseDumpSpecs(specRaw).filter(function (r) {
    return !SKIP_DUMP_KEYS.has(r.key.toLowerCase());
  });
  var specGroups = groupDumpSpecs(type, specRows);
  return {
    rows: rows,
    specGroups: specGroups,
    snapped: opts === null || opts === void 0 ? void 0 : opts.snapped
  };
}

/** DB gov-vn `tot` / `theo_doi` / `can_bao_tri` → badge QCVN (R6). */
function itemUseStatus(item) {
  var _item$props8, _item$props9;
  var s = String(((_item$props8 = item.props) === null || _item$props8 === void 0 ? void 0 : _item$props8.status) || ((_item$props9 = item.props) === null || _item$props9 === void 0 ? void 0 : _item$props9.severity) || '').trim().toLowerCase();
  if (s === 'can_bao_tri' || s === 'broken' || s === 'high' || s === 'loi' || s === 'hỏng') {
    return 'broken';
  }
  return 'ok';
}
var LAYER_COLOR = {
  'cot-km': '#7c3aed',
  'bien-bao': '#ea580c',
  'tuyen-duong': rmmsAssetColorSsot/* ASSET_COLOR_SSOT */.vz.guideBlue,
  cau: '#0f766e',
  ham: '#1e3a5f',
  'ho-lan': '#dc2626',
  cong: '#0891b2',
  'ta-luy': '#ca8a04',
  'mat-duong': '#334155'
};
var EARTH_M = 6371000;
function asPairs(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.map(function (pair) {
    if (!Array.isArray(pair) || pair.length < 2) return null;
    var lng = Number(pair[0]);
    var lat = Number(pair[1]);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
    return [lat, lng];
  }).filter(function (p) {
    return p != null;
  });
}
function geometryToPath(geometry) {
  if (!geometry) return [];
  var coords = geometry.coordinates;
  if (geometry.type === 'Point') {
    if (!Array.isArray(coords) || coords.length < 2) return [];
    var lng = Number(coords[0]);
    var lat = Number(coords[1]);
    return Number.isFinite(lat) && Number.isFinite(lng) ? [[lat, lng]] : [];
  }
  if (geometry.type === 'LineString' || geometry.type === 'MultiPoint') {
    return asPairs(coords);
  }
  if (geometry.type === 'MultiLineString' || geometry.type === 'Polygon') {
    if (!Array.isArray(coords)) return [];
    return coords.flatMap(function (ring) {
      return asPairs(ring);
    });
  }
  if (geometry.type === 'MultiPolygon') {
    if (!Array.isArray(coords)) return [];
    return coords.flatMap(function (poly) {
      return Array.isArray(poly) ? poly.flatMap(function (ring) {
        return asPairs(ring);
      }) : [];
    });
  }
  return [];
}
function haversineM(a, b) {
  var toRad = function toRad(d) {
    return d * Math.PI / 180;
  };
  var dLat = toRad(b[0] - a[0]);
  var dLng = toRad(b[1] - a[1]);
  var lat1 = toRad(a[0]);
  var lat2 = toRad(b[0]);
  var h = Math.pow(Math.sin(dLat / 2), 2) + Math.cos(lat1) * Math.cos(lat2) * Math.pow(Math.sin(dLng / 2), 2);
  return 2 * EARTH_M * Math.asin(Math.min(1, Math.sqrt(h)));
}
function measureGeometry(geometry) {
  var path = geometryToPath(geometry);
  if (geometry.type === 'LineString' || geometry.type === 'MultiLineString') {
    var len = 0;
    for (var i = 1; i < path.length; i += 1) len += haversineM(path[i - 1], path[i]);
    return {
      lenM: len
    };
  }
  if (geometry.type === 'Polygon' || geometry.type === 'MultiPolygon') {
    if (path.length < 3) return {};
    var area = 0;
    for (var _i = 0; _i < path.length; _i += 1) {
      var j = (_i + 1) % path.length;
      var xi = path[_i][1] * Math.PI / 180 * EARTH_M * Math.cos(path[_i][0] * Math.PI / 180);
      var yi = path[_i][0] * Math.PI / 180 * EARTH_M;
      var xj = path[j][1] * Math.PI / 180 * EARTH_M * Math.cos(path[j][0] * Math.PI / 180);
      var yj = path[j][0] * Math.PI / 180 * EARTH_M;
      area += xi * yj - xj * yi;
    }
    return {
      areaM2: Math.abs(area / 2)
    };
  }
  return {};
}
function drawingToSaved(dto) {
  var props = gisDrawHelpers_objectSpread({}, dto.properties || {});
  delete props.code;
  delete props.name;
  delete props.status;
  return {
    id: dto.id,
    code: dto.code || String(props.code || ''),
    name: dto.name || String(props.name || ''),
    layerCode: dto.layerCode,
    geometry: dto.geometry,
    props: Object.keys(props).length ? props : undefined,
    at: dto.updatedAt
  };
}
var LIST_ONLY_LAYERS = new Set(['incidents', 'cameras', 'road_sections', 'all', 'pci_heatmap']);
function isDbInventoryItem(item) {
  var _item$props0, _item$props1;
  var src = String(((_item$props0 = item.props) === null || _item$props0 === void 0 ? void 0 : _item$props0.source) || '');
  var kind = String(((_item$props1 = item.props) === null || _item$props1 === void 0 ? void 0 : _item$props1.sourceKind) || '');
  return kind === 'db' || src === 'csv-import' || src === 'gov-vn' || src === 'khu-2-gov';
}
function isOsrmBakedItem(item) {
  var _item$props10;
  return String(((_item$props10 = item.props) === null || _item$props10 === void 0 ? void 0 : _item$props10.coordSource) || '') === 'osrm-bake';
}
function seedBakedRoutedLines(items, prior) {
  var _prior$fallback;
  var _cloneRoutedLines = cloneRoutedLines(prior),
    byId = _cloneRoutedLines.byId,
    byRoute = _cloneRoutedLines.byRoute,
    failed = _cloneRoutedLines.failed;
  var fallback = (_prior$fallback = prior === null || prior === void 0 ? void 0 : prior.fallback) !== null && _prior$fallback !== void 0 ? _prior$fallback : false;
  var _iterator2 = _createForOfIteratorHelper(items),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var item = _step2.value;
      if (!isOsrmBakedItem(item) || byId.has(item.id) || failed.has(item.id)) continue;
      var path = geometryToPath(item.geometry);
      if (path.length < 2 || (0,osrmCenterline/* isSparseGpsChord */.$o)(path)) continue;
      byId.set(item.id, path);
      var key = itemRouteKey(item);
      if (key) appendByRoute(byRoute, key, path, []);
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return {
    byId: byId,
    byRoute: byRoute,
    failed: failed,
    fallback: fallback,
    aborted: false
  };
}
function normRouteKey(raw) {
  return canonRouteKey(raw);
}

/**
 * Mã tuyến DB: QL.1 ≡ QL.1 - Khánh Hoà ≡ QL1 · QL.48E - Nghệ An ≡ QL48E.
 * Khớp BE GisRouteCanon.Canon — cấm lệch key.
 * Cấm QL48ENGHEAN → QL48 (nuốt hậu tố E của quốc lộ).
 */
function canonRouteKey(raw) {
  var s = foldRoute(raw);
  if (!s) return '';
  if (s.includes('HOCHIMINH') || s.includes('QLHCM')) return 'QLHCM';
  if (s.includes('TRUONGSONDONG') || s.includes('TRUONGSON') && s.includes('DONG')) {
    return 'QLTSDONG';
  }
  var numbered = /QL\d/.test(s) || /DT\d/.test(s);
  if (numbered) {
    s = stripProvinceRouteTail(s);
  }
  var ql = s.match(/QL(\d{1,3})([A-Z])?/);
  if (ql) {
    return "QL".concat(ql[1]).concat(ql[2] || '');
  }
  var dt = s.match(/DT(\d{1,3})([A-Z])?/);
  if (dt) {
    return "DT".concat(dt[1]).concat(dt[2] || '');
  }
  var ct = s.match(/CT(\d{1,3})([A-Z])?/);
  if (ct) {
    return "CT".concat(ct[1]).concat(ct[2] || '');
  }
  return s;
}

/** Bỏ đuôi tỉnh đã fold (NGHEAN…) trước khi lấy hậu tố A–Z của mã QL/ĐT. */
var ROUTE_PROVINCE_TAILS = ['THANHHOA', 'NGHEAN', 'HATINH', 'QUANGBINH', 'QUANGTRI', 'THUATHIENHUE', 'DANANG', 'QUANGNAM', 'QUANGNGAI', 'BINHDINH', 'PHUYEN', 'KHANHHOA', 'NINHTHUAN', 'BINHTHUAN', 'KONTUM', 'GIAIAI', 'DAKLAK', 'DAKNONG', 'LAMDONG', 'BARIAVUNGTAU', 'DONGNAI', 'BINHDUONG', 'BINHPHUOC', 'TAYNINH', 'LONGAN', 'TIENGIANG', 'BENTRE', 'TRAVINH', 'VINHLONG', 'DONGTHAP', 'ANGIANG', 'KIENGIANG', 'CANTHO', 'HAUGIANG', 'SOCTRANG', 'BACLIEU', 'CAMAU', 'HOCHIMINH', 'HANOI', 'HAIPHONG'];
function stripProvinceRouteTail(folded) {
  var s = folded.replace(/KM\d.*$/, '').replace(/KM$/, '');
  for (var guard = 0; guard < 3; guard += 1) {
    var hit = false;
    var _iterator3 = _createForOfIteratorHelper(ROUTE_PROVINCE_TAILS),
      _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
        var p = _step3.value;
        if (s.endsWith("TINH".concat(p))) {
          s = s.slice(0, -(4 + p.length));
          hit = true;
          break;
        }
        if (s.endsWith(p) && s.length > p.length) {
          s = s.slice(0, -p.length);
          hit = true;
          break;
        }
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
    if (!hit) break;
  }
  return s;
}
function foldRoute(raw) {
  return String(raw || '').trim().replace(/[Đđ]/g, 'D').normalize('NFD').replace(/(?:[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3C\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0CF3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D81-\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ADD\u1AE0-\u1AEB\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA82C\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]|\uD800[\uDDFD\uDEE0\uDF76-\uDF7A]|\uD802[\uDE01-\uDE03\uDE05\uDE06\uDE0C-\uDE0F\uDE38-\uDE3A\uDE3F\uDEE5\uDEE6]|\uD803[\uDD24-\uDD27\uDD69-\uDD6D\uDEAB\uDEAC\uDEFA-\uDEFF\uDF46-\uDF50\uDF82-\uDF85]|\uD804[\uDC00-\uDC02\uDC38-\uDC46\uDC70\uDC73\uDC74\uDC7F-\uDC82\uDCB0-\uDCBA\uDCC2\uDD00-\uDD02\uDD27-\uDD34\uDD45\uDD46\uDD73\uDD80-\uDD82\uDDB3-\uDDC0\uDDC9-\uDDCC\uDDCE\uDDCF\uDE2C-\uDE37\uDE3E\uDE41\uDEDF-\uDEEA\uDF00-\uDF03\uDF3B\uDF3C\uDF3E-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF57\uDF62\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDFB8-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD0\uDFD2\uDFE1\uDFE2]|\uD805[\uDC35-\uDC46\uDC5E\uDCB0-\uDCC3\uDDAF-\uDDB5\uDDB8-\uDDC0\uDDDC\uDDDD\uDE30-\uDE40\uDEAB-\uDEB7\uDF1D-\uDF2B]|\uD806[\uDC2C-\uDC3A\uDD30-\uDD35\uDD37\uDD38\uDD3B-\uDD3E\uDD40\uDD42\uDD43\uDDD1-\uDDD7\uDDDA-\uDDE0\uDDE4\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE3E\uDE47\uDE51-\uDE5B\uDE8A-\uDE99\uDF60-\uDF67]|\uD807[\uDC2F-\uDC36\uDC38-\uDC3F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD31-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD45\uDD47\uDD8A-\uDD8E\uDD90\uDD91\uDD93-\uDD97\uDEF3-\uDEF6\uDF00\uDF01\uDF03\uDF34-\uDF3A\uDF3E-\uDF42\uDF5A]|\uD80D[\uDC40\uDC47-\uDC55]|\uD818[\uDD1E-\uDD2F]|\uD81A[\uDEF0-\uDEF4\uDF30-\uDF36]|\uD81B[\uDF4F\uDF51-\uDF87\uDF8F-\uDF92\uDFE4\uDFF0\uDFF1]|\uD82F[\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC8F\uDD30-\uDD36\uDEAE\uDEEC-\uDEEF]|\uD839[\uDCEC-\uDCEF\uDDEE\uDDEF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5]|\uD83A[\uDCD0-\uDCD6\uDD44-\uDD4A]|\uDB40[\uDD00-\uDDEF])/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

/** Mã tuyến DB (QL.1 / QL.14D) — không dùng code cột km. */
function itemRouteKey(item) {
  var _item$props11, _item$props12, _item$props13, _item$props14, _item$props15;
  var route = String(((_item$props11 = item.props) === null || _item$props11 === void 0 ? void 0 : _item$props11.route) || ((_item$props12 = item.props) === null || _item$props12 === void 0 ? void 0 : _item$props12.routeName) || ((_item$props13 = item.props) === null || _item$props13 === void 0 ? void 0 : _item$props13.roadCode) || ((_item$props14 = item.props) === null || _item$props14 === void 0 ? void 0 : _item$props14.routeNamed) || ((_item$props15 = item.props) === null || _item$props15 === void 0 ? void 0 : _item$props15.routeNamedName) || '').trim();
  if (route) return normRouteKey(route);
  if (isRouteLayerCode(item.layerCode)) {
    return normRouteKey(String(item.code || item.name || ''));
  }
  return '';
}
var OSRM_LINE_CONCURRENCY = 3;

/** Tách LineString nhảy > 150 km trước paint/OSRM — cấm một nét chord cả nước.
 *  `skipSplit`: giữ FeatureId (paint tự tách polyline).
 *  `skipBaked`: chỉ giữ id nét osrm-bake. */
function expandLineItemsOnJump(items, opts) {
  var out = [];
  var _iterator4 = _createForOfIteratorHelper(items),
    _step4;
  try {
    var _loop = function _loop() {
        var item = _step4.value;
        var isLine = item.geometry.type === 'LineString' || item.geometry.type === 'MultiLineString';
        if (!isLine) {
          out.push(item);
          return 0; // continue
        }
        if (opts !== null && opts !== void 0 && opts.skipSplit || opts !== null && opts !== void 0 && opts.skipBaked && isOsrmBakedItem(item)) {
          out.push(item);
          return 0; // continue
        }
        var segs = (0,osrmCenterline/* splitPathOnJump */.FW)(geometryToPath(item.geometry));
        if (segs.length === 0) return 0; // continue
        segs.forEach(function (seg, si) {
          out.push(gisDrawHelpers_objectSpread(gisDrawHelpers_objectSpread({}, item), {}, {
            id: segs.length === 1 ? item.id : "".concat(item.id, "#").concat(si),
            geometry: {
              type: 'LineString',
              coordinates: seg.map(function (_ref) {
                var _ref2 = (0,slicedToArray/* default */.A)(_ref, 2),
                  lat = _ref2[0],
                  lng = _ref2[1];
                return [lng, lat];
              })
            }
          }));
        });
      },
      _ret;
    for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
      _ret = _loop();
      if (_ret === 0) continue;
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  return out;
}

/** Raw km-chain → byRoute so pin hiện ngay trước OSRM. Fail OSRM không đè seed. */
function seedCorridorByRoute(items) {
  var byRoute = new Map();
  var _iterator5 = _createForOfIteratorHelper(items),
    _step5;
  try {
    for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
      var item = _step5.value;
      if (!isRouteLayerCode(item.layerCode)) continue;
      var key = itemRouteKey(item);
      var path = geometryToPath(item.geometry);
      if (!key || path.length < 2) continue;
      var segs = byRoute.get(key) || [];
      segs.push(path);
      byRoute.set(key, segs);
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  return byRoute;
}

/**
 * OSRM success thay seed — **chỉ** dùng cho visibility (lưới 0.01°).
 * Vị trí pin / popup «snap tim đường» = `osrmPinPlacement` (byRoute OSRM), không seed.
 */
function mergeRouteCorridors(seed, routed) {
  var out = new Map(seed);
  var _iterator6 = _createForOfIteratorHelper(routed),
    _step6;
  try {
    for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
      var _step6$value = gisDrawHelpers_slicedToArray(_step6.value, 2),
        key = _step6$value[0],
        segs = _step6$value[1];
      if (segs.length) out.set(key, segs);
    }
  } catch (err) {
    _iterator6.e(err);
  } finally {
    _iterator6.f();
  }
  return out;
}
function emptyRoutedLines() {
  return {
    byId: new Map(),
    byRoute: new Map(),
    failed: new Set(),
    fallback: false,
    aborted: false
  };
}
function appendByRoute(byRoute, key, path, refWays) {
  if (!key) return;
  var segs = byRoute.get(key) || [];
  if (refWays.length) segs.push.apply(segs, (0,toConsumableArray/* default */.A)(refWays));else segs.push(path);
  byRoute.set(key, segs);
}

/** Nạp nét đã ghim từ index (memory + IDB) — tick Lớp = show/hide, không OSRM lại. */
function hydrateRoutedLinesFromIndex(_x, _x2) {
  return _hydrateRoutedLinesFromIndex.apply(this, arguments);
}

/** z≤8: rút đỉnh km-chain thô. Nét osrm-bake không gọi hàm này. */
function _hydrateRoutedLinesFromIndex() {
  _hydrateRoutedLinesFromIndex = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee(items, prior) {
    var _prior$fallback2;
    var _cloneRoutedLines2, byId, byRoute, failed, fallback, _iterator0, _step0, item, isLine, waypoints, rec, _t;
    return regenerator_default().wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.next = 1;
          return (0,osrmLineIndex/* ensureOsrmLineIndex */.sU)();
        case 1:
          _cloneRoutedLines2 = cloneRoutedLines(prior), byId = _cloneRoutedLines2.byId, byRoute = _cloneRoutedLines2.byRoute, failed = _cloneRoutedLines2.failed;
          fallback = (_prior$fallback2 = prior === null || prior === void 0 ? void 0 : prior.fallback) !== null && _prior$fallback2 !== void 0 ? _prior$fallback2 : false;
          _iterator0 = _createForOfIteratorHelper(items);
          _context.prev = 2;
          _iterator0.s();
        case 3:
          if ((_step0 = _iterator0.n()).done) {
            _context.next = 9;
            break;
          }
          item = _step0.value;
          isLine = item.geometry.type === 'LineString' || item.geometry.type === 'MultiLineString';
          if (isLine) {
            _context.next = 4;
            break;
          }
          return _context.abrupt("continue", 8);
        case 4:
          waypoints = geometryToPath(item.geometry);
          if (!(waypoints.length < 2)) {
            _context.next = 5;
            break;
          }
          return _context.abrupt("continue", 8);
        case 5:
          if (!(byId.has(item.id) || failed.has(item.id))) {
            _context.next = 6;
            break;
          }
          return _context.abrupt("continue", 8);
        case 6:
          rec = (0,osrmLineIndex/* lookupOsrmIndexedLine */.L0)(item.id, (0,osrmLineIndex/* lineGeomKey */.se)(waypoints));
          if (!(!rec || rec.path.length < 2 || (0,osrmCenterline/* isSparseGpsChord */.$o)(rec.path))) {
            _context.next = 7;
            break;
          }
          return _context.abrupt("continue", 8);
        case 7:
          byId.set(item.id, rec.path);
          if (isRouteLayerCode(item.layerCode)) {
            appendByRoute(byRoute, itemRouteKey(item) || rec.routeKey, rec.path, []);
          }
        case 8:
          _context.next = 3;
          break;
        case 9:
          _context.next = 11;
          break;
        case 10:
          _context.prev = 10;
          _t = _context["catch"](2);
          _iterator0.e(_t);
        case 11:
          _context.prev = 11;
          _iterator0.f();
          return _context.finish(11);
        case 12:
          return _context.abrupt("return", {
            byId: byId,
            byRoute: byRoute,
            failed: failed,
            fallback: fallback,
            aborted: false
          });
        case 13:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[2, 10, 11, 12]]);
  }));
  return _hydrateRoutedLinesFromIndex.apply(this, arguments);
}
function simplifyPathForLod(path, lod) {
  if (lod !== 'cluster' || path.length <= 192) return path;
  var step = Math.max(2, Math.ceil(path.length / 64));
  var out = [path[0]];
  for (var i = step; i < path.length - 1; i += step) out.push(path[i]);
  var last = path[path.length - 1];
  if (out[out.length - 1] !== last) out.push(last);
  return out;
}
function cloneRoutedLines(src) {
  if (!src) return emptyRoutedLines();
  var byRoute = new Map();
  var _iterator7 = _createForOfIteratorHelper(src.byRoute),
    _step7;
  try {
    for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
      var _step7$value = (0,slicedToArray/* default */.A)(_step7.value, 2),
        k = _step7$value[0],
        segs = _step7$value[1];
      byRoute.set(k, segs.map(function (s) {
        return s.slice();
      }));
    }
  } catch (err) {
    _iterator7.e(err);
  } finally {
    _iterator7.f();
  }
  return {
    byId: new Map(src.byId),
    byRoute: byRoute,
    failed: new Set(src.failed),
    fallback: src.fallback,
    aborted: false
  };
}
function routeSavedLines(_x3, _x4, _x5, _x6) {
  return _routeSavedLines.apply(this, arguments);
}

/**
 * Inventory pin: ghim lên corridor **cùng mã tuyến** (`projectToPath`).
 * Caller phải truyền **OSRM byRoute** — cấm seed km-chain (popup «snap» giả).
 * Cùng mã → không giới hạn km (dump lưới / lệch OSM). Thiếu segs → raw.
 * Cấm `{OsrmNearest}` / nearest-mọi-tuyến (snap nhầm QL song song).
 */
function _routeSavedLines() {
  _routeSavedLines = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3(items, shouldAbort, onItem, prior) {
    var _prior$fallback3;
    var _cloneRoutedLines3, byId, byRoute, failed, fallback, lines, i, batch, incomplete;
    return regenerator_default().wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          _cloneRoutedLines3 = cloneRoutedLines(prior), byId = _cloneRoutedLines3.byId, byRoute = _cloneRoutedLines3.byRoute, failed = _cloneRoutedLines3.failed;
          fallback = (_prior$fallback3 = prior === null || prior === void 0 ? void 0 : prior.fallback) !== null && _prior$fallback3 !== void 0 ? _prior$fallback3 : false;
          lines = items.filter(function (item) {
            var isLine = item.geometry.type === 'LineString' || item.geometry.type === 'MultiLineString';
            return isLine && geometryToPath(item.geometry).length >= 2;
          }).filter(function (item) {
            return !byId.has(item.id) && !failed.has(item.id);
          });
          i = 0;
        case 1:
          if (!(i < lines.length)) {
            _context3.next = 4;
            break;
          }
          if (!shouldAbort()) {
            _context3.next = 2;
            break;
          }
          return _context3.abrupt("continue", 4);
        case 2:
          batch = lines.slice(i, i + OSRM_LINE_CONCURRENCY);
          _context3.next = 3;
          return Promise.all(batch.map(/*#__PURE__*/function () {
            var _ref0 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2(item) {
              var waypoints, path, key, snapped, hwy, routed, segs, _t2;
              return regenerator_default().wrap(function (_context2) {
                while (1) switch (_context2.prev = _context2.next) {
                  case 0:
                    if (!shouldAbort()) {
                      _context2.next = 1;
                      break;
                    }
                    return _context2.abrupt("return");
                  case 1:
                    waypoints = geometryToPath(item.geometry);
                    path = [];
                    key = itemRouteKey(item);
                    snapped = false;
                    _context2.prev = 2;
                    if (!isRouteLayerCode(item.layerCode)) {
                      _context2.next = 4;
                      break;
                    }
                    _context2.next = 3;
                    return (0,osrmCenterline/* routeKmChainAlongHighway */.Vt)(waypoints, key);
                  case 3:
                    hwy = _context2.sent;
                    if (hwy.path.length >= 2 && !(0,osrmCenterline/* isSparseGpsChord */.$o)(hwy.path)) {
                      path = hwy.path;
                      snapped = true;
                    }
                    _context2.next = 6;
                    break;
                  case 4:
                    _context2.next = 5;
                    return (0,osrmCenterline/* routeAlongStreets */.lQ)(waypoints);
                  case 5:
                    routed = _context2.sent;
                    if (routed.length >= 2 && !(0,osrmCenterline/* isSparseGpsChord */.$o)(routed)) {
                      path = routed;
                      snapped = true;
                    }
                  case 6:
                    _context2.next = 8;
                    break;
                  case 7:
                    _context2.prev = 7;
                    _t2 = _context2["catch"](2);
                    snapped = false;
                  case 8:
                    if (snapped) {
                      _context2.next = 9;
                      break;
                    }
                    fallback = true;
                    failed.add(item.id);
                    onItem === null || onItem === void 0 || onItem(item.id, [], false);
                    return _context2.abrupt("return");
                  case 9:
                    byId.set(item.id, path);
                    (0,osrmLineIndex/* rememberOsrmIndexedLine */.KU)({
                      id: item.id,
                      geomKey: (0,osrmLineIndex/* lineGeomKey */.se)(waypoints),
                      path: path,
                      routeKey: key,
                      refWays: []
                    });
                    onItem === null || onItem === void 0 || onItem(item.id, path, true);
                    if (!(!key || !isRouteLayerCode(item.layerCode))) {
                      _context2.next = 10;
                      break;
                    }
                    return _context2.abrupt("return");
                  case 10:
                    // Pin và nét vẽ cùng `path`. refWays chỉ để dựng tim đường, không ghim pin.
                    segs = byRoute.get(key) || [];
                    segs.push(path);
                    byRoute.set(key, segs);
                  case 11:
                  case "end":
                    return _context2.stop();
                }
              }, _callee2, null, [[2, 7]]);
            }));
            return function (_x9) {
              return _ref0.apply(this, arguments);
            };
          }()));
        case 3:
          i += OSRM_LINE_CONCURRENCY;
          _context3.next = 1;
          break;
        case 4:
          incomplete = items.some(function (item) {
            var isLine = item.geometry.type === 'LineString' || item.geometry.type === 'MultiLineString';
            if (!isLine || geometryToPath(item.geometry).length < 2) return false;
            return !byId.has(item.id) && !failed.has(item.id);
          });
          return _context3.abrupt("return", {
            byId: byId,
            byRoute: byRoute,
            failed: failed,
            fallback: fallback,
            aborted: incomplete
          });
        case 5:
        case "end":
          return _context3.stop();
      }
    }, _callee3);
  }));
  return _routeSavedLines.apply(this, arguments);
}
function snapLatLngToCorridors(lat, lng, routedByRoute, preferredRoute) {
  var key = preferredRoute ? normRouteKey(preferredRoute) : '';
  var segs = key && routedByRoute ? routedByRoute.get(key) : undefined;
  if (!(segs !== null && segs !== void 0 && segs.length)) return [lat, lng];
  return (0,osrmCenterline/* projectToNearestPath */.kH)(lat, lng, segs, Number.POSITIVE_INFINITY);
}
function snapInventoryPoint(item, pt, routedByRoute) {
  return snapLatLngToCorridors(pt[0], pt[1], routedByRoute, itemRouteKey(item));
}
function sameLatLng(a, b) {
  return Math.abs(a[0] - b[0]) < 1e-7 && Math.abs(a[1] - b[1]) < 1e-7;
}

/**
 * Pin trên nét đang vẽ cùng mã → `snapped: true`.
 * Lưới 0.01° chiếu ra chính nó (đỉnh km-chain) → chưa tim đường, ẩn.
 */
function osrmPinPlacement(raw, osrmByRoute, routeKey) {
  var _osrmByRoute$get;
  var key = routeKey ? canonRouteKey(routeKey) : '';
  if (!key || !(osrmByRoute !== null && osrmByRoute !== void 0 && (_osrmByRoute$get = osrmByRoute.get(key)) !== null && _osrmByRoute$get !== void 0 && _osrmByRoute$get.length)) {
    return {
      ll: raw,
      snapped: false
    };
  }
  var ll = snapLatLngToCorridors(raw[0], raw[1], osrmByRoute, key);
  if (isCoarseDegreeGrid(raw[0], raw[1]) && sameLatLng(ll, raw)) {
    return {
      ll: raw,
      snapped: false
    };
  }
  return {
    ll: ll,
    snapped: true
  };
}

/**
 * Nét bake (`osrm-bake`) mới là tim đường đã lưu.
 * `route-index` có thể vẫn là dây cột km — không hiện cho đến khi chiếu lên nét đang vẽ.
 */
function itemRouteSnapped(item) {
  var _item$props16;
  var src = String(((_item$props16 = item.props) === null || _item$props16 === void 0 ? void 0 : _item$props16.coordSource) || '').toLowerCase();
  return src === 'osrm-bake';
}

/**
 * Bổ sung hành lang đã bake/index theo mã tuyến pin — ghim đúng tên đường trước live OSRM.
 * Cấm seed km-chain (không đếm «snap tim đường»).
 */
function enrichOsrmByRouteForPins(byRoute, routeKeys) {
  var out = new Map(byRoute || []);
  var _iterator8 = _createForOfIteratorHelper(routeKeys),
    _step8;
  try {
    for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
      var _out$get;
      var raw = _step8.value;
      var key = canonRouteKey(raw);
      if (!key || (_out$get = out.get(key)) !== null && _out$get !== void 0 && _out$get.length) continue;
      var paths = (0,osrmLineIndex/* lookupOsrmPathsByRouteKey */.zp)(key).filter(function (p) {
        return p.length >= 2;
      });
      if (paths.length) out.set(key, paths);
    }
  } catch (err) {
    _iterator8.e(err);
  } finally {
    _iterator8.f();
  }
  return out;
}

/** Lưới Vidagis 0.01° (~1 km) — không phải GPS khảo sát. */
function isCoarseDegreeGrid(lat, lng) {
  var coarse = function coarse(n) {
    return Math.abs(n * 100 - Math.round(n * 100)) < 1e-6;
  };
  return coarse(lat) && coarse(lng);
}
var VN_WEST = [[23.4, 105.15], [22.85, 102.18], [22.4, 102.14], [21.5, 102.9], [21.15, 102.9], [20.7, 103.45], [19.8, 104], [19.2, 104.05], [18.5, 104.5], [17.8, 105.4], [17, 106.1], [16, 106.5], [15.2, 107.2], [14.7, 107.38], [13.8, 107.42], [12.8, 107.5], [11.8, 106.4], [11.2, 105.9], [10.7, 104.8], [10.3, 104.5], [9.2, 104.7], [8.5, 104.8]];
var VN_EAST = [[23.4, 108.2], [22, 107.7], [21.55, 108.12], [21, 107.55], [20.7, 107.05], [20.2, 106.75], [19.8, 106.25], [18.8, 106.05], [18, 106.7], [17.5, 106.9], [16.7, 107.75], [16.1, 108.5], [15.4, 109.1], [14.8, 109.22], [14.2, 109.38], [13.8, 109.42], [13.1, 109.48], [12.7, 109.45], [12.2, 109.38], [11.6, 109.28], [11.1, 108.85], [10.9, 108.32], [10.5, 107.5], [10.35, 107.28], [10, 106.95], [9.5, 106.7], [9, 105.95], [8.6, 105.35], [8.4, 105.1]];
function edgeLng(lat, ring, pick) {
  var last = ring[ring.length - 1];
  if (lat >= ring[0][0]) return ring[0][pick];
  if (lat <= last[0]) return last[pick];
  for (var i = 1; i < ring.length; i += 1) {
    var a = ring[i - 1];
    var b = ring[i];
    if (lat <= a[0] && lat >= b[0]) {
      var span = a[0] - b[0];
      var t = span < 1e-9 ? 0 : (a[0] - lat) / span;
      return a[pick] + (b[pick] - a[pick]) * t;
    }
  }
  return ring[0][pick];
}
function inVietnamMainland(lat, lng) {
  if (lat < 8.4 || lat > 23.4 || lng < 102.14 || lng > 109.46) return false;
  if (lng >= 109.4 && lat < 13.1) return false;
  var west = edgeLng(lat, VN_WEST, 1);
  var east = edgeLng(lat, VN_EAST, 1);
  return lng + 1e-9 >= west && lng - 1e-9 <= east;
}

/** Bỏ đỉnh ngoài đất liền. <70% trên đất / <2 điểm → không vẽ (cấm chord ra biển). */
function landReadyPath(path) {
  if (path.length < 2) return null;
  var land = path.filter(function (_ref3) {
    var _ref4 = (0,slicedToArray/* default */.A)(_ref3, 2),
      lat = _ref4[0],
      lng = _ref4[1];
    return inVietnamMainland(lat, lng);
  });
  if (land.length < 2) return null;
  if (land.length < path.length * 0.7) return null;
  return land;
}
function pathFullyInView(path, inView) {
  return path.length >= 2 && path.every(function (_ref5) {
    var _ref6 = (0,slicedToArray/* default */.A)(_ref5, 2),
      lat = _ref6[0],
      lng = _ref6[1];
    return inView(lat, lng);
  });
}

/** Path bbox chồng viewport — nét cắt view nhưng đỉnh GPS ngoài pad vẫn giữ (zoom sát). */
function pathBboxOverlapsBounds(path, b) {
  var padRatio = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0.35;
  var minPad = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0.02;
  if (path.length < 2) return false;
  var minLat = path[0][0];
  var maxLat = path[0][0];
  var minLng = path[0][1];
  var maxLng = path[0][1];
  var _iterator9 = _createForOfIteratorHelper(path),
    _step9;
  try {
    for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
      var _step9$value = (0,slicedToArray/* default */.A)(_step9.value, 2),
        lat = _step9$value[0],
        lng = _step9$value[1];
      minLat = Math.min(minLat, lat);
      maxLat = Math.max(maxLat, lat);
      minLng = Math.min(minLng, lng);
      maxLng = Math.max(maxLng, lng);
    }
  } catch (err) {
    _iterator9.e(err);
  } finally {
    _iterator9.f();
  }
  var w = b.getWest();
  var e = b.getEast();
  var s = b.getSouth();
  var n = b.getNorth();
  var dx = Math.max(minPad, (e - w) * padRatio);
  var dy = Math.max(minPad, (n - s) * padRatio);
  return maxLng >= w - dx && minLng <= e + dx && maxLat >= s - dy && minLat <= n + dy;
}

/** Giữ đỉnh trong view + 1 đỉnh đệm — SVG ngắn khi tuyến dài cắt viewport. */
function clipPathToView(path, inView) {
  if (path.length < 2) return [];
  var keep = path.map(function (p, i) {
    if (inView(p[0], p[1])) return true;
    if (i > 0 && inView(path[i - 1][0], path[i - 1][1])) return true;
    if (i < path.length - 1 && inView(path[i + 1][0], path[i + 1][1])) return true;
    return false;
  });
  var out = [];
  for (var i = 0; i < path.length; i += 1) {
    if (keep[i]) out.push(path[i]);
  }
  return out.length >= 2 ? out : [];
}

/**
 * Survey GPS, hoặc lưới 0.01° **đã ghim** lên nét cùng mã tuyến.
 * Có mã tuyến mà chưa snap → ẩn (chờ corridor đúng tên đường — cấm pin raw/ngẫu nhiên).
 */
function shouldShowInventoryPin(raw) {
  var snapped = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : raw;
  var opts = arguments.length > 2 ? arguments[2] : undefined;
  var o = typeof opts === 'boolean' ? {
    hasRouteCorridor: opts,
    placedOnRoute: opts
  } : opts || {};
  var placed = o.placedOnRoute === true;
  if (!inVietnamMainland(snapped[0], snapped[1])) return false;
  if (o.hasRouteKey && !placed) return false;
  if (isCoarseDegreeGrid(raw[0], raw[1]) && !placed) return false;
  return true;
}

/** Geometry vẽ = path đã OSRM. Fail / pending → path rỗng (caller không addLayer). */
function snappedLinePath(itemId, waypoints, routed) {
  if (routed.failed.has(itemId)) return {
    path: waypoints,
    snapped: false
  };
  var routedPath = routed.byId.get(itemId);
  if (routedPath && routedPath.length >= 2) return {
    path: routedPath,
    snapped: true
  };
  return {
    path: [],
    snapped: false
  };
}
function latLngPairsFromDraw(raw) {
  var flat = (Array.isArray(raw) ? raw : []).flat(2);
  return flat.map(function (pt) {
    var lat = Number(pt === null || pt === void 0 ? void 0 : pt.lat);
    var lng = Number(pt === null || pt === void 0 ? void 0 : pt.lng);
    return Number.isFinite(lat) && Number.isFinite(lng) ? [lat, lng] : null;
  }).filter(function (p) {
    return p != null;
  });
}

/** Draw CREATED: Point → nearest; LineString → match/route. Polygon giữ nguyên. */
function snapDraftLayer(_x7) {
  return _snapDraftLayer.apply(this, arguments);
}

/** CREATED: snap xong mới trả geometry — cấm addLayer nét thẳng rồi mới setLatLngs. */
function _snapDraftLayer() {
  _snapDraftLayer = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime.mark(function _callee4(layer) {
    var _snap$toGeoJSON2;
    var snap, _snap$toGeoJSON$geome, _snap$toGeoJSON, ll, _yield$snapPointToStr, _yield$snapPointToStr2, la, ln, geom, geomType, raw, _snap$toGeoJSON$geome2, _snap$toGeoJSON3, routed;
    return _regeneratorRuntime.wrap(function (_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          snap = layer;
          if (!(typeof snap.getLatLng === 'function' && typeof snap.setLatLng === 'function')) {
            _context4.next = 2;
            break;
          }
          ll = snap.getLatLng();
          _context4.next = 1;
          return snapPointToStreet(ll.lat, ll.lng);
        case 1:
          _yield$snapPointToStr = _context4.sent;
          _yield$snapPointToStr2 = gisDrawHelpers_slicedToArray(_yield$snapPointToStr, 2);
          la = _yield$snapPointToStr2[0];
          ln = _yield$snapPointToStr2[1];
          snap.setLatLng([la, ln]);
          return _context4.abrupt("return", (_snap$toGeoJSON$geome = (_snap$toGeoJSON = snap.toGeoJSON) === null || _snap$toGeoJSON === void 0 || (_snap$toGeoJSON = _snap$toGeoJSON.call(snap)) === null || _snap$toGeoJSON === void 0 ? void 0 : _snap$toGeoJSON.geometry) !== null && _snap$toGeoJSON$geome !== void 0 ? _snap$toGeoJSON$geome : null);
        case 2:
          geom = (_snap$toGeoJSON2 = snap.toGeoJSON) === null || _snap$toGeoJSON2 === void 0 || (_snap$toGeoJSON2 = _snap$toGeoJSON2.call(snap)) === null || _snap$toGeoJSON2 === void 0 ? void 0 : _snap$toGeoJSON2.geometry;
          geomType = geom === null || geom === void 0 ? void 0 : geom.type;
          if (!((geomType === 'LineString' || geomType === 'MultiLineString') && typeof snap.getLatLngs === 'function' && typeof snap.setLatLngs === 'function')) {
            _context4.next = 4;
            break;
          }
          raw = latLngPairsFromDraw(snap.getLatLngs());
          if (!(raw.length >= 2)) {
            _context4.next = 4;
            break;
          }
          _context4.next = 3;
          return routeAlongStreets(raw);
        case 3:
          routed = _context4.sent;
          snap.setLatLngs(routed);
          return _context4.abrupt("return", (_snap$toGeoJSON$geome2 = (_snap$toGeoJSON3 = snap.toGeoJSON) === null || _snap$toGeoJSON3 === void 0 || (_snap$toGeoJSON3 = _snap$toGeoJSON3.call(snap)) === null || _snap$toGeoJSON3 === void 0 ? void 0 : _snap$toGeoJSON3.geometry) !== null && _snap$toGeoJSON$geome2 !== void 0 ? _snap$toGeoJSON$geome2 : null);
        case 4:
          return _context4.abrupt("return", geom !== null && geom !== void 0 ? geom : null);
        case 5:
        case "end":
          return _context4.stop();
      }
    }, _callee4);
  }));
  return _snapDraftLayer.apply(this, arguments);
}
function snapDraftBeforeShow(_x8) {
  return _snapDraftBeforeShow.apply(this, arguments);
}
function _snapDraftBeforeShow() {
  _snapDraftBeforeShow = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime.mark(function _callee5(layer) {
    var _toGeoJSON$geometry2, _toGeoJSON2, _ref1;
    var raw, geometry, _t3;
    return _regeneratorRuntime.wrap(function (_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          raw = (_toGeoJSON$geometry2 = (_toGeoJSON2 = (_ref1 = layer).toGeoJSON) === null || _toGeoJSON2 === void 0 || (_toGeoJSON2 = _toGeoJSON2.call(_ref1)) === null || _toGeoJSON2 === void 0 ? void 0 : _toGeoJSON2.geometry) !== null && _toGeoJSON$geometry2 !== void 0 ? _toGeoJSON$geometry2 : null;
          _context5.prev = 1;
          _context5.next = 2;
          return snapDraftLayer(layer);
        case 2:
          geometry = _context5.sent;
          return _context5.abrupt("return", {
            geometry: geometry !== null && geometry !== void 0 ? geometry : raw,
            snapped: geometry != null
          });
        case 3:
          _context5.prev = 3;
          _t3 = _context5["catch"](1);
          return _context5.abrupt("return", {
            geometry: raw,
            snapped: false
          });
        case 4:
        case "end":
          return _context5.stop();
      }
    }, _callee5, null, [[1, 3]]);
  }));
  return _snapDraftBeforeShow.apply(this, arguments);
}
function featureToSaved(feature) {
  var p = feature.properties || {};
  var geom = feature.geometry;
  if (!(geom !== null && geom !== void 0 && geom.type)) return null;
  var rawLayer = String(p.layerCode || p.layer || '');
  var layerCode = LIST_ONLY_LAYERS.has(rawLayer) ? String(p.layerCode || '') : rawLayer;
  if (!layerCode) return null;
  var id = String(feature.id || p.id || '');
  if (!id) return null;
  return {
    id: id,
    code: String(p.code || ''),
    name: String(p.name || p.title || ''),
    layerCode: layerCode,
    geometry: geom,
    props: gisDrawHelpers_objectSpread(gisDrawHelpers_objectSpread({}, p), {}, {
      source: p.source,
      sourceKind: p.sourceKind
    }),
    at: new Date().toISOString()
  };
}
function tagDrawingLayer(layer, drawingId) {
  layer.drawingId = drawingId;
}
function drawingIdOf(layer) {
  return layer.drawingId;
}
function geometryOfLayer(layer) {
  var _toGeoJSON$geometry, _toGeoJSON, _ref7;
  return (_toGeoJSON$geometry = (_toGeoJSON = (_ref7 = layer).toGeoJSON) === null || _toGeoJSON === void 0 || (_toGeoJSON = _toGeoJSON.call(_ref7)) === null || _toGeoJSON === void 0 ? void 0 : _toGeoJSON.geometry) !== null && _toGeoJSON$geometry !== void 0 ? _toGeoJSON$geometry : null;
}

/** Leaflet.Draw Edit/Delete → persist local saved items. */
function bindDrawEditPersist(map, ctx) {
  var snapshot = function snapshot(_e) {
    if (!ctx.editSnapshotRef.current) {
      ctx.editSnapshotRef.current = ctx.savedRef.current.map(function (s) {
        return gisDrawHelpers_objectSpread({}, s);
      });
    }
  };
  map.on('draw:editstart', snapshot);
  map.on('draw:deletestart', snapshot);
  map.on('draw:edited', function (e) {
    var layers = e.layers;
    if (!(layers !== null && layers !== void 0 && layers.eachLayer)) return;
    var next = ctx.savedRef.current.slice();
    var changed = false;
    layers.eachLayer(function (layer) {
      var id = drawingIdOf(layer);
      var geom = geometryOfLayer(layer);
      if (!id || !geom) return;
      var idx = next.findIndex(function (s) {
        return s.id === id;
      });
      if (idx < 0) return;
      next[idx] = gisDrawHelpers_objectSpread(gisDrawHelpers_objectSpread({}, next[idx]), {}, {
        geometry: geom,
        at: new Date().toISOString()
      });
      changed = true;
    });
    if (changed) ctx.applySaved(next);
  });
  map.on('draw:deleted', function (e) {
    var layers = e.layers;
    if (!(layers !== null && layers !== void 0 && layers.eachLayer)) return;
    var ids = new Set();
    layers.eachLayer(function (layer) {
      var id = drawingIdOf(layer);
      if (id) ids.add(id);
    });
    if (!ids.size) return;
    ctx.applySaved(ctx.savedRef.current.filter(function (s) {
      return !ids.has(s.id);
    }));
  });
}
function layersFromApi(rows, fallback) {
  if (!rows.length) return fallback;
  return rows.map(function (r) {
    return {
      code: r.value,
      name: r.label,
      geom: r.geomType === 'Polygon' || r.geomType === 'LineString' ? r.geomType : 'Point'
    };
  });
}
function pathToLineString(path) {
  return {
    type: 'LineString',
    coordinates: path.map(function (_ref8) {
      var _ref9 = gisDrawHelpers_slicedToArray(_ref8, 2),
        lat = _ref9[0],
        lng = _ref9[1];
      return [lng, lat];
    })
  };
}
function bearingDeg(a, b) {
  var toRad = function toRad(d) {
    return d * Math.PI / 180;
  };
  var toDeg = function toDeg(r) {
    return r * 180 / Math.PI;
  };
  var y = Math.sin(toRad(b[1] - a[1])) * Math.cos(toRad(b[0]));
  var x = Math.cos(toRad(a[0])) * Math.sin(toRad(b[0])) - Math.sin(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.cos(toRad(b[1] - a[1]));
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}
function compassLabel(deg) {
  var dirs = ['Bắc', 'Đông Bắc', 'Đông', 'Đông Nam', 'Nam', 'Tây Nam', 'Tây', 'Tây Bắc'];
  return dirs[Math.round(deg / 45) % 8];
}
function mergeLineGeometries(geoms) {
  var lines = [];
  geoms.forEach(function (g) {
    if (g.type === 'LineString' && Array.isArray(g.coordinates)) {
      lines.push(g.coordinates);
    }
    if (g.type === 'MultiLineString' && Array.isArray(g.coordinates)) {
      g.coordinates.forEach(function (ln) {
        return lines.push(ln);
      });
    }
  });
  if (!lines.length) return null;
  return lines.length === 1 ? {
    type: 'LineString',
    coordinates: lines[0]
  } : {
    type: 'MultiLineString',
    coordinates: lines
  };
}

/** Split a lat/lng path into ~stepM segments (client GIS tool). */
function splitPathEveryMeters(path, stepM) {
  if (path.length < 2 || stepM <= 0) return path.length ? [path] : [];
  var segs = [];
  var cur = [path[0]];
  var acc = 0;
  for (var i = 1; i < path.length; i += 1) {
    var a = cur[cur.length - 1];
    var b = path[i];
    var rem = haversineM(a, b);
    while (acc + rem >= stepM && rem > 1e-6) {
      var t = (stepM - acc) / rem;
      var p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      cur.push(p);
      segs.push(cur);
      cur = [p];
      acc = 0;
      a = p;
      rem = haversineM(a, b);
    }
    cur.push(b);
    acc += rem;
  }
  if (cur.length >= 2) segs.push(cur);
  return segs;
}
function drawToolbarClass(kind) {
  if (kind === 'marker') return 'leaflet-draw-draw-marker';
  if (kind === 'polygon') return 'leaflet-draw-draw-polygon';
  return 'leaflet-draw-draw-polyline';
}

/** Tắt handler đang mở — bấm Hủy trên thanh Leaflet.Draw (Xong / Hoàn tác / Hủy). */
function disableLeafletDrawUi(map) {
  var _map$getContainer;
  var cancel = (_map$getContainer = map.getContainer) === null || _map$getContainer === void 0 || (_map$getContainer = _map$getContainer.call(map)) === null || _map$getContainer === void 0 ? void 0 : _map$getContainer.querySelector('.leaflet-draw-actions li:last-child a');
  cancel === null || cancel === void 0 || cancel.click();
}

/**
 * Bật vẽ/đo bằng nút toolbar Leaflet.Draw sẵn có — hiện Xong / Hoàn tác / Hủy.
 * Fallback: `new L.Draw.*` nếu toolbar chưa mount.
 */
function startLeafletDraw(map, kind, options) {
  var _map$getContainer2;
  var root = (_map$getContainer2 = map.getContainer) === null || _map$getContainer2 === void 0 ? void 0 : _map$getContainer2.call(map);
  disableLeafletDrawUi(map);
  var btn = root === null || root === void 0 ? void 0 : root.querySelector(".".concat(drawToolbarClass(kind)));
  if (btn) {
    btn.click();
    return {
      enable: function enable() {
        return btn.click();
      },
      disable: function disable() {
        return disableLeafletDrawUi(map);
      }
    };
  }
  var DrawNs = window.L.Draw;
  if (!DrawNs) return null;
  var Ctor = kind === 'marker' ? DrawNs.Marker : kind === 'polygon' ? DrawNs.Polygon : DrawNs.Polyline;
  if (!Ctor) return null;
  var clean = gisDrawHelpers_objectSpread({}, options || {});
  Object.keys(clean).forEach(function (k) {
    if (clean[k] === undefined) delete clean[k];
  });
  var handler = new Ctor(map, clean);
  handler.enable();
  return handler;
}

/***/ }

}]);
//# sourceMappingURL=992.f064d2fc.linm-rmms-gis.js.map