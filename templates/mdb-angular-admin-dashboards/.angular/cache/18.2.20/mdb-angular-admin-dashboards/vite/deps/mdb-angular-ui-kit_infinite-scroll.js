import {
  coerceBooleanProperty
} from "./chunk-EDMOTP46.js";
import {
  CommonModule,
  DOCUMENT
} from "./chunk-4H25X24T.js";
import {
  Directive,
  ElementRef,
  EventEmitter,
  Inject,
  Input,
  NgModule,
  NgZone,
  Output,
  setClassMetadata,
  ɵɵdefineDirective,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject
} from "./chunk-HXWH6KZ3.js";
import {
  Subject,
  fromEvent,
  takeUntil
} from "./chunk-JJFP6CAS.js";
import "./chunk-WDMUDEB6.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-infinite-scroll.mjs
var MdbInfiniteScrollDirective = class _MdbInfiniteScrollDirective {
  _elementRef;
  _ngZone;
  _document;
  direction = "vertical";
  container;
  get window() {
    return this._window;
  }
  set window(value) {
    this._window = coerceBooleanProperty(value);
  }
  _window = false;
  infiniteScrollCompleted = new EventEmitter();
  _destroy$ = new Subject();
  constructor(_elementRef, _ngZone, _document) {
    this._elementRef = _elementRef;
    this._ngZone = _ngZone;
    this._document = _document;
  }
  get host() {
    return this.container ? this.container : this._elementRef.nativeElement;
  }
  ngOnInit() {
    const target = this.window ? window : this.host;
    this._ngZone.runOutsideAngular(() => {
      fromEvent(target, "scroll").pipe(takeUntil(this._destroy$)).subscribe(() => {
        if (this._isCompleted()) {
          this._ngZone.run(() => {
            this.infiniteScrollCompleted.emit();
          });
        }
      });
    });
  }
  _isCompleted() {
    if (this.window) {
      return this._isCompletedWindow();
    }
    return this.isCompletedContainer();
  }
  isCompletedContainer() {
    const rect = this.host.getBoundingClientRect();
    if (this.direction === "vertical") {
      return rect.height + this.host.scrollTop >= this.host.scrollHeight;
    } else {
      return rect.width + this.host.scrollLeft + 10 >= this.host.scrollWidth;
    }
  }
  _isCompletedWindow() {
    return window.scrollY + window.innerHeight === this._document.documentElement.scrollHeight;
  }
  static ngAcceptInputType_window;
  static ɵfac = function MdbInfiniteScrollDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbInfiniteScrollDirective)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone), ɵɵdirectiveInject(DOCUMENT));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _MdbInfiniteScrollDirective,
    selectors: [["", "mdbInfiniteScroll", ""]],
    inputs: {
      direction: "direction",
      container: "container",
      window: "window"
    },
    outputs: {
      infiniteScrollCompleted: "infiniteScrollCompleted"
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbInfiniteScrollDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "[mdbInfiniteScroll]",
      standalone: false
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: NgZone
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }], {
    direction: [{
      type: Input
    }],
    container: [{
      type: Input
    }],
    window: [{
      type: Input
    }],
    infiniteScrollCompleted: [{
      type: Output
    }]
  });
})();
var MdbInfiniteScrollModule = class _MdbInfiniteScrollModule {
  static ɵfac = function MdbInfiniteScrollModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbInfiniteScrollModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbInfiniteScrollModule,
    declarations: [MdbInfiniteScrollDirective],
    imports: [CommonModule],
    exports: [MdbInfiniteScrollDirective]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [CommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbInfiniteScrollModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule],
      declarations: [MdbInfiniteScrollDirective],
      exports: [MdbInfiniteScrollDirective]
    }]
  }], null, null);
})();
export {
  MdbInfiniteScrollDirective,
  MdbInfiniteScrollModule
};
//# sourceMappingURL=mdb-angular-ui-kit_infinite-scroll.js.map
