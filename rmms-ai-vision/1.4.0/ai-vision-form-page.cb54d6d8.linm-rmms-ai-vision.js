"use strict";
(self["webpackChunkrmms_ai_vision"] = self["webpackChunkrmms_ai_vision"] || []).push([[819],{

/***/ 6563
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport */ AiVisionFormPage_AiVisionFormPage)
});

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
// EXTERNAL MODULE: ./node_modules/react-router/dist/index.js
var dist = __webpack_require__(7767);
// EXTERNAL MODULE: ./node_modules/react-router-dom/dist/index.js
var react_router_dom_dist = __webpack_require__(4976);
// EXTERNAL MODULE: ./src/router/useShellPageTitle.ts
var useShellPageTitle = __webpack_require__(7619);
// EXTERNAL MODULE: ./src/router/navigateInAppPath.ts
var navigateInAppPath = __webpack_require__(2381);
// EXTERNAL MODULE: ./node_modules/@linm-soft-org/linm-web-common-components/dist/index.js + 593 modules
var linm_web_common_components_dist = __webpack_require__(2348);
// EXTERNAL MODULE: ./src/pages/buildRmmsGenericToolbar.tsx
var buildRmmsGenericToolbar = __webpack_require__(5503);
// EXTERNAL MODULE: ./src/services/aiVision/aiVisionService.ts + 1 modules
var aiVisionService = __webpack_require__(4092);
// EXTERNAL MODULE: ./src/services/aiVision/frameUpload.ts
var frameUpload = __webpack_require__(9443);
// EXTERNAL MODULE: ./src/demo/aiVisionStore.ts + 1 modules
var aiVisionStore = __webpack_require__(1218);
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./src/pages/AiVisionFormPage/AiVisionFormPage.module.css
var AiVisionFormPage_module = __webpack_require__(6658);
;// ./src/pages/AiVisionFormPage/AiVisionFormPage.module.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(AiVisionFormPage_module/* default */.A, options);




       /* harmony default export */ const AiVisionFormPage_AiVisionFormPage_module = (AiVisionFormPage_module/* default */.A && AiVisionFormPage_module/* default */.A.locals ? AiVisionFormPage_module/* default */.A.locals : undefined);

// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(4848);
;// ./src/pages/AiVisionFormPage/AiVisionFormPage.tsx




function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;










