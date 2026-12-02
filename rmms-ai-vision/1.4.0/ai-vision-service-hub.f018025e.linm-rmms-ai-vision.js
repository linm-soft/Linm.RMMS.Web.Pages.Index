"use strict";
(self["webpackChunkrmms_ai_vision"] = self["webpackChunkrmms_ai_vision"] || []).push([[290],{

/***/ 7747
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* reexport */ AiVisionServiceHubPage_AiVisionServiceHubPage)
});

// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(4726);
// EXTERNAL MODULE: ./src/router/navigateInAppPath.ts
var navigateInAppPath = __webpack_require__(2381);
// EXTERNAL MODULE: ./node_modules/@linm-soft-org/linm-web-common-components/dist/index.js + 593 modules
var dist = __webpack_require__(2348);
// EXTERNAL MODULE: ./src/router/useShellPageTitle.ts
var useShellPageTitle = __webpack_require__(7619);
// EXTERNAL MODULE: ./src/pages/buildRmmsGenericToolbar.tsx
var buildRmmsGenericToolbar = __webpack_require__(5503);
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[5].use[1]!./src/pages/AiVisionServiceHubPage/AiVisionServiceHubPage.module.css
var AiVisionServiceHubPage_module = __webpack_require__(7370);
;// ./src/pages/AiVisionServiceHubPage/AiVisionServiceHubPage.module.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(AiVisionServiceHubPage_module/* default */.A, options);




       /* harmony default export */ const AiVisionServiceHubPage_AiVisionServiceHubPage_module = (AiVisionServiceHubPage_module/* default */.A && AiVisionServiceHubPage_module/* default */.A.locals ? AiVisionServiceHubPage_module/* default */.A.locals : undefined);

// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(4848);
;// ./src/pages/AiVisionServiceHubPage/AiVisionServiceHubPage.tsx







var TEST_ID = 'rmms-ai-vision-service-hub';
var PAGE_ID = 'ai-vision-service';
var PEERS = [{
  id: 'aiv',
  title: 'Phát hiện mặt đường',
  path: '/ai-kd',
  blurb: 'Danh sách detections · CRUD · PCI'
}, {
  id: 'aad',
  title: 'Phát hiện tài sản',
  path: '/ai-kd/phat-hien-ts',
  blurb: 'Asset candidates · HITL confirm/dismiss · upload frame'
}, {
  id: 'est',
  title: 'Ước lượng sửa chữa',
  path: '/ai-kd/uoc-luong-sc',
  blurb: 'Estimate peer list'
}, {
  id: 'pred',
  title: 'Dự báo bảo trì',
  path: '/ai-kd/du-bao-bt',
  blurb: 'Predict peer list'
}, {
  id: 'its',
  title: 'ITS biển báo / cọc tiêu',
  path: '/ai-its/bb-ct',
  blurb: 'Traffic objects peer'
}, {
  id: 'anpr',
  title: 'ITS ANPR / quá tải',
  path: '/ai-its/toc-do-qt',
  blurb: 'ANPR events peer'
}];

/**
 * Stack hub — S-HOST · route locked `/ai-vision-service`.
 * Chrome: title only · 0 badge AI/P1/P2/score (GAP-AI-DETECT-CHROME).
 */
var AiVisionServiceHubPage = function AiVisionServiceHubPage() {
  var navigate = (0,navigateInAppPath/* useInAppNavigate */.lc)();
  (0,useShellPageTitle/* useShellPageTitle */.D)('AI Vision');
  var catalogToolbar = (0,external_react_.useMemo)(function () {
    return {
      testIdPrefix: TEST_ID,
      onRefresh: function onRefresh() {
        return undefined;
      },
      canAdd: false,
      extraLeft: []
    };
  }, []);
  return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    className: AiVisionServiceHubPage_AiVisionServiceHubPage_module.page,
    "data-testid": "".concat(TEST_ID, "-page"),
    "data-lin-list-layout": "stack-hub",
    children: /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* LinPageLayout */.pYq, {
      kind: "catalog",
      testIdPrefix: TEST_ID,
      pageId: PAGE_ID,
      pageClassName: AiVisionServiceHubPage_AiVisionServiceHubPage_module.listHost,
      header: {
        title: 'AI Vision',
        titleIconClass: 'fas fa-eye',
        pageId: PAGE_ID
      },
      toolbar: (0,buildRmmsGenericToolbar/* fromCatalogToolbar */.F$)(catalogToolbar),
      listTitle: "D\u1ECBch v\u1EE5 Vision",
      showTableLoading: false,
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: AiVisionServiceHubPage_AiVisionServiceHubPage_module.body,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("p", {
          className: AiVisionServiceHubPage_AiVisionServiceHubPage_module.lead,
          children: "Hub d\u1ECBch v\u1EE5 Vision \u2014 m\u1EDF danh s\xE1ch peer qua BFF. Infer v\xE0 persist detections / asset-candidates tr\xEAn host Vision."
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("ul", {
          className: AiVisionServiceHubPage_AiVisionServiceHubPage_module.grid,
          "data-testid": "".concat(TEST_ID, "-peers"),
          children: PEERS.map(function (peer) {
            return /*#__PURE__*/(0,jsx_runtime.jsxs)("li", {
              className: AiVisionServiceHubPage_AiVisionServiceHubPage_module.card,
              children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                className: AiVisionServiceHubPage_AiVisionServiceHubPage_module.cardText,
                children: [/*#__PURE__*/(0,jsx_runtime.jsx)("h2", {
                  className: AiVisionServiceHubPage_AiVisionServiceHubPage_module.cardTitle,
                  children: peer.title
                }), /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
                  className: AiVisionServiceHubPage_AiVisionServiceHubPage_module.cardBlurb,
                  children: peer.blurb
                })]
              }), /*#__PURE__*/(0,jsx_runtime.jsx)(dist/* Button */.$nd, {
                type: "button",
                variant: "primary",
                "data-testid": "".concat(TEST_ID, "-open-").concat(peer.id),
                onClick: function onClick() {
                  return navigate(peer.path);
                },
                children: "M\u1EDF"
              })]
            }, peer.id);
          })
        })]
      })
    })
  });
};
/* harmony default export */ const AiVisionServiceHubPage_AiVisionServiceHubPage = (AiVisionServiceHubPage);
;// ./src/pages/AiVisionServiceHubPage/index.ts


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

