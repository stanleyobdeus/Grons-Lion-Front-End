import {
  Overlay,
  OverlayConfig,
  OverlayModule
} from "./chunk-FYO7SMRM.js";
import "./chunk-HKOFUEFD.js";
import {
  PortalModule,
  TemplatePortal
} from "./chunk-DXX4B5SQ.js";
import "./chunk-W4G5VJTJ.js";
import {
  coerceBooleanProperty
} from "./chunk-EDMOTP46.js";
import {
  CommonModule,
  NgIf,
  NgTemplateOutlet
} from "./chunk-4H25X24T.js";
import {
  Component,
  Input,
  NgModule,
  Renderer2,
  ViewChild,
  ViewContainerRef,
  setClassMetadata,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵclassMapInterpolate1,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵviewQuery
} from "./chunk-HXWH6KZ3.js";
import "./chunk-JJFP6CAS.js";
import "./chunk-WDMUDEB6.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-loading.mjs
var _c0 = ["template"];
var _c1 = ["*"];
function MdbLoadingComponent_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵprojection(0);
  }
}
function MdbLoadingComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainer(0, 3);
  }
  if (rf & 2) {
    ɵɵnextContext();
    const template_r1 = ɵɵreference(1);
    ɵɵproperty("ngTemplateOutlet", template_r1);
  }
}
function MdbLoadingComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "div");
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵclassMapInterpolate1("loading-backdrop ", ctx_r1.backdropClass, "");
  }
}
var MdbLoadingComponent = class _MdbLoadingComponent {
  _renderer;
  _overlay;
  _vcr;
  template;
  get show() {
    return this._show;
  }
  set show(value) {
    this._show = coerceBooleanProperty(value);
  }
  _show = false;
  get backdrop() {
    return this._backdrop;
  }
  set backdrop(value) {
    this._backdrop = coerceBooleanProperty(value);
  }
  _backdrop = true;
  backdropClass;
  container;
  get fullscreen() {
    return this._fullscreen;
  }
  set fullscreen(value) {
    this._fullscreen = coerceBooleanProperty(value);
  }
  _fullscreen = false;
  _overlayRef;
  constructor(_renderer, _overlay, _vcr) {
    this._renderer = _renderer;
    this._overlay = _overlay;
    this._vcr = _vcr;
  }
  ngOnInit() {
    if (this.container && !this.fullscreen) {
      this._renderer.addClass(this.container, "position-relative");
    }
  }
  ngAfterViewInit() {
    if (this.show && this.fullscreen) {
      this.showFullscreen();
    }
  }
  ngOnChanges(changes) {
    if (changes.show && changes.show.currentValue && !changes.show.isFirstChange() && this.fullscreen) {
      this.showFullscreen();
    } else if (changes.show && !changes.show.currentValue && !changes.show.isFirstChange() && this.fullscreen) {
      this.hideFullscreen();
    }
  }
  showFullscreen() {
    this._overlayRef = this._createOverlay();
    const templatePortal = new TemplatePortal(this.template, this._vcr);
    this._overlayRef.attach(templatePortal);
  }
  hideFullscreen() {
    this._overlayRef.detach();
  }
  _createOverlay() {
    const config = this._getOverlayConfig();
    return this._overlay.create(config);
  }
  _getOverlayConfig() {
    const config = new OverlayConfig({
      positionStrategy: this._overlay.position().global(),
      scrollStrategy: this._overlay.scrollStrategies.noop(),
      hasBackdrop: this.backdrop,
      backdropClass: this._getBackdropClass()
    });
    return config;
  }
  _getBackdropClass() {
    const classes = [];
    if (this.backdropClass) {
      this.backdropClass.split(" ").forEach((backdropClass) => {
        classes.push(backdropClass);
      });
    }
    return ["loading-backdrop-fullscreen", ...classes];
  }
  ngOnDestroy() {
    if (this._overlayRef) {
      this._overlayRef.detach();
      this._overlayRef.dispose();
    }
  }
  static ngAcceptInputType_backdrop;
  static ngAcceptInputType_fullscreen;
  static ngAcceptInputType_show;
  static ɵfac = function MdbLoadingComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbLoadingComponent)(ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(Overlay), ɵɵdirectiveInject(ViewContainerRef));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbLoadingComponent,
    selectors: [["mdb-loading"]],
    viewQuery: function MdbLoadingComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.template = _t.first);
      }
    },
    inputs: {
      show: "show",
      backdrop: "backdrop",
      backdropClass: "backdropClass",
      container: "container",
      fullscreen: "fullscreen"
    },
    features: [ɵɵNgOnChangesFeature],
    ngContentSelectors: _c1,
    decls: 4,
    vars: 2,
    consts: [["template", ""], [3, "ngTemplateOutlet", 4, "ngIf"], [3, "class", 4, "ngIf"], [3, "ngTemplateOutlet"]],
    template: function MdbLoadingComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵprojectionDef();
        ɵɵtemplate(0, MdbLoadingComponent_ng_template_0_Template, 1, 0, "ng-template", null, 0, ɵɵtemplateRefExtractor)(2, MdbLoadingComponent_ng_container_2_Template, 1, 1, "ng-container", 1)(3, MdbLoadingComponent_div_3_Template, 1, 3, "div", 2);
      }
      if (rf & 2) {
        ɵɵadvance(2);
        ɵɵproperty("ngIf", !ctx.fullscreen && ctx.show);
        ɵɵadvance();
        ɵɵproperty("ngIf", !ctx.fullscreen && ctx.show && ctx.backdrop);
      }
    },
    dependencies: [NgIf, NgTemplateOutlet],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbLoadingComponent, [{
    type: Component,
    args: [{
      selector: "mdb-loading",
      standalone: false,
      template: '<ng-template #template><ng-content></ng-content></ng-template>\n\n<ng-container *ngIf="!fullscreen && show" [ngTemplateOutlet]="template"></ng-container>\n<div *ngIf="!fullscreen && show && backdrop" class="loading-backdrop {{ backdropClass }}"></div>\n'
    }]
  }], () => [{
    type: Renderer2
  }, {
    type: Overlay
  }, {
    type: ViewContainerRef
  }], {
    template: [{
      type: ViewChild,
      args: ["template"]
    }],
    show: [{
      type: Input
    }],
    backdrop: [{
      type: Input
    }],
    backdropClass: [{
      type: Input
    }],
    container: [{
      type: Input
    }],
    fullscreen: [{
      type: Input
    }]
  });
})();
var MdbLoadingModule = class _MdbLoadingModule {
  static ɵfac = function MdbLoadingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbLoadingModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbLoadingModule,
    declarations: [MdbLoadingComponent],
    imports: [CommonModule, OverlayModule, PortalModule],
    exports: [MdbLoadingComponent]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [CommonModule, OverlayModule, PortalModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbLoadingModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, OverlayModule, PortalModule],
      declarations: [MdbLoadingComponent],
      exports: [MdbLoadingComponent]
    }]
  }], null, null);
})();
export {
  MdbLoadingComponent,
  MdbLoadingModule
};
//# sourceMappingURL=mdb-angular-ui-kit_loading.js.map