var REQUIRED = ['defectClass', 'score', 'severity', 'status', 'engine', 'sectionId'];
var frameUploadApi = (0,frameUpload/* createFrameUploadApi */.lu)();
var AiVisionFormPage = function AiVisionFormPage() {
  var _form$lat, _form$lng, _form$pciSnapshot;
  var _useParams = (0,dist/* useParams */.g)(),
    id = _useParams.id;
  var _useSearchParams = (0,react_router_dom_dist/* useSearchParams */.ok)(),
    _useSearchParams2 = (0,slicedToArray/* default */.A)(_useSearchParams, 1),
    searchParams = _useSearchParams2[0];
  var navigate = (0,navigateInAppPath/* useInAppNavigate */.lc)();
  var copyFrom = searchParams.get('copyFrom');
  var modeParam = searchParams.get('mode');
  var mode = (0,external_react_.useMemo)(function () {
    if (!id || id === 'new') return copyFrom ? 'copy' : 'create';
    if (modeParam === 'edit') return 'edit';
    return 'view';
  }, [id, copyFrom, modeParam]);
  var readOnly = mode === 'view';
  var _useState = (0,external_react_.useState)(_objectSpread({}, aiVisionStore/* EMPTY_FORM */.z3)),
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
  var _useState9 = (0,external_react_.useState)(true),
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
  var _useState13 = (0,external_react_.useState)([]),
    _useState14 = (0,slicedToArray/* default */.A)(_useState13, 2),
    frameItems = _useState14[0],
    setFrameItems = _useState14[1];
  var _useLeaveConfirm = (0,linm_web_common_components_dist/* useLeaveConfirm */.b5S)({
      isDirty: dirty && !readOnly
    }),
    guardedNavigate = _useLeaveConfirm.guardedNavigate,
    leaveConfirmModalProps = _useLeaveConfirm.leaveConfirmModalProps;
  (0,external_react_.useEffect)(function () {
    var cancelled = false;
    var boot = /*#__PURE__*/function () {
      var _ref = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
        var _dto$imageFileId, _dto$routeLabel, _dto$bboxJson, _dto$imageUrl, _dto$modelVersion, _dto$sourceKind, _dto$note, _dto$incidentCode, _dto$updatedAt, sourceId, dto, imageFileId, _t;
        return regenerator_default().wrap(function (_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              setLoading(true);
              _context.prev = 1;
              setDirty(false);
              if (!(mode === 'create')) {
                _context.next = 2;
                break;
              }
              setCurrentId(null);
              setForm(_objectSpread(_objectSpread({}, aiVisionStore/* EMPTY_FORM */.z3), {}, {
                code: (0,aiVisionStore/* genCode */.u8)((0,aiVisionStore/* loadRows */.kh)()),
                detectedAt: new Date().toISOString(),
                updatedAt: '',
                imageFileId: '',
                imageUrl: ''
              }));
              setFrameItems([]);
              return _context.abrupt("return");
            case 2:
              sourceId = mode === 'copy' ? copyFrom : id;
              if (sourceId) {
                _context.next = 3;
                break;
              }
              guardedNavigate(function () {
                return navigate('/ai-kd');
              });
              return _context.abrupt("return");
            case 3:
              _context.next = 4;
              return aiVisionService/* aiVisionService */.G.getById(sourceId);
            case 4:
              dto = _context.sent;
              if (!cancelled) {
                _context.next = 5;
                break;
              }
              return _context.abrupt("return");
            case 5:
              imageFileId = mode === 'copy' ? '' : ((_dto$imageFileId = dto.imageFileId) !== null && _dto$imageFileId !== void 0 ? _dto$imageFileId : '').toString();
              setCurrentId(mode === 'copy' ? null : dto.id);
              setForm({
                code: mode === 'copy' ? (0,aiVisionStore/* genCode */.u8)((0,aiVisionStore/* loadRows */.kh)()) : dto.code,
                defectClass: dto.defectClass,
                score: dto.score,
                severity: dto.severity,
                status: mode === 'copy' ? 'Draft' : dto.status,
                lat: dto.lat,
                lng: dto.lng,
                sectionId: dto.sectionId,
                routeLabel: (_dto$routeLabel = dto.routeLabel) !== null && _dto$routeLabel !== void 0 ? _dto$routeLabel : '',
                bboxJson: (_dto$bboxJson = dto.bboxJson) !== null && _dto$bboxJson !== void 0 ? _dto$bboxJson : '',
                imageUrl: mode === 'copy' ? '' : (_dto$imageUrl = dto.imageUrl) !== null && _dto$imageUrl !== void 0 ? _dto$imageUrl : '',
                imageFileId: imageFileId,
                modelVersion: (_dto$modelVersion = dto.modelVersion) !== null && _dto$modelVersion !== void 0 ? _dto$modelVersion : '',
                engine: dto.engine,
                pciSnapshot: dto.pciSnapshot,
                sourceKind: (_dto$sourceKind = dto.sourceKind) !== null && _dto$sourceKind !== void 0 ? _dto$sourceKind : 'manual',
                note: (_dto$note = dto.note) !== null && _dto$note !== void 0 ? _dto$note : '',
                incidentCode: mode === 'copy' ? '' : (_dto$incidentCode = dto.incidentCode) !== null && _dto$incidentCode !== void 0 ? _dto$incidentCode : '',
                detectedAt: mode === 'copy' ? new Date().toISOString() : dto.detectedAt,
                updatedAt: (_dto$updatedAt = dto.updatedAt) !== null && _dto$updatedAt !== void 0 ? _dto$updatedAt : '',
                isActive: dto.isActive !== false
              });
              setFrameItems((0,frameUpload/* uploadItemsFromImageFileId */.gQ)(imageFileId));
              _context.next = 7;
              break;
            case 6:
              _context.prev = 6;
              _t = _context["catch"](1);
              if (!cancelled) guardedNavigate(function () {
                return navigate('/ai-kd');
              });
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
        return _ref.apply(this, arguments);
      };
    }();
    void boot();
    return function () {
      cancelled = true;
    };
  }, [mode, id, copyFrom, guardedNavigate, navigate]);
  var updateField = function updateField(key, value) {
    setForm(function (prev) {
      var next = _objectSpread(_objectSpread({}, prev), {}, (0,defineProperty/* default */.A)({}, key, value));
      if (key === 'defectClass' || key === 'score') {
        next.severity = (0,aiVisionStore/* severityFromClass */.un)(key === 'defectClass' ? String(value) : next.defectClass, key === 'score' ? Number(value) : next.score);
      }
      if (key === 'engine') {
        next.modelVersion = value === 'P2' ? 'onnx-rmms-v1' : 'gpt-4o-vision';
      }
      return next;
    });
    setDirty(true);
    setInvalid(function (prev) {
      var next = new Set(prev);
      next.delete(key);
      return next;
    });
  };
  var onFrameChange = function onFrameChange(items) {
    setFrameItems(items);
    var imageFileId = (0,frameUpload/* imageFileIdFromUploadItems */.eK)(items);
    setForm(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, {
        imageFileId: imageFileId,
        imageUrl: imageFileId ? "files://".concat(imageFileId) : prev.imageUrl.startsWith('files://') ? '' : prev.imageUrl
      });
    });
    setDirty(true);
  };
  var validate = function validate() {
    var bad = new Set();
    REQUIRED.forEach(function (key) {
      var val = form[key];
      if (val === '' || val == null || typeof val === 'string' && !val.trim()) {
        bad.add(key);
      }
      if (key === 'score' && (Number.isNaN(Number(val)) || Number(val) < 0 || Number(val) > 1)) {
        bad.add(key);
      }
    });
    setInvalid(bad);
    setShowBanner(bad.size > 0);
    return bad.size === 0;
  };
  var handleSave = /*#__PURE__*/function () {
    var _ref2 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2() {
      var imageFileId, payload;
      return regenerator_default().wrap(function (_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            if (validate()) {
              _context2.next = 1;
              break;
            }
            return _context2.abrupt("return");
          case 1:
            setSaving(true);
            _context2.prev = 2;
            imageFileId = (0,frameUpload/* imageFileIdFromUploadItems */.eK)(frameItems) || form.imageFileId.trim();
            payload = {
              defectClass: form.defectClass,
              score: Number(form.score),
              severity: form.severity,
              status: form.status,
              engine: form.engine,
              sectionId: form.sectionId,
              routeLabel: form.routeLabel.trim(),
              lat: form.lat,
              lng: form.lng,
              pciSnapshot: form.pciSnapshot,
              modelVersion: form.modelVersion,
              bboxJson: form.bboxJson,
              imageUrl: imageFileId ? "files://".concat(imageFileId) : form.imageUrl || undefined,
              imageFileId: imageFileId || undefined,
              note: form.note,
              incidentCode: form.incidentCode,
              sourceKind: form.sourceKind,
              detectedAt: form.detectedAt
            };
            if (!(mode === 'edit' && currentId)) {
              _context2.next = 4;
              break;
            }
            _context2.next = 3;
            return aiVisionService/* aiVisionService */.G.update(currentId, payload);
          case 3:
            _context2.next = 5;
            break;
          case 4:
            _context2.next = 5;
            return aiVisionService/* aiVisionService */.G.create(payload);
          case 5:
            setDirty(false);
            navigate('/ai-kd');
          case 6:
            _context2.prev = 6;
            setSaving(false);
            return _context2.finish(6);
          case 7:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[2,, 6, 7]]);
    }));
    return function handleSave() {
      return _ref2.apply(this, arguments);
    };
  }();
  var handleCreateIncident = /*#__PURE__*/function () {
    var _ref3 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3() {
      var dto;
      return regenerator_default().wrap(function (_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            if (currentId) {
              _context3.next = 1;
              break;
            }
            return _context3.abrupt("return");
          case 1:
            setSaving(true);
            _context3.prev = 2;
            _context3.next = 3;
            return aiVisionService/* aiVisionService */.G.createIncident(currentId);
          case 3:
            dto = _context3.sent;
            setForm(function (prev) {
              return _objectSpread(_objectSpread({}, prev), {}, {
                status: dto.status,
                incidentCode: dto.incidentCode
              });
            });
          case 4:
            _context3.prev = 4;
            setSaving(false);
            return _context3.finish(4);
          case 5:
          case "end":
            return _context3.stop();
        }
      }, _callee3, null, [[2,, 4, 5]]);
    }));
    return function handleCreateIncident() {
      return _ref3.apply(this, arguments);
    };
  }();
  var title = mode === 'create' ? 'Tạo mới phát hiện' : mode === 'copy' ? 'Sao chép phát hiện' : mode === 'edit' ? "S\u1EEDa \u2014 ".concat(form.code) : "Xem \u2014 ".concat(form.code);
  (0,useShellPageTitle/* useShellPageTitle */.D)(title);
  var fieldClass = function fieldClass(key) {
    return [AiVisionFormPage_AiVisionFormPage_module.field, invalid.has(key) ? AiVisionFormPage_AiVisionFormPage_module.fieldInvalid : ''].filter(Boolean).join(' ');
  };
  var goList = function goList() {
    return guardedNavigate(function () {
      return navigate('/ai-kd');
    });
  };
  if (loading) {
    return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: AiVisionFormPage_AiVisionFormPage_module.page,
      "data-testid": "rmms-ai-vision-form-page",
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: AiVisionFormPage_AiVisionFormPage_module.shell,
        children: [(0,buildRmmsGenericToolbar/* buildRmmsDetailToolbar */.aX)({
          testIdPrefix: 'rmms-ai-vision-form',
          onBack: goList,
          backLabel: 'Quay lại'
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: AiVisionFormPage_AiVisionFormPage_module.headingRow,
          children: /*#__PURE__*/(0,jsx_runtime.jsx)("h2", {
            className: AiVisionFormPage_AiVisionFormPage_module.title,
            children: "\u0110ang t\u1EA3i\u2026"
          })
        })]
      })
    });
  }
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: AiVisionFormPage_AiVisionFormPage_module.page,
    "data-testid": "rmms-ai-vision-form-page",
    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: AiVisionFormPage_AiVisionFormPage_module.shell,
      "data-testid": "ai-vision-form-shell",
      children: [(0,buildRmmsGenericToolbar/* buildRmmsDetailToolbar */.aX)({
        testIdPrefix: 'rmms-ai-vision-form',
        onBack: goList,
        backLabel: 'Quay lại',
        right: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: AiVisionFormPage_AiVisionFormPage_module.toolbarActions,
          children: [!readOnly && /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
            variant: "primary",
            title: "L\u01B0u",
            onClick: function onClick() {
              return void handleSave();
            },
            loading: saving,
            "data-testid": "ai-vision-btn-save",
            children: "L\u01B0u"
          }), mode === 'view' && currentId && /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
            variant: "secondary",
            title: "S\u1EEDa",
            onClick: function onClick() {
              return navigate("/ai-kd/".concat(currentId, "?mode=edit"));
            },
            "data-testid": "ai-vision-btn-to-edit",
            children: "S\u1EEDa"
          }), mode === 'view' && currentId && form.severity === 'Critical' && form.status === 'Draft' && /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* Button */.$nd, {
            variant: "primary",
            title: "T\u1EA1o V\u1EA5n \u0111\u1EC1",
            onClick: function onClick() {
              return void handleCreateIncident();
            },
            loading: saving,
            "data-testid": "ai-vision-btn-incident",
            children: "T\u1EA1o V\u1EA5n \u0111\u1EC1"
          })]
        })
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: AiVisionFormPage_AiVisionFormPage_module.headingRow,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h2", {
          className: AiVisionFormPage_AiVisionFormPage_module.title,
          children: title
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: AiVisionFormPage_AiVisionFormPage_module.badge,
          children: aiVisionStore/* FORM_MODE_LABELS */.Hq[mode]
        })]
      }), form.severity === 'Critical' && form.status === 'Draft' && /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: AiVisionFormPage_AiVisionFormPage_module.critBanner,
        children: "Nghi\xEAm tr\u1ECDng \u2014 c\xF3 th\u1EC3 t\u1EA1o V\u1EA5n \u0111\u1EC1 (m\xE3 VI-*) t\u1EEB ph\xE1t hi\u1EC7n n\xE0y."
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: "".concat(AiVisionFormPage_AiVisionFormPage_module.banner, " ").concat(showBanner ? AiVisionFormPage_AiVisionFormPage_module.bannerOn : ''),
        children: "Vui l\xF2ng nh\u1EADp \u0111\u1EE7 c\xE1c tr\u01B0\u1EDDng b\u1EAFt bu\u1ED9c (\u0111\xE1nh d\u1EA5u *)."
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: AiVisionFormPage_AiVisionFormPage_module.sections,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
          "data-zone": "upload",
          "data-testid": "ai-vision-form-attach",
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
            className: AiVisionFormPage_AiVisionFormPage_module.sectionTitle,
            children: "\u1EA2nh hi\u1EC7n tr\u1EA1ng"
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: AiVisionFormPage_AiVisionFormPage_module.frameUpload,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* LinImageUpload */.oHE, {
              purpose: "ai-vision-frame",
              product: "rmms",
              entityType: "ai-vision-detection",
              entityId: currentId !== null && currentId !== void 0 ? currentId : undefined,
              items: frameItems,
              onChange: readOnly ? function () {
                return undefined;
              } : onFrameChange,
              maxFiles: frameUpload/* FRAME_MEDIA_MAX */.mc,
              maxBytes: frameUpload/* FRAME_IMAGE_MAX_BYTES */.P7,
              accept: frameUpload/* FRAME_MEDIA_ACCEPT */.Cb,
              disabled: readOnly,
              labels: frameUpload/* FRAME_MEDIA_LABELS */.hG,
              client: frameUploadApi,
              testId: "ai-vision-field-attachFrame"
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
            type: "hidden",
            value: form.imageFileId,
            readOnly: true,
            "data-testid": "ai-vision-field-imageFileId"
          }), form.imageUrl ? /*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
            className: AiVisionFormPage_AiVisionFormPage_module.frameMeta,
            "data-testid": "ai-vision-field-imageUrl",
            children: ["Preview:", ' ', form.imageUrl.startsWith('files://') ? form.imageFileId || '—' : form.imageUrl]
          }) : null]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
            className: AiVisionFormPage_AiVisionFormPage_module.sectionTitle,
            children: "K\u1EBFt qu\u1EA3 AI"
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: AiVisionFormPage_AiVisionFormPage_module.fields,
            "data-form-cols": "5",
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: fieldClass('code'),
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("label", {
                className: AiVisionFormPage_AiVisionFormPage_module.label,
                children: "M\xE3 (DET)"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                className: AiVisionFormPage_AiVisionFormPage_module.input,
                value: form.code,
                readOnly: true,
                "data-testid": "ai-vision-field-code"
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: fieldClass('status'),
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("label", {
                className: AiVisionFormPage_AiVisionFormPage_module.label,
                children: "Tr\u1EA1ng th\xE1i *"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("select", {
                className: AiVisionFormPage_AiVisionFormPage_module.select,
                value: form.status,
                onChange: function onChange(e) {
                  return updateField('status', e.target.value);
                },
                disabled: readOnly,
                "data-testid": "ai-vision-field-status",
                children: aiVisionStore/* STATUSES */.f.map(function (s) {
                  return /*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                    value: s,
                    children: (0,aiVisionStore/* statusLabel */.Rh)(s)
                  }, s);
                })
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: AiVisionFormPage_AiVisionFormPage_module.fieldError,
                children: "B\u1EAFt bu\u1ED9c"
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: fieldClass('defectClass'),
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("label", {
                className: AiVisionFormPage_AiVisionFormPage_module.label,
                children: "Lo\u1EA1i h\u01B0 h\u1ECFng *"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("select", {
                className: AiVisionFormPage_AiVisionFormPage_module.select,
                value: form.defectClass,
                onChange: function onChange(e) {
                  return updateField('defectClass', e.target.value);
                },
                disabled: readOnly,
                "data-testid": "ai-vision-field-class",
                children: aiVisionStore/* DEFECT_CLASSES */.J1.map(function (t) {
                  return /*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                    value: t,
                    children: t
                  }, t);
                })
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: AiVisionFormPage_AiVisionFormPage_module.fieldError,
                children: "B\u1EAFt bu\u1ED9c"
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: fieldClass('score'),
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("label", {
                className: AiVisionFormPage_AiVisionFormPage_module.label,
                children: "\u0110\u1ED9 tin c\u1EADy * (0\u20131)"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                className: AiVisionFormPage_AiVisionFormPage_module.input,
                type: "number",
                step: "0.01",
                min: 0,
                max: 1,
                value: form.score,
                onChange: function onChange(e) {
                  return updateField('score', Number(e.target.value));
                },
                readOnly: readOnly,
                "data-testid": "ai-vision-field-score"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: AiVisionFormPage_AiVisionFormPage_module.fieldError,
                children: "B\u1EAFt bu\u1ED9c 0\u20131"
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: fieldClass('severity'),
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("label", {
                className: AiVisionFormPage_AiVisionFormPage_module.label,
                children: "M\u1EE9c \u0111\u1ED9 *"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("select", {
                className: AiVisionFormPage_AiVisionFormPage_module.select,
                value: form.severity,
                onChange: function onChange(e) {
                  return updateField('severity', e.target.value);
                },
                disabled: readOnly,
                "data-testid": "ai-vision-field-severity",
                children: aiVisionStore/* SEVERITIES */.oC.map(function (s) {
                  return /*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                    value: s,
                    children: (0,aiVisionStore/* severityLabel */.yi)(s)
                  }, s);
                })
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: AiVisionFormPage_AiVisionFormPage_module.fieldError,
                children: "B\u1EAFt bu\u1ED9c"
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: fieldClass('engine'),
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("label", {
                className: AiVisionFormPage_AiVisionFormPage_module.label,
                children: "Ngu\u1ED3n nh\u1EADn d\u1EA1ng *"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("select", {
                className: AiVisionFormPage_AiVisionFormPage_module.select,
                value: form.engine,
                onChange: function onChange(e) {
                  return updateField('engine', e.target.value);
                },
                disabled: readOnly,
                "data-testid": "ai-vision-field-engine",
                children: aiVisionStore/* ENGINES */.ug.map(function (s) {
                  return /*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                    value: s,
                    children: (0,aiVisionStore/* engineLabel */.nY)(s)
                  }, s);
                })
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: AiVisionFormPage_AiVisionFormPage_module.fieldError,
                children: "B\u1EAFt bu\u1ED9c"
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: fieldClass('sectionId'),
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("label", {
                className: AiVisionFormPage_AiVisionFormPage_module.label,
                children: "\u0110o\u1EA1n *"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("select", {
                className: AiVisionFormPage_AiVisionFormPage_module.select,
                value: form.sectionId,
                onChange: function onChange(e) {
                  return updateField('sectionId', e.target.value);
                },
                disabled: readOnly,
                "data-testid": "ai-vision-field-section",
                children: aiVisionStore/* SECTIONS */.bP.map(function (s) {
                  return /*#__PURE__*/(0,jsx_runtime.jsx)("option", {
                    value: s.id,
                    children: s.name
                  }, s.id);
                })
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
                className: AiVisionFormPage_AiVisionFormPage_module.fieldError,
                children: "B\u1EAFt bu\u1ED9c"
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: AiVisionFormPage_AiVisionFormPage_module.field,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("label", {
                className: AiVisionFormPage_AiVisionFormPage_module.label,
                children: "M\xF4 h\xECnh"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                className: AiVisionFormPage_AiVisionFormPage_module.input,
                value: form.modelVersion,
                onChange: function onChange(e) {
                  return updateField('modelVersion', e.target.value);
                },
                readOnly: readOnly,
                "data-testid": "ai-vision-field-model"
              })]
            })]
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("section", {
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h3", {
            className: AiVisionFormPage_AiVisionFormPage_module.sectionTitle,
            children: "V\u1ECB tr\xED / h\u1ED3 s\u01A1"
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: AiVisionFormPage_AiVisionFormPage_module.fields,
            "data-form-cols": "5",
            children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "".concat(AiVisionFormPage_AiVisionFormPage_module.field, " ").concat(AiVisionFormPage_AiVisionFormPage_module.span2),
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("label", {
                className: AiVisionFormPage_AiVisionFormPage_module.label,
                children: "Tuy\u1EBFn"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                className: AiVisionFormPage_AiVisionFormPage_module.input,
                value: form.routeLabel,
                onChange: function onChange(e) {
                  return updateField('routeLabel', e.target.value);
                },
                readOnly: readOnly,
                "data-testid": "ai-vision-field-route"
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: AiVisionFormPage_AiVisionFormPage_module.field,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("label", {
                className: AiVisionFormPage_AiVisionFormPage_module.label,
                children: "V\u0129 \u0111\u1ED9"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                className: AiVisionFormPage_AiVisionFormPage_module.input,
                type: "number",
                step: "0.00001",
                value: (_form$lat = form.lat) !== null && _form$lat !== void 0 ? _form$lat : '',
                onChange: function onChange(e) {
                  return updateField('lat', e.target.value === '' ? null : Number(e.target.value));
                },
                readOnly: readOnly,
                "data-testid": "ai-vision-field-lat"
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: AiVisionFormPage_AiVisionFormPage_module.field,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("label", {
                className: AiVisionFormPage_AiVisionFormPage_module.label,
                children: "Kinh \u0111\u1ED9"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                className: AiVisionFormPage_AiVisionFormPage_module.input,
                type: "number",
                step: "0.00001",
                value: (_form$lng = form.lng) !== null && _form$lng !== void 0 ? _form$lng : '',
                onChange: function onChange(e) {
                  return updateField('lng', e.target.value === '' ? null : Number(e.target.value));
                },
                readOnly: readOnly,
                "data-testid": "ai-vision-field-lng"
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: AiVisionFormPage_AiVisionFormPage_module.field,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("label", {
                className: AiVisionFormPage_AiVisionFormPage_module.label,
                children: "PCI"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                className: AiVisionFormPage_AiVisionFormPage_module.input,
                type: "number",
                value: (_form$pciSnapshot = form.pciSnapshot) !== null && _form$pciSnapshot !== void 0 ? _form$pciSnapshot : '',
                onChange: function onChange(e) {
                  return updateField('pciSnapshot', e.target.value === '' ? null : Number(e.target.value));
                },
                readOnly: readOnly,
                "data-testid": "ai-vision-field-pci"
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: AiVisionFormPage_AiVisionFormPage_module.field,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("label", {
                className: AiVisionFormPage_AiVisionFormPage_module.label,
                children: "Khung nh\u1EADn d\u1EA1ng"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                className: AiVisionFormPage_AiVisionFormPage_module.input,
                value: form.bboxJson,
                onChange: function onChange(e) {
                  return updateField('bboxJson', e.target.value);
                },
                readOnly: readOnly,
                "data-testid": "ai-vision-field-bbox"
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: AiVisionFormPage_AiVisionFormPage_module.field,
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("label", {
                className: AiVisionFormPage_AiVisionFormPage_module.label,
                children: "S\u1EF1 c\u1ED1"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                className: AiVisionFormPage_AiVisionFormPage_module.input,
                value: form.incidentCode,
                readOnly: true,
                "data-testid": "ai-vision-field-incident"
              })]
            }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
              className: "".concat(AiVisionFormPage_AiVisionFormPage_module.field, " ").concat(AiVisionFormPage_AiVisionFormPage_module.span2),
              children: [/*#__PURE__*/(0,jsx_runtime.jsx)("label", {
                className: AiVisionFormPage_AiVisionFormPage_module.label,
                children: "Ghi ch\xFA"
              }), /*#__PURE__*/(0,jsx_runtime.jsx)("input", {
                className: AiVisionFormPage_AiVisionFormPage_module.input,
                value: form.note,
                onChange: function onChange(e) {
                  return updateField('note', e.target.value);
                },
                readOnly: readOnly,
                "data-testid": "ai-vision-field-note"
              })]
            })]
          })]
        })]
      })]
    }), /*#__PURE__*/(0,jsx_runtime.jsx)(linm_web_common_components_dist/* LeaveConfirmModal */.N24, _objectSpread({}, leaveConfirmModalProps))]
  });
};
/* harmony default export */ const AiVisionFormPage_AiVisionFormPage = (AiVisionFormPage);
;// ./src/pages/AiVisionFormPage/index.ts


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

