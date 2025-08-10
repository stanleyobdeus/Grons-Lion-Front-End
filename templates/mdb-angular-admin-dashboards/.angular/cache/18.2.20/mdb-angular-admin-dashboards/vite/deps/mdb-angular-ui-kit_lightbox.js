import {
  ConfigurableFocusTrapFactory
} from "./chunk-TGUK2NUR.js";
import "./chunk-CRN3UL4W.js";
import {
  Overlay,
  OverlayConfig,
  OverlayModule
} from "./chunk-FYO7SMRM.js";
import "./chunk-HKOFUEFD.js";
import {
  ComponentPortal
} from "./chunk-DXX4B5SQ.js";
import "./chunk-SAQALQYL.js";
import "./chunk-W4G5VJTJ.js";
import {
  animate,
  keyframes,
  style,
  transition,
  trigger
} from "./chunk-CEQFLUKD.js";
import {
  coerceBooleanProperty
} from "./chunk-EDMOTP46.js";
import {
  CommonModule,
  DOCUMENT,
  NgClass,
  NgForOf,
  NgIf,
  NgStyle
} from "./chunk-4H25X24T.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChildren,
  Directive,
  ElementRef,
  EventEmitter,
  HostBinding,
  HostListener,
  Inject,
  Input,
  NgModule,
  NgZone,
  Output,
  Renderer2,
  ViewChild,
  ViewChildren,
  ViewContainerRef,
  ViewEncapsulation$1,
  forwardRef,
  setClassMetadata,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵcontentQuery,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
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
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-HXWH6KZ3.js";
import {
  Subject,
  filter,
  fromEvent,
  merge,
  startWith,
  switchMap,
  take,
  takeUntil
} from "./chunk-JJFP6CAS.js";
import "./chunk-WDMUDEB6.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-lightbox.mjs
var _c0 = ["galleryToolbar"];
var _c1 = ["btnPrevious"];
var _c2 = ["btnNext"];
var _c3 = ["rightArrow"];
var _c4 = ["leftArrow"];
var _c5 = ["btnFullsreen"];
var _c6 = ["btnZoom"];
var _c7 = ["loader"];
var _c8 = ["imageWrapper"];
var _c9 = ["image"];
var _c10 = (a0) => ({
  "fontawesome-pro": a0
});
var _c11 = () => [];
var _c12 = (a0) => ({
  "opacity": a0
});
function MdbLightboxModalComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 25)(1, "p", 26);
    ɵɵtext(2);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance(2);
    ɵɵtextInterpolate2("", ctx_r1.index + 1, " / ", ctx_r1.lightboxItems.length, "");
  }
}
function MdbLightboxModalComponent_ng_container_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = ɵɵgetCurrentView();
    ɵɵelementContainerStart(0);
    ɵɵelementStart(1, "div", 27, 4)(3, "img", 28, 5);
    ɵɵlistener("load", function MdbLightboxModalComponent_ng_container_15_Template_img_load_3_listener() {
      const index_r4 = ɵɵrestoreView(_r3).index;
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.load(index_r4));
    })("mousedown", function MdbLightboxModalComponent_ng_container_15_Template_img_mousedown_3_listener($event) {
      ɵɵrestoreView(_r3);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.onMousedown($event));
    })("mouseup", function MdbLightboxModalComponent_ng_container_15_Template_img_mouseup_3_listener($event) {
      ɵɵrestoreView(_r3);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.onMouseup($event));
    })("mousemove", function MdbLightboxModalComponent_ng_container_15_Template_img_mousemove_3_listener($event) {
      ɵɵrestoreView(_r3);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.onMousemove($event));
    })("swipeleft", function MdbLightboxModalComponent_ng_container_15_Template_img_swipeleft_3_listener() {
      ɵɵrestoreView(_r3);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.slide("right"));
    })("swiperight", function MdbLightboxModalComponent_ng_container_15_Template_img_swiperight_3_listener() {
      ɵɵrestoreView(_r3);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.slide("left"));
    })("wheel", function MdbLightboxModalComponent_ng_container_15_Template_img_wheel_3_listener($event) {
      ɵɵrestoreView(_r3);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.onWheel($event));
    })("touchmove", function MdbLightboxModalComponent_ng_container_15_Template_img_touchmove_3_listener($event) {
      ɵɵrestoreView(_r3);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.onTouchMove($event.touches));
    })("touchstart", function MdbLightboxModalComponent_ng_container_15_Template_img_touchstart_3_listener($event) {
      ɵɵrestoreView(_r3);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.onTouchStart($event.touches));
    });
    ɵɵelementEnd()();
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const index_r4 = ctx.index;
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("ngStyle", ɵɵpureFunction1(2, _c12, ctx_r1.activeModalImageIndex === index_r4 ? "1" : "0"));
    ɵɵadvance(2);
    ɵɵproperty("@fade", void 0);
  }
}
function MdbLightboxModalComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "div", 29, 6)(2, "button", 30, 7);
    ɵɵlistener("click", function MdbLightboxModalComponent_div_16_Template_button_click_2_listener() {
      ɵɵrestoreView(_r5);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.slide("left"));
    });
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance(2);
    ɵɵproperty("ngClass", ɵɵpureFunction1(1, _c10, ctx_r1.lightbox.fontAwesome === "pro"));
  }
}
function MdbLightboxModalComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "div", 31, 8)(2, "button", 32, 9);
    ɵɵlistener("click", function MdbLightboxModalComponent_div_17_Template_button_click_2_listener() {
      ɵɵrestoreView(_r6);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.slide("right"));
    });
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance(2);
    ɵɵproperty("ngClass", ɵɵpureFunction1(1, _c10, ctx_r1.lightbox.fontAwesome === "pro"));
  }
}
var _c13 = ["*"];
var MdbLightboxItemDirective = class _MdbLightboxItemDirective {
  el;
  caption;
  img;
  get disabled() {
    return this._disabled;
  }
  set disabled(value) {
    this._disabled = coerceBooleanProperty(value);
  }
  _disabled = false;
  click$ = new Subject();
  onClick() {
    if (this.disabled) {
      return;
    }
    this.click$.next(this);
  }
  get isDisabled() {
    return this.disabled;
  }
  constructor(el) {
    this.el = el;
  }
  ngOnDestroy() {
    this.click$.complete();
  }
  static ngAcceptInputType_flush;
  static ɵfac = function MdbLightboxItemDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbLightboxItemDirective)(ɵɵdirectiveInject(ElementRef));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _MdbLightboxItemDirective,
    selectors: [["", "mdbLightboxItem", ""]],
    hostVars: 2,
    hostBindings: function MdbLightboxItemDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("click", function MdbLightboxItemDirective_click_HostBindingHandler($event) {
          return ctx.onClick($event.target);
        });
      }
      if (rf & 2) {
        ɵɵclassProp("lightbox-disabled", ctx.isDisabled);
      }
    },
    inputs: {
      caption: "caption",
      img: "img",
      disabled: "disabled"
    },
    exportAs: ["mdbLightboxItem"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbLightboxItemDirective, [{
    type: Directive,
    args: [{
      selector: "[mdbLightboxItem]",
      exportAs: "mdbLightboxItem",
      standalone: false
    }]
  }], () => [{
    type: ElementRef
  }], {
    caption: [{
      type: Input
    }],
    img: [{
      type: Input
    }],
    disabled: [{
      type: Input
    }],
    onClick: [{
      type: HostListener,
      args: ["click", ["$event.target"]]
    }],
    isDisabled: [{
      type: HostBinding,
      args: ["class.lightbox-disabled"]
    }]
  });
})();
var MdbLightboxModalComponent = class _MdbLightboxModalComponent {
  _renderer;
  _elementRef;
  _cdRef;
  _focusTrapFactory;
  _ngZone;
  _document;
  galleryToolbar;
  btnPrevious;
  btnNext;
  rightArrow;
  leftArrow;
  btnFullsreen;
  btnZoom;
  loader;
  imageWrappers;
  images;
  onHostMousemove() {
    this._resetToolsToggler();
  }
  onHostKeyup(event) {
    this._onKeyup(event);
  }
  onHostClick(target) {
    this._resetToolsToggler();
    if (target.tagName !== "DIV") {
      return;
    }
    this.close();
  }
  lightbox;
  lightboxItems;
  activeLightboxItem;
  zoomLevel;
  index;
  animationState = "";
  slideRight;
  activeModalImageIndex = 1;
  _slideTimer;
  _toolsToggleTimer;
  _zoomTimer;
  _doubleTapTimer;
  _focusTrap;
  _previouslyFocusedElement;
  _fullscreen = false;
  _scale = 1;
  _mousedown = false;
  _positionX;
  _positionY;
  _mousedownPositionX;
  _mousedownPositionY;
  _originalPositionX;
  _originalPositionY;
  _tapCounter = 0;
  _tapTime = 0;
  _toolsTimeout = 4e3;
  _doubleTapTimeout = 300;
  _pos = {
    x: 0,
    y: 0
  };
  _touchDelta = 0;
  _destroy$ = new Subject();
  constructor(_renderer, _elementRef, _cdRef, _focusTrapFactory, _ngZone, _document, _lightbox) {
    this._renderer = _renderer;
    this._elementRef = _elementRef;
    this._cdRef = _cdRef;
    this._focusTrapFactory = _focusTrapFactory;
    this._ngZone = _ngZone;
    this._document = _document;
    this.lightbox = _lightbox;
  }
  ngAfterViewInit() {
    this.index = this.lightboxItems.indexOf(this.activeLightboxItem);
    this._setActiveImageData();
    this._setToolsToggleTimeout();
    this._disableScroll();
    this._previouslyFocusedElement = this._document.activeElement;
    this._focusTrap = this._focusTrapFactory.create(this._elementRef.nativeElement);
    this._focusTrap.focusInitialElementWhenReady();
    this._setDefaultAnimationStyle();
    this._preloadInactiveImages();
    this._ngZone.runOutsideAngular(() => {
      fromEvent(window, "resize").pipe(takeUntil(this._destroy$)).subscribe(() => {
        this._calculateImgSize();
      });
    });
  }
  ngOnDestroy() {
    if (this._previouslyFocusedElement) {
      this._previouslyFocusedElement.focus();
    }
    if (this._focusTrap) {
      this._focusTrap.destroy();
    }
    this._enableScroll();
    this._destroy$.next();
    this._destroy$.complete();
  }
  get activeImageElement() {
    return this.images.toArray()[this.activeModalImageIndex].nativeElement;
  }
  get activeImageWrapper() {
    return this.imageWrappers.toArray()[this.activeModalImageIndex].nativeElement;
  }
  get nextImageWrapper() {
    if (this.activeModalImageIndex < this.images.length - 1) {
      return this.imageWrappers.toArray()[this.activeModalImageIndex + 1].nativeElement;
    } else if (this.activeModalImageIndex = this.images.length - 1) {
      return this.imageWrappers.toArray()[0].nativeElement;
    }
  }
  get previousImageWrapper() {
    if (this.activeModalImageIndex > 0) {
      return this.imageWrappers.toArray()[this.activeModalImageIndex - 1].nativeElement;
    } else if (this.activeModalImageIndex = 0) {
      return this.imageWrappers.toArray()[this.images.length].nativeElement;
    }
  }
  get nextImage() {
    if (this.activeModalImageIndex < this.images.length - 1) {
      return this.images.toArray()[this.activeModalImageIndex + 1].nativeElement;
    } else if (this.activeModalImageIndex === this.images.length - 1) {
      return this.images.toArray()[0].nativeElement;
    }
  }
  get previousImage() {
    if (this.activeModalImageIndex > 0) {
      return this.images.toArray()[this.activeModalImageIndex - 1].nativeElement;
    } else if (this.activeModalImageIndex === 0) {
      return this.images.toArray()[this.images.length - 1].nativeElement;
    }
  }
  onMousedown(event) {
    const touch = event.touches;
    const x = touch ? touch[0].clientX : event.clientX;
    const y = touch ? touch[0].clientY : event.clientY;
    this._originalPositionX = parseFloat(this.activeImageElement.style.left) || 0;
    this._originalPositionY = parseFloat(this.activeImageElement.style.top) || 0;
    this._positionX = this._originalPositionX;
    this._positionY = this._originalPositionY;
    this._mousedownPositionX = x * (1 / this._scale) - this._positionX;
    this._mousedownPositionY = y * (1 / this._scale) - this._positionY;
    this._mousedown = true;
  }
  onMousemove(event) {
    if (!this._mousedown) return;
    const touch = event.touches;
    const x = touch ? touch[0].clientX : event.clientX;
    const y = touch ? touch[0].clientY : event.clientY;
    if (touch) this._resetToolsToggler();
    if (this._scale !== 1) {
      this._positionX = x * (1 / this._scale) - this._mousedownPositionX;
      this._positionY = y * (1 / this._scale) - this._mousedownPositionY;
      this._renderer.setStyle(this.activeImageElement, "left", `${this._positionX}px`);
      this._renderer.setStyle(this.activeImageElement, "top", `${this._positionY}px`);
    } else {
      if (this.lightboxItems.length <= 1) return;
      this._positionX = x * (1 / this._scale) - this._mousedownPositionX;
      this._renderer.setStyle(this.activeImageElement, "left", `${this._positionX}px`);
    }
  }
  onMouseup(event) {
    this._mousedown = false;
    this._moveImg(event.target);
    this._checkDoubleTap(event);
  }
  toggleZoom() {
    if (this._scale <= 1) {
      this.zoomIn();
    } else {
      this.zoomOut();
    }
  }
  close() {
    this._renderer.setStyle(this.activeImageWrapper, "transform", "scale(0.25)");
    this._renderer.setStyle(this.activeImageWrapper, "opacity", 0);
    this.lightbox.close();
  }
  toggleFullscreen() {
    if (this._fullscreen === false) {
      this._renderer.addClass(this.btnFullsreen.nativeElement, "active");
      if (this._elementRef.nativeElement.requestFullscreen) {
        this._elementRef.nativeElement.requestFullscreen();
      }
      this._fullscreen = true;
    } else {
      this._renderer.removeClass(this.btnFullsreen.nativeElement, "active");
      if (this._document.exitFullscreen) {
        this._document.exitFullscreen();
      }
      this._fullscreen = false;
    }
  }
  _setDefaultAnimationStyle() {
    this.imageWrappers.toArray().forEach((wrapper, index) => {
      if (index === this.activeModalImageIndex) {
        return;
      }
      const isNextWrapper = index > this.index;
      this._renderer.setStyle(wrapper.nativeElement, "left", isNextWrapper ? "-100%" : "100%");
      this._renderer.setStyle(wrapper.nativeElement, "transform", "scale(0.25)");
    });
  }
  _preloadInactiveImages() {
    const nextIndex = this.index < this.lightboxItems.length - 1 ? this.index + 1 : 0;
    const previousIndex = this.index > 0 ? this.index - 1 : this.lightboxItems.length - 1;
    this.previousImage.src = this.lightboxItems[previousIndex].img || this.lightboxItems[previousIndex].el.nativeElement.src;
    this.previousImage.alt = this.lightboxItems[previousIndex].el.nativeElement.alt;
    this.nextImage.src = this.lightboxItems[nextIndex].img || this.lightboxItems[nextIndex].el.nativeElement.src;
    this.nextImage.alt = this.lightboxItems[nextIndex].el.nativeElement.alt;
  }
  _onKeyup(event) {
    this._resetToolsToggler();
    switch (event.key) {
      case "ArrowRight":
        this.slide();
        break;
      case "ArrowLeft":
        this.slide("left");
        break;
      case "Escape":
        this.close();
        break;
      case "Home":
        this.slide("first");
        break;
      case "End":
        this.slide("last");
        break;
      case "ArrowUp":
        this.zoomIn();
        break;
      case "ArrowDown":
        this.zoomOut();
        break;
      default:
        break;
    }
  }
  _moveImg(target) {
    if (this._scale !== 1 || target !== this.activeImageElement || this.lightboxItems.length <= 1) {
      return;
    }
    const movement = this._positionX - this._originalPositionX;
    if (movement > 0) {
      this.slide("left");
    } else if (movement < 0) {
      this.slide();
    }
  }
  _setActiveImageData() {
    this.activeImageElement.src = this.activeLightboxItem.img || this.activeLightboxItem.el.nativeElement.src;
    this.activeImageElement.alt = this.activeLightboxItem.el.nativeElement.alt;
  }
  _setNewPositionOnZoomIn(event) {
    this._positionX = window.innerWidth / 2 - event.offsetX - 50;
    this._positionY = window.innerHeight / 2 - event.offsetY - 50;
    this._renderer.setStyle(this.activeImageElement, "transition", "all 0.5s ease-out");
    this._renderer.setStyle(this.activeImageElement, "left", `${this._positionX}px`);
    this._renderer.setStyle(this.activeImageElement, "top", `${this._positionY}px`);
  }
  _resetToolsToggler() {
    this.toggleToolbar(1);
    clearTimeout(this._toolsToggleTimer);
    this._setToolsToggleTimeout();
  }
  toggleToolbar(opacity) {
    this._renderer.setStyle(this.galleryToolbar.nativeElement, "opacity", opacity);
    if (this.lightboxItems.length <= 1 || !this.leftArrow || !this.rightArrow) {
      return;
    }
    this._renderer.setStyle(this.leftArrow.nativeElement, "opacity", opacity);
    this._renderer.setStyle(this.rightArrow.nativeElement, "opacity", opacity);
  }
  _setToolsToggleTimeout() {
    this._toolsToggleTimer = setTimeout(() => {
      this.toggleToolbar(0);
      clearTimeout(this._toolsToggleTimer);
    }, this._toolsTimeout);
  }
  onWheel(event) {
    const delta = Math.max(-1, Math.min(1, event.deltaY));
    this.zoomOnWheel(event.x, event.y, delta);
  }
  onTouchMove(touches) {
    if (touches.length !== 2) {
      return;
    }
    const fingersDistanceHypot = Math.hypot(touches[0].pageX - touches[1].pageX, touches[0].pageY - touches[1].pageY);
    if (this._touchDelta > fingersDistanceHypot) {
      this.zoomOut();
    }
    if (this._touchDelta < fingersDistanceHypot) {
      this.zoomIn();
    }
  }
  onTouchStart(touches) {
    if (touches.length !== 2) {
      return;
    }
    this._touchDelta = Math.hypot(touches[0].pageX - touches[1].pageX, touches[0].pageY - touches[1].pageY);
  }
  zoomOnWheel(x, y, delta) {
    if (-delta > 0) {
      this.lightbox.lightboxZoomIn.emit();
    } else {
      this.lightbox.lightboxZoomOut.emit();
    }
    this._renderer.setStyle(this.activeImageElement, "transition", "none");
    const activeImageClientRect = this.activeImageElement.getBoundingClientRect();
    const pointerX = (x - activeImageClientRect.left) / this._scale;
    const pointerY = (y - activeImageClientRect.top) / this._scale;
    const targetX = (pointerX - this._pos.x) / this._scale;
    const targetY = (pointerY - this._pos.y) / this._scale;
    this._scale += -delta * this.zoomLevel;
    const max_scale = 3;
    const min_scale = 1;
    this._scale = Math.max(min_scale, Math.min(max_scale, this._scale));
    if (this._scale === 1) {
      this._pos.x = 0;
      this._pos.y = 0;
    } else {
      this._pos.x = -targetX * this._scale + pointerX;
      this._pos.y = -targetY * this._scale + pointerY;
    }
    this._renderer.setStyle(this.activeImageElement, "transition", "");
    this._renderer.setStyle(this.activeImageElement, "transform", `translate(${this._pos.x}px,${this._pos.y}px) scale(${this._scale})`);
    this._updateZoomBtn();
    if (-delta > 0) {
      this.lightbox.lightboxZoomedIn.emit();
    } else {
      this.lightbox.lightboxZoomedOut.emit();
    }
  }
  zoomIn(position) {
    if (this._scale >= 3) {
      return;
    }
    this.lightbox.lightboxZoomIn.emit();
    this._pos.x = position ? -position.x : -this.activeImageElement.width / 2;
    this._pos.y = position ? -position.y : -this.activeImageElement.height / 2;
    this._scale += this.zoomLevel;
    this._renderer.setStyle(this.activeImageElement, "transform", `translate(${this._pos.x}px,${this._pos.y}px) scale(${this._scale})`);
    this._updateZoomBtn();
    this.lightbox.lightboxZoomedIn.emit();
  }
  zoomOut() {
    if (this._scale <= 1) {
      return;
    }
    this.lightbox.lightboxZoomOut.emit();
    this._pos.x = 0;
    this._pos.y = 0;
    this._scale = 1;
    this._renderer.setStyle(this.activeImageElement, "transform", `translate(${this._pos.x}px,${this._pos.y}px) scale(${this._scale})`);
    this._updateZoomBtn();
    this._updateImgPosition();
    this.lightbox.lightboxZoomedOut.emit();
  }
  slide(target = "right") {
    if (this.lightboxItems.length <= 1) {
      return;
    }
    this.lightbox.lightboxSlide.emit();
    if (target === "right" || target === "first") {
      this.slideRight = true;
    } else {
      this.slideRight = false;
    }
    clearTimeout(this._slideTimer);
    this._renderer.setStyle(this.activeImageWrapper, "transform", "scale(0.25)");
    this._renderer.setStyle(this.activeImageWrapper, "left", this.slideRight ? "-100%" : "100%");
    if (target === "right" || target === "first") {
      this.slideRight = true;
    } else {
      this.slideRight = false;
    }
    clearTimeout(this._slideTimer);
    this._renderer.setStyle(this.activeImageWrapper, "transform", "scale(0.25)");
    this._renderer.setStyle(this.activeImageWrapper, "left", this.slideRight ? "-100%" : "100%");
    switch (target) {
      case "right":
        this.index + 1 === this.lightboxItems.length ? this.index = 0 : this.index += 1;
        this.activeModalImageIndex + 1 === this.imageWrappers.length ? this.activeModalImageIndex = 0 : this.activeModalImageIndex += 1;
        break;
      case "left":
        this.index - 1 < 0 ? this.index = this.lightboxItems.length - 1 : this.index -= 1;
        this.activeModalImageIndex - 1 < 0 ? this.activeModalImageIndex = this.imageWrappers.length - 1 : this.activeModalImageIndex -= 1;
        break;
      case "first":
        this.index = 0;
        this.activeModalImageIndex = 0;
        break;
      case "last":
        this.index = this.lightboxItems.length - 1;
        this.activeModalImageIndex = 2;
        break;
      default:
        break;
    }
    this._updateActiveLightboxItem();
    this._preloadInactiveImages();
    if (this.activeImageElement.src) {
      return;
    }
    fromEvent(this.activeImageWrapper, "transitionend").pipe(take(1)).subscribe(() => {
      this._showLoader();
    });
  }
  reset() {
    if (this._fullscreen) {
      this.toggleFullscreen();
    }
    this._restoreDefaultPosition();
    this._restoreDefaultZoom();
    clearTimeout(this._toolsToggleTimer);
    clearTimeout(this._doubleTapTimer);
  }
  _disableScroll() {
    this._renderer.addClass(this._document.body, "disabled-scroll");
    if (this._document.documentElement.scrollHeight > this._document.documentElement.clientHeight) {
      this._renderer.addClass(this._document.body, "replace-scrollbar");
    }
  }
  _enableScroll() {
    this._renderer.removeClass(this._document.body, "disabled-scroll");
    this._renderer.removeClass(this._document.body, "replace-scrollbar");
  }
  _restoreDefaultZoom() {
    if (this._scale !== 1) {
      this.zoomOut();
    }
  }
  _updateImgPosition() {
    if (this._scale === 1) {
      this._restoreDefaultPosition();
    }
  }
  _checkDoubleTap(event) {
    clearTimeout(this._doubleTapTimer);
    const currentTime = (/* @__PURE__ */ new Date()).getTime();
    const tapLength = currentTime - this._tapTime;
    if (this._tapCounter > 0 && tapLength < 500) {
      this._onDoubleClick(event);
      this._doubleTapTimer = setTimeout(() => {
        this._tapTime = (/* @__PURE__ */ new Date()).getTime();
        this._tapCounter = 0;
      }, this._doubleTapTimeout);
    } else {
      this._tapCounter++;
      this._tapTime = (/* @__PURE__ */ new Date()).getTime();
    }
  }
  _onDoubleClick(event) {
    const touchEvent = event;
    if (touchEvent.touches) {
      this._setNewPositionOnZoomIn(event);
    }
    if (this._scale !== 1) {
      this._restoreDefaultZoom();
    } else {
      const activeImageClientRect = this.activeImageElement.getBoundingClientRect();
      const e = event;
      const pointerX = (e.x - activeImageClientRect.left) / this._scale;
      const pointerY = (e.y - activeImageClientRect.top) / this._scale;
      this.zoomIn({
        x: pointerX,
        y: pointerY
      });
    }
  }
  _updateZoomBtn() {
    if (this._scale > 1) {
      this._renderer.addClass(this.btnZoom.nativeElement, "active");
      this._renderer.setAttribute(this.btnZoom.nativeElement, "aria-label", "Zoom out");
    } else {
      this._renderer.removeClass(this.btnZoom.nativeElement, "active");
      this._renderer.setAttribute(this.btnZoom.nativeElement, "aria-label", "Zoom in");
    }
  }
  _restoreDefaultPosition() {
    clearTimeout(this._zoomTimer);
    this._renderer.setStyle(this.activeImageElement, "left", 0);
    this._renderer.setStyle(this.activeImageElement, "top", 0);
    this._renderer.setStyle(this.activeImageElement, "transition", "all 0.5s ease-out");
    this._calculateImgSize();
    setTimeout(() => {
      this._renderer.setStyle(this.activeImageElement, "transition", "");
    }, 500);
  }
  _updateActiveLightboxItem() {
    this.activeLightboxItem = this.lightboxItems[this.index];
    this._setActiveImageData();
    this._cdRef.markForCheck();
  }
  load(index) {
    if (index !== this.activeModalImageIndex) {
      return;
    }
    this._hideLoader();
    if (this.activeImageWrapper.style.transform == "scale(0.25)") {
      this._renderer.setStyle(this.activeImageWrapper, "transition", "none");
      this._renderer.setStyle(this.activeImageWrapper, "left", this.slideRight ? "100%" : "-100%");
      this._slideTimer = setTimeout(() => {
        this._renderer.setStyle(this.activeImageWrapper, "transition", "");
        this._renderer.setStyle(this.activeImageWrapper, "left", "0");
        this._renderer.setStyle(this.activeImageWrapper, "transform", "scale(1)");
        this.lightbox.lightboxSlided.emit();
      }, 0);
    }
    this._calculateImgSize();
  }
  _showLoader() {
    if (this.activeImageElement.src) {
      return;
    }
    this._renderer.setStyle(this.loader.nativeElement, "opacity", 1);
  }
  _hideLoader() {
    this._renderer.setStyle(this.loader.nativeElement, "opacity", 0);
  }
  _calculateImgSize() {
    if (this.activeImageElement.width >= this.activeImageElement.height) {
      this._renderer.setStyle(this.activeImageElement, "maxWidth", "100%");
      this._renderer.setStyle(this.activeImageElement, "height", "auto");
      const top = `${(this.activeImageWrapper.offsetHeight - this.activeImageElement.height) / 2}px`;
      const left = `${(this.activeImageWrapper.offsetWidth - this.activeImageElement.width) / 2}px`;
      this._renderer.setStyle(this.activeImageElement, "left", left);
      this._renderer.setStyle(this.activeImageElement, "top", top);
    } else {
      this._renderer.setStyle(this.activeImageElement, "maxHeight", "100%");
      this._renderer.setStyle(this.activeImageElement, "width", "auto");
      const top = `${(this.activeImageWrapper.offsetHeight - this.activeImageElement.height) / 2}px`;
      const left = `${(this.activeImageWrapper.offsetWidth - this.activeImageElement.width) / 2}px`;
      this._renderer.setStyle(this.activeImageElement, "left", left);
      this._renderer.setStyle(this.activeImageElement, "top", top);
    }
    if (this.activeImageElement.width >= this.activeImageWrapper.offsetWidth) {
      this._renderer.setStyle(this.activeImageElement, "height", "auto");
      const top = `${(this.activeImageWrapper.offsetHeight - this.activeImageElement.height) / 2}px`;
      this._renderer.setStyle(this.activeImageElement, "top", top);
      this._renderer.setStyle(this.activeImageElement, "left", 0);
    }
    if (this.activeImageElement.height >= this.activeImageWrapper.offsetHeight) {
      this._renderer.setStyle(this.activeImageElement, "width", "auto");
      this._renderer.setStyle(this.activeImageElement, "top", 0);
      const left = `${(this.activeImageWrapper.offsetWidth - this.activeImageElement.width) / 2}px`;
      this._renderer.setStyle(this.activeImageElement, "left", left);
    }
  }
  static ɵfac = function MdbLightboxModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbLightboxModalComponent)(ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ConfigurableFocusTrapFactory), ɵɵdirectiveInject(NgZone), ɵɵdirectiveInject(DOCUMENT), ɵɵdirectiveInject(forwardRef(() => MdbLightboxComponent)));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbLightboxModalComponent,
    selectors: [["mdb-lightbox-modal"]],
    viewQuery: function MdbLightboxModalComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(_c0, 5);
        ɵɵviewQuery(_c1, 5);
        ɵɵviewQuery(_c2, 5);
        ɵɵviewQuery(_c3, 5);
        ɵɵviewQuery(_c4, 5);
        ɵɵviewQuery(_c5, 5);
        ɵɵviewQuery(_c6, 5);
        ɵɵviewQuery(_c7, 5);
        ɵɵviewQuery(_c8, 5);
        ɵɵviewQuery(_c9, 5);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.galleryToolbar = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.btnPrevious = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.btnNext = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.rightArrow = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.leftArrow = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.btnFullsreen = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.btnZoom = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.loader = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.imageWrappers = _t);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.images = _t);
      }
    },
    hostBindings: function MdbLightboxModalComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("mousemove", function MdbLightboxModalComponent_mousemove_HostBindingHandler() {
          return ctx.onHostMousemove();
        })("keyup", function MdbLightboxModalComponent_keyup_HostBindingHandler($event) {
          return ctx.onHostKeyup($event);
        })("click", function MdbLightboxModalComponent_click_HostBindingHandler($event) {
          return ctx.onHostClick($event.target);
        });
      }
    },
    decls: 21,
    vars: 15,
    consts: [["galleryToolbar", ""], ["loader", ""], ["btnFullsreen", ""], ["btnZoom", ""], ["imageWrapper", ""], ["image", ""], ["leftArrow", ""], ["btnPrevious", ""], ["rightArrow", ""], ["btnNext", ""], [1, "lightbox-gallery-toolbar"], [1, "lightbox-gallery-loader", 2, "opacity", "0"], ["role", "status", 1, "spinner-grow", "text-light"], [1, "sr-only"], ["class", "lightbox-gallery-left-tools", 4, "ngIf"], [1, "lightbox-gallery-right-tools"], ["type", "button", "aria-label", "Toggle fullscreen", 1, "lightbox-gallery-button", "lightbox-gallery-fullscreen-btn", 3, "click", "ngClass"], ["type", "button", "aria-label", "Zoom in", 1, "lightbox-gallery-button", "lightbox-gallery-zoom-btn", 3, "click", "ngClass"], ["type", "button", "aria-label", "Close", 1, "lightbox-gallery-button", "lightbox-gallery-close-btn", 3, "click", "ngClass"], [1, "lightbox-gallery-content"], [4, "ngFor", "ngForOf"], ["class", "lightbox-gallery-arrow-left", "style", "opacity: 1", 4, "ngIf"], ["class", "lightbox-gallery-arrow-right", "style", "opacity: 1", 4, "ngIf"], [1, "lightbox-gallery-caption-wrapper"], [1, "lightbox-gallery-caption"], [1, "lightbox-gallery-left-tools"], [1, "lightbox-gallery-counter"], [1, "lightbox-gallery-image", 3, "ngStyle"], ["draggable", "false", 3, "load", "mousedown", "mouseup", "mousemove", "swipeleft", "swiperight", "wheel", "touchmove", "touchstart"], [1, "lightbox-gallery-arrow-left", 2, "opacity", "1"], ["type", "button", "aria-label", "Previous", 1, "lightbox-gallery-button", 3, "click", "ngClass"], [1, "lightbox-gallery-arrow-right", 2, "opacity", "1"], ["type", "button", "aria-label", "Next", 1, "lightbox-gallery-button", 3, "click", "ngClass"]],
    template: function MdbLightboxModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = ɵɵgetCurrentView();
        ɵɵelementStart(0, "div", 10, 0)(2, "div", 11, 1)(4, "div", 12)(5, "span", 13);
        ɵɵtext(6, "Loading...");
        ɵɵelementEnd()()();
        ɵɵtemplate(7, MdbLightboxModalComponent_div_7_Template, 3, 2, "div", 14);
        ɵɵelementStart(8, "div", 15)(9, "button", 16, 2);
        ɵɵlistener("click", function MdbLightboxModalComponent_Template_button_click_9_listener() {
          ɵɵrestoreView(_r1);
          return ɵɵresetView(ctx.toggleFullscreen());
        });
        ɵɵelementEnd();
        ɵɵelementStart(11, "button", 17, 3);
        ɵɵlistener("click", function MdbLightboxModalComponent_Template_button_click_11_listener() {
          ɵɵrestoreView(_r1);
          return ɵɵresetView(ctx.toggleZoom());
        });
        ɵɵelementEnd();
        ɵɵelementStart(13, "button", 18);
        ɵɵlistener("click", function MdbLightboxModalComponent_Template_button_click_13_listener() {
          ɵɵrestoreView(_r1);
          return ɵɵresetView(ctx.close());
        });
        ɵɵelementEnd()()();
        ɵɵelementStart(14, "div", 19);
        ɵɵtemplate(15, MdbLightboxModalComponent_ng_container_15_Template, 5, 4, "ng-container", 20);
        ɵɵelementEnd();
        ɵɵtemplate(16, MdbLightboxModalComponent_div_16_Template, 4, 3, "div", 21)(17, MdbLightboxModalComponent_div_17_Template, 4, 3, "div", 22);
        ɵɵelementStart(18, "div", 23)(19, "p", 24);
        ɵɵtext(20);
        ɵɵelementEnd()();
      }
      if (rf & 2) {
        ɵɵadvance(7);
        ɵɵproperty("ngIf", ctx.lightboxItems.length > 1);
        ɵɵadvance(2);
        ɵɵproperty("ngClass", ɵɵpureFunction1(8, _c10, ctx.lightbox.fontAwesome === "pro"));
        ɵɵadvance(2);
        ɵɵproperty("ngClass", ɵɵpureFunction1(10, _c10, ctx.lightbox.fontAwesome === "pro"));
        ɵɵadvance(2);
        ɵɵproperty("ngClass", ɵɵpureFunction1(12, _c10, ctx.lightbox.fontAwesome === "pro"));
        ɵɵadvance(2);
        ɵɵproperty("ngForOf", ɵɵpureFunction0(14, _c11).constructor(3));
        ɵɵadvance();
        ɵɵproperty("ngIf", ctx.lightboxItems.length > 1);
        ɵɵadvance();
        ɵɵproperty("ngIf", ctx.lightboxItems.length > 1);
        ɵɵadvance(3);
        ɵɵtextInterpolate1(" ", ctx.activeLightboxItem.caption || ctx.activeLightboxItem.el.nativeElement.alt, " ");
      }
    },
    dependencies: [NgClass, NgForOf, NgIf, NgStyle],
    encapsulation: 2,
    data: {
      animation: [trigger("fade", [transition(":enter", [style({
        opacity: 0
      }), animate("1500ms", keyframes([style({
        opacity: 0,
        transform: "scale3d(0.3, 0.3, 0.3)",
        offset: 0,
        easing: "ease"
      }), style({
        opacity: 1,
        transform: "scale3d(1, 1, 1)",
        offset: 0.5,
        easing: "ease"
      })]))]), transition(":leave", [style({
        opacity: 1
      }), animate("1500ms", keyframes([style({
        opacity: 1,
        offset: 0
      }), style({
        opacity: 0,
        transform: "scale3d(0.3, 0.3, 0.3)",
        offset: 0.5
      }), style({
        opacity: 0,
        offset: 1
      })]))])])]
    },
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbLightboxModalComponent, [{
    type: Component,
    args: [{
      selector: "mdb-lightbox-modal",
      changeDetection: ChangeDetectionStrategy.OnPush,
      animations: [trigger("fade", [transition(":enter", [style({
        opacity: 0
      }), animate("1500ms", keyframes([style({
        opacity: 0,
        transform: "scale3d(0.3, 0.3, 0.3)",
        offset: 0,
        easing: "ease"
      }), style({
        opacity: 1,
        transform: "scale3d(1, 1, 1)",
        offset: 0.5,
        easing: "ease"
      })]))]), transition(":leave", [style({
        opacity: 1
      }), animate("1500ms", keyframes([style({
        opacity: 1,
        offset: 0
      }), style({
        opacity: 0,
        transform: "scale3d(0.3, 0.3, 0.3)",
        offset: 0.5
      }), style({
        opacity: 0,
        offset: 1
      })]))])])],
      standalone: false,
      template: `<div #galleryToolbar class="lightbox-gallery-toolbar">
  <div #loader class="lightbox-gallery-loader" style="opacity: 0">
    <div class="spinner-grow text-light" role="status">
      <span class="sr-only">Loading...</span>
    </div>
  </div>
  <div *ngIf="this.lightboxItems.length > 1" class="lightbox-gallery-left-tools">
    <p class="lightbox-gallery-counter">{{ index + 1 }} / {{ lightboxItems.length }}</p>
  </div>
  <div class="lightbox-gallery-right-tools">
    <button
      type="button"
      #btnFullsreen
      class="lightbox-gallery-button lightbox-gallery-fullscreen-btn"
      [ngClass]="{ 'fontawesome-pro': lightbox.fontAwesome === 'pro' }"
      aria-label="Toggle fullscreen"
      (click)="toggleFullscreen()"
    ></button>
    <button
      type="button"
      #btnZoom
      class="lightbox-gallery-button lightbox-gallery-zoom-btn"
      [ngClass]="{ 'fontawesome-pro': lightbox.fontAwesome === 'pro' }"
      aria-label="Zoom in"
      (click)="toggleZoom()"
    ></button>
    <button
      type="button"
      class="lightbox-gallery-button lightbox-gallery-close-btn"
      [ngClass]="{ 'fontawesome-pro': lightbox.fontAwesome === 'pro' }"
      aria-label="Close"
      (click)="close()"
    ></button>
  </div>
</div>

<div class="lightbox-gallery-content">
  <ng-container *ngFor="let item of [].constructor(3); let index = index">
    <div 
      #imageWrapper
      class="lightbox-gallery-image"
      [ngStyle]="{'opacity': activeModalImageIndex === index ? '1' : '0'}"
    >
      <img
        #image
        draggable="false"
        @fade
        (load)="load(index)"
        (mousedown)="onMousedown($event)"
        (mouseup)="onMouseup($event)"
        (mousemove)="onMousemove($event)"
        (swipeleft)="slide('right')"
        (swiperight)="slide('left')"
        (wheel)="onWheel($event)"
        (touchmove)="onTouchMove($event.touches)"
        (touchstart)="onTouchStart($event.touches)"

      />
    </div>
  </ng-container>
</div>

<div *ngIf="lightboxItems.length > 1" #leftArrow class="lightbox-gallery-arrow-left" style="opacity: 1">
  <button
    type="button"
    #btnPrevious
    aria-label="Previous"
    (click)="slide('left')"
    class="lightbox-gallery-button"
    [ngClass]="{ 'fontawesome-pro': lightbox.fontAwesome === 'pro' }"
  ></button>
</div>
<div *ngIf="lightboxItems.length > 1" #rightArrow class="lightbox-gallery-arrow-right" style="opacity: 1">
  <button
    type="button"
    #btnNext
    aria-label="Next"
    (click)="slide('right')"
    class="lightbox-gallery-button"
    [ngClass]="{ 'fontawesome-pro': lightbox.fontAwesome === 'pro' }"
  ></button>
</div>
<div class="lightbox-gallery-caption-wrapper">
  <p class="lightbox-gallery-caption">
    {{ activeLightboxItem.caption || activeLightboxItem.el.nativeElement.alt }}
  </p>
</div>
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
    type: NgZone
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }, {
    type: MdbLightboxComponent,
    decorators: [{
      type: Inject,
      args: [forwardRef(() => MdbLightboxComponent)]
    }]
  }], {
    galleryToolbar: [{
      type: ViewChild,
      args: ["galleryToolbar"]
    }],
    btnPrevious: [{
      type: ViewChild,
      args: ["btnPrevious"]
    }],
    btnNext: [{
      type: ViewChild,
      args: ["btnNext"]
    }],
    rightArrow: [{
      type: ViewChild,
      args: ["rightArrow"]
    }],
    leftArrow: [{
      type: ViewChild,
      args: ["leftArrow"]
    }],
    btnFullsreen: [{
      type: ViewChild,
      args: ["btnFullsreen"]
    }],
    btnZoom: [{
      type: ViewChild,
      args: ["btnZoom"]
    }],
    loader: [{
      type: ViewChild,
      args: ["loader"]
    }],
    imageWrappers: [{
      type: ViewChildren,
      args: ["imageWrapper"]
    }],
    images: [{
      type: ViewChildren,
      args: ["image"]
    }],
    onHostMousemove: [{
      type: HostListener,
      args: ["mousemove"]
    }],
    onHostKeyup: [{
      type: HostListener,
      args: ["keyup", ["$event"]]
    }],
    onHostClick: [{
      type: HostListener,
      args: ["click", ["$event.target"]]
    }]
  });
})();
var MdbLightboxComponent = class _MdbLightboxComponent {
  _document;
  _overlay;
  _vcr;
  _renderer;
  zoomLevel = 1;
  fontAwesome = "free";
  lightboxOpen = new EventEmitter();
  lightboxOpened = new EventEmitter();
  lightboxSlide = new EventEmitter();
  lightboxSlided = new EventEmitter();
  lightboxZoomIn = new EventEmitter();
  lightboxZoomedIn = new EventEmitter();
  lightboxZoomOut = new EventEmitter();
  lightboxZoomedOut = new EventEmitter();
  lightboxClose = new EventEmitter();
  lightboxClosed = new EventEmitter();
  lightboxItems;
  _destroy$ = new Subject();
  _contentRef;
  _overlayRef;
  _portal;
  // this getter is used by ecommerce gallery
  get activeSlideIndex() {
    return this._contentRef.instance.index;
  }
  constructor(_document, _overlay, _vcr, _renderer) {
    this._document = _document;
    this._overlay = _overlay;
    this._vcr = _vcr;
    this._renderer = _renderer;
  }
  ngAfterContentInit() {
    this.lightboxItems.changes.pipe(startWith(this.lightboxItems), switchMap((items) => {
      return merge(...items.map((item) => item.click$));
    }), takeUntil(this._destroy$)).subscribe((clickedItem) => {
      this.open(clickedItem);
    });
  }
  _patchInputValues(lightboxItem) {
    this._contentRef.instance.lightboxItems = this.lightboxItems.filter((item) => {
      return !item.disabled;
    });
    this._contentRef.instance.activeLightboxItem = lightboxItem;
    this._contentRef.instance.zoomLevel = this.zoomLevel;
  }
  _hasVerticalScroll() {
    return this._document.body.scrollHeight > this._document.documentElement.clientHeight;
  }
  open(lightboxItem) {
    let overlayRef = this._overlayRef;
    if (!overlayRef) {
      this.lightboxOpen.emit();
      this._portal = new ComponentPortal(MdbLightboxModalComponent, this._vcr);
      overlayRef = this._overlay.create(this._getOverlayConfig());
      this._overlayRef = overlayRef;
    }
    if (overlayRef && this._overlayRef && !overlayRef.hasAttached()) {
      this._contentRef = this._overlayRef.attach(this._portal);
      this._patchInputValues(lightboxItem);
      this._listenToOutsideClick();
      this._listenToPopstateEvent();
      if (this._hasVerticalScroll) {
        const widthWithVerticalScroll = this._document.body.offsetWidth;
        this._renderer.setStyle(this._document.body, "overflow", "hidden");
        const widthWithoutVerticalScroll = this._document.body.offsetWidth;
        this._renderer.setStyle(this._document.body, "padding-right", `${widthWithoutVerticalScroll - widthWithVerticalScroll}px`);
      }
      this.lightboxOpened.emit();
    }
  }
  close() {
    if (this._overlayRef && this._overlayRef.backdropElement) {
      this.lightboxClose.emit();
      const cssTransitionDuration = parseFloat(getComputedStyle(this._overlayRef.backdropElement).transitionDuration) * 1e3;
      setTimeout(() => {
        this._destroyOverlay();
        this._renderer.removeStyle(this._document.body, "overflow");
        this._renderer.removeStyle(this._document.body, "padding-right");
        this.lightboxClosed.emit();
      }, cssTransitionDuration);
    }
  }
  slide(direction) {
    this._contentRef.instance.slide(direction);
  }
  zoomIn() {
    this._contentRef.instance.zoomIn();
  }
  zoomOut() {
    this._contentRef.instance.zoomOut();
  }
  toggleFullscreen() {
    this._contentRef.instance.toggleFullscreen();
  }
  reset() {
    this._contentRef.instance.reset();
  }
  _getOverlayConfig() {
    const positionStrategy = this._overlay.position().global().centerHorizontally().centerVertically();
    const overlayConfig = new OverlayConfig({
      hasBackdrop: true,
      scrollStrategy: this._overlay.scrollStrategies.noop(),
      positionStrategy,
      backdropClass: "lightbox-gallery"
    });
    return overlayConfig;
  }
  _destroyOverlay() {
    if (this._overlayRef) {
      this._overlayRef.dispose();
      this._overlayRef = null;
    }
  }
  _listenToOutsideClick() {
    if (this._overlayRef) {
      merge(this._overlayRef.backdropClick(), this._overlayRef.detachments(), this._overlayRef.keydownEvents().pipe(filter((event) => {
        return event.key === "escape";
      }))).subscribe((event) => {
        if (event) {
          event.preventDefault();
        }
        this.close();
      });
    }
  }
  _listenToPopstateEvent() {
    fromEvent(window, "popstate").pipe(takeUntil(this._destroy$)).subscribe(() => {
      this.close();
    });
  }
  ngOnDestroy() {
    this._destroy$.next();
    this._destroy$.complete();
    this._destroyOverlay();
  }
  static ɵfac = function MdbLightboxComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbLightboxComponent)(ɵɵdirectiveInject(DOCUMENT), ɵɵdirectiveInject(Overlay), ɵɵdirectiveInject(ViewContainerRef), ɵɵdirectiveInject(Renderer2));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbLightboxComponent,
    selectors: [["mdb-lightbox"]],
    contentQueries: function MdbLightboxComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        ɵɵcontentQuery(dirIndex, MdbLightboxItemDirective, 5);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.lightboxItems = _t);
      }
    },
    inputs: {
      zoomLevel: "zoomLevel",
      fontAwesome: "fontAwesome"
    },
    outputs: {
      lightboxOpen: "lightboxOpen",
      lightboxOpened: "lightboxOpened",
      lightboxSlide: "lightboxSlide",
      lightboxSlided: "lightboxSlided",
      lightboxZoomIn: "lightboxZoomIn",
      lightboxZoomedIn: "lightboxZoomedIn",
      lightboxZoomOut: "lightboxZoomOut",
      lightboxZoomedOut: "lightboxZoomedOut",
      lightboxClose: "lightboxClose",
      lightboxClosed: "lightboxClosed"
    },
    ngContentSelectors: _c13,
    decls: 1,
    vars: 0,
    template: function MdbLightboxComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵprojectionDef();
        ɵɵprojection(0);
      }
    },
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbLightboxComponent, [{
    type: Component,
    args: [{
      selector: "mdb-lightbox",
      template: "<ng-content></ng-content>",
      encapsulation: ViewEncapsulation$1.None,
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }, {
    type: Overlay
  }, {
    type: ViewContainerRef
  }, {
    type: Renderer2
  }], {
    zoomLevel: [{
      type: Input
    }],
    fontAwesome: [{
      type: Input
    }],
    lightboxOpen: [{
      type: Output
    }],
    lightboxOpened: [{
      type: Output
    }],
    lightboxSlide: [{
      type: Output
    }],
    lightboxSlided: [{
      type: Output
    }],
    lightboxZoomIn: [{
      type: Output
    }],
    lightboxZoomedIn: [{
      type: Output
    }],
    lightboxZoomOut: [{
      type: Output
    }],
    lightboxZoomedOut: [{
      type: Output
    }],
    lightboxClose: [{
      type: Output
    }],
    lightboxClosed: [{
      type: Output
    }],
    lightboxItems: [{
      type: ContentChildren,
      args: [MdbLightboxItemDirective, {
        descendants: true
      }]
    }]
  });
})();
var MdbLightboxModule = class _MdbLightboxModule {
  static ɵfac = function MdbLightboxModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbLightboxModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbLightboxModule,
    declarations: [MdbLightboxComponent, MdbLightboxItemDirective, MdbLightboxModalComponent],
    imports: [CommonModule, OverlayModule],
    exports: [MdbLightboxComponent, MdbLightboxItemDirective, MdbLightboxModalComponent]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [CommonModule, OverlayModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbLightboxModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, OverlayModule],
      declarations: [MdbLightboxComponent, MdbLightboxItemDirective, MdbLightboxModalComponent],
      exports: [MdbLightboxComponent, MdbLightboxItemDirective, MdbLightboxModalComponent]
    }]
  }], null, null);
})();
export {
  MdbLightboxComponent,
  MdbLightboxItemDirective,
  MdbLightboxModalComponent,
  MdbLightboxModule
};
//# sourceMappingURL=mdb-angular-ui-kit_lightbox.js.map
