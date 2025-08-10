import {
  MdbScrollbarDirective,
  MdbScrollbarModule
} from "./chunk-H76IIWZA.js";
import {
  ConfigurableFocusTrapFactory
} from "./chunk-TGUK2NUR.js";
import "./chunk-CRN3UL4W.js";
import "./chunk-HKOFUEFD.js";
import "./chunk-SAQALQYL.js";
import "./chunk-W4G5VJTJ.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-WXN6VD7R.js";
import "./chunk-LBLHVHED.js";
import {
  MdbCollapseDirective,
  MdbCollapseModule
} from "./chunk-E3M3CIOB.js";
import {
  coerceBooleanProperty
} from "./chunk-EDMOTP46.js";
import {
  CommonModule,
  DOCUMENT,
  NgClass,
  NgIf,
  NgStyle,
  NgTemplateOutlet
} from "./chunk-4H25X24T.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ContentChildren,
  Directive,
  ElementRef,
  EventEmitter,
  HostBinding,
  Inject,
  Input,
  NgModule,
  Optional,
  Output,
  Renderer2,
  SkipSelf,
  ViewChild,
  forwardRef,
  setClassMetadata,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵcontentQuery,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelementContainer,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpropertyInterpolate,
  ɵɵpureFunction2,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵviewQuery
} from "./chunk-HXWH6KZ3.js";
import {
  Subject,
  filter,
  first,
  fromEvent,
  merge,
  takeUntil
} from "./chunk-JJFP6CAS.js";
import {
  __async,
  __spreadValues
} from "./chunk-WDMUDEB6.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-sidenav.mjs
var _c0 = ["*"];
var _c1 = ["backdrop"];
function MdbSidenavLayoutComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "div", 2, 0);
    ɵɵlistener("click", function MdbSidenavLayoutComponent_div_1_Template_div_click_0_listener() {
      ɵɵrestoreView(_r1);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.onBackdropClick());
    });
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵpropertyInterpolate("ngClass", ctx_r1._sidenav.backdropClass);
    ɵɵproperty("ngStyle", ctx_r1.backdropStyle);
  }
}
var _c2 = ["sidenav"];
var _c3 = (a0, a1) => ({
  show: a0,
  "sidenav-slim": a1
});
function MdbSidenavComponent_ng_container_0_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainer(0);
  }
}
function MdbSidenavComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵelementStart(1, "nav", 3, 1);
    ɵɵtemplate(3, MdbSidenavComponent_ng_container_0_ng_container_3_Template, 1, 0, "ng-container", 4);
    ɵɵelementEnd();
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    const content_r2 = ɵɵreference(3);
    ɵɵadvance();
    ɵɵproperty("ngClass", ɵɵpureFunction2(2, _c3, !ctx_r0.hidden, ctx_r0.slim && ctx_r0.slimCollapsed));
    ɵɵadvance(2);
    ɵɵproperty("ngTemplateOutlet", content_r2);
  }
}
function MdbSidenavComponent_ng_container_1_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainer(0);
  }
}
function MdbSidenavComponent_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵelementStart(1, "nav", 5, 1);
    ɵɵtemplate(3, MdbSidenavComponent_ng_container_1_ng_container_3_Template, 1, 0, "ng-container", 4);
    ɵɵelementEnd();
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    const content_r2 = ɵɵreference(3);
    ɵɵadvance();
    ɵɵproperty("ngClass", ɵɵpureFunction2(2, _c3, !ctx_r0.hidden, ctx_r0.slim && ctx_r0.slimCollapsed));
    ɵɵadvance(2);
    ɵɵproperty("ngTemplateOutlet", content_r2);
  }
}
function MdbSidenavComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵprojection(0);
  }
}
var _c4 = ["linkWrapper"];
var _c5 = [[["", 8, "sidenav-subheading"]], [["", 8, "sidenav-link"]], [["", 8, "sidenav-collapse"]]];
var _c6 = [".sidenav-subheading", ".sidenav-link", ".sidenav-collapse"];
var MdbSidenavContentComponent = class _MdbSidenavContentComponent {
  constructor() {
  }
  static ɵfac = function MdbSidenavContentComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbSidenavContentComponent)();
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbSidenavContentComponent,
    selectors: [["mdb-sidenav-content"]],
    ngContentSelectors: _c0,
    decls: 2,
    vars: 0,
    template: function MdbSidenavContentComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵprojectionDef();
        ɵɵelementStart(0, "div");
        ɵɵprojection(1);
        ɵɵelementEnd();
      }
    },
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbSidenavContentComponent, [{
    type: Component,
    args: [{
      selector: "mdb-sidenav-content",
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false,
      template: "<div>\n  <ng-content></ng-content>\n</div>\n"
    }]
  }], () => [], null);
})();
var MdbSidenavLayoutComponent = class _MdbSidenavLayoutComponent {
  _cdRef;
  _sidenav;
  _sidenavContent;
  _backdropEl;
  showBackdrop = false;
  backdropStyle = {
    transition: "",
    position: "",
    width: "",
    height: "",
    opacity: 0
  };
  constructor(_cdRef) {
    this._cdRef = _cdRef;
  }
  markForCheck() {
    this._cdRef.markForCheck();
  }
  ngAfterViewInit() {
    this.backdropStyle.transition = `opacity ${this._sidenav.sidenavTransitionDuration} ease-out`;
    this.backdropStyle.position = this._sidenav.position;
    this.backdropStyle.width = this._sidenav.position === "fixed" ? "100vw" : "100%";
    this.backdropStyle.height = this._sidenav.position === "fixed" ? "100vh" : "100%";
    this.backdropStyle.opacity = 1;
    if (this._sidenav.backdrop && !this._sidenav.hidden && this._sidenav.mode === "over") {
      this.showBackdrop = true;
    }
  }
  onBackdropClick() {
    this.markForCheck();
    this._sidenav.triggetVisibilityEvents(false);
    this._sidenav.updateSidenav(false);
  }
  toggleBackdrop(show) {
    this.markForCheck();
    if (show && this._sidenav.mode === "over") {
      this.showBackdrop = true;
      this.backdropStyle.opacity = 1;
    } else {
      this.backdropStyle.opacity = 0;
      setTimeout(() => {
        this.showBackdrop = false;
        this.markForCheck();
      }, this._sidenav.transitionDuration);
    }
  }
  static ɵfac = function MdbSidenavLayoutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbSidenavLayoutComponent)(ɵɵdirectiveInject(ChangeDetectorRef));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbSidenavLayoutComponent,
    selectors: [["mdb-sidenav-layout"]],
    contentQueries: function MdbSidenavLayoutComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        ɵɵcontentQuery(dirIndex, MdbSidenavComponent, 5);
        ɵɵcontentQuery(dirIndex, MdbSidenavContentComponent, 5, ElementRef);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._sidenav = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._sidenavContent = _t.first);
      }
    },
    viewQuery: function MdbSidenavLayoutComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(_c1, 5);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._backdropEl = _t.first);
      }
    },
    ngContentSelectors: _c0,
    decls: 2,
    vars: 1,
    consts: [["backdrop", ""], ["class", "sidenav-backdrop", 3, "ngClass", "ngStyle", "click", 4, "ngIf"], [1, "sidenav-backdrop", 3, "click", "ngClass", "ngStyle"]],
    template: function MdbSidenavLayoutComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵprojectionDef();
        ɵɵprojection(0);
        ɵɵtemplate(1, MdbSidenavLayoutComponent_div_1_Template, 2, 2, "div", 1);
      }
      if (rf & 2) {
        ɵɵadvance();
        ɵɵproperty("ngIf", ctx.showBackdrop && ctx._sidenav.backdrop);
      }
    },
    dependencies: [NgClass, NgIf, NgStyle],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbSidenavLayoutComponent, [{
    type: Component,
    args: [{
      selector: "mdb-sidenav-layout",
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false,
      template: '<ng-content></ng-content>\n<div\n  #backdrop\n  class="sidenav-backdrop"\n  ngClass="{{ _sidenav.backdropClass }}"\n  (click)="onBackdropClick()"\n  [ngStyle]="backdropStyle"\n  *ngIf="showBackdrop && _sidenav.backdrop"\n></div>\n'
    }]
  }], () => [{
    type: ChangeDetectorRef
  }], {
    _sidenav: [{
      type: ContentChild,
      args: [forwardRef(() => MdbSidenavComponent)]
    }],
    _sidenavContent: [{
      type: ContentChild,
      args: [forwardRef(() => MdbSidenavContentComponent), {
        read: ElementRef
      }]
    }],
    _backdropEl: [{
      type: ViewChild,
      args: ["backdrop"]
    }]
  });
})();
var MdbSidenavComponent = class _MdbSidenavComponent {
  _renderer;
  _elRef;
  _cdRef;
  _focusTrapFactory;
  _sidenav;
  _collapse;
  _focusedElement;
  get accordion() {
    return this._accordion;
  }
  set accordion(newValue) {
    if (this._accordion !== newValue) {
      this._accordion = coerceBooleanProperty(newValue);
      this.update();
    }
  }
  get backdrop() {
    return this._backdrop;
  }
  set backdrop(newValue) {
    if (this._backdrop !== newValue) {
      this._backdrop = coerceBooleanProperty(newValue);
      this.update();
    }
  }
  get backdropClass() {
    return this._backdropClass;
  }
  set backdropClass(newValue) {
    if (this._backdropClass !== newValue) {
      this._backdropClass = newValue;
      this.update();
    }
  }
  get closeOnEsc() {
    return this._closeOnEsc;
  }
  set closeOnEsc(newValue) {
    if (this._closeOnEsc !== newValue) {
      this._closeOnEsc = coerceBooleanProperty(newValue);
      this.update();
    }
  }
  get color() {
    return this._color;
  }
  set color(newValue) {
    if (this._color !== newValue) {
      this._color = newValue;
      this.update();
    }
  }
  get expandOnHover() {
    return this._expandOnHover;
  }
  set expandOnHover(newValue) {
    if (this._expandOnHover !== newValue) {
      this._expandOnHover = coerceBooleanProperty(newValue);
      this.update();
    }
  }
  get hidden() {
    return this._hidden;
  }
  set hidden(newValue) {
    if (this._hidden !== newValue) {
      this._hidden = coerceBooleanProperty(newValue);
    }
  }
  get mode() {
    return this._mode;
  }
  set mode(newValue) {
    if (this._mode !== newValue) {
      this._mode = newValue;
      if (this._isLoaded) {
        this.updateSidenav(this.isVisible);
      }
    }
  }
  get scrollContainer() {
    return this._scrollContainer;
  }
  set scrollContainer(newValue) {
    if (this._scrollContainer !== newValue) {
      this._scrollContainer = newValue;
      this.update();
    }
  }
  get slim() {
    return this._slim;
  }
  set slim(newValue) {
    if (this._slim !== newValue) {
      this._slim = coerceBooleanProperty(newValue);
      this.update();
    }
  }
  get slimCollapsed() {
    return this._slimCollapsed;
  }
  set slimCollapsed(newValue) {
    if (this._slimCollapsed !== newValue) {
      this._slimCollapsed = coerceBooleanProperty(newValue);
      this.update();
    }
  }
  get slimWidth() {
    return this._slimWidth;
  }
  set slimWidth(newValue) {
    if (this._slimWidth !== newValue) {
      this._slimWidth = newValue;
      this.update();
    }
  }
  get position() {
    return this._position;
  }
  set position(newValue) {
    if (this._position !== newValue) {
      this._position = newValue;
      this.update();
    }
  }
  get right() {
    return this._right;
  }
  set right(newValue) {
    if (this._right !== newValue) {
      this._right = coerceBooleanProperty(newValue);
      this.update();
    }
  }
  get transitionDuration() {
    return this._transitionDuration;
  }
  set transitionDuration(newValue) {
    if (this._transitionDuration !== newValue) {
      this._transitionDuration = newValue;
      this.update();
    }
  }
  get width() {
    return this._width;
  }
  set width(newValue) {
    if (this._width !== newValue) {
      this._width = newValue;
      this.update();
    }
  }
  get focusTrap() {
    return this._focusTrap;
  }
  set focusTrap(newValue) {
    if (this._focusTrap !== newValue) {
      this._focusTrap = coerceBooleanProperty(newValue);
      this.update();
    }
  }
  get disableWindowScroll() {
    return this._disableWindowScroll;
  }
  set disableWindowScroll(value) {
    this._disableWindowScroll = coerceBooleanProperty(value);
  }
  _disableWindowScroll = false;
  sidenavShow = new EventEmitter();
  sidenavShown = new EventEmitter();
  sidenavHide = new EventEmitter();
  sidenavHidden = new EventEmitter();
  sidenavExpand = new EventEmitter();
  sidenavExpanded = new EventEmitter();
  sidenavCollapse = new EventEmitter();
  sidenavCollapsed = new EventEmitter();
  sidenavUpdate = new EventEmitter();
  _color = "primary";
  _accordion = false;
  _backdrop = true;
  _backdropClass;
  _closeOnEsc = true;
  _expandOnHover = false;
  _hidden = true;
  _mode = "over";
  _scrollContainer;
  _slim = false;
  _slimCollapsed = false;
  _slimWidth = 77;
  _position = "fixed";
  _right = false;
  _transitionDuration = 300;
  _width = 240;
  _focusTrap = true;
  translationLeft = -100;
  translationRight = 100;
  _isLoaded = false;
  _contentEl;
  _initialContentStyle;
  document;
  isOpen = false;
  sidenavLayout;
  _configurableFocusTrap;
  constructor(_renderer, _elRef, _cdRef, _focusTrapFactory, _container, _document) {
    this._renderer = _renderer;
    this._elRef = _elRef;
    this._cdRef = _cdRef;
    this._focusTrapFactory = _focusTrapFactory;
    this.sidenavLayout = _container;
    this.document = _document;
  }
  ngAfterViewInit() {
    if (this.mode) {
      this.setMode(this.mode);
    }
    this._isLoaded = true;
    this._setup();
    if (!this.hidden && this.backdrop) {
      Promise.resolve().then(() => {
        this.sidenavLayout.toggleBackdrop(true);
      });
    }
  }
  get container() {
    if (this.position === "fixed") {
      return this.document.body;
    }
    const findContainer = (el) => {
      if (!el.parentNode || el.parentNode === this.document) {
        return el;
      }
      if (el.parentNode.style.position === "relative") {
        return el.parentNode;
      }
      return findContainer(el.parentNode);
    };
    return findContainer(this._sidenav.nativeElement);
  }
  get translation() {
    return this.right ? this.translationRight : this.translationLeft;
  }
  get sidenavTransitionDuration() {
    return `${this.transitionDuration / 1e3}s`;
  }
  get isVisible() {
    let containerStart = 0;
    let containerEnd = this.document.documentElement.clientWidth;
    if (this.position !== "fixed") {
      const boundry = this.container.getBoundingClientRect();
      containerStart = boundry.x;
      containerEnd = boundry.x + boundry.width;
    }
    const {
      x
    } = this._sidenav.nativeElement.getBoundingClientRect();
    if (this.right) {
      return Math.abs(Math.floor(x - containerEnd)) > 10;
    }
    return Math.abs(Math.floor(x - containerStart)) < 10;
  }
  get sidenavWidth() {
    return this._slimCollapsed ? this.slimWidth : this.width;
  }
  get sidenavStyle() {
    return {
      width: `${this.sidenavWidth}px`,
      height: this.position === "fixed" ? "100vh" : "100%",
      position: this.position,
      transitionDuration: this.sidenavTransitionDuration,
      transitionProperty: "transform, width, padding, margin",
      transitionTimingFunction: "linear"
    };
  }
  get isAllCollapsed() {
    return this._collapse.filter((el) => {
      const styles = getComputedStyle(el.host);
      return styles.display !== "none";
    }).length === 0;
  }
  isTheLastItemToBeCollapsed() {
    return this._collapse.filter((el) => {
      return el.host.classList.contains("show");
    }).length === 1;
  }
  markForCheck() {
    this._cdRef.markForCheck();
  }
  toggle() {
    this.markForCheck();
    this.triggetVisibilityEvents(!this.isVisible);
    this.updateSidenav(!this.isVisible);
  }
  show() {
    this.markForCheck();
    this.triggetVisibilityEvents(true);
    this.updateSidenav(true);
  }
  hide() {
    this.markForCheck();
    this.triggetVisibilityEvents(false);
    this.updateSidenav(false);
  }
  update() {
    if (!this._isLoaded) {
      return;
    }
    this.markForCheck();
    this._setup();
  }
  setMode(newMode) {
    if (this.mode === newMode) {
      return;
    }
    this.mode = newMode;
    this.markForCheck();
    this.updateSidenav(this.isVisible);
  }
  toggleSlim() {
    this.markForCheck();
    this.setSlim(!this._slimCollapsed);
  }
  triggerEvents(startEvent, completeEvent = "") {
    return __async(this, null, function* () {
      this.markForCheck();
      this[startEvent].emit();
      if (completeEvent) {
        yield setTimeout(() => {
          this[completeEvent].emit();
        }, this.transitionDuration + 5);
      }
    });
  }
  triggetVisibilityEvents(show) {
    this.markForCheck();
    const events = show ? ["sidenavShow", "sidenavShown"] : ["sidenavHide", "sidenavHidden"];
    const startEvent = events[0];
    const completeEvent = events[1];
    this.triggerEvents(startEvent, completeEvent);
  }
  updateSidenav(show) {
    this.markForCheck();
    if (this.focusTrap && this.mode === "over") {
      if (!this.isVisible) {
        this._focusedElement = this.document.activeElement;
        this._focusedElement.blur();
        this._configurableFocusTrap = this._focusTrapFactory.create(this._sidenav.nativeElement);
      } else {
        if (this._configurableFocusTrap) {
          this._configurableFocusTrap.destroy();
          this._focusedElement?.focus();
          this._focusedElement = null;
        }
      }
    }
    this._updateDisplay(show);
    if (this.backdrop) {
      this.sidenavLayout.toggleBackdrop(show);
    }
    this._updateOffsets(show);
    if (show && this.closeOnEsc && this.mode !== "side") {
      fromEvent(this.document, "keydown").pipe(first()).subscribe((e) => {
        if (e.code === "Escape") {
          this.updateSidenav(false);
        }
      });
    }
    if (this.disableWindowScroll) {
      this._updateDisableScroll(show);
    }
  }
  collapseItems() {
    this.markForCheck();
    this._collapse.forEach((el) => {
      if (!el.collapsed) {
        el.hide();
      }
    });
  }
  closeOtherCollapseItems(activeCollapse, sidenavMenu) {
    this.markForCheck();
    const collapses = sidenavMenu ? sidenavMenu.collapses : this._collapse;
    collapses.filter((el) => !el.collapsed && el !== activeCollapse).forEach((el) => el.hide());
  }
  setSlim(value) {
    this.markForCheck();
    const events = value ? ["sidenavCollapse", "sidenavCollapsed"] : ["sidenavExpand", "sidenavExpanded"];
    const startEvent = events[0];
    const completeEvent = events[1];
    this.triggerEvents(startEvent, completeEvent);
    if (value) {
      this.collapseItems();
    }
    this._slimCollapsed = value;
    this._toggleSlimDisplay(value);
    this._renderer.setStyle(this._sidenav.nativeElement, "width", `${this.sidenavWidth}px`);
    this._updateOffsets(this.isVisible);
  }
  _setup() {
    if (this.slim) {
      this._setupSlim();
    }
    this._setupInitialStyling();
    this._setupScrolling();
    this._setupContent();
    if (!this.hidden) {
      this._updateOffsets(true, true);
    }
  }
  _setupContent() {
    this._contentEl = this.sidenavLayout._sidenavContent.nativeElement.firstChild;
    if (typeof window !== "undefined") {
      this._initialContentStyle = __spreadValues({}, window.getComputedStyle(this._contentEl));
    }
  }
  _updateDisplay(value) {
    const translation = value ? 0 : this.translation;
    this._renderer.setStyle(this._sidenav.nativeElement, "transform", `translateX(${translation}%)`);
  }
  _setupInitialStyling() {
    if (this.right) {
      this._renderer.addClass(this._sidenav.nativeElement, "sidenav-right");
    }
    this._setColor();
    Object.keys(this.sidenavStyle).forEach((styleKey) => {
      this._renderer.setStyle(this._sidenav.nativeElement, styleKey, this.sidenavStyle[styleKey]);
    });
    if (this.disableWindowScroll) {
      this._updateDisableScroll(!this.hidden);
    }
  }
  _setColor() {
    const colors = ["primary", "secondary", "success", "info", "warning", "danger", "light", "dark"];
    const color = colors.includes(this.color) ? this.color : "primary";
    colors.forEach((el) => {
      this._renderer.removeClass(this._sidenav.nativeElement, `sidenav-${el}`);
    });
    this._renderer.addClass(this._sidenav.nativeElement, `sidenav-${color}`);
  }
  _updateOffsets(show, initial = false) {
    const [paddingPosition, marginPosition] = this.right ? ["right", "left"] : ["left", "right"];
    const padding = {
      property: this._getProperty("padding", paddingPosition),
      value: this.mode === "over" ? 0 : this.sidenavWidth
    };
    const margin = {
      property: this._getProperty("margin", marginPosition),
      value: this.mode === "push" ? -1 * this.sidenavWidth : 0
    };
    this.triggerEvents("sidenavUpdate");
    if (!this._contentEl) {
      return;
    }
    this._setContentOffsets(show, {
      padding,
      margin
    }, initial);
  }
  _setupSlim() {
    this._slimCollapsed = this.slimCollapsed;
    this._toggleSlimDisplay(this._slimCollapsed);
    if (this.expandOnHover) {
      this._renderer.listen(this._sidenav.nativeElement, "mouseenter", () => {
        if (this._slimCollapsed) {
          this.setSlim(false);
        }
      });
      this._renderer.listen(this._sidenav.nativeElement, "mouseleave", () => {
        if (!this._slimCollapsed) {
          this.setSlim(true);
        }
      });
    }
  }
  _toggleSlimDisplay(slim) {
    const toggleElements = () => {
      this._elRef.nativeElement.querySelectorAll('[slim="true"]').forEach((el) => {
        this._renderer.setStyle(el, "display", this._slimCollapsed ? "unset" : "none");
      });
      this._elRef.nativeElement.querySelectorAll('[slim="false"]').forEach((el) => {
        this._renderer.setStyle(el, "display", this._slimCollapsed ? "none" : "unset");
      });
    };
    if (slim) {
      setTimeout(() => toggleElements(), this.transitionDuration);
    } else {
      toggleElements();
    }
  }
  _setupScrolling() {
    let container = this.container;
    if (this.scrollContainer) {
      container = this._elRef.nativeElement.querySelector(this.scrollContainer);
      const siblings = Array.from(container.parentNode.children).filter((el) => el !== container);
      const siblingsHeight = siblings.reduce((a, b) => {
        return a + b.clientHeight;
      }, 0);
      this._renderer.setStyle(container, "maxHeight", `calc(100% - ${siblingsHeight}px)`);
      this._renderer.setStyle(container, "position", "relative");
    }
  }
  _setContentOffsets(show, offsets, initial) {
    const padding = this._getOffsetValue(show, {
      property: "padding",
      offsets
    });
    const margin = this._getOffsetValue(show, {
      property: "margin",
      offsets
    });
    if (!initial) {
      this._renderer.setStyle(this._contentEl, "transition", `all ${this.sidenavTransitionDuration} linear`);
    }
    this._renderer.setStyle(this._contentEl, offsets.padding.property, `${padding}px`);
    this._renderer.setStyle(this._contentEl, offsets.margin.property, `${margin}px`);
    if (!show) {
      return;
    }
    if (initial && typeof window !== "undefined") {
      this._renderer.setStyle(this._contentEl, "transition", this._initialContentStyle.transition);
      return;
    }
  }
  _getOffsetValue(show, {
    property,
    offsets
  }) {
    if (typeof window !== "undefined") {
      const initialValue = this._getPxValue(this._initialContentStyle[offsets[property].property]);
      const offset = show ? offsets[property].value : 0;
      return initialValue + offset;
    }
  }
  _getPxValue(property) {
    if (!property) {
      return 0;
    }
    return parseFloat(property);
  }
  _getProperty(...args) {
    return args.map((arg, i) => {
      if (i === 0) {
        return arg;
      }
      return arg[0].toUpperCase().concat(arg.slice(1));
    }).join("");
  }
  _updateDisableScroll(show) {
    this._renderer.setStyle(this.document.body, "overflow", "");
    if (this.mode === "over" && show) {
      this._renderer.setStyle(this.document.body, "overflow", "hidden");
    }
  }
  static ngAcceptInputType_accordion;
  static ngAcceptInputType_backdrop;
  static ngAcceptInputType_closeOnEsc;
  static ngAcceptInputType_expandOnHover;
  static ngAcceptInputType_hidden;
  static ngAcceptInputType_slim;
  static ngAcceptInputType_slimCollapsed;
  static ngAcceptInputType_right;
  static ngAcceptInputType_focusTrap;
  static ngAcceptInputType_disableWindowScroll;
  static ɵfac = function MdbSidenavComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbSidenavComponent)(ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ConfigurableFocusTrapFactory), ɵɵdirectiveInject(forwardRef(() => MdbSidenavLayoutComponent)), ɵɵdirectiveInject(DOCUMENT));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbSidenavComponent,
    selectors: [["mdb-sidenav"]],
    contentQueries: function MdbSidenavComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        ɵɵcontentQuery(dirIndex, MdbCollapseDirective, 5);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._collapse = _t);
      }
    },
    viewQuery: function MdbSidenavComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(_c2, 5);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._sidenav = _t.first);
      }
    },
    inputs: {
      accordion: "accordion",
      backdrop: "backdrop",
      backdropClass: "backdropClass",
      closeOnEsc: "closeOnEsc",
      color: "color",
      expandOnHover: "expandOnHover",
      hidden: "hidden",
      mode: "mode",
      scrollContainer: "scrollContainer",
      slim: "slim",
      slimCollapsed: "slimCollapsed",
      slimWidth: "slimWidth",
      position: "position",
      right: "right",
      transitionDuration: "transitionDuration",
      width: "width",
      focusTrap: "focusTrap",
      disableWindowScroll: "disableWindowScroll"
    },
    outputs: {
      sidenavShow: "sidenavShow",
      sidenavShown: "sidenavShown",
      sidenavHide: "sidenavHide",
      sidenavHidden: "sidenavHidden",
      sidenavExpand: "sidenavExpand",
      sidenavExpanded: "sidenavExpanded",
      sidenavCollapse: "sidenavCollapse",
      sidenavCollapsed: "sidenavCollapsed",
      sidenavUpdate: "sidenavUpdate"
    },
    exportAs: ["mdbSidenav"],
    ngContentSelectors: _c0,
    decls: 4,
    vars: 2,
    consts: [["content", ""], ["sidenav", ""], [4, "ngIf"], [1, "sidenav", 3, "ngClass"], [4, "ngTemplateOutlet"], ["mdbScrollbar", "", 1, "sidenav", 3, "ngClass"]],
    template: function MdbSidenavComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵprojectionDef();
        ɵɵtemplate(0, MdbSidenavComponent_ng_container_0_Template, 4, 5, "ng-container", 2)(1, MdbSidenavComponent_ng_container_1_Template, 4, 5, "ng-container", 2)(2, MdbSidenavComponent_ng_template_2_Template, 1, 0, "ng-template", null, 0, ɵɵtemplateRefExtractor);
      }
      if (rf & 2) {
        ɵɵproperty("ngIf", ctx.scrollContainer);
        ɵɵadvance();
        ɵɵproperty("ngIf", !ctx.scrollContainer);
      }
    },
    dependencies: [NgClass, NgIf, NgTemplateOutlet, MdbScrollbarDirective],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbSidenavComponent, [{
    type: Component,
    args: [{
      selector: "mdb-sidenav",
      changeDetection: ChangeDetectionStrategy.OnPush,
      exportAs: "mdbSidenav",
      standalone: false,
      template: `<ng-container *ngIf="scrollContainer">
  <nav
    #sidenav
    class="sidenav"
    [ngClass]="{ show: !hidden, 'sidenav-slim': slim && slimCollapsed }"
  >
    <ng-container *ngTemplateOutlet="content"></ng-container>
  </nav>
</ng-container>

<ng-container *ngIf="!scrollContainer">
  <nav
    #sidenav
    class="sidenav"
    mdbScrollbar
    [ngClass]="{ show: !hidden, 'sidenav-slim': slim && slimCollapsed }"
  >
    <ng-container *ngTemplateOutlet="content"></ng-container>
  </nav>
</ng-container>

<ng-template #content>
  <ng-content></ng-content>
</ng-template>
`
    }]
  }], () => [{
    type: Renderer2
  }, {
    type: ElementRef
  }, {
    type: ChangeDetectorRef
  }, {
    type: ConfigurableFocusTrapFactory
  }, {
    type: MdbSidenavLayoutComponent,
    decorators: [{
      type: Inject,
      args: [forwardRef(() => MdbSidenavLayoutComponent)]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }], {
    _sidenav: [{
      type: ViewChild,
      args: ["sidenav"]
    }],
    _collapse: [{
      type: ContentChildren,
      args: [MdbCollapseDirective, {
        descendants: true
      }]
    }],
    accordion: [{
      type: Input
    }],
    backdrop: [{
      type: Input
    }],
    backdropClass: [{
      type: Input
    }],
    closeOnEsc: [{
      type: Input
    }],
    color: [{
      type: Input
    }],
    expandOnHover: [{
      type: Input
    }],
    hidden: [{
      type: Input
    }],
    mode: [{
      type: Input
    }],
    scrollContainer: [{
      type: Input
    }],
    slim: [{
      type: Input
    }],
    slimCollapsed: [{
      type: Input
    }],
    slimWidth: [{
      type: Input
    }],
    position: [{
      type: Input
    }],
    right: [{
      type: Input
    }],
    transitionDuration: [{
      type: Input
    }],
    width: [{
      type: Input
    }],
    focusTrap: [{
      type: Input
    }],
    disableWindowScroll: [{
      type: Input
    }],
    sidenavShow: [{
      type: Output
    }],
    sidenavShown: [{
      type: Output
    }],
    sidenavHide: [{
      type: Output
    }],
    sidenavHidden: [{
      type: Output
    }],
    sidenavExpand: [{
      type: Output
    }],
    sidenavExpanded: [{
      type: Output
    }],
    sidenavCollapse: [{
      type: Output
    }],
    sidenavCollapsed: [{
      type: Output
    }],
    sidenavUpdate: [{
      type: Output
    }]
  });
})();
var MdbSidenavMenuDirective = class _MdbSidenavMenuDirective {
  collapses;
  static ɵfac = function MdbSidenavMenuDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbSidenavMenuDirective)();
  };
  static ɵdir = ɵɵdefineDirective({
    type: _MdbSidenavMenuDirective,
    selectors: [["", "mdbSidenavMenu", ""]],
    contentQueries: function MdbSidenavMenuDirective_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        ɵɵcontentQuery(dirIndex, MdbCollapseDirective, 5);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.collapses = _t);
      }
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbSidenavMenuDirective, [{
    type: Directive,
    args: [{
      selector: "[mdbSidenavMenu]",
      standalone: false
    }]
  }], null, {
    collapses: [{
      type: ContentChildren,
      args: [MdbCollapseDirective, {
        descendants: true
      }]
    }]
  });
})();
var MdbSidenavItemComponent = class _MdbSidenavItemComponent {
  _renderer;
  _elRef;
  _router;
  _route;
  _cdRef;
  _sidenav;
  _sidenavMenu;
  _sidenavLink;
  collapse;
  attributeRole = "listitem";
  sidenavItemClass = true;
  _tempSlim = false;
  _isSlimTransitioning = false;
  sidenavLayout;
  _destroy$ = new Subject();
  constructor(_renderer, _elRef, _router, _route, _cdRef, _sidenav, _sidenavMenu) {
    this._renderer = _renderer;
    this._elRef = _elRef;
    this._router = _router;
    this._route = _route;
    this._cdRef = _cdRef;
    this._sidenav = _sidenav;
    this._sidenavMenu = _sidenavMenu;
  }
  ngAfterContentInit() {
    if (this.collapse) {
      this.collapse.collapseShow.pipe(takeUntil(this._destroy$)).subscribe(() => {
        this._toggleArrowIcon("up");
      });
      this.collapse.collapseHide.pipe(takeUntil(this._destroy$)).subscribe(() => {
        this._toggleArrowIcon("down");
      });
    }
  }
  ngAfterViewInit() {
    if (!this.collapse) {
      return;
    }
    const links = this._elRef.nativeElement.querySelectorAll(".sidenav-link");
    const iElement = this._renderer.createElement("i");
    this._renderer.addClass(iElement, "fas");
    this._renderer.addClass(iElement, "fa-angle-down");
    this._renderer.addClass(iElement, "rotate-icon");
    this._renderer.appendChild(links[0], iElement);
    if (!this.collapse.collapsed) {
      this._toggleArrowIcon("up");
    }
    this._sidenav.sidenavCollapsed.pipe(takeUntil(this._destroy$)).subscribe(() => {
      this._isSlimTransitioning = false;
    });
    this._sidenav.sidenavCollapse.pipe(takeUntil(this._destroy$)).subscribe(() => {
      this._isSlimTransitioning = true;
    });
    this._sidenav.sidenavExpand.pipe(takeUntil(this._destroy$)).subscribe(() => {
      this._isSlimTransitioning = true;
    });
    this._sidenav.sidenavExpanded.pipe(takeUntil(this._destroy$)).subscribe(() => {
      this._isSlimTransitioning = false;
    });
    this.collapse.collapseHide.pipe(takeUntil(this._destroy$)).subscribe(() => {
      if (!this._sidenav.slim) {
        return;
      }
      if (this._sidenav.isTheLastItemToBeCollapsed() && !this._sidenav.slimCollapsed && !this._isSlimTransitioning) {
        this._tempSlim = false;
        this._sidenav.setSlim(true);
      }
    });
    this.collapse.host.childNodes.forEach((child) => {
      fromEvent(child, "click").pipe(takeUntil(this._destroy$)).subscribe(() => this.setActiveElement(child));
    });
    const clickEvent$ = fromEvent(this._sidenavLink.nativeElement, "click");
    const keydownEvent$ = fromEvent(this._sidenavLink.nativeElement, "keydown").pipe(filter((event) => event.key === "Enter"));
    const pressLinkEvents$ = merge(clickEvent$, keydownEvent$).pipe(takeUntil(this._destroy$));
    pressLinkEvents$.subscribe(() => {
      if (this._sidenav.accordion) {
        this._sidenav.closeOtherCollapseItems(this.collapse, this._sidenavMenu);
      }
      this.collapse.toggle();
      if (this._sidenav.slimCollapsed && !this._isSlimTransitioning) {
        this._tempSlim = true;
        this._sidenav.setSlim(false);
      }
    });
  }
  ngOnDestroy() {
    this._destroy$.next();
    this._destroy$.complete();
  }
  markForCheck() {
    this._cdRef.markForCheck();
  }
  setActiveElement(el) {
    this.markForCheck();
    this.collapse.host.childNodes.forEach((child) => {
      if (child instanceof HTMLElement) {
        if (el === child) {
          this._renderer.addClass(child.querySelector(".sidenav-link"), "active");
        } else {
          this._renderer.removeClass(child.querySelector(".sidenav-link"), "active");
        }
      }
    });
  }
  setActiveCategory() {
    this.markForCheck();
    this._renderer.addClass(this._sidenavLink.nativeElement.querySelector(".sidenav-link"), "active");
  }
  unsetActiveCategory() {
    this.markForCheck();
    this._renderer.removeClass(this._sidenavLink.nativeElement.querySelector(".sidenav-link"), "active");
  }
  _toggleArrowIcon(direction) {
    const arrowIcon = this._sidenavLink.nativeElement.querySelector(".fa-angle-down");
    if (direction === "down") {
      this._renderer.setStyle(arrowIcon, "transform", "rotate(0deg)");
    } else {
      this._renderer.setStyle(arrowIcon, "transform", "rotate(180deg)");
    }
  }
  static ɵfac = function MdbSidenavItemComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbSidenavItemComponent)(ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Router, 8), ɵɵdirectiveInject(ActivatedRoute, 8), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(forwardRef(() => MdbSidenavComponent)), ɵɵdirectiveInject(MdbSidenavMenuDirective, 12));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbSidenavItemComponent,
    selectors: [["mdb-sidenav-item"]],
    contentQueries: function MdbSidenavItemComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        ɵɵcontentQuery(dirIndex, MdbCollapseDirective, 5);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.collapse = _t.first);
      }
    },
    viewQuery: function MdbSidenavItemComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(_c4, 5);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._sidenavLink = _t.first);
      }
    },
    hostVars: 3,
    hostBindings: function MdbSidenavItemComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        ɵɵattribute("role", ctx.attributeRole);
        ɵɵclassProp("sidenav-item", ctx.sidenavItemClass);
      }
    },
    ngContentSelectors: _c6,
    decls: 5,
    vars: 0,
    consts: [["linkWrapper", ""]],
    template: function MdbSidenavItemComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵprojectionDef(_c5);
        ɵɵelementStart(0, "div", null, 0);
        ɵɵprojection(2);
        ɵɵprojection(3, 1);
        ɵɵelementEnd();
        ɵɵprojection(4, 2);
      }
    },
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbSidenavItemComponent, [{
    type: Component,
    args: [{
      selector: "mdb-sidenav-item",
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false,
      template: '<div #linkWrapper>\n  <ng-content select=".sidenav-subheading"></ng-content>\n  <ng-content select=".sidenav-link"></ng-content>\n</div>\n<ng-content select=".sidenav-collapse"></ng-content>\n'
    }]
  }], () => [{
    type: Renderer2
  }, {
    type: ElementRef
  }, {
    type: Router,
    decorators: [{
      type: Optional
    }]
  }, {
    type: ActivatedRoute,
    decorators: [{
      type: Optional
    }]
  }, {
    type: ChangeDetectorRef
  }, {
    type: MdbSidenavComponent,
    decorators: [{
      type: Inject,
      args: [forwardRef(() => MdbSidenavComponent)]
    }]
  }, {
    type: MdbSidenavMenuDirective,
    decorators: [{
      type: Optional
    }, {
      type: SkipSelf
    }]
  }], {
    _sidenavLink: [{
      type: ViewChild,
      args: ["linkWrapper"]
    }],
    collapse: [{
      type: ContentChild,
      args: [MdbCollapseDirective]
    }],
    attributeRole: [{
      type: HostBinding,
      args: ["attr.role"]
    }],
    sidenavItemClass: [{
      type: HostBinding,
      args: ["class.sidenav-item"]
    }]
  });
})();
var MdbSidenavModule = class _MdbSidenavModule {
  static ɵfac = function MdbSidenavModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbSidenavModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbSidenavModule,
    declarations: [MdbSidenavComponent, MdbSidenavLayoutComponent, MdbSidenavContentComponent, MdbSidenavItemComponent, MdbSidenavMenuDirective],
    imports: [CommonModule, MdbCollapseModule, MdbScrollbarModule],
    exports: [MdbSidenavComponent, MdbSidenavLayoutComponent, MdbSidenavContentComponent, MdbSidenavItemComponent, MdbSidenavMenuDirective]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [CommonModule, MdbCollapseModule, MdbScrollbarModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbSidenavModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, MdbCollapseModule, MdbScrollbarModule],
      declarations: [MdbSidenavComponent, MdbSidenavLayoutComponent, MdbSidenavContentComponent, MdbSidenavItemComponent, MdbSidenavMenuDirective],
      exports: [MdbSidenavComponent, MdbSidenavLayoutComponent, MdbSidenavContentComponent, MdbSidenavItemComponent, MdbSidenavMenuDirective]
    }]
  }], null, null);
})();
export {
  MdbSidenavComponent,
  MdbSidenavContentComponent,
  MdbSidenavItemComponent,
  MdbSidenavLayoutComponent,
  MdbSidenavMenuDirective,
  MdbSidenavModule
};
//# sourceMappingURL=mdb-angular-ui-kit_sidenav.js.map