/***/ 2381
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   lc: () => (/* binding */ useInAppNavigate)
/* harmony export */ });
/* unused harmony exports toInAppPath, navigateInAppPath */
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4726);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7767);
/* harmony import */ var single_spa__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1496);
/* harmony import */ var _dev_isStandalone__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7024);




/** Same-prefix AiVision MFE: MemoryRouter paths are already shell URLs. */
function toInAppPath(path) {
  return path.startsWith('/') ? path : "/".concat(path);
}

/**
 * List → form in Root shell must update `window.location`.
 * Rule: web-app/rule/mfe-run-modes.md · ROUTER-P1-01
 */
function navigateInAppPath(path, navigate, options) {
  var memoryPath = toInAppPath(path);
  var shellPath = toInAppPath(path);
  if (_dev_isStandalone__WEBPACK_IMPORTED_MODULE_3__/* .isStandalone */ .Q) {
    navigate(memoryPath, {
      replace: options === null || options === void 0 ? void 0 : options.replace,
      state: options === null || options === void 0 ? void 0 : options.state
    });
    return;
  }
  if ((options === null || options === void 0 ? void 0 : options.state) !== undefined) {
    var _options$replace;
    navigate(memoryPath, {
      replace: (_options$replace = options === null || options === void 0 ? void 0 : options.replace) !== null && _options$replace !== void 0 ? _options$replace : true,
      state: options.state
    });
    var current = window.location.pathname + window.location.search;
    if (current !== shellPath) {
      window.history.replaceState(null, '', shellPath);
    }
    return;
  }
  ;(0,single_spa__WEBPACK_IMPORTED_MODULE_2__.navigateToUrl)(shellPath);
}
function useInAppNavigate() {
  var navigate = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_1__/* .useNavigate */ .Zp)();
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (path, options) {
    navigateInAppPath(path, navigate, options);
  }, [navigate]);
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

