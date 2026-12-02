"use strict";
(self["webpackChunkrmms_ai_vision"] = self["webpackChunkrmms_ai_vision"] || []).push([[785],{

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

/***/ 3963
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport */ AiVisionListPage_AiVisionListPage)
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
// EXTERNAL MODULE: ./src/router/navigateInAppPath.ts
var navigateInAppPath = __webpack_require__(2381);
// EXTERNAL MODULE: ./node_modules/@linm-soft-org/linm-web-common-components/dist/index.js + 593 modules
var dist = __webpack_require__(2348);
// EXTERNAL MODULE: ./src/services/aiVision/aiVisionService.ts + 1 modules
var aiVisionService = __webpack_require__(4092);
// EXTERNAL MODULE: ./src/services/aiVision/frameUpload.ts
var frameUpload = __webpack_require__(9443);
// EXTERNAL MODULE: ./src/demo/aiVisionStore.ts + 1 modules
var aiVisionStore = __webpack_require__(1218);
;// ./src/hooks/useAiVisionPermissions.ts
/** Catalog permissions for ai-vision — stub allow-all (P1; wire IAM later). */
function useAiVisionPermissions() {
  return {
    canCreate: true,
    canRead: true,
    canUpdate: true,
    canDelete: true
  };
}
// EXTERNAL MODULE: ./src/hooks/useCatalogUiSchema.ts
var useCatalogUiSchema = __webpack_require__(3457);
// EXTERNAL MODULE: ./src/services/catalogUiSchema/catalogUiSchemaService.ts
var catalogUiSchemaService = __webpack_require__(7676);
// EXTERNAL MODULE: ./src/utils/bootstrapCatalogUiSchema.ts + 1 modules
var bootstrapCatalogUiSchema = __webpack_require__(8772);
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./src/pages/AiVisionListPage/AiVisionListPage.module.css
var AiVisionListPage_module = __webpack_require__(438);
;// ./src/pages/AiVisionListPage/AiVisionListPage.module.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(AiVisionListPage_module/* default */.A, options);




       /* harmony default export */ const AiVisionListPage_AiVisionListPage_module = (AiVisionListPage_module/* default */.A && AiVisionListPage_module/* default */.A.locals ? AiVisionListPage_module/* default */.A.locals : undefined);

// EXTERNAL MODULE: ./src/pages/buildRmmsGenericToolbar.tsx
var buildRmmsGenericToolbar = __webpack_require__(5503);
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(4848);
;// ./src/pages/AiVisionListPage/AiVisionListPage.tsx




function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,defineProperty/* default */.A)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
;














var TEST_ID = 'rmms-ai-vision-list';
var PAGE_ID = 'ai-vision';
var CATALOG_KIND = 'ai-vision-detections';
var DEFAULT_PAGE_SIZE = 50;
var frameUploadApi = (0,frameUpload/* createFrameUploadApi */.lu)();
var AiVisionListPage = function AiVisionListPage() {
  var dispatch = (0,react_redux/* useDispatch */.wA)();
  var catalogHistory = (0,dist/* useCatalogHistoryModal */.Sfw)();
  var navigate = (0,navigateInAppPath/* useInAppNavigate */.lc)();
  var perms = useAiVisionPermissions();
  var _useCatalogUiSchema = (0,useCatalogUiSchema/* useCatalogUiSchema */.k)(CATALOG_KIND),
    schema = _useCatalogUiSchema.schema,
    reloadSchema = _useCatalogUiSchema.reload;
  var _useState = (0,external_react_.useState)(''),
    _useState2 = (0,slicedToArray/* default */.A)(_useState, 2),
    searchDraft = _useState2[0],
    setSearchDraft = _useState2[1];
  var _useState3 = (0,external_react_.useState)(''),
    _useState4 = (0,slicedToArray/* default */.A)(_useState3, 2),
    classDraft = _useState4[0],
    setClassDraft = _useState4[1];
  var _useState5 = (0,external_react_.useState)(''),
    _useState6 = (0,slicedToArray/* default */.A)(_useState5, 2),
    severityDraft = _useState6[0],
    setSeverityDraft = _useState6[1];
  var _useState7 = (0,external_react_.useState)(''),
    _useState8 = (0,slicedToArray/* default */.A)(_useState7, 2),
    statusDraft = _useState8[0],
    setStatusDraft = _useState8[1];
  var _useState9 = (0,external_react_.useState)(''),
    _useState0 = (0,slicedToArray/* default */.A)(_useState9, 2),
    engineDraft = _useState0[0],
    setEngineDraft = _useState0[1];
  var _useState1 = (0,external_react_.useState)(''),
    _useState10 = (0,slicedToArray/* default */.A)(_useState1, 2),
    sectionDraft = _useState10[0],
    setSectionDraft = _useState10[1];
  var _useState11 = (0,external_react_.useState)(''),
    _useState12 = (0,slicedToArray/* default */.A)(_useState11, 2),
    search = _useState12[0],
    setSearch = _useState12[1];
  var _useState13 = (0,external_react_.useState)(''),
    _useState14 = (0,slicedToArray/* default */.A)(_useState13, 2),
    defectClass = _useState14[0],
    setDefectClass = _useState14[1];
  var _useState15 = (0,external_react_.useState)(''),
    _useState16 = (0,slicedToArray/* default */.A)(_useState15, 2),
    severity = _useState16[0],
    setSeverity = _useState16[1];
  var _useState17 = (0,external_react_.useState)(''),
    _useState18 = (0,slicedToArray/* default */.A)(_useState17, 2),
    status = _useState18[0],
    setStatus = _useState18[1];
  var _useState19 = (0,external_react_.useState)(''),
    _useState20 = (0,slicedToArray/* default */.A)(_useState19, 2),
    engine = _useState20[0],
    setEngine = _useState20[1];
  var _useState21 = (0,external_react_.useState)(''),
    _useState22 = (0,slicedToArray/* default */.A)(_useState21, 2),
    sectionId = _useState22[0],
    setSectionId = _useState22[1];
  var _useState23 = (0,external_react_.useState)(1),
    _useState24 = (0,slicedToArray/* default */.A)(_useState23, 2),
    page = _useState24[0],
    setPage = _useState24[1];
  var _useState25 = (0,external_react_.useState)(DEFAULT_PAGE_SIZE),
    _useState26 = (0,slicedToArray/* default */.A)(_useState25, 2),
    pageSize = _useState26[0],
    setPageSize = _useState26[1];
  var _useState27 = (0,external_react_.useState)([]),
    _useState28 = (0,slicedToArray/* default */.A)(_useState27, 2),
    items = _useState28[0],
    setItems = _useState28[1];
  var _useState29 = (0,external_react_.useState)(0),
    _useState30 = (0,slicedToArray/* default */.A)(_useState29, 2),
    totalCount = _useState30[0],
    setTotalCount = _useState30[1];
  var _useState31 = (0,external_react_.useState)(null),
    _useState32 = (0,slicedToArray/* default */.A)(_useState31, 2),
    rowMenu = _useState32[0],
    setRowMenu = _useState32[1];
  var _useState33 = (0,external_react_.useState)(false),
    _useState34 = (0,slicedToArray/* default */.A)(_useState33, 2),
    configOpen = _useState34[0],
    setConfigOpen = _useState34[1];
  var _useState35 = (0,external_react_.useState)(null),
    _useState36 = (0,slicedToArray/* default */.A)(_useState35, 2),
    deleteTarget = _useState36[0],
    setDeleteTarget = _useState36[1];
  var _useState37 = (0,external_react_.useState)([]),
    _useState38 = (0,slicedToArray/* default */.A)(_useState37, 2),
    frameItems = _useState38[0],
    setFrameItems = _useState38[1];
  var _useState39 = (0,external_react_.useState)('P1'),
    _useState40 = (0,slicedToArray/* default */.A)(_useState39, 2),
    engineDetect = _useState40[0],
    setEngineDetect = _useState40[1];
  var _useState41 = (0,external_react_.useState)(false),
    _useState42 = (0,slicedToArray/* default */.A)(_useState41, 2),
    detecting = _useState42[0],
    setDetecting = _useState42[1];
  var _useServerPagedListLo = (0,dist/* useServerPagedListLoading */._W4)(),
    showTableLoading = _useServerPagedListLo.showTableLoading,
    pageLoading = _useServerPagedListLo.pageLoading,
    pulseSearch = _useServerPagedListLo.pulseSearch,
    setLoadingMode = _useServerPagedListLo.setLoadingMode,
    beginFetch = _useServerPagedListLo.beginFetch,
    endFetch = _useServerPagedListLo.endFetch;
  var load = (0,external_react_.useCallback)(function () {
    beginFetch();
    aiVisionService/* aiVisionService */.G.getList({
      search: search.trim() || undefined,
      defectClass: defectClass || undefined,
      severity: severity || undefined,
      status: status || undefined,
      engine: engine || undefined,
      sectionId: sectionId || undefined,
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
  }, [search, defectClass, severity, status, engine, sectionId, page, pageSize, beginFetch, endFetch]);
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
  var handleSearch = (0,external_react_.useCallback)(function () {
    pulseSearch(function () {
      setSearch(searchDraft.trim());
      setDefectClass(classDraft);
      setSeverity(severityDraft);
      setStatus(statusDraft);
      setEngine(engineDraft);
      setSectionId(sectionDraft);
      setPage(1);
    });
  }, [pulseSearch, searchDraft, classDraft, severityDraft, statusDraft, engineDraft, sectionDraft]);
  var openView = (0,external_react_.useCallback)(function (row) {
    return navigate("/ai-kd/".concat(row.id));
  }, [navigate]);
  var openEdit = (0,external_react_.useCallback)(function (row) {
    return navigate("/ai-kd/".concat(row.id, "?mode=edit"));
  }, [navigate]);
  var openCopy = (0,external_react_.useCallback)(function (row) {
    return navigate("/ai-kd/tao-moi?copyFrom=".concat(row.id));
  }, [navigate]);
  var askDelete = (0,external_react_.useCallback)(function (row) {
    setDeleteTarget(row);
  }, []);
  var submitDelete = (0,external_react_.useCallback)(/*#__PURE__*/(0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee() {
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
          return aiVisionService/* aiVisionService */.G.delete(deleteTarget.id);
        case 2:
          (0,dist/* dispatchAppToast */.tWi)(dispatch, {
            message: "\u0110\xE3 xo\xE1 ".concat(deleteTarget.code),
            type: 'success'
          });
          setDeleteTarget(null);
          setLoadingMode('filter');
          load();
          _context.next = 4;
          break;
        case 3:
          _context.prev = 3;
          _t = _context["catch"](1);
          (0,dist/* dispatchAppToast */.tWi)(dispatch, {
            message: _t instanceof Error ? _t.message : 'Xoá thất bại',
            type: 'error'
          });
        case 4:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[1, 3]]);
  })), [deleteTarget, dispatch, load, setLoadingMode]);
  var handleCreateIncident = (0,external_react_.useCallback)(/*#__PURE__*/function () {
    var _ref2 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee2(row) {
      return regenerator_default().wrap(function (_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            _context2.next = 1;
            return aiVisionService/* aiVisionService */.G.createIncident(row.id);
          case 1:
            setLoadingMode('filter');
            load();
          case 2:
          case "end":
            return _context2.stop();
        }
      }, _callee2);
    }));
    return function (_x) {
      return _ref2.apply(this, arguments);
    };
  }(), [load, setLoadingMode]);
  var reloadAll = (0,external_react_.useCallback)(function () {
    setLoadingMode('filter');
    load();
  }, [load, setLoadingMode]);
  var handlePageChange = (0,external_react_.useCallback)(function (next) {
    setPage(next);
  }, []);
  var handlePageSizeChange = (0,external_react_.useCallback)(function (next) {
    setPageSize(next);
    setPage(1);
  }, []);
  var frameReady = (0,frameUpload/* hasReadyFrame */.fc)(frameItems);
  var handleRunDetect = (0,external_react_.useCallback)(/*#__PURE__*/(0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee3() {
    var imageFileId, created, _t2;
    return regenerator_default().wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          imageFileId = (0,frameUpload/* imageFileIdFromUploadItems */.eK)(frameItems);
          if (imageFileId) {
            _context3.next = 1;
            break;
          }
          ;(0,dist/* dispatchAppToast */.tWi)(dispatch, {
            message: 'Chọn ảnh hiện trạng trước khi chạy detect.',
            type: 'info'
          });
          return _context3.abrupt("return");
        case 1:
          setDetecting(true);
          _context3.prev = 2;
          _context3.next = 3;
          return aiVisionService/* aiVisionService */.G.detect({
            engine: engineDetect,
            imageFileId: imageFileId,
            imageUrl: "files://".concat(imageFileId)
          });
        case 3:
          created = _context3.sent;
          (0,dist/* dispatchAppToast */.tWi)(dispatch, {
            message: "\u0110\xE3 t\u1EA1o Draft ".concat(created.code),
            type: 'success'
          });
          setFrameItems([]);
          setLoadingMode('filter');
          load();
          _context3.next = 5;
          break;
        case 4:
          _context3.prev = 4;
          _t2 = _context3["catch"](2);
          (0,dist/* dispatchAppToast */.tWi)(dispatch, {
            message: _t2 instanceof Error ? _t2.message : 'Detect thất bại',
            type: 'error'
          });
        case 5:
          _context3.prev = 5;
          setDetecting(false);
          return _context3.finish(5);
        case 6:
        case "end":
          return _context3.stop();
      }
    }, _callee3, null, [[2, 4, 5, 6]]);
  })), [frameItems, engineDetect, dispatch, load, setLoadingMode]);
  var catalogToolbar = (0,external_react_.useMemo)(function () {
    return {
      testIdPrefix: TEST_ID,
      onRefresh: reloadAll,
      canAdd: perms.canCreate,
      onAdd: function onAdd() {
        return navigate('/ai-kd/tao-moi');
      },
      extraLeft: [],
      canHistory: perms.canRead,
      onHistory: function onHistory() {
        if (!activeRow) {
          (0,dist/* dispatchAppToast */.tWi)(dispatch, {
            message: 'Chọn một dòng (menu dòng) rồi mở Lịch sử.',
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
      showEdit: Boolean(activeRow && perms.canUpdate),
      showView: Boolean(activeRow && perms.canRead),
      canDelete: Boolean(activeRow && perms.canDelete),
      onDelete: activeRow ? function () {
        askDelete(activeRow);
      } : undefined,
      onEdit: activeRow ? function () {
        return openEdit(activeRow);
      } : undefined,
      onView: activeRow ? function () {
        return openView(activeRow);
      } : undefined
    };
  }, [reloadAll, perms.canCreate, perms.canRead, perms.canUpdate, perms.canDelete, navigate, activeRow, openEdit, openView, askDelete, catalogHistory.openHistory, dispatch]);
  var sectionFilterOptions = (0,external_react_.useMemo)(function () {
    return [{
      value: '',
      label: 'Tất cả'
    }].concat((0,toConsumableArray/* default */.A)(aiVisionStore/* SECTIONS */.bP.map(function (s) {
      return {
        value: s.id,
        label: s.name
      };
    })));
  }, []);
  var classFilterOptions = (0,external_react_.useMemo)(function () {
    return [{
      value: '',
      label: 'Tất cả'
    }].concat((0,toConsumableArray/* default */.A)(aiVisionStore/* DEFECT_CLASSES */.J1.map(function (c) {
      return {
        value: c,
        label: c
      };
    })));
  }, []);
  var severityFilterOptions = (0,external_react_.useMemo)(function () {
    return [{
      value: '',
      label: 'Tất cả'
    }].concat((0,toConsumableArray/* default */.A)(aiVisionStore/* SEVERITIES */.oC.map(function (s) {
      return {
        value: s,
        label: (0,aiVisionStore/* severityLabel */.yi)(s)
      };
    })));
  }, []);
  var statusFilterOptions = (0,external_react_.useMemo)(function () {
    return [{
      value: '',
      label: 'Tất cả'
    }].concat((0,toConsumableArray/* default */.A)(aiVisionStore/* STATUSES */.f.map(function (s) {
      return {
        value: s,
        label: (0,aiVisionStore/* statusLabel */.Rh)(s)
      };
    })));
  }, []);
  var engineFilterOptions = (0,external_react_.useMemo)(function () {
    return [{
      value: '',
      label: 'Tất cả'
    }].concat((0,toConsumableArray/* default */.A)(aiVisionStore/* ENGINES */.ug.map(function (e) {
      return {
        value: e,
        label: (0,aiVisionStore/* engineLabel */.nY)(e)
      };
    })));
  }, []);
  var engineDetectOptions = (0,external_react_.useMemo)(function () {
    return aiVisionStore/* ENGINES */.ug.map(function (e) {
      return {
        value: e,
        label: (0,aiVisionStore/* engineLabel */.nY)(e)
      };
    });
  }, []);
  var detectZone = (0,external_react_.useMemo)(function () {
    return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: AiVisionListPage_AiVisionListPage_module.detectZone,
      "data-zone": "A",
      "data-testid": "".concat(TEST_ID, "-detect-zone"),
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
        className: AiVisionListPage_AiVisionListPage_module.detectUpload,
        "data-testid": "".concat(TEST_ID, "-field-attachFrame"),
        children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinImageUpload */.oHE, {
          purpose: "ai-vision-frame",
          product: "rmms",
          entityType: "ai-vision-detection",
          items: frameItems,
          onChange: setFrameItems,
          maxFiles: frameUpload/* FRAME_MEDIA_MAX */.mc,
          maxBytes: frameUpload/* FRAME_IMAGE_MAX_BYTES */.P7,
          accept: frameUpload/* FRAME_MEDIA_ACCEPT */.Cb,
          disabled: !perms.canCreate || detecting,
          labels: frameUpload/* FRAME_MEDIA_LABELS */.hG,
          client: frameUploadApi,
          testId: "".concat(TEST_ID, "-attachFrame")
        })
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: AiVisionListPage_AiVisionListPage_module.detectControls,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
          label: "Engine detect",
          value: engineDetect,
          options: engineDetectOptions,
          onChange: function onChange(e) {
            return setEngineDetect(e.target.value);
          },
          disabled: !perms.canCreate || detecting,
          "data-testid": "".concat(TEST_ID, "-field-engineDetect")
        }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
          variant: frameReady ? 'primary' : 'secondary',
          title: "Ch\u1EA1y detect",
          loading: detecting,
          disabled: !perms.canCreate || detecting || !frameReady,
          onClick: function onClick() {
            return void handleRunDetect();
          },
          "data-testid": "".concat(TEST_ID, "-btn-runDetect"),
          children: "Ch\u1EA1y detect"
        }), !frameReady ? /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: AiVisionListPage_AiVisionListPage_module.detectHint,
          children: "Ch\u1ECDn \u1EA3nh hi\u1EC7n tr\u1EA1ng \u0111\u1EC3 b\u1EADt detect"
        }) : null]
      })]
    });
  }, [frameItems, engineDetect, engineDetectOptions, frameReady, detecting, perms.canCreate, handleRunDetect]);
  var listFilters = (0,external_react_.useMemo)(function () {
    return /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
      children: [detectZone, /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinErpListFilterBar */.yEc, {
        testIdPrefix: TEST_ID,
        hideDateRange: true,
        onSearch: handleSearch,
        searchAriaLabel: "T\xECm",
        loading: showTableLoading,
        leading: /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            "data-testid": "".concat(TEST_ID, "-field-search"),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* SearchTextInput */.UAT, {
              label: "T\xECm ki\u1EBFm",
              placeholder: "M\xE3, lo\u1EA1i h\u01B0 h\u1ECFng, \u0111o\u1EA1n, tuy\u1EBFn, s\u1EF1 c\u1ED1\u2026",
              value: searchDraft,
              onChange: setSearchDraft,
              onSearch: handleSearch,
              testId: "".concat(TEST_ID, "-search")
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            "data-testid": "".concat(TEST_ID, "-field-section"),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
              label: "\u0110o\u1EA1n",
              value: sectionDraft,
              options: sectionFilterOptions,
              onChange: function onChange(e) {
                return setSectionDraft(e.target.value);
              }
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            "data-testid": "".concat(TEST_ID, "-field-class"),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
              label: "Lo\u1EA1i h\u01B0 h\u1ECFng",
              value: classDraft,
              options: classFilterOptions,
              onChange: function onChange(e) {
                return setClassDraft(e.target.value);
              }
            })
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            "data-testid": "".concat(TEST_ID, "-field-severity"),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
              label: "M\u1EE9c \u0111\u1ED9",
              value: severityDraft,
              options: severityFilterOptions,
              onChange: function onChange(e) {
                return setSeverityDraft(e.target.value);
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
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            "data-testid": "".concat(TEST_ID, "-field-engine"),
            children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Select */.l6P, {
              label: "Ngu\u1ED3n nh\u1EADn d\u1EA1ng",
              value: engineDraft,
              options: engineFilterOptions,
              onChange: function onChange(e) {
                return setEngineDraft(e.target.value);
              }
            })
          })]
        })
      })]
    });
  }, [detectZone, searchDraft, classDraft, severityDraft, statusDraft, engineDraft, sectionDraft, handleSearch, sectionFilterOptions, classFilterOptions, severityFilterOptions, statusFilterOptions, engineFilterOptions, showTableLoading]);
  var uiColumns = (0,external_react_.useMemo)(function () {
    return [{
      key: 'code',
      label: 'Mã',
      width: '9rem',
      control: 'TEXT',
      allowSort: true,
      render: function render(row) {
        return /*#__PURE__*/(0,jsx_runtime.jsx)("button", {
          type: "button",
          className: AiVisionListPage_AiVisionListPage_module.codeLink,
          onClick: function onClick() {
            return openView(row);
          },
          "data-testid": "".concat(TEST_ID, "-code-").concat(row.code),
          children: row.code
        });
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.code;
      }
    }, {
      key: 'defectClass',
      label: 'Loại hư hỏng',
      width: '10rem',
      control: 'SELECT',
      allowSort: true,
      render: function render(row) {
        return row.defectClass;
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.defectClass;
      }
    }, {
      key: 'score',
      label: 'Độ tin cậy',
      width: '5rem',
      control: 'NUMBER',
      render: function render(row) {
        return Number(row.score).toFixed(2);
      },
      getDisplayValue: function getDisplayValue(r) {
        return String(r.score);
      }
    }, {
      key: 'severity',
      label: 'Mức độ',
      width: '8rem',
      control: 'SELECT',
      render: function render(row) {
        return /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: row.severity === 'Critical' ? AiVisionListPage_AiVisionListPage_module.crit : undefined,
          children: (0,aiVisionStore/* severityLabel */.yi)(row.severity)
        });
      },
      getDisplayValue: function getDisplayValue(r) {
        return (0,aiVisionStore/* severityLabel */.yi)(r.severity);
      }
    }, {
      key: 'sectionId',
      label: 'Đoạn',
      width: '10rem',
      control: 'SELECT',
      render: function render(row) {
        return row.sectionId;
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.sectionId;
      }
    }, {
      key: 'routeLabel',
      label: 'Tuyến',
      width: '12rem',
      control: 'TEXT',
      render: function render(row) {
        return row.routeLabel || '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.routeLabel || '';
      }
    }, {
      key: 'status',
      label: 'Trạng thái',
      width: '9rem',
      control: 'SELECT',
      render: function render(row) {
        return (0,aiVisionStore/* statusLabel */.Rh)(row.status);
      },
      getDisplayValue: function getDisplayValue(r) {
        return (0,aiVisionStore/* statusLabel */.Rh)(r.status);
      }
    }, {
      key: 'engine',
      label: 'Nguồn nhận dạng',
      width: '8rem',
      control: 'SELECT',
      render: function render(row) {
        return /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
          className: AiVisionListPage_AiVisionListPage_module.engineBadge,
          children: (0,aiVisionStore/* engineLabel */.nY)(row.engine)
        });
      },
      getDisplayValue: function getDisplayValue(r) {
        return (0,aiVisionStore/* engineLabel */.nY)(r.engine);
      }
    }, {
      key: 'incidentCode',
      label: 'Sự cố',
      width: '9rem',
      control: 'TEXT',
      render: function render(row) {
        return row.incidentCode || '—';
      },
      getDisplayValue: function getDisplayValue(r) {
        return r.incidentCode || '';
      }
    }];
  }, [openView]);
  var columns = (0,external_react_.useMemo)(function () {
    return (0,bootstrapCatalogUiSchema/* buildDynamicGridColumns */.fo)(schema, uiColumns);
  }, [schema, uiColumns]);
  var rowMenuItems = (0,external_react_.useMemo)(function () {
    var row = rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row;
    var base = (0,dist/* buildCatalogRowMenuItems */.ZNy)({
      showView: perms.canRead,
      showEdit: perms.canUpdate,
      showCopy: perms.canCreate,
      showHistory: perms.canRead,
      showDelete: Boolean(row && perms.canDelete)
    });
    if ((row === null || row === void 0 ? void 0 : row.severity) === 'Critical' && row.status === 'Draft') {
      return [].concat((0,toConsumableArray/* default */.A)(base), [{
        id: 'incident',
        label: 'Tạo Vấn đề',
        icon: 'fas fa-exclamation-triangle',
        separatorBefore: true
      }]);
    }
    return base;
  }, [perms.canRead, perms.canUpdate, perms.canCreate, perms.canDelete, rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row]);
  var handleRowMenuSelect = (0,external_react_.useCallback)(/*#__PURE__*/function () {
    var _ref4 = (0,asyncToGenerator/* default */.A)(/*#__PURE__*/regenerator_default().mark(function _callee4(action) {
      var row, _t3;
      return regenerator_default().wrap(function (_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            row = rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row;
            setRowMenu(null);
            if (row) {
              _context4.next = 1;
              break;
            }
            return _context4.abrupt("return");
          case 1:
            _t3 = action;
            _context4.next = _t3 === 'view' ? 2 : _t3 === 'edit' ? 3 : _t3 === 'copy' ? 4 : _t3 === 'history' ? 5 : _t3 === 'delete' ? 6 : _t3 === 'incident' ? 7 : 9;
            break;
          case 2:
            openView(row);
            return _context4.abrupt("continue", 10);
          case 3:
            openEdit(row);
            return _context4.abrupt("continue", 10);
          case 4:
            openCopy(row);
            return _context4.abrupt("continue", 10);
          case 5:
            catalogHistory.openHistory({
              documentType: PAGE_ID,
              documentId: row.id,
              documentCode: row.code
            });
            return _context4.abrupt("continue", 10);
          case 6:
            askDelete(row);
            return _context4.abrupt("continue", 10);
          case 7:
            _context4.next = 8;
            return handleCreateIncident(row);
          case 8:
            return _context4.abrupt("continue", 10);
          case 9:
            return _context4.abrupt("continue", 10);
          case 10:
          case "end":
            return _context4.stop();
        }
      }, _callee4);
    }));
    return function (_x2) {
      return _ref4.apply(this, arguments);
    };
  }(), [rowMenu === null || rowMenu === void 0 ? void 0 : rowMenu.row, openView, openEdit, openCopy, askDelete, handleCreateIncident, catalogHistory.openHistory]);
  var emptyMessage = search.trim() || defectClass || severity || status || engine || sectionId ? 'Không tìm thấy phát hiện phù hợp' : 'Không có dữ liệu phát hiện.';
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: AiVisionListPage_AiVisionListPage_module.page,
    "data-catalog-list-page": true,
    "data-lin-list-layout": "erp-filter-bar",
    "data-testid": "".concat(TEST_ID, "-page"),
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinPageLayout */.pYq, {
      kind: "catalog",
      testIdPrefix: TEST_ID,
      pageId: PAGE_ID,
      pageClassName: AiVisionListPage_AiVisionListPage_module.listHost,
      header: {
        title: 'AI kiểm định mặt đường',
        titleIconClass: 'fas fa-camera',
        pageId: PAGE_ID
      },
      toolbar: (0,buildRmmsGenericToolbar/* fromCatalogToolbar */.F$)(catalogToolbar),
      listTitle: "Danh s\xE1ch ph\xE1t hi\u1EC7n",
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
        onPageChange: handlePageChange,
        onPageSizeChange: handlePageSizeChange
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
          className: AiVisionListPage_AiVisionListPage_module.empty,
          children: emptyMessage
        }),
        onRowOpenActionMenu: function onRowOpenActionMenu(_ref5) {
          var row = _ref5.row,
            x = _ref5.x,
            y = _ref5.y;
          selectActiveRow(row);
          setRowMenu({
            row: row,
            x: x,
            y: y
          });
        },
        onRowDoubleClick: function onRowDoubleClick(row) {
          return openView(row);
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
    }) : null, catalogHistory.modalProps ? /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinCatalogHistoryModal */.s6Z, _objectSpread(_objectSpread({}, catalogHistory.modalProps), {}, {
      testIdPrefix: TEST_ID,
      onError: function onError(message) {
        return (0,dist/* dispatchAppToast */.tWi)(dispatch, {
          message: message,
          type: 'error'
        });
      }
    })) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Modal */.aFV, {
      isOpen: Boolean(deleteTarget),
      onClose: function onClose() {
        return setDeleteTarget(null);
      },
      title: "Xo\xE1 ph\xE1t hi\u1EC7n",
      size: "sm",
      stacked: true,
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: AiVisionListPage_AiVisionListPage_module.deleteBody,
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("p", {
          children: ["Xo\xE1 ph\xE1t hi\u1EC7n ", /*#__PURE__*/(0,jsx_runtime.jsx)("strong", {
            children: deleteTarget === null || deleteTarget === void 0 ? void 0 : deleteTarget.code
          }), "? (soft-delete)"]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: AiVisionListPage_AiVisionListPage_module.deleteActions,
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
            "data-testid": "".concat(TEST_ID, "-btn-delete-confirm"),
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
/* harmony default export */ const AiVisionListPage_AiVisionListPage = (AiVisionListPage);
;// ./src/pages/AiVisionListPage/index.ts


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

/***/ 438
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.page___io7aa {
  --bg: #f1f5f9;
  --card: #fff;
  --border: #e2e8f0;
  --txt: #0f172a;
  --muted: #64748b;
  --primary: #0f766e;
  --danger: #b91c1c;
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

.listHost___zbfAJ {
  flex: 1 1 auto;
  min-height: 0;
}

/* UD-P0-21 — restore LinPageHeader 22/700 (erp-list-shell list h1 is 20px) */
.page___io7aa [data-testid\$='-page-header'] h1 {
  font-size: 22px !important;
  font-weight: 700 !important;
}

/* UD-P0-21 — list card title full; do not ellipsis when filter cluster is wide */
.page___io7aa [class*='tableTitle'] {
  overflow: visible !important;
  text-overflow: unset !important;
  white-space: normal !important;
}

.page___io7aa [class*='tableTitleBlock'] {
  overflow: visible !important;
  max-width: none !important;
}

.tableWrap___Hb4rs {
  width: 100%;
  overflow: auto;
}

.table___Zkd95 {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.table___Zkd95 th,
.table___Zkd95 td {
  padding: 8px 10px;
  border-bottom: 1px solid var(--border);
  text-align: left;
  white-space: nowrap;
}

.table___Zkd95 th {
  background: #f8fafc;
  color: var(--muted);
  font-size: 12px;
  font-weight: 600;
}

.table___Zkd95 tbody tr:hover {
  background: #f8fafc;
}

.codeLink___RcXoG {
  border: 0;
  background: transparent;
  color: var(--primary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.empty___cR_MT {
  padding: 32px 16px;
  text-align: center;
  color: var(--muted);
  font-size: 14px;
}

.typeSelect___J65rN {
  width: 100%;
  min-width: 140px;
  padding: 8px 10px;
  border: 1px solid var(--border);
  border-radius: 6px;
  font-size: 13px;
  background: #fff;
}

.typeLabel___bXKDY {
  display: block;
  font-size: 12px;
  color: var(--muted);
  margin-bottom: 4px;
}

.menu___Jqe4y {
  position: relative;
  display: inline-block;
}

.menuSummary___M2dDt {
  list-style: none;
  cursor: pointer;
  padding: 4px 10px;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: #fff;
  font-size: 14px;
  line-height: 1;
}

.menuSummary___M2dDt::-webkit-details-marker {
  display: none;
}

.menuPanel___dzGEY {
  position: absolute;
  right: 0;
  z-index: 5;
  min-width: 140px;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 8px;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.12);
  padding: 4px 0;
}

.menuBtn___PLmWm {
  display: block;
  width: 100%;
  text-align: left;
  border: 0;
  background: transparent;
  padding: 8px 12px;
  font-size: 13px;
  cursor: pointer;
  color: var(--txt);
}

.menuBtn___PLmWm:hover {
  background: #f1f5f9;
}

.searchBtn___iySyu {
  margin-top: 18px;
}

.crit___ZeLbh {
  color: var(--danger);
  font-weight: 700;
}

.engineBadge___O2yBA {
  font-size: 11px;
  font-weight: 700;
  background: #ede9fe;
  color: var(--ai);
  padding: 2px 6px;
  border-radius: 999px;
}

.domainActions___yZPYO {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-bottom: 8px;
}

.filterField___imZVV {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: var(--muted);
}

.filterField___imZVV select {
  min-width: 140px;
  padding: 8px 10px;
  border: 1px solid var(--border);
  border-radius: 6px;
  font-size: 13px;
  background: #fff;
  color: var(--txt);
}

.filterActions___MbX8r {
  display: flex;
  align-items: flex-end;
  padding-bottom: 2px;
}

.deleteBody___S9MyS {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.deleteBody___S9MyS p {
  margin: 0;
  font-size: 14px;
  line-height: 1.45;
}

.deleteActions___dWEZY {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.detectZone___cZdKB {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 16px;
  align-items: flex-end;
  padding: 10px 12px;
  margin-bottom: 8px;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 8px;
}

.detectUpload___dg84s {
  flex: 1 1 280px;
  min-width: 220px;
  max-width: 420px;
}

.detectControls___bY9yt {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 10px;
}

.detectHint___m5e8z {
  font-size: 12px;
  color: var(--muted);
  padding-bottom: 6px;
}
`, "",{"version":3,"sources":["webpack://./src/pages/AiVisionListPage/AiVisionListPage.module.css"],"names":[],"mappings":"AAAA;EACE,aAAa;EACb,YAAY;EACZ,iBAAiB;EACjB,cAAc;EACd,gBAAgB;EAChB,kBAAkB;EAClB,iBAAiB;EACjB,aAAa;EACb,YAAY;EACZ,aAAa;EACb,aAAa;EACb,sBAAsB;EACtB,qBAAqB;EACrB,iBAAiB;EACjB,UAAU;EACV,sBAAsB;EACtB,gBAAgB;AAClB;;AAEA;EACE,cAAc;EACd,aAAa;AACf;;AAEA,6EAA6E;AAC7E;EACE,0BAA0B;EAC1B,2BAA2B;AAC7B;;AAEA,iFAAiF;AACjF;EACE,4BAA4B;EAC5B,+BAA+B;EAC/B,8BAA8B;AAChC;;AAEA;EACE,4BAA4B;EAC5B,0BAA0B;AAC5B;;AAEA;EACE,WAAW;EACX,cAAc;AAChB;;AAEA;EACE,WAAW;EACX,yBAAyB;EACzB,eAAe;AACjB;;AAEA;;EAEE,iBAAiB;EACjB,sCAAsC;EACtC,gBAAgB;EAChB,mBAAmB;AACrB;;AAEA;EACE,mBAAmB;EACnB,mBAAmB;EACnB,eAAe;EACf,gBAAgB;AAClB;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,SAAS;EACT,uBAAuB;EACvB,qBAAqB;EACrB,qEAAqE;EACrE,eAAe;EACf,eAAe;EACf,UAAU;EACV,0BAA0B;EAC1B,0BAA0B;AAC5B;;AAEA;EACE,kBAAkB;EAClB,kBAAkB;EAClB,mBAAmB;EACnB,eAAe;AACjB;;AAEA;EACE,WAAW;EACX,gBAAgB;EAChB,iBAAiB;EACjB,+BAA+B;EAC/B,kBAAkB;EAClB,eAAe;EACf,gBAAgB;AAClB;;AAEA;EACE,cAAc;EACd,eAAe;EACf,mBAAmB;EACnB,kBAAkB;AACpB;;AAEA;EACE,kBAAkB;EAClB,qBAAqB;AACvB;;AAEA;EACE,gBAAgB;EAChB,eAAe;EACf,iBAAiB;EACjB,+BAA+B;EAC/B,kBAAkB;EAClB,gBAAgB;EAChB,eAAe;EACf,cAAc;AAChB;;AAEA;EACE,aAAa;AACf;;AAEA;EACE,kBAAkB;EAClB,QAAQ;EACR,UAAU;EACV,gBAAgB;EAChB,gBAAgB;EAChB,+BAA+B;EAC/B,kBAAkB;EAClB,8CAA8C;EAC9C,cAAc;AAChB;;AAEA;EACE,cAAc;EACd,WAAW;EACX,gBAAgB;EAChB,SAAS;EACT,uBAAuB;EACvB,iBAAiB;EACjB,eAAe;EACf,eAAe;EACf,iBAAiB;AACnB;;AAEA;EACE,mBAAmB;AACrB;;AAEA;EACE,gBAAgB;AAClB;;AAEA;EACE,oBAAoB;EACpB,gBAAgB;AAClB;;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,mBAAmB;EACnB,gBAAgB;EAChB,gBAAgB;EAChB,oBAAoB;AACtB;;AAEA;EACE,aAAa;EACb,eAAe;EACf,QAAQ;EACR,mBAAmB;EACnB,kBAAkB;AACpB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;EACR,eAAe;EACf,mBAAmB;AACrB;;AAEA;EACE,gBAAgB;EAChB,iBAAiB;EACjB,+BAA+B;EAC/B,kBAAkB;EAClB,eAAe;EACf,gBAAgB;EAChB,iBAAiB;AACnB;;AAEA;EACE,aAAa;EACb,qBAAqB;EACrB,mBAAmB;AACrB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;;AAEA;EACE,SAAS;EACT,eAAe;EACf,iBAAiB;AACnB;;AAEA;EACE,aAAa;EACb,yBAAyB;EACzB,QAAQ;AACV;;AAEA;EACE,aAAa;EACb,eAAe;EACf,cAAc;EACd,qBAAqB;EACrB,kBAAkB;EAClB,kBAAkB;EAClB,gBAAgB;EAChB,+BAA+B;EAC/B,kBAAkB;AACpB;;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,gBAAgB;AAClB;;AAEA;EACE,aAAa;EACb,eAAe;EACf,qBAAqB;EACrB,SAAS;AACX;;AAEA;EACE,eAAe;EACf,mBAAmB;EACnB,mBAAmB;AACrB","sourcesContent":[".page {\n  --bg: #f1f5f9;\n  --card: #fff;\n  --border: #e2e8f0;\n  --txt: #0f172a;\n  --muted: #64748b;\n  --primary: #0f766e;\n  --danger: #b91c1c;\n  --ai: #5b21b6;\n  height: 100%;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  background: var(--bg);\n  color: var(--txt);\n  padding: 0;\n  box-sizing: border-box;\n  overflow: hidden;\n}\n\n.listHost {\n  flex: 1 1 auto;\n  min-height: 0;\n}\n\n/* UD-P0-21 — restore LinPageHeader 22/700 (erp-list-shell list h1 is 20px) */\n.page :global([data-testid$='-page-header'] h1) {\n  font-size: 22px !important;\n  font-weight: 700 !important;\n}\n\n/* UD-P0-21 — list card title full; do not ellipsis when filter cluster is wide */\n.page :global([class*='tableTitle']) {\n  overflow: visible !important;\n  text-overflow: unset !important;\n  white-space: normal !important;\n}\n\n.page :global([class*='tableTitleBlock']) {\n  overflow: visible !important;\n  max-width: none !important;\n}\n\n.tableWrap {\n  width: 100%;\n  overflow: auto;\n}\n\n.table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n\n.table th,\n.table td {\n  padding: 8px 10px;\n  border-bottom: 1px solid var(--border);\n  text-align: left;\n  white-space: nowrap;\n}\n\n.table th {\n  background: #f8fafc;\n  color: var(--muted);\n  font-size: 12px;\n  font-weight: 600;\n}\n\n.table tbody tr:hover {\n  background: #f8fafc;\n}\n\n.codeLink {\n  border: 0;\n  background: transparent;\n  color: var(--primary);\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 13px;\n  cursor: pointer;\n  padding: 0;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n}\n\n.empty {\n  padding: 32px 16px;\n  text-align: center;\n  color: var(--muted);\n  font-size: 14px;\n}\n\n.typeSelect {\n  width: 100%;\n  min-width: 140px;\n  padding: 8px 10px;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  font-size: 13px;\n  background: #fff;\n}\n\n.typeLabel {\n  display: block;\n  font-size: 12px;\n  color: var(--muted);\n  margin-bottom: 4px;\n}\n\n.menu {\n  position: relative;\n  display: inline-block;\n}\n\n.menuSummary {\n  list-style: none;\n  cursor: pointer;\n  padding: 4px 10px;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  background: #fff;\n  font-size: 14px;\n  line-height: 1;\n}\n\n.menuSummary::-webkit-details-marker {\n  display: none;\n}\n\n.menuPanel {\n  position: absolute;\n  right: 0;\n  z-index: 5;\n  min-width: 140px;\n  background: #fff;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.12);\n  padding: 4px 0;\n}\n\n.menuBtn {\n  display: block;\n  width: 100%;\n  text-align: left;\n  border: 0;\n  background: transparent;\n  padding: 8px 12px;\n  font-size: 13px;\n  cursor: pointer;\n  color: var(--txt);\n}\n\n.menuBtn:hover {\n  background: #f1f5f9;\n}\n\n.searchBtn {\n  margin-top: 18px;\n}\n\n.crit {\n  color: var(--danger);\n  font-weight: 700;\n}\n\n.engineBadge {\n  font-size: 11px;\n  font-weight: 700;\n  background: #ede9fe;\n  color: var(--ai);\n  padding: 2px 6px;\n  border-radius: 999px;\n}\n\n.domainActions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  align-items: center;\n  margin-bottom: 8px;\n}\n\n.filterField {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 12px;\n  color: var(--muted);\n}\n\n.filterField select {\n  min-width: 140px;\n  padding: 8px 10px;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  font-size: 13px;\n  background: #fff;\n  color: var(--txt);\n}\n\n.filterActions {\n  display: flex;\n  align-items: flex-end;\n  padding-bottom: 2px;\n}\n\n.deleteBody {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n.deleteBody p {\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.45;\n}\n\n.deleteActions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n\n.detectZone {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px 16px;\n  align-items: flex-end;\n  padding: 10px 12px;\n  margin-bottom: 8px;\n  background: #fff;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n}\n\n.detectUpload {\n  flex: 1 1 280px;\n  min-width: 220px;\n  max-width: 420px;\n}\n\n.detectControls {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: 10px;\n}\n\n.detectHint {\n  font-size: 12px;\n  color: var(--muted);\n  padding-bottom: 6px;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"page": `page___io7aa`,
	"listHost": `listHost___zbfAJ`,
	"tableWrap": `tableWrap___Hb4rs`,
	"table": `table___Zkd95`,
	"codeLink": `codeLink___RcXoG`,
	"empty": `empty___cR_MT`,
	"typeSelect": `typeSelect___J65rN`,
	"typeLabel": `typeLabel___bXKDY`,
	"menu": `menu___Jqe4y`,
	"menuSummary": `menuSummary___M2dDt`,
	"menuPanel": `menuPanel___dzGEY`,
	"menuBtn": `menuBtn___PLmWm`,
	"searchBtn": `searchBtn___iySyu`,
	"crit": `crit___ZeLbh`,
	"engineBadge": `engineBadge___O2yBA`,
	"domainActions": `domainActions___yZPYO`,
	"filterField": `filterField___imZVV`,
	"filterActions": `filterActions___MbX8r`,
	"deleteBody": `deleteBody___S9MyS`,
	"deleteActions": `deleteActions___dWEZY`,
	"detectZone": `detectZone___cZdKB`,
	"detectUpload": `detectUpload___dg84s`,
	"detectControls": `detectControls___bY9yt`,
	"detectHint": `detectHint___m5e8z`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ }

}]);
//# sourceMappingURL=ai-vision-list-page.b17e106e.linm-rmms-ai-vision.js.map