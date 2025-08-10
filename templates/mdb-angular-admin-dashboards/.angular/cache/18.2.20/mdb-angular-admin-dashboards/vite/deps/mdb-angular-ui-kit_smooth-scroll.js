import {
  CommonModule,
  DOCUMENT
} from "./chunk-4H25X24T.js";
import {
  Directive,
  EventEmitter,
  HostListener,
  Inject,
  Input,
  NgModule,
  Output,
  setClassMetadata,
  ɵɵdefineDirective,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵlistener
} from "./chunk-HXWH6KZ3.js";
import "./chunk-JJFP6CAS.js";
import "./chunk-WDMUDEB6.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-smooth-scroll.mjs
var easingFunctions = {
  linear,
  easeInQuad,
  easeInCubic,
  easeInQuart,
  easeInQuint,
  easeInOutQuad,
  easeInOutCubic,
  easeInOutQuart,
  easeInOutQuint,
  easeOutQuad,
  easeOutCubic,
  easeOutQuart,
  easeOutQuint
};
function linear(t) {
  return t;
}
function easeInQuad(t) {
  return t * t;
}
function easeInCubic(t) {
  return t * t * t;
}
function easeInQuart(t) {
  return t * t * t * t;
}
function easeInQuint(t) {
  return t * t * t * t * t;
}
function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}
function easeInOutCubic(t) {
  t /= 0.5;
  if (t < 1) return t * t * t / 2;
  t -= 2;
  return (t * t * t + 2) / 2;
}
function easeInOutQuart(t) {
  t /= 0.5;
  if (t < 1) return 0.5 * t * t * t * t;
  t -= 2;
  return -(t * t * t * t - 2) / 2;
}
function easeInOutQuint(t) {
  t /= 0.5;
  if (t < 1) return t * t * t * t * t / 2;
  t -= 2;
  return (t * t * t * t * t + 2) / 2;
}
function easeOutQuad(t) {
  return -t * (t - 2);
}
function easeOutCubic(t) {
  t--;
  return t * t * t + 1;
}
function easeOutQuart(t) {
  t--;
  return -(t * t * t * t - 1);
}
function easeOutQuint(t) {
  t--;
  return t * t * t * t * t + 1;
}
var MdbSmoothScrollDirective = class _MdbSmoothScrollDirective {
  _document;
  container;
  duration = 500;
  easing = "linear";
  href;
  target;
  offset = 0;
  scrollStart = new EventEmitter();
  scrollEnd = new EventEmitter();
  scrollCancel = new EventEmitter();
  onClick(event) {
    event.stopPropagation();
    event.preventDefault();
    this._scroll();
  }
  _isCanceled = false;
  constructor(_document) {
    this._document = _document;
  }
  _scroll() {
    const container = this._getContainer();
    const positionFrom = container.scrollTop;
    const positionTo = this._getDistance();
    const progress = 0;
    const speed = 1 / this.duration;
    const step = 4.25;
    const easing = easingFunctions[this.easing];
    this.scrollStart.emit();
    if (!this._isInViewport()) {
      this._scrollOnNextTick(this._document.documentElement, this._document.documentElement.scrollTop, container.offsetTop, progress, speed, step, easing);
      setTimeout(() => {
        this._scrollOnNextTick(container, positionFrom, positionTo, progress, speed, step, easing);
        this._isCanceled = false;
      }, this.duration);
    } else {
      this._scrollOnNextTick(container, positionFrom, positionTo, progress, speed, step, easing);
    }
  }
  _scrollOnNextTick(container, positionFrom, positionTo, progress, speed, step, easing) {
    const negativeProgress = progress < 0;
    const scrollEnd = progress > 1;
    const negativeSpeed = speed < 0;
    const scrollContainer = this.container ? this.container : window;
    if (negativeProgress || scrollEnd || negativeSpeed || this._isCanceled) {
      if (this._isCanceled) {
        if (this._isInViewport()) {
          this._isCanceled = false;
        }
        this.scrollCancel.emit();
        return;
      }
      this.scrollEnd.emit();
      container.scrollTop = positionTo;
      return;
    }
    scrollContainer.scrollTo({
      top: positionFrom - (positionFrom - positionTo) * easing(progress)
    });
    progress += speed * step;
    setTimeout(() => {
      this._scrollOnNextTick(container, positionFrom, positionTo, progress, speed, step, easing);
    });
  }
  _getContainer() {
    return this.container ? this.container : this._document.documentElement;
  }
  _getTarget() {
    return this._document.querySelector(this.href);
  }
  _getDistance() {
    let distance;
    const target = this._getTarget();
    if (!this.container) {
      distance = this._getDistanceForWindow(target);
    } else {
      distance = this._getDistanceForContainer(target);
    }
    return distance;
  }
  _getDistanceForWindow(target) {
    const distanceFromTop = this._document.documentElement.scrollTop;
    const targetTop = this._getElementTopOffset(target);
    const offset = this.offset;
    return targetTop - offset + distanceFromTop;
  }
  _getElementTopOffset(target) {
    const rect = target.getBoundingClientRect();
    return rect.top + this._document.documentElement.scrollTop;
  }
  _getDistanceForContainer(target) {
    const targetY = target.getBoundingClientRect().y;
    const containerY = this.container.getBoundingClientRect().y;
    const distanceFromTop = this.container.scrollTop;
    const distanceFromContainer = targetY - containerY;
    const offset = this.offset;
    return distanceFromContainer - offset + distanceFromTop;
  }
  _isInViewport() {
    if (!this.container) {
      return true;
    }
    const rect = this.container.getBoundingClientRect();
    const containerTop = rect.top;
    const containerBottom = rect.bottom;
    return containerTop >= 0 && containerBottom <= this._document.documentElement.clientHeight;
  }
  cancelScroll() {
    this._isCanceled = true;
  }
  static ɵfac = function MdbSmoothScrollDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbSmoothScrollDirective)(ɵɵdirectiveInject(DOCUMENT));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _MdbSmoothScrollDirective,
    selectors: [["", "mdbSmoothScroll", ""]],
    hostBindings: function MdbSmoothScrollDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("click", function MdbSmoothScrollDirective_click_HostBindingHandler($event) {
          return ctx.onClick($event);
        });
      }
    },
    inputs: {
      container: "container",
      duration: "duration",
      easing: "easing",
      href: "href",
      target: "target",
      offset: "offset"
    },
    outputs: {
      scrollStart: "scrollStart",
      scrollEnd: "scrollEnd",
      scrollCancel: "scrollCancel"
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbSmoothScrollDirective, [{
    type: Directive,
    args: [{
      selector: "[mdbSmoothScroll]",
      standalone: false
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }], {
    container: [{
      type: Input
    }],
    duration: [{
      type: Input
    }],
    easing: [{
      type: Input
    }],
    href: [{
      type: Input
    }],
    target: [{
      type: Input
    }],
    offset: [{
      type: Input
    }],
    scrollStart: [{
      type: Output
    }],
    scrollEnd: [{
      type: Output
    }],
    scrollCancel: [{
      type: Output
    }],
    onClick: [{
      type: HostListener,
      args: ["click", ["$event"]]
    }]
  });
})();
var MdbSmoothScrollModule = class _MdbSmoothScrollModule {
  static ɵfac = function MdbSmoothScrollModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbSmoothScrollModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbSmoothScrollModule,
    declarations: [MdbSmoothScrollDirective],
    imports: [CommonModule],
    exports: [MdbSmoothScrollDirective]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [CommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbSmoothScrollModule, [{
    type: NgModule,
    args: [{
      declarations: [MdbSmoothScrollDirective],
      imports: [CommonModule],
      exports: [MdbSmoothScrollDirective]
    }]
  }], null, null);
})();
export {
  MdbSmoothScrollDirective,
  MdbSmoothScrollModule
};
//# sourceMappingURL=mdb-angular-ui-kit_smooth-scroll.js.map