/***/ 9443
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Cb: () => (/* binding */ FRAME_MEDIA_ACCEPT),
/* harmony export */   P7: () => (/* binding */ FRAME_IMAGE_MAX_BYTES),
/* harmony export */   eK: () => (/* binding */ imageFileIdFromUploadItems),
/* harmony export */   fc: () => (/* binding */ hasReadyFrame),
/* harmony export */   gQ: () => (/* binding */ uploadItemsFromImageFileId),
/* harmony export */   hG: () => (/* binding */ FRAME_MEDIA_LABELS),
/* harmony export */   lu: () => (/* binding */ createFrameUploadApi),
/* harmony export */   mc: () => (/* binding */ FRAME_MEDIA_MAX)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(467);
/* harmony import */ var _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4705);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(4756);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _linm_soft_org_linm_web_common_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(2348);


function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
;
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,_babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
/** Frame upload — FileService `web-bff/api/v1/files/*` · LinImageUpload · max 1. */

;
var FRAME_MEDIA_MAX = 1;
var FRAME_IMAGE_MAX_BYTES = 10 * 1024 * 1024;
var FRAME_MEDIA_ACCEPT = 'image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp';
var FRAME_MEDIA_LABELS = {
  dropTitle: 'Kéo thả ảnh hiện trạng',
  dropHint: 'JPEG/PNG/WebP ≤10MB · tối đa {max} ảnh',
  retry: 'Thử lại',
  remove: 'Xóa',
  extError: '«{name}» không đúng định dạng (jpeg/png/webp).',
  sizeError: '«{name}» vượt quá {maxMb}MB.',
  maxError: 'Tối đa {max} ảnh hiện trạng.',
  minError: 'Cần tối thiểu {min} ảnh.',
  uploading: 'Đang tải…',
  failed: 'Tải thất bại',
  preview: 'Xem',
  committedTitle: 'Đã gắn frame',
  uploadTitle: 'Ảnh hiện trạng',
  tmpTitle: 'Chưa lưu',
  remaining: 'Còn [{count}] tệp',
  download: 'Tải xuống',
  view: 'Xem',
  cancel: 'Hủy',
  submit: 'Xong',
  objectMissing: 'Tệp không còn trên kho lưu trữ.',
  editName: 'Đổi tên',
  displayNamePlaceholder: 'Tên hiển thị',
  zoomIn: 'Phóng to',
  zoomOut: 'Thu nhỏ',
  zoomReset: '100%',
  fullPage: 'Toàn màn hình',
  exitFullPage: 'Thoát',
  close: 'Đóng',
  actionLoading: 'Đang xử lý…',
  removeConfirmTitle: 'Xóa ảnh?',
  removeConfirmMessage: 'Ảnh sẽ bị gỡ khỏi phát hiện (không xóa FileService).',
  removeConfirmOk: 'Xóa',
  removeCancel: 'Giữ'
};
function isImageContentType(contentType, fileName) {
  var t = (contentType || '').toLowerCase();
  if (/^image\/(jpeg|png|webp)$/.test(t)) return true;
  return /\.(jpe?g|png|webp)$/i.test(fileName || '');
}
function createFrameUploadApi() {
  var base = (0,_linm_soft_org_linm_web_common_components__WEBPACK_IMPORTED_MODULE_3__/* .createDefaultLinImageUploadApi */ .DDH)();
  return _objectSpread(_objectSpread({}, base), {}, {
    init: function () {
      var _init = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A)(/*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_2___default().mark(function _callee(body) {
        var err;
        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_2___default().wrap(function (_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              if (isImageContentType(body.contentType, body.fileName)) {
                _context.next = 1;
                break;
              }
              throw new Error('Định dạng không hỗ trợ (jpeg/png/webp).');
            case 1:
              if (!(body.sizeBytes > FRAME_IMAGE_MAX_BYTES)) {
                _context.next = 2;
                break;
              }
              err = new Error('FILE_TOO_LARGE');
              err.errorCode = 'FILE_TOO_LARGE';
              err.status = 413;
              throw err;
            case 2:
              return _context.abrupt("return", base.init(body));
            case 3:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      function init(_x) {
        return _init.apply(this, arguments);
      }
      return init;
    }()
  });
}

/** Persist guid only — staged uploadId or committed attachmentId. */
function imageFileIdFromUploadItems(items) {
  var _iterator = _createForOfIteratorHelper(items),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var item = _step.value;
      if (item.status === 'error' || item.status === 'uploading' || item.status === 'pending') {
        continue;
      }
      var id = (item.attachmentId || item.uploadId || '').trim();
      if (id) return id;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return '';
}
function uploadItemsFromImageFileId(id) {
  var trimmed = (id || '').trim();
  if (!trimmed) return [];
  return [{
    localId: "committed-".concat(trimmed),
    fileName: 'frame.jpg',
    displayName: 'Ảnh hiện trạng',
    sizeBytes: 0,
    contentType: 'image/jpeg',
    attachmentId: trimmed,
    status: 'committed'
  }];
}
function hasReadyFrame(items) {
  return Boolean(imageFileIdFromUploadItems(items));
}

/***/ },

/***/ 6658
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.page___cxJkZ {
  --bg: #f1f5f9;
  --card: #fff;
  --border: #e2e8f0;
  --txt: #0f172a;
  --muted: #64748b;
  --primary: #0f766e;
  --danger: #b91c1c;
  background: var(--bg);
  color: var(--txt);
  min-height: 100%;
  padding: 16px;
}

.shell___e0HWw {
  max-width: 960px;
  margin: 0 auto;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
}

.headingRow___zF1Kw {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px 0;
  flex-wrap: wrap;
}

.toolbarActions___yvyTB {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.title___UjfTt {
  font-size: 1.05rem;
  font-weight: 700;
  margin: 0;
  flex: 1;
}

.badge___rSF4X {
  font-size: 11px;
  font-weight: 700;
  background: #ccfbf1;
  color: #115e59;
  padding: 2px 8px;
  border-radius: 999px;
}

.banner___ESk7P {
  display: none;
  margin: 12px 16px 0;
  padding: 10px 12px;
  border-radius: 8px;
  background: #fef2f2;
  color: var(--danger);
  font-size: 13px;
}

.bannerOn___gbVol {
  display: block;
}

.sections___SxAkt {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.frameUpload___fXBky {
  max-width: 480px;
}

.frameMeta___zcc9A {
  margin: 8px 0 0;
  font-size: 12px;
  color: var(--muted);
  word-break: break-all;
}

.sectionTitle___z1Law {
  margin: 0 0 10px;
  font-size: 14px;
  font-weight: 700;
}

.fields___ileH2 {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
  align-items: start;
}

@media (max-width: 1024px) {
  .fields___ileH2 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .fields___ileH2 {
    grid-template-columns: 1fr;
  }
}

.field___eZVVo {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.span2___t7Za4 {
  grid-column: span 2;
}

@media (max-width: 720px) {
  .span2___t7Za4 {
    grid-column: span 1;
  }
}

.label___wzetx {
  font-size: 12px;
  color: var(--muted);
}

.input___XDOd1,
.select___Onpsk {
  padding: 8px 10px;
  border: 1px solid var(--border);
  border-radius: 6px;
  font-size: 13px;
  background: #fff;
  color: var(--txt);
}

.input___XDOd1:read-only,
.select___Onpsk:disabled {
  background: #f8fafc;
  color: var(--txt);
  opacity: 1;
  cursor: default;
}

.fieldInvalid___Pukdl .input___XDOd1,
.fieldInvalid___Pukdl .select___Onpsk {
  border-color: var(--danger);
}

.fieldError___lz1r2 {
  display: none;
  font-size: 11px;
  color: var(--danger);
}

.fieldInvalid___Pukdl .fieldError___lz1r2 {
  display: block;
}

.hint___WuxL1 {
  padding: 0 16px 16px;
  color: var(--muted);
  font-size: 12px;
}

.critBanner___BOngW {
  margin: 12px 16px 0;
  padding: 10px 12px;
  border-radius: 8px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
  font-size: 13px;
}
`, "",{"version":3,"sources":["webpack://./src/pages/AiVisionFormPage/AiVisionFormPage.module.css"],"names":[],"mappings":"AAAA;EACE,aAAa;EACb,YAAY;EACZ,iBAAiB;EACjB,cAAc;EACd,gBAAgB;EAChB,kBAAkB;EAClB,iBAAiB;EACjB,qBAAqB;EACrB,iBAAiB;EACjB,gBAAgB;EAChB,aAAa;AACf;;AAEA;EACE,gBAAgB;EAChB,cAAc;EACd,uBAAuB;EACvB,+BAA+B;EAC/B,mBAAmB;EACnB,gBAAgB;AAClB;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,QAAQ;EACR,oBAAoB;EACpB,eAAe;AACjB;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,QAAQ;EACR,eAAe;AACjB;;AAEA;EACE,kBAAkB;EAClB,gBAAgB;EAChB,SAAS;EACT,OAAO;AACT;;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,mBAAmB;EACnB,cAAc;EACd,gBAAgB;EAChB,oBAAoB;AACtB;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,kBAAkB;EAClB,kBAAkB;EAClB,mBAAmB;EACnB,oBAAoB;EACpB,eAAe;AACjB;;AAEA;EACE,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;;AAEA;EACE,gBAAgB;AAClB;;AAEA;EACE,eAAe;EACf,eAAe;EACf,mBAAmB;EACnB,qBAAqB;AACvB;;AAEA;EACE,gBAAgB;EAChB,eAAe;EACf,gBAAgB;AAClB;;AAEA;EACE,aAAa;EACb,gDAAgD;EAChD,SAAS;EACT,kBAAkB;AACpB;;AAEA;EACE;IACE,gDAAgD;EAClD;AACF;;AAEA;EACE;IACE,0BAA0B;EAC5B;AACF;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;AACV;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE;IACE,mBAAmB;EACrB;AACF;;AAEA;EACE,eAAe;EACf,mBAAmB;AACrB;;AAEA;;EAEE,iBAAiB;EACjB,+BAA+B;EAC/B,kBAAkB;EAClB,eAAe;EACf,gBAAgB;EAChB,iBAAiB;AACnB;;AAEA;;EAEE,mBAAmB;EACnB,iBAAiB;EACjB,UAAU;EACV,eAAe;AACjB;;AAEA;;EAEE,2BAA2B;AAC7B;;AAEA;EACE,aAAa;EACb,eAAe;EACf,oBAAoB;AACtB;;AAEA;EACE,cAAc;AAChB;;AAEA;EACE,oBAAoB;EACpB,mBAAmB;EACnB,eAAe;AACjB;;AAEA;EACE,mBAAmB;EACnB,kBAAkB;EAClB,kBAAkB;EAClB,mBAAmB;EACnB,yBAAyB;EACzB,cAAc;EACd,eAAe;AACjB","sourcesContent":[".page {\n  --bg: #f1f5f9;\n  --card: #fff;\n  --border: #e2e8f0;\n  --txt: #0f172a;\n  --muted: #64748b;\n  --primary: #0f766e;\n  --danger: #b91c1c;\n  background: var(--bg);\n  color: var(--txt);\n  min-height: 100%;\n  padding: 16px;\n}\n\n.shell {\n  max-width: 960px;\n  margin: 0 auto;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  overflow: hidden;\n}\n\n.headingRow {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 16px 0;\n  flex-wrap: wrap;\n}\n\n.toolbarActions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n\n.title {\n  font-size: 1.05rem;\n  font-weight: 700;\n  margin: 0;\n  flex: 1;\n}\n\n.badge {\n  font-size: 11px;\n  font-weight: 700;\n  background: #ccfbf1;\n  color: #115e59;\n  padding: 2px 8px;\n  border-radius: 999px;\n}\n\n.banner {\n  display: none;\n  margin: 12px 16px 0;\n  padding: 10px 12px;\n  border-radius: 8px;\n  background: #fef2f2;\n  color: var(--danger);\n  font-size: 13px;\n}\n\n.bannerOn {\n  display: block;\n}\n\n.sections {\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.frameUpload {\n  max-width: 480px;\n}\n\n.frameMeta {\n  margin: 8px 0 0;\n  font-size: 12px;\n  color: var(--muted);\n  word-break: break-all;\n}\n\n.sectionTitle {\n  margin: 0 0 10px;\n  font-size: 14px;\n  font-weight: 700;\n}\n\n.fields {\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  gap: 12px;\n  align-items: start;\n}\n\n@media (max-width: 1024px) {\n  .fields {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n}\n\n@media (max-width: 720px) {\n  .fields {\n    grid-template-columns: 1fr;\n  }\n}\n\n.field {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.span2 {\n  grid-column: span 2;\n}\n\n@media (max-width: 720px) {\n  .span2 {\n    grid-column: span 1;\n  }\n}\n\n.label {\n  font-size: 12px;\n  color: var(--muted);\n}\n\n.input,\n.select {\n  padding: 8px 10px;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  font-size: 13px;\n  background: #fff;\n  color: var(--txt);\n}\n\n.input:read-only,\n.select:disabled {\n  background: #f8fafc;\n  color: var(--txt);\n  opacity: 1;\n  cursor: default;\n}\n\n.fieldInvalid .input,\n.fieldInvalid .select {\n  border-color: var(--danger);\n}\n\n.fieldError {\n  display: none;\n  font-size: 11px;\n  color: var(--danger);\n}\n\n.fieldInvalid .fieldError {\n  display: block;\n}\n\n.hint {\n  padding: 0 16px 16px;\n  color: var(--muted);\n  font-size: 12px;\n}\n\n.critBanner {\n  margin: 12px 16px 0;\n  padding: 10px 12px;\n  border-radius: 8px;\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  color: #991b1b;\n  font-size: 13px;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"page": `page___cxJkZ`,
	"shell": `shell___e0HWw`,
	"headingRow": `headingRow___zF1Kw`,
	"toolbarActions": `toolbarActions___yvyTB`,
	"title": `title___UjfTt`,
	"badge": `badge___rSF4X`,
	"banner": `banner___ESk7P`,
	"bannerOn": `bannerOn___gbVol`,
	"sections": `sections___SxAkt`,
	"frameUpload": `frameUpload___fXBky`,
	"frameMeta": `frameMeta___zcc9A`,
	"sectionTitle": `sectionTitle___z1Law`,
	"fields": `fields___ileH2`,
	"field": `field___eZVVo`,
	"span2": `span2___t7Za4`,
	"label": `label___wzetx`,
	"input": `input___XDOd1`,
	"select": `select___Onpsk`,
	"fieldInvalid": `fieldInvalid___Pukdl`,
	"fieldError": `fieldError___lz1r2`,
	"hint": `hint___WuxL1`,
	"critBanner": `critBanner___BOngW`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ }

}]);
//# sourceMappingURL=ai-vision-form-page.cb54d6d8.linm-rmms-ai-vision.js.map