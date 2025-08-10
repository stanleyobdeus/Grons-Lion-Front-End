import {
  CommonModule
} from "./chunk-4H25X24T.js";
import {
  Directive,
  ElementRef,
  EventEmitter,
  Input,
  NgModule,
  NgZone,
  Output,
  Renderer2,
  setClassMetadata,
  ɵɵdefineDirective,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject
} from "./chunk-HXWH6KZ3.js";
import {
  fromEvent,
  take
} from "./chunk-JJFP6CAS.js";
import "./chunk-WDMUDEB6.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-lazy-loading.mjs
function isImage(element) {
  return element.nodeName === "IMG";
}
function isVideo(element) {
  return element.nodeName === "VIDEO";
}
var MdbLazyLoadingDirective = class _MdbLazyLoadingDirective {
  _elementRef;
  _renderer;
  _ngZone;
  offset = 0;
  loadingPlaceholder;
  errorPlaceholder;
  container;
  delay = 0;
  loadingStart = new EventEmitter();
  loadingEnd = new EventEmitter();
  loadingError = new EventEmitter();
  _scrollSubscription;
  constructor(_elementRef, _renderer, _ngZone) {
    this._elementRef = _elementRef;
    this._renderer = _renderer;
    this._ngZone = _ngZone;
  }
  get host() {
    return this._elementRef.nativeElement;
  }
  ngOnInit() {
    this._initObserver();
    if (this.loadingPlaceholder) {
      this._setPlaceholder(this.host, this.loadingPlaceholder);
    }
  }
  ngOnDestroy() {
    if (this._scrollSubscription) {
      this._scrollSubscription.unsubscribe();
    }
  }
  _initObserver() {
    let target;
    if (typeof window !== "undefined") {
      target = window;
    }
    if (this.container) {
      target = this.container;
    }
    if (target) {
      this._ngZone.runOutsideAngular(() => {
        this._scrollSubscription = fromEvent(target, "scroll").subscribe(() => {
          this._handleScroll();
        });
      });
    }
  }
  _handleScroll() {
    if (this._isInViewport()) {
      this._ngZone.run(() => {
        this._lazyLoad(this.host);
      });
    }
  }
  _isInViewport() {
    const elementRect = this.host.getBoundingClientRect();
    if (this.container) {
      const containerRect = this.container.getBoundingClientRect();
      return containerRect.y > 0 && containerRect.y < window.innerHeight && elementRect.y >= containerRect.y && elementRect.y <= containerRect.y + containerRect.height && elementRect.y <= window.innerHeight;
    }
    return elementRect.top + this.offset <= window.innerHeight && elementRect.bottom >= 0;
  }
  _lazyLoad(element) {
    this._scrollSubscription.unsubscribe();
    this.loadingStart.emit();
    setTimeout(() => {
      if (isImage(element)) {
        this._loadImage(element);
      } else if (isVideo(element)) {
        this._loadVideo(element);
      }
    }, this.delay);
  }
  _loadImage(element) {
    if (!element.dataset.src) {
      this.loadingError.emit();
      if (this.errorPlaceholder) {
        this._setPlaceholder(element, this.errorPlaceholder);
      }
      return;
    }
    this._handleLoadingEvents(element);
    this._renderer.setAttribute(element, "src", element.dataset.src);
    this._renderer.removeAttribute(element, "data-src");
  }
  _loadVideo(element) {
    if (!element.dataset.src) {
      this.loadingError.emit();
      if (this.errorPlaceholder) {
        this._setPlaceholder(element, this.errorPlaceholder);
      }
      return;
    }
    this._handleLoadingEvents(element);
    this._renderer.setAttribute(element, "src", element.dataset.src);
    this._renderer.removeAttribute(element, "data-src");
    this._renderer.removeAttribute(element, "poster");
  }
  _handleLoadingEvents(element) {
    fromEvent(element, "load").pipe(take(1)).subscribe(() => {
      this.loadingEnd.emit();
    });
    fromEvent(element, "error").pipe(take(1)).subscribe(() => {
      this.loadingError.emit();
      if (this.errorPlaceholder) {
        this._setPlaceholder(element, this.errorPlaceholder);
      }
    });
  }
  _setPlaceholder(element, placeholder) {
    if (element.nodeName === "IMG") {
      this._renderer.setAttribute(element, "src", placeholder);
    } else if (element.nodeName === "VIDEO") {
      this._renderer.setAttribute(element, "poster", placeholder);
    }
  }
  static ɵfac = function MdbLazyLoadingDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbLazyLoadingDirective)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(NgZone));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _MdbLazyLoadingDirective,
    selectors: [["", "mdbLazyLoading", ""]],
    inputs: {
      offset: "offset",
      loadingPlaceholder: "loadingPlaceholder",
      errorPlaceholder: "errorPlaceholder",
      container: "container",
      delay: "delay"
    },
    outputs: {
      loadingStart: "loadingStart",
      loadingEnd: "loadingEnd",
      loadingError: "loadingError"
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbLazyLoadingDirective, [{
    type: Directive,
    args: [{
      selector: "[mdbLazyLoading]",
      standalone: false
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: Renderer2
  }, {
    type: NgZone
  }], {
    offset: [{
      type: Input
    }],
    loadingPlaceholder: [{
      type: Input
    }],
    errorPlaceholder: [{
      type: Input
    }],
    container: [{
      type: Input
    }],
    delay: [{
      type: Input
    }],
    loadingStart: [{
      type: Output
    }],
    loadingEnd: [{
      type: Output
    }],
    loadingError: [{
      type: Output
    }]
  });
})();
var MdbLazyLoadingModule = class _MdbLazyLoadingModule {
  static ɵfac = function MdbLazyLoadingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbLazyLoadingModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbLazyLoadingModule,
    declarations: [MdbLazyLoadingDirective],
    imports: [CommonModule],
    exports: [MdbLazyLoadingDirective]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [CommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbLazyLoadingModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule],
      declarations: [MdbLazyLoadingDirective],
      exports: [MdbLazyLoadingDirective]
    }]
  }], null, null);
})();
export {
  MdbLazyLoadingDirective,
  MdbLazyLoadingModule
};
//# sourceMappingURL=mdb-angular-ui-kit_lazy-loading.js.map