/***/ 7370
(module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.page___KvqYo {
  display: flex;
  flex-direction: column;
  min-height: 0;
  height: 100%;
}

.listHost___Cv4oG {
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex: 1;
}

.body___jZVYG {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 8px 4px 24px;
}

.lead___xrFZS {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: var(--lin-color-text-secondary, #4b5563);
  max-width: 52rem;
}

.grid___yqF39 {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 12px;
}

.card___RFjT2 {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--lin-color-border, #e5e7eb);
  border-radius: 8px;
  background: var(--lin-color-surface, #fff);
  min-height: 140px;
}

.cardText___nzANM {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.cardTitle___RL0hR {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--lin-color-text, #111827);
}

.cardBlurb___KYXn9 {
  margin: 0;
  font-size: 13px;
  line-height: 1.4;
  color: var(--lin-color-text-secondary, #6b7280);
}
`, "",{"version":3,"sources":["webpack://./src/pages/AiVisionServiceHubPage/AiVisionServiceHubPage.module.css"],"names":[],"mappings":"AAAA;EACE,aAAa;EACb,sBAAsB;EACtB,aAAa;EACb,YAAY;AACd;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,aAAa;EACb,OAAO;AACT;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;EACT,qBAAqB;AACvB;;AAEA;EACE,SAAS;EACT,eAAe;EACf,gBAAgB;EAChB,+CAA+C;EAC/C,gBAAgB;AAClB;;AAEA;EACE,gBAAgB;EAChB,SAAS;EACT,UAAU;EACV,aAAa;EACb,4DAA4D;EAC5D,SAAS;AACX;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,8BAA8B;EAC9B,SAAS;EACT,aAAa;EACb,kDAAkD;EAClD,kBAAkB;EAClB,0CAA0C;EAC1C,iBAAiB;AACnB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;AACV;;AAEA;EACE,SAAS;EACT,eAAe;EACf,gBAAgB;EAChB,qCAAqC;AACvC;;AAEA;EACE,SAAS;EACT,eAAe;EACf,gBAAgB;EAChB,+CAA+C;AACjD","sourcesContent":[".page {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  height: 100%;\n}\n\n.listHost {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  flex: 1;\n}\n\n.body {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  padding: 8px 4px 24px;\n}\n\n.lead {\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.5;\n  color: var(--lin-color-text-secondary, #4b5563);\n  max-width: 52rem;\n}\n\n.grid {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: 12px;\n}\n\n.card {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 16px;\n  border: 1px solid var(--lin-color-border, #e5e7eb);\n  border-radius: 8px;\n  background: var(--lin-color-surface, #fff);\n  min-height: 140px;\n}\n\n.cardText {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.cardTitle {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--lin-color-text, #111827);\n}\n\n.cardBlurb {\n  margin: 0;\n  font-size: 13px;\n  line-height: 1.4;\n  color: var(--lin-color-text-secondary, #6b7280);\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"page": `page___KvqYo`,
	"listHost": `listHost___Cv4oG`,
	"body": `body___jZVYG`,
	"lead": `lead___xrFZS`,
	"grid": `grid___yqF39`,
	"card": `card___RFjT2`,
	"cardText": `cardText___nzANM`,
	"cardTitle": `cardTitle___RL0hR`,
	"cardBlurb": `cardBlurb___KYXn9`
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, /* export default binding */ __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ }

}]);
//# sourceMappingURL=ai-vision-service-hub.f018025e.linm-rmms-ai-vision.js.map