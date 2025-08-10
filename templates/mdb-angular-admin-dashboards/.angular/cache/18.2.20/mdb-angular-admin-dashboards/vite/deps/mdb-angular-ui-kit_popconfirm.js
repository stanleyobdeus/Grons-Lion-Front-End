import {
  ConfigurableFocusTrapFactory
} from "./chunk-TGUK2NUR.js";
import "./chunk-CRN3UL4W.js";
import {
  Overlay,
  OverlayConfig,
  OverlayModule,
  OverlayPositionBuilder
} from "./chunk-FYO7SMRM.js";
import "./chunk-HKOFUEFD.js";
import {
  CdkPortalOutlet,
  ComponentPortal,
  PortalModule,
  TemplatePortal
} from "./chunk-DXX4B5SQ.js";
import "./chunk-SAQALQYL.js";
import "./chunk-W4G5VJTJ.js";
import {
  animate,
  state,
  style,
  transition,
  trigger
} from "./chunk-CEQFLUKD.js";
import "./chunk-EDMOTP46.js";
import "./chunk-4H25X24T.js";
import {
  ChangeDetectionStrategy,
  Component,
  ComponentFactoryResolver$1,
  ElementRef,
  Injectable,
  Injector,
  NgModule,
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
  filter,
  first,
  merge
} from "./chunk-JJFP6CAS.js";
import {
  __spreadValues
} from "./chunk-WDMUDEB6.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-popconfirm.mjs
function MdbPopconfirmContainerComponent_ng_template_1_Template(rf, ctx) {
}
var MdbPopconfirmConfig = class {
  position = "bottom";
  animation = true;
  popconfirmMode = "inline";
  viewContainerRef;
  data = null;
  offset = 5;
};
var MdbPopconfirmRef = class {
  overlayRef;
  _popconfirmContainerRef;
  constructor(overlayRef, _popconfirmContainerRef) {
    this.overlayRef = overlayRef;
    this._popconfirmContainerRef = _popconfirmContainerRef;
  }
  component;
  onClose$ = new Subject();
  onConfirm$ = new Subject();
  onClose = this.onClose$.asObservable();
  onConfirm = this.onConfirm$.asObservable();
  close(message) {
    this._popconfirmContainerRef.startCloseAnimation();
    this._popconfirmContainerRef._hidden.pipe(first()).subscribe(() => {
      this.onClose$.next(message);
      this.onClose$.complete();
      this.overlayRef.detach();
      this.overlayRef.dispose();
    });
  }
  confirm(message) {
    this._popconfirmContainerRef.startCloseAnimation();
    this._popconfirmContainerRef._hidden.pipe(first()).subscribe(() => {
      this.onConfirm$.next(message);
      this.onConfirm$.complete();
      this.overlayRef.detach();
      this.overlayRef.dispose();
    });
  }
  getPosition() {
    return this.overlayRef.overlayElement.getBoundingClientRect();
  }
};
var MdbPopconfirmContainerComponent = class _MdbPopconfirmContainerComponent {
  _elementRef;
  _portalOutlet;
  _destroy$ = new Subject();
  _hidden = new Subject();
  animationState = "visible";
  _config;
  constructor(_elementRef) {
    this._elementRef = _elementRef;
  }
  attachComponentPortal(portal) {
    return this._portalOutlet.attachComponentPortal(portal);
  }
  attachTemplatePortal(portal) {
    return this._portalOutlet.attachTemplatePortal(portal);
  }
  startCloseAnimation() {
    this.animationState = "hidden";
  }
  onAnimationEnd(event) {
    if (event.toState === "hidden") {
      this._hidden.next();
    }
  }
  static ɵfac = function MdbPopconfirmContainerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbPopconfirmContainerComponent)(ɵɵdirectiveInject(ElementRef));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbPopconfirmContainerComponent,
    selectors: [["mdb-popconfirm-container"]],
    viewQuery: function MdbPopconfirmContainerComponent_Query(rf, ctx) {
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
    consts: [["cdkPortalOutlet", ""]],
    template: function MdbPopconfirmContainerComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵelementStart(0, "div");
        ɵɵlistener("@fade.done", function MdbPopconfirmContainerComponent_Template_div_animation_fade_done_0_listener($event) {
          return ctx.onAnimationEnd($event);
        });
        ɵɵtemplate(1, MdbPopconfirmContainerComponent_ng_template_1_Template, 0, 0, "ng-template", 0);
        ɵɵelementEnd();
      }
      if (rf & 2) {
        ɵɵproperty("@fade", ctx.animationState);
      }
    },
    dependencies: [CdkPortalOutlet],
    encapsulation: 2,
    data: {
      animation: [trigger("fade", [state("void, hidden", style({
        opacity: 0
      })), state("visible", style({
        opacity: 1
      })), state("hidden", style({
        opacity: 0
      })), transition("visible => hidden", animate("150ms linear")), transition("* => visible", animate("150ms linear"))])]
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbPopconfirmContainerComponent, [{
    type: Component,
    args: [{
      selector: "mdb-popconfirm-container",
      changeDetection: ChangeDetectionStrategy.Default,
      animations: [trigger("fade", [state("void, hidden", style({
        opacity: 0
      })), state("visible", style({
        opacity: 1
      })), state("hidden", style({
        opacity: 0
      })), transition("visible => hidden", animate("150ms linear")), transition("* => visible", animate("150ms linear"))])],
      standalone: false,
      template: '<div [@fade]="animationState" (@fade.done)="onAnimationEnd($event)">\n  <ng-template cdkPortalOutlet></ng-template>\n</div>\n'
    }]
  }], () => [{
    type: ElementRef
  }], {
    _portalOutlet: [{
      type: ViewChild,
      args: [CdkPortalOutlet, {
        static: true
      }]
    }]
  });
})();
var MdbPopconfirmService = class _MdbPopconfirmService {
  _overlay;
  _injector;
  _cfr;
  _overlayPositionBuilder;
  _focusTrapFactory;
  _element;
  _overlayRef;
  _config;
  _focusTrap;
  constructor(_overlay, _injector, _cfr, _overlayPositionBuilder, _focusTrapFactory) {
    this._overlay = _overlay;
    this._injector = _injector;
    this._cfr = _cfr;
    this._overlayPositionBuilder = _overlayPositionBuilder;
    this._focusTrapFactory = _focusTrapFactory;
  }
  open(componentRef, element, config) {
    this._element = element;
    const defaultConfig = new MdbPopconfirmConfig();
    this._config = config ? Object.assign(defaultConfig, config) : defaultConfig;
    if (!element && this._config.popconfirmMode === "inline") {
      throw Error("Target element is required in inline mode");
    }
    this._overlayRef = this._createOverlay();
    const container = this._createContainer();
    this._focusTrap = this._focusTrapFactory.create(container._elementRef.nativeElement);
    const popconfirmRef = this._createContent(componentRef, container);
    this._listenToOutsideClick(popconfirmRef);
    return popconfirmRef;
  }
  _createOverlay() {
    const overlayConfig = this._getOverlayConfig();
    return this._overlay.create(overlayConfig);
  }
  _getOverlayConfig() {
    const overlayConfig = new OverlayConfig({
      scrollStrategy: this._getScrollStrategy(),
      positionStrategy: this._getPositionStrategy(),
      hasBackdrop: this._getBackdropConfig(),
      backdropClass: this._getBackdropClass()
    });
    return overlayConfig;
  }
  _getBackdropClass() {
    if (this._config.popconfirmMode === "modal") {
      return "mdb-backdrop";
    } else {
      return "";
    }
  }
  _getBackdropConfig() {
    if (this._config.popconfirmMode === "modal") {
      return true;
    } else {
      return false;
    }
  }
  _getScrollStrategy() {
    if (this._config.popconfirmMode === "modal") {
      return this._overlay.scrollStrategies.noop();
    } else {
      return this._overlay.scrollStrategies.reposition();
    }
  }
  _getPositionStrategy() {
    if (this._config.popconfirmMode === "modal") {
      return this._overlay.position().global().centerVertically().centerHorizontally();
    }
    const positionStrategy = this._overlayPositionBuilder.flexibleConnectedTo(this._element).withPositions(this._getPosition()).withPush(false);
    return positionStrategy;
  }
  _getPosition() {
    let position;
    const positionTopLeft = {
      originX: "end",
      originY: "top",
      overlayX: "end",
      overlayY: "bottom",
      offsetY: -this._config.offset
    };
    const positionTop = {
      originX: "center",
      originY: "top",
      overlayX: "center",
      overlayY: "bottom",
      offsetY: -this._config.offset
    };
    const positionTopRight = {
      originX: "start",
      originY: "top",
      overlayX: "start",
      overlayY: "bottom",
      offsetY: -this._config.offset
    };
    const positionRightTop = {
      originX: "end",
      originY: "bottom",
      overlayX: "start",
      overlayY: "bottom",
      offsetX: this._config.offset
    };
    const positionRight = {
      originX: "end",
      originY: "center",
      overlayX: "start",
      overlayY: "center",
      offsetX: this._config.offset
    };
    const positionRightBottom = {
      originX: "end",
      originY: "top",
      overlayX: "start",
      overlayY: "top",
      offsetX: this._config.offset
    };
    const positionBottomRight = {
      originX: "start",
      originY: "bottom",
      overlayX: "start",
      overlayY: "top",
      offsetY: this._config.offset
    };
    const positionBottom = {
      originX: "center",
      originY: "bottom",
      overlayX: "center",
      overlayY: "top",
      offsetY: this._config.offset
    };
    const positionBottomLeft = {
      originX: "end",
      originY: "bottom",
      overlayX: "end",
      overlayY: "top",
      offsetY: this._config.offset
    };
    const positionLeftBottom = {
      originX: "start",
      originY: "top",
      overlayX: "end",
      overlayY: "top",
      offsetX: -this._config.offset
    };
    const positionLeft = {
      originX: "start",
      originY: "center",
      overlayX: "end",
      overlayY: "center",
      offsetX: -this._config.offset
    };
    const positionLeftTop = {
      originX: "start",
      originY: "bottom",
      overlayX: "end",
      overlayY: "bottom",
      offsetX: -this._config.offset
    };
    switch (this._config.position) {
      case "top-left":
        position = [positionTopLeft, positionBottomLeft, positionTopRight, positionBottomRight];
        break;
      case "top":
        position = [positionTop, positionBottom];
        break;
      case "top-right":
        position = [positionTopRight, positionTopLeft, positionBottomRight, positionBottomLeft];
        break;
      case "right-top":
        position = [positionRightTop, positionLeftTop, positionRightBottom, positionLeftBottom];
        break;
      case "right":
        position = [positionRight, positionLeft];
        break;
      case "right-bottom":
        position = [positionRightBottom, positionLeftBottom, positionRightTop, positionLeftTop];
        break;
      case "bottom-right":
        position = [positionBottomRight, positionBottomLeft, positionTopRight, positionTopLeft];
        break;
      case "bottom":
        position = [positionBottom, positionTop];
        break;
      case "bottom-left":
        position = [positionBottomLeft, positionTopLeft, positionBottomRight, positionTopLeft];
        break;
      case "left-bottom":
        position = [positionLeftBottom, positionRightBottom, positionLeftTop, positionRightTop];
        break;
      case "left":
        position = [positionLeft, positionRight];
        break;
      case "left-top":
        position = [positionLeftTop, positionLeftBottom, positionRightTop, positionRightBottom];
        break;
      default:
        break;
    }
    return position;
  }
  _createContainer() {
    const portal = new ComponentPortal(MdbPopconfirmContainerComponent, null, this._injector, this._cfr);
    const containerRef = this._overlayRef.attach(portal);
    containerRef.instance._config = this._config;
    return containerRef.instance;
  }
  _createContent(componentOrTemplate, container) {
    const popconfirmRef = new MdbPopconfirmRef(this._overlayRef, container);
    if (componentOrTemplate instanceof TemplateRef) {
      container.attachTemplatePortal(new TemplatePortal(componentOrTemplate, null, {
        $implicit: this._config.data,
        popconfirmRef
      }));
    } else {
      const injector = this._createInjector(popconfirmRef, container);
      const contentRef = container.attachComponentPortal(new ComponentPortal(componentOrTemplate, this._config.viewContainerRef, injector));
      if (this._config.data) {
        Object.assign(contentRef.instance, __spreadValues({}, this._config.data));
      }
      popconfirmRef.component = contentRef.instance;
    }
    return popconfirmRef;
  }
  _createInjector(popconfirmRef, container) {
    const userInjector = this._config && this._config.viewContainerRef && this._config.viewContainerRef.injector;
    const providers = [{
      provide: MdbPopconfirmContainerComponent,
      useValue: container
    }, {
      provide: MdbPopconfirmRef,
      useValue: popconfirmRef
    }];
    return Injector.create({
      parent: userInjector || this._injector,
      providers
    });
  }
  _listenToOutsideClick(popconfirmRef) {
    if (this._overlayRef) {
      merge(this._overlayRef.outsidePointerEvents(), this._overlayRef.detachments(), this._overlayRef.keydownEvents().pipe(filter((event) => {
        return event.key === "Escape";
      }))).subscribe((event) => {
        if (!event) {
          return;
        } else {
          event.preventDefault();
        }
        this._focusTrap.destroy();
        popconfirmRef.close();
      });
    }
  }
  static ɵfac = function MdbPopconfirmService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbPopconfirmService)(ɵɵinject(Overlay), ɵɵinject(Injector), ɵɵinject(ComponentFactoryResolver$1), ɵɵinject(OverlayPositionBuilder), ɵɵinject(ConfigurableFocusTrapFactory));
  };
  static ɵprov = ɵɵdefineInjectable({
    token: _MdbPopconfirmService,
    factory: _MdbPopconfirmService.ɵfac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbPopconfirmService, [{
    type: Injectable
  }], () => [{
    type: Overlay
  }, {
    type: Injector
  }, {
    type: ComponentFactoryResolver$1
  }, {
    type: OverlayPositionBuilder
  }, {
    type: ConfigurableFocusTrapFactory
  }], null);
})();
var MdbPopconfirmModule = class _MdbPopconfirmModule {
  static ɵfac = function MdbPopconfirmModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbPopconfirmModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbPopconfirmModule,
    declarations: [MdbPopconfirmContainerComponent],
    imports: [OverlayModule, PortalModule],
    exports: [MdbPopconfirmContainerComponent]
  });
  static ɵinj = ɵɵdefineInjector({
    providers: [MdbPopconfirmService],
    imports: [OverlayModule, PortalModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbPopconfirmModule, [{
    type: NgModule,
    args: [{
      imports: [OverlayModule, PortalModule],
      exports: [MdbPopconfirmContainerComponent],
      declarations: [MdbPopconfirmContainerComponent],
      providers: [MdbPopconfirmService]
    }]
  }], null, null);
})();
export {
  MdbPopconfirmConfig,
  MdbPopconfirmContainerComponent,
  MdbPopconfirmModule,
  MdbPopconfirmRef,
  MdbPopconfirmService
};
//# sourceMappingURL=mdb-angular-ui-kit_popconfirm.js.map
