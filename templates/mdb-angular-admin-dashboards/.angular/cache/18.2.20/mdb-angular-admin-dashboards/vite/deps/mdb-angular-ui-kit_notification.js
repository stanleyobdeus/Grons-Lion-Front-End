import {
  Overlay,
  OverlayConfig,
  OverlayModule
} from "./chunk-FYO7SMRM.js";
import "./chunk-HKOFUEFD.js";
import {
  CdkPortalOutlet,
  ComponentPortal,
  PortalModule,
  TemplatePortal
} from "./chunk-DXX4B5SQ.js";
import "./chunk-W4G5VJTJ.js";
import {
  animate,
  state,
  style,
  transition,
  trigger
} from "./chunk-CEQFLUKD.js";
import "./chunk-EDMOTP46.js";
import {
  DOCUMENT
} from "./chunk-4H25X24T.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ComponentFactoryResolver$1,
  ElementRef,
  Inject,
  Injectable,
  Injector,
  NgModule,
  Renderer2,
  TemplateRef,
  ViewChild,
  setClassMetadata,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵinject,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵtemplate,
  ɵɵviewQuery
} from "./chunk-HXWH6KZ3.js";
import {
  Subject,
  first
} from "./chunk-JJFP6CAS.js";
import {
  __spreadValues
} from "./chunk-WDMUDEB6.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-notification.mjs
function MdbNotificationContainerComponent_ng_template_1_Template(rf, ctx) {
}
var MdbNotificationConfig = class {
  position = "top-right";
  width = "unset";
  delay = 5e3;
  autohide = false;
  stacking = false;
  offset = 10;
  animation = true;
  viewContainerRef;
  data = null;
};
var MdbNotificationRef = class {
  overlayRef;
  _notificationService;
  _container;
  constructor(overlayRef, _notificationService, _container) {
    this.overlayRef = overlayRef;
    this._notificationService = _notificationService;
    this._container = _container;
  }
  component;
  onClose$ = new Subject();
  onClose = this.onClose$.asObservable();
  close(message) {
    this.onClose$.next(message);
    this.onClose$.complete();
    this._container._hidden.pipe(first()).subscribe(() => {
      this._notificationService.updateToast(this);
      this.overlayRef.detach();
      this.overlayRef.dispose();
    });
    this._container.animationState = "hidden";
  }
  getPosition() {
    const overlayPosition = this.overlayRef.overlayElement;
    if (overlayPosition) {
      return overlayPosition.getBoundingClientRect();
    } else {
      return new DOMRect();
    }
  }
};
var MdbNotificationContainerComponent = class _MdbNotificationContainerComponent {
  _document;
  _elementRef;
  _renderer;
  _cdRef;
  _portalOutlet;
  _destroy$ = new Subject();
  _hidden = new Subject();
  _mouseleave = new Subject();
  animationState = "visible";
  hover = false;
  config;
  constructor(_document, _elementRef, _renderer, _cdRef) {
    this._document = _document;
    this._elementRef = _elementRef;
    this._renderer = _renderer;
    this._cdRef = _cdRef;
  }
  ngOnInit() {
    this._renderer.addClass(this._document.body, "notification-open");
  }
  ngOnDestroy() {
    this._renderer.removeClass(this._document.body, "notification-open");
  }
  attachComponentPortal(portal) {
    return this._portalOutlet.attachComponentPortal(portal);
  }
  attachTemplatePortal(portal) {
    return this._portalOutlet.attachTemplatePortal(portal);
  }
  detectChanges() {
    this._cdRef.detectChanges();
  }
  onAnimationEnd(event) {
    if (event.toState === "hidden") {
      this._hidden.next();
    }
  }
  onMouseenter() {
    this.hover = true;
  }
  onMouseleave() {
    this.hover = false;
    this._mouseleave.next();
  }
  static ɵfac = function MdbNotificationContainerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbNotificationContainerComponent)(ɵɵdirectiveInject(DOCUMENT), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ChangeDetectorRef));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbNotificationContainerComponent,
    selectors: [["mdb-notification-container"]],
    viewQuery: function MdbNotificationContainerComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(CdkPortalOutlet, 7);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._portalOutlet = _t.first);
      }
    },
    decls: 2,
    vars: 1,
    consts: [[3, "mouseenter", "mouseleave"], ["cdkPortalOutlet", ""]],
    template: function MdbNotificationContainerComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵelementStart(0, "div", 0);
        ɵɵlistener("@fade.done", function MdbNotificationContainerComponent_Template_div_animation_fade_done_0_listener($event) {
          return ctx.onAnimationEnd($event);
        })("mouseenter", function MdbNotificationContainerComponent_Template_div_mouseenter_0_listener() {
          return ctx.config.autohide && ctx.onMouseenter();
        })("mouseleave", function MdbNotificationContainerComponent_Template_div_mouseleave_0_listener() {
          return ctx.config.autohide && ctx.onMouseleave();
        });
        ɵɵtemplate(1, MdbNotificationContainerComponent_ng_template_1_Template, 0, 0, "ng-template", 1);
        ɵɵelementEnd();
      }
      if (rf & 2) {
        ɵɵproperty("@fade", ctx.animationState);
      }
    },
    dependencies: [CdkPortalOutlet],
    encapsulation: 2,
    data: {
      animation: [trigger("fade", [state("visible", style({
        opacity: 1
      })), state("hidden", style({
        opacity: 0
      })), transition("visible => hidden", animate("150ms linear")), transition(":enter", [style({
        opacity: 0
      }), animate("150ms linear")])])]
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbNotificationContainerComponent, [{
    type: Component,
    args: [{
      selector: "mdb-notification-container",
      changeDetection: ChangeDetectionStrategy.Default,
      animations: [trigger("fade", [state("visible", style({
        opacity: 1
      })), state("hidden", style({
        opacity: 0
      })), transition("visible => hidden", animate("150ms linear")), transition(":enter", [style({
        opacity: 0
      }), animate("150ms linear")])])],
      standalone: false,
      template: '<div   \n  [@fade]="animationState"\n  (@fade.done)="onAnimationEnd($event)"\n  (mouseenter)="config.autohide && onMouseenter()"\n  (mouseleave)="config.autohide && onMouseleave()"\n>\n  <ng-template cdkPortalOutlet></ng-template>\n</div>\n'
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }, {
    type: ElementRef
  }, {
    type: Renderer2
  }, {
    type: ChangeDetectorRef
  }], {
    _portalOutlet: [{
      type: ViewChild,
      args: [CdkPortalOutlet, {
        static: true
      }]
    }]
  });
})();
var MdbNotificationService = class _MdbNotificationService {
  _overlay;
  _injector;
  _cfr;
  timeout;
  toasts = [];
  config;
  constructor(_overlay, _injector, _cfr) {
    this._overlay = _overlay;
    this._injector = _injector;
    this._cfr = _cfr;
  }
  open(componentOrTemplateRef, newConfig) {
    const defaultConfig = new MdbNotificationConfig();
    this.config = newConfig ? Object.assign(defaultConfig, newConfig) : defaultConfig;
    const overlayRef = this._createOverlay(this.config);
    const container = this._createContainer(overlayRef, this.config);
    const toastRef = this._createContent(componentOrTemplateRef, container, overlayRef, this.config);
    if (this.config.stacking) {
      this.toasts.push(toastRef);
    }
    if (this.config.autohide) {
      this.autohide(overlayRef, container, toastRef);
    }
    return toastRef;
  }
  autohide(overlayRef, container, toastRef) {
    this.timeout = setTimeout(() => {
      if (container.hover) {
        container._mouseleave.pipe(first()).subscribe(() => {
          this.autohide(overlayRef, container, toastRef);
        });
        return;
      }
      container._hidden.pipe(first()).subscribe(() => {
        if (this.config.stacking) {
          this.updateToast(toastRef);
        }
        overlayRef.detach();
        overlayRef.dispose();
      });
      container.animationState = "hidden";
      container.detectChanges();
    }, this.config.delay);
  }
  updateToast(toastRef) {
    const toastIndex = this.toasts.indexOf(toastRef);
    this.toasts.splice(toastIndex, 1);
    this.toasts.forEach((toast, index) => {
      toast.overlayRef.updatePositionStrategy(this._getPositionStrategy(this.config, index - 1));
    });
  }
  _createOverlay(config) {
    const overlayConfig = this._getOverlayConfig(config);
    return this._overlay.create(overlayConfig);
  }
  _setOffset(config, index) {
    const verticalDirection = config.position.startsWith("top") ? "bottom" : "top";
    const shouldCalculateFromTop = verticalDirection === "top" ? false : true;
    const calculationAdjustment = shouldCalculateFromTop ? 0 : window.innerHeight;
    if (this.toasts.length === 0 || index <= -1) {
      return config.offset;
    } else if (index || index === 0) {
      return Math.abs(calculationAdjustment - this.toasts[index].getPosition()[verticalDirection]);
    } else {
      return Math.abs(calculationAdjustment - this.toasts[this.toasts.length - 1].getPosition()[verticalDirection]);
    }
  }
  _getOverlayConfig(notificationConfig) {
    const width = notificationConfig.width;
    const config = new OverlayConfig({
      positionStrategy: this._getPositionStrategy(notificationConfig),
      scrollStrategy: this._overlay.scrollStrategies.reposition(),
      hasBackdrop: false,
      height: "fit-content",
      width
    });
    return config;
  }
  _getPositionStrategy(notificationConfig, index) {
    const offset = `${this._setOffset(notificationConfig, index)}px`;
    let positionStrategy;
    switch (notificationConfig.position) {
      case "top-left":
        positionStrategy = this._overlay.position().global().top(offset).left(`${notificationConfig.offset}px`);
        break;
      case "bottom-left":
        positionStrategy = this._overlay.position().global().bottom(offset).left(`${notificationConfig.offset}px`);
        break;
      case "bottom-right":
        positionStrategy = this._overlay.position().global().bottom(offset).right(`${notificationConfig.offset}px`);
        break;
      case "bottom-center":
        positionStrategy = this._overlay.position().global().bottom(offset).centerHorizontally();
        break;
      case "top-center":
        positionStrategy = this._overlay.position().global().top(offset).centerHorizontally();
        break;
      default:
        positionStrategy = this._overlay.position().global().top(offset).right(`${notificationConfig.offset}px`);
        break;
    }
    return positionStrategy;
  }
  _createContainer(overlayRef, config) {
    const portal = new ComponentPortal(MdbNotificationContainerComponent, null, this._injector, this._cfr);
    const containerRef = overlayRef.attach(portal);
    containerRef.instance.config = config;
    return containerRef.instance;
  }
  _createContent(componentOrTemplate, container, overlayRef, config) {
    const notificationRef = new MdbNotificationRef(overlayRef, this, container);
    if (componentOrTemplate instanceof TemplateRef) {
      container.attachTemplatePortal(new TemplatePortal(componentOrTemplate, null, {
        $implicit: config.data,
        notificationRef
      }));
    } else {
      const injector = this._createInjector(config, notificationRef, container);
      const contentRef = container.attachComponentPortal(new ComponentPortal(componentOrTemplate, config.viewContainerRef, injector));
      if (config.data) {
        Object.assign(contentRef.instance, __spreadValues({}, config.data));
      }
      notificationRef.component = contentRef.instance;
    }
    return notificationRef;
  }
  _createInjector(config, notificationRef, container) {
    const userInjector = config && config.viewContainerRef && config.viewContainerRef.injector;
    const providers = [{
      provide: MdbNotificationContainerComponent,
      useValue: container
    }, {
      provide: MdbNotificationRef,
      useValue: notificationRef
    }];
    return Injector.create({
      parent: userInjector || this._injector,
      providers
    });
  }
  static ɵfac = function MdbNotificationService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbNotificationService)(ɵɵinject(Overlay), ɵɵinject(Injector), ɵɵinject(ComponentFactoryResolver$1));
  };
  static ɵprov = ɵɵdefineInjectable({
    token: _MdbNotificationService,
    factory: _MdbNotificationService.ɵfac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbNotificationService, [{
    type: Injectable
  }], () => [{
    type: Overlay
  }, {
    type: Injector
  }, {
    type: ComponentFactoryResolver$1
  }], null);
})();
var MdbNotificationModule = class _MdbNotificationModule {
  static ɵfac = function MdbNotificationModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbNotificationModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbNotificationModule,
    declarations: [MdbNotificationContainerComponent],
    imports: [OverlayModule, PortalModule],
    exports: [MdbNotificationContainerComponent]
  });
  static ɵinj = ɵɵdefineInjector({
    providers: [MdbNotificationService],
    imports: [OverlayModule, PortalModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbNotificationModule, [{
    type: NgModule,
    args: [{
      imports: [OverlayModule, PortalModule],
      exports: [MdbNotificationContainerComponent],
      declarations: [MdbNotificationContainerComponent],
      providers: [MdbNotificationService]
    }]
  }], null, null);
})();
export {
  MdbNotificationConfig,
  MdbNotificationContainerComponent,
  MdbNotificationModule,
  MdbNotificationRef,
  MdbNotificationService
};
//# sourceMappingURL=mdb-angular-ui-kit_notification.js.map
