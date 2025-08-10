import {
  CdkPortalOutlet,
  PortalModule,
  TemplatePortal
} from "./chunk-DXX4B5SQ.js";
import {
  UntypedFormControl
} from "./chunk-OBNVQAFP.js";
import {
  animate,
  state,
  style,
  transition,
  trigger
} from "./chunk-CEQFLUKD.js";
import {
  coerceBooleanProperty
} from "./chunk-EDMOTP46.js";
import {
  CommonModule,
  NgClass,
  NgForOf,
  NgIf,
  NgSwitch,
  NgSwitchCase,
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
  InjectionToken,
  Input,
  NgModule,
  Output,
  TemplateRef,
  ViewChild,
  ViewChildren,
  ViewContainerRef,
  setClassMetadata,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵcontentQuery,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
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
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate4,
  ɵɵviewQuery
} from "./chunk-HXWH6KZ3.js";
import {
  Subject,
  merge,
  takeUntil
} from "./chunk-JJFP6CAS.js";
import "./chunk-WDMUDEB6.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-stepper.mjs
var _c0 = ["*"];
function MdbStepComponent_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵprojection(0);
  }
}
var _c1 = ["container"];
var _c2 = ["stepTitle"];
var _c3 = ["stepContent"];
var _c4 = (a0, a1) => ({
  "stepper-mobile bottom-0 position-absolute": a0,
  "stepper-progress-bar": a1
});
var _c5 = (a0, a1, a2) => ({
  "stepper-active": a0,
  "stepper-completed": a1,
  "stepper-invalid": a2
});
function MdbStepperComponent_ng_container_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 8);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext(2);
    ɵɵadvance();
    ɵɵtextInterpolate4(" ", ctx_r0.stepperMobileStepTxt, " ", ctx_r0.activeStepIndex + 1, " ", ctx_r0.stepperMobileOfTxt, " ", ctx_r0.allStepsNumber, " ");
  }
}
function MdbStepperComponent_ng_container_1_li_3_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtext(1);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const i_r3 = ɵɵnextContext().index;
    ɵɵadvance();
    ɵɵtextInterpolate(i_r3 + 1);
  }
}
function MdbStepperComponent_ng_container_1_li_3_ng_template_4_ng_template_0_Template(rf, ctx) {
}
function MdbStepperComponent_ng_container_1_li_3_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtemplate(0, MdbStepperComponent_ng_container_1_li_3_ng_template_4_ng_template_0_Template, 0, 0, "ng-template", 15);
  }
  if (rf & 2) {
    const step_r4 = ɵɵnextContext().$implicit;
    ɵɵproperty("cdkPortalOutlet", step_r4.icon);
  }
}
function MdbStepperComponent_ng_container_1_li_3_span_5_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "span", 16);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const step_r4 = ɵɵnextContext().$implicit;
    ɵɵattribute("data-mdb-content", step_r4.optional ? step_r4.optionalText : null);
    ɵɵadvance();
    ɵɵtextInterpolate(step_r4.name);
  }
}
function MdbStepperComponent_ng_container_1_li_3_span_6_ng_template_1_ng_template_0_Template(rf, ctx) {
}
function MdbStepperComponent_ng_container_1_li_3_span_6_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtemplate(0, MdbStepperComponent_ng_container_1_li_3_span_6_ng_template_1_ng_template_0_Template, 0, 0, "ng-template", 15);
  }
  if (rf & 2) {
    const step_r4 = ɵɵnextContext(2).$implicit;
    ɵɵproperty("cdkPortalOutlet", step_r4.header);
  }
}
function MdbStepperComponent_ng_container_1_li_3_span_6_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "span", 16);
    ɵɵtemplate(1, MdbStepperComponent_ng_container_1_li_3_span_6_ng_template_1_Template, 1, 1, "ng-template", 13);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const step_r4 = ɵɵnextContext().$implicit;
    ɵɵadvance();
    ɵɵproperty("ngIf", step_r4.header);
  }
}
function MdbStepperComponent_ng_container_1_li_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "li", 9)(1, "div", 10);
    ɵɵlistener("click", function MdbStepperComponent_ng_container_1_li_3_Template_div_click_1_listener() {
      const i_r3 = ɵɵrestoreView(_r2).index;
      const ctx_r0 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r0.handleHeaderClick(i_r3));
    });
    ɵɵelementStart(2, "span", 11);
    ɵɵtemplate(3, MdbStepperComponent_ng_container_1_li_3_ng_container_3_Template, 2, 1, "ng-container", 12)(4, MdbStepperComponent_ng_container_1_li_3_ng_template_4_Template, 1, 1, "ng-template", 13);
    ɵɵelementEnd();
    ɵɵtemplate(5, MdbStepperComponent_ng_container_1_li_3_span_5_Template, 2, 2, "span", 14)(6, MdbStepperComponent_ng_container_1_li_3_span_6_Template, 2, 1, "span", 14);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const step_r4 = ctx.$implicit;
    ɵɵproperty("ngClass", ɵɵpureFunction3(5, _c5, step_r4.isActive, step_r4.isCompleted, step_r4.isInvalid));
    ɵɵadvance(3);
    ɵɵproperty("ngIf", !step_r4.icon);
    ɵɵadvance();
    ɵɵproperty("ngIf", step_r4.icon);
    ɵɵadvance();
    ɵɵproperty("ngIf", !step_r4.header);
    ɵɵadvance();
    ɵɵproperty("ngIf", step_r4.header);
  }
}
function MdbStepperComponent_ng_container_1_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵelementStart(1, "div", 17);
    ɵɵelementContainer(2, 18);
    ɵɵelementEnd();
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const step_r5 = ctx.$implicit;
    const i_r6 = ctx.index;
    const ctx_r0 = ɵɵnextContext(2);
    ɵɵadvance();
    ɵɵproperty("@horizontalAnimation", ctx_r0.getAnimationState(i_r6));
    ɵɵattribute("aria-expanded", ctx_r0.activeStepIndex === i_r6);
    ɵɵadvance();
    ɵɵproperty("ngTemplateOutlet", step_r5.content);
  }
}
function MdbStepperComponent_ng_container_1_div_6_div_5_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 26);
    ɵɵelement(1, "div", 27);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext(3);
    ɵɵadvance();
    ɵɵstyleProp("width", ctx_r0.getProgressBarWidth(), "%");
  }
}
function MdbStepperComponent_ng_container_1_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "div", 19)(1, "div", 20)(2, "button", 21);
    ɵɵlistener("click", function MdbStepperComponent_ng_container_1_div_6_Template_button_click_2_listener() {
      ɵɵrestoreView(_r7);
      const ctx_r0 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r0.previous());
    });
    ɵɵelement(3, "i", 22);
    ɵɵtext(4);
    ɵɵelementEnd()();
    ɵɵtemplate(5, MdbStepperComponent_ng_container_1_div_6_div_5_Template, 2, 2, "div", 23);
    ɵɵelementStart(6, "div", 24)(7, "button", 21);
    ɵɵlistener("click", function MdbStepperComponent_ng_container_1_div_6_Template_button_click_7_listener() {
      ɵɵrestoreView(_r7);
      const ctx_r0 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r0.next());
    });
    ɵɵtext(8);
    ɵɵelement(9, "i", 25);
    ɵɵelementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext(2);
    ɵɵadvance(4);
    ɵɵtextInterpolate1("", ctx_r0.stepperMobileBackBtn, " ");
    ɵɵadvance();
    ɵɵproperty("ngIf", ctx_r0.steps.length > ctx_r0.mobileBarBreakpoint);
    ɵɵadvance(3);
    ɵɵtextInterpolate1(" ", ctx_r0.stepperMobileNextBtn, "");
  }
}
function MdbStepperComponent_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtemplate(1, MdbStepperComponent_ng_container_1_div_1_Template, 2, 4, "div", 2);
    ɵɵelementStart(2, "ul", 3);
    ɵɵtemplate(3, MdbStepperComponent_ng_container_1_li_3_Template, 7, 9, "li", 4);
    ɵɵelementEnd();
    ɵɵelementStart(4, "div", 5);
    ɵɵtemplate(5, MdbStepperComponent_ng_container_1_ng_container_5_Template, 3, 3, "ng-container", 6);
    ɵɵelementEnd();
    ɵɵtemplate(6, MdbStepperComponent_ng_container_1_div_6_Template, 10, 3, "div", 7);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("ngIf", ctx_r0.mobile);
    ɵɵadvance();
    ɵɵproperty("ngClass", ɵɵpureFunction2(5, _c4, ctx_r0.mobile, ctx_r0.mobile && ctx_r0.steps.length > ctx_r0.mobileBarBreakpoint));
    ɵɵadvance();
    ɵɵproperty("ngForOf", ctx_r0.steps);
    ɵɵadvance(2);
    ɵɵproperty("ngForOf", ctx_r0.steps);
    ɵɵadvance();
    ɵɵproperty("ngIf", ctx_r0.mobile);
  }
}
function MdbStepperComponent_ng_container_2_li_2_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtext(1);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const i_r9 = ɵɵnextContext().index;
    ɵɵadvance();
    ɵɵtextInterpolate(i_r9 + 1);
  }
}
function MdbStepperComponent_ng_container_2_li_2_ng_template_4_ng_template_0_Template(rf, ctx) {
}
function MdbStepperComponent_ng_container_2_li_2_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtemplate(0, MdbStepperComponent_ng_container_2_li_2_ng_template_4_ng_template_0_Template, 0, 0, "ng-template", 15);
  }
  if (rf & 2) {
    const step_r10 = ɵɵnextContext().$implicit;
    ɵɵproperty("cdkPortalOutlet", step_r10.icon);
  }
}
function MdbStepperComponent_ng_container_2_li_2_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtext(1);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const step_r10 = ɵɵnextContext().$implicit;
    ɵɵadvance();
    ɵɵtextInterpolate(step_r10.name);
  }
}
function MdbStepperComponent_ng_container_2_li_2_ng_template_7_ng_template_0_Template(rf, ctx) {
}
function MdbStepperComponent_ng_container_2_li_2_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtemplate(0, MdbStepperComponent_ng_container_2_li_2_ng_template_7_ng_template_0_Template, 0, 0, "ng-template", 15);
  }
  if (rf & 2) {
    const step_r10 = ɵɵnextContext().$implicit;
    ɵɵproperty("cdkPortalOutlet", step_r10.header);
  }
}
function MdbStepperComponent_ng_container_2_li_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "li", 9)(1, "div", 10);
    ɵɵlistener("click", function MdbStepperComponent_ng_container_2_li_2_Template_div_click_1_listener() {
      const i_r9 = ɵɵrestoreView(_r8).index;
      const ctx_r0 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r0.handleHeaderClick(i_r9));
    });
    ɵɵelementStart(2, "span", 11);
    ɵɵtemplate(3, MdbStepperComponent_ng_container_2_li_2_ng_container_3_Template, 2, 1, "ng-container", 12)(4, MdbStepperComponent_ng_container_2_li_2_ng_template_4_Template, 1, 1, "ng-template", 13);
    ɵɵelementEnd();
    ɵɵelementStart(5, "span", 16);
    ɵɵtemplate(6, MdbStepperComponent_ng_container_2_li_2_ng_container_6_Template, 2, 1, "ng-container", 12)(7, MdbStepperComponent_ng_container_2_li_2_ng_template_7_Template, 1, 1, "ng-template", 13);
    ɵɵelementEnd()();
    ɵɵelementStart(8, "div", 29)(9, "div", 17);
    ɵɵelementContainer(10, 18);
    ɵɵelementEnd()()();
  }
  if (rf & 2) {
    const step_r10 = ctx.$implicit;
    const i_r9 = ctx.index;
    const ctx_r0 = ɵɵnextContext(2);
    ɵɵproperty("ngClass", ɵɵpureFunction3(8, _c5, step_r10.isActive, step_r10.isCompleted, step_r10.isInvalid));
    ɵɵadvance(3);
    ɵɵproperty("ngIf", !step_r10.icon);
    ɵɵadvance();
    ɵɵproperty("ngIf", step_r10.icon);
    ɵɵadvance();
    ɵɵattribute("data-mdb-content", step_r10.optional ? step_r10.optionalText : null);
    ɵɵadvance();
    ɵɵproperty("ngIf", !step_r10.header);
    ɵɵadvance();
    ɵɵproperty("ngIf", step_r10.header);
    ɵɵadvance();
    ɵɵproperty("@verticalAnimation", ctx_r0.getAnimationState(i_r9));
    ɵɵadvance(2);
    ɵɵproperty("ngTemplateOutlet", step_r10.content);
  }
}
function MdbStepperComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵelementStart(1, "ul", 28);
    ɵɵtemplate(2, MdbStepperComponent_ng_container_2_li_2_Template, 11, 12, "li", 4);
    ɵɵelementEnd();
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵadvance(2);
    ɵɵproperty("ngForOf", ctx_r0.steps);
  }
}
var MDB_STEP_ICON = new InjectionToken("MdbStepIconDirective");
var MdbStepIconDirective = class _MdbStepIconDirective {
  template;
  constructor(template) {
    this.template = template;
  }
  static ɵfac = function MdbStepIconDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbStepIconDirective)(ɵɵdirectiveInject(TemplateRef));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _MdbStepIconDirective,
    selectors: [["", "mdbStepIcon", ""]],
    features: [ɵɵProvidersFeature([{
      provide: MDB_STEP_ICON,
      useExisting: _MdbStepIconDirective
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbStepIconDirective, [{
    type: Directive,
    args: [{
      // tslint:disable-next-line: directive-selector
      selector: "[mdbStepIcon]",
      providers: [{
        provide: MDB_STEP_ICON,
        useExisting: MdbStepIconDirective
      }],
      standalone: false
    }]
  }], () => [{
    type: TemplateRef
  }], null);
})();
var MDB_STEP_HEADER = new InjectionToken("MdbStepHeaderDirective");
var MdbStepHeaderDirective = class _MdbStepHeaderDirective {
  template;
  constructor(template) {
    this.template = template;
  }
  static ɵfac = function MdbStepHeaderDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbStepHeaderDirective)(ɵɵdirectiveInject(TemplateRef));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _MdbStepHeaderDirective,
    selectors: [["", "mdbStepHeader", ""]],
    features: [ɵɵProvidersFeature([{
      provide: MDB_STEP_HEADER,
      useExisting: _MdbStepHeaderDirective
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbStepHeaderDirective, [{
    type: Directive,
    args: [{
      // tslint:disable-next-line: directive-selector
      selector: "[mdbStepHeader]",
      providers: [{
        provide: MDB_STEP_HEADER,
        useExisting: MdbStepHeaderDirective
      }],
      standalone: false
    }]
  }], () => [{
    type: TemplateRef
  }], null);
})();
var MdbStepComponent = class _MdbStepComponent {
  el;
  _vcr;
  _icon;
  _header;
  content;
  get editable() {
    return this._editable;
  }
  set editable(value) {
    this._editable = coerceBooleanProperty(value);
  }
  _editable = true;
  name;
  label;
  get optional() {
    return this._optional;
  }
  set optional(value) {
    this._optional = coerceBooleanProperty(value);
  }
  _optional = false;
  optionalText = "Optional";
  stepForm;
  _onChanges = new Subject();
  constructor(el, _vcr) {
    this.el = el;
    this._vcr = _vcr;
  }
  get isCompleted() {
    return this._isCompleted;
  }
  set isCompleted(value) {
    this._isCompleted = value;
  }
  _isCompleted;
  get isInvalid() {
    return this._isInvalid;
  }
  set isInvalid(value) {
    this._isInvalid = value;
    this._onChanges.next();
  }
  _isInvalid;
  get isActive() {
    return this._isActive;
  }
  set isActive(value) {
    this._isActive = value;
  }
  _isActive = false;
  get icon() {
    return this._iconPortal;
  }
  get header() {
    return this._headerPortal;
  }
  _iconPortal = null;
  _headerPortal = null;
  _removeClasses() {
    this.isActive = false;
    this.isCompleted = false;
    this.isInvalid = false;
  }
  reset() {
    if (this.stepForm) {
      this.stepForm.reset();
    }
    this._removeClasses();
  }
  ngAfterContentInit() {
    if (this._icon) {
      this._createIconPortal();
    }
    if (this._header) {
      this._createHeaderPortal();
    }
  }
  ngOnChanges(changes) {
    if (changes.name && !changes.name.isFirstChange()) {
      this._onChanges.next();
    }
    if (changes.label && !changes.label.isFirstChange()) {
      this._onChanges.next();
    }
    if (changes.editable && !changes.editable.isFirstChange()) {
      this._onChanges.next();
    }
    if (changes.optional && !changes.optional.isFirstChange()) {
      this._onChanges.next();
    }
    if (changes.stepForm && !changes.stepForm.isFirstChange()) {
      this._onChanges.next();
    }
  }
  _createIconPortal() {
    this._iconPortal = new TemplatePortal(this._icon, this._vcr);
  }
  _createHeaderPortal() {
    this._headerPortal = new TemplatePortal(this._header, this._vcr);
  }
  static ngAcceptInputType_editable;
  static ngAcceptInputType_optional;
  static ɵfac = function MdbStepComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbStepComponent)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(ViewContainerRef));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbStepComponent,
    selectors: [["mdb-step"]],
    contentQueries: function MdbStepComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        ɵɵcontentQuery(dirIndex, MDB_STEP_ICON, 7, TemplateRef);
        ɵɵcontentQuery(dirIndex, MDB_STEP_HEADER, 7, TemplateRef);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._icon = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._header = _t.first);
      }
    },
    viewQuery: function MdbStepComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(TemplateRef, 7);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.content = _t.first);
      }
    },
    inputs: {
      editable: "editable",
      name: "name",
      label: "label",
      optional: "optional",
      optionalText: "optionalText",
      stepForm: "stepForm"
    },
    exportAs: ["mdbStep"],
    features: [ɵɵNgOnChangesFeature],
    ngContentSelectors: _c0,
    decls: 1,
    vars: 0,
    template: function MdbStepComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵprojectionDef();
        ɵɵtemplate(0, MdbStepComponent_ng_template_0_Template, 1, 0, "ng-template");
      }
    },
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbStepComponent, [{
    type: Component,
    args: [{
      // tslint:disable-next-line: component-selector
      selector: "mdb-step",
      exportAs: "mdbStep",
      template: "<ng-template><ng-content></ng-content></ng-template>",
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: ViewContainerRef
  }], {
    _icon: [{
      type: ContentChild,
      args: [MDB_STEP_ICON, {
        read: TemplateRef,
        static: true
      }]
    }],
    _header: [{
      type: ContentChild,
      args: [MDB_STEP_HEADER, {
        read: TemplateRef,
        static: true
      }]
    }],
    content: [{
      type: ViewChild,
      args: [TemplateRef, {
        static: true
      }]
    }],
    editable: [{
      type: Input
    }],
    name: [{
      type: Input
    }],
    label: [{
      type: Input
    }],
    optional: [{
      type: Input
    }],
    optionalText: [{
      type: Input
    }],
    stepForm: [{
      type: Input
    }]
  });
})();
var horizontalAnimation = trigger("horizontalAnimation", [state("previous", style({
  transform: "translateX(-100%)",
  visibility: "hidden"
})), state("next", style({
  transform: "translateX(100%)",
  visibility: "hidden"
})), state("current", style({
  transform: "none",
  visibility: "visible"
})), transition("* => *", animate("600ms ease"))]);
var verticalAnimation = trigger("verticalAnimation", [state("previous", style({
  height: "0px",
  visibility: "hidden"
})), state("next", style({
  height: "0px",
  visibility: "hidden"
})), state("current", style({
  height: "*",
  visibility: "visible"
})), transition("* => *", animate("300ms ease"))]);
var MdbStepperComponent = class _MdbStepperComponent {
  _cdRef;
  steps;
  stepTitles;
  stepContents;
  container;
  orientation = "horizontal";
  get linear() {
    return this._linear;
  }
  set linear(value) {
    this._linear = coerceBooleanProperty(value);
  }
  _linear = false;
  get stepperHeadClick() {
    return this._stepperHeadClick;
  }
  set stepperHeadClick(value) {
    this._stepperHeadClick = coerceBooleanProperty(value);
  }
  _stepperHeadClick = true;
  get mobile() {
    return this._mobile;
  }
  set mobile(value) {
    this._mobile = coerceBooleanProperty(value);
  }
  _mobile = false;
  mobileBarBreakpoint = 4;
  get stepperMobileStepTxt() {
    return this._stepperMobileStepTxt;
  }
  set stepperMobileStepTxt(value) {
    this._stepperMobileStepTxt = value;
  }
  _stepperMobileStepTxt = "Step";
  get stepperMobileBackBtn() {
    return this._stepperMobileBackBtn;
  }
  set stepperMobileBackBtn(value) {
    this._stepperMobileBackBtn = value;
  }
  _stepperMobileBackBtn = "Back";
  get stepperMobileNextBtn() {
    return this._stepperMobileNextBtn;
  }
  set stepperMobileNextBtn(value) {
    this._stepperMobileNextBtn = value;
  }
  _stepperMobileNextBtn = "Next";
  get stepperMobileOfTxt() {
    return this._stepperMobileOfTxt;
  }
  set stepperMobileOfTxt(value) {
    this._stepperMobileOfTxt = value;
  }
  _stepperMobileOfTxt = "of";
  get markAsCompleted() {
    return this._markAsCompleted;
  }
  set markAsCompleted(value) {
    this._markAsCompleted = coerceBooleanProperty(value);
  }
  _markAsCompleted = true;
  stepChange = new EventEmitter();
  stepValid = new EventEmitter();
  stepInvalid = new EventEmitter();
  display = true;
  width = true;
  position = true;
  constructor(_cdRef) {
    this._cdRef = _cdRef;
  }
  _destroy = new Subject();
  _activeStepIndex;
  _activeStep;
  get allStepsNumber() {
    return this.steps.length;
  }
  getProgressBarWidth() {
    return (this.activeStepIndex + 1) / this.steps.length * 100;
  }
  get activeStepIndex() {
    return this._activeStepIndex;
  }
  set activeStepIndex(value) {
    this._activeStepIndex = value;
  }
  _isStepValid(step) {
    if (!step.stepForm) {
      return true;
    }
    if (step.stepForm && step.stepForm.valid) {
      return true;
    }
    return false;
  }
  getAnimationState(index) {
    const nextElPosition = index - this.activeStepIndex;
    if (nextElPosition < 0) {
      return "previous";
    } else if (nextElPosition > 0) {
      return "next";
    }
    return "current";
  }
  _getStepByIndex(index) {
    return this.steps.toArray()[index];
  }
  next() {
    if (this.activeStepIndex < this.steps.length - 1) {
      this.setNewActiveStep(this.activeStepIndex + 1);
      this._cdRef.markForCheck();
    }
  }
  previous() {
    if (this.activeStepIndex > 0) {
      this.setNewActiveStep(this.activeStepIndex - 1);
      this._cdRef.markForCheck();
    }
  }
  submit() {
    if (this.linear) {
      this._markCurrentAsDone();
      this._cdRef.markForCheck();
    }
  }
  handleHeaderClick(index) {
    if (!this.stepperHeadClick) {
      return;
    }
    this.setNewActiveStep(index);
  }
  setNewActiveStep(index) {
    setTimeout(() => {
      const currentStep = this._activeStep;
      const currentStepIndex = this._activeStepIndex;
      const newStep = this._getStepByIndex(index);
      const newStepIndex = this.steps.toArray().findIndex((step) => step === newStep);
      if (this.linear && !this._isNewStepLinear(index)) {
        return;
      }
      if (newStepIndex < this._activeStepIndex && !newStep.editable) {
        return;
      }
      if (this.linear && index > this.activeStepIndex) {
        if (this._isStepValid(this._activeStep) || currentStep.optional) {
          this.stepValid.emit();
          this._markCurrentAsDone();
          this._removeCurrentActiveStep();
          this._setActiveStep(index);
          this.stepChange.emit({
            activeStep: newStep,
            activeStepIndex: newStepIndex,
            previousStep: currentStep,
            previousStepIndex: currentStepIndex
          });
        } else {
          this.stepInvalid.emit();
          this._markCurrentAsWrong();
          this._markStepControlsAsDirty(this._activeStep);
        }
      } else {
        if (index < this.activeStepIndex && !this._isStepValid(this._activeStep)) {
          this._removeStepValidationClasses(this._activeStep);
        }
        if (!this.linear) {
          this._markCurrentAsDone();
        }
        this._removeCurrentActiveStep();
        this._setActiveStep(index);
        this.stepChange.emit({
          activeStep: newStep,
          activeStepIndex: newStepIndex,
          previousStep: currentStep,
          previousStepIndex: currentStepIndex
        });
      }
    }, 0);
  }
  _markCurrentAsDone() {
    this._activeStep.isCompleted = true;
    this._activeStep.isInvalid = false;
  }
  _markCurrentAsWrong() {
    this._activeStep.isInvalid = true;
    this._activeStep.isCompleted = false;
  }
  _markStepControlsAsDirty(step) {
    const controls = step.stepForm.controls;
    if (step.stepForm.controls) {
      const keys = Object.keys(controls);
      for (let i = 0; i < keys.length; i++) {
        const control = controls[keys[i]];
        if (control instanceof UntypedFormControl) {
          control.markAsTouched();
        }
      }
    }
  }
  _removeStepValidationClasses(step) {
    step.isCompleted = false;
    step.isInvalid = false;
  }
  _isNewStepLinear(newStepIndex) {
    let result;
    if (this.activeStepIndex - newStepIndex === 1 || this.activeStepIndex - newStepIndex === -1) {
      result = true;
    }
    if (this.activeStepIndex < newStepIndex) {
      this.steps.forEach((el, i) => {
        if (i > this.activeStepIndex && i < newStepIndex) {
          result = this._isStepValid(el) || this._getStepByIndex(i).optional;
        }
      });
    }
    if (this.activeStepIndex > newStepIndex) {
      this.steps.forEach((el, i) => {
        if (i < this.activeStepIndex && i > newStepIndex) {
          result = this._isStepValid(el) || this._getStepByIndex(i).optional;
        }
      });
    }
    return result;
  }
  _setActiveStep(index) {
    this.steps.toArray()[index].isActive = true;
    this.activeStepIndex = index;
    this._activeStep = this._getStepByIndex(this.activeStepIndex);
    this._cdRef.markForCheck();
  }
  _removeCurrentActiveStep() {
    const currentActiveStep = this.steps.find((activeStep) => activeStep.isActive);
    if (currentActiveStep) {
      currentActiveStep.isActive = false;
    }
  }
  resetAll() {
    this.steps.forEach((step) => {
      step.reset();
      this._setActiveStep(0);
      this._cdRef.markForCheck();
    });
  }
  ngAfterContentInit() {
    this._setActiveStep(0);
    this.steps.changes.pipe(takeUntil(this._destroy)).subscribe(() => this._cdRef.markForCheck());
    merge(...this.steps.map((step) => step._onChanges)).pipe(takeUntil(this._destroy)).subscribe((_) => this._cdRef.markForCheck());
  }
  ngOnDestroy() {
    this._destroy.next();
    this._destroy.complete();
  }
  static ngAcceptInputType_linear;
  static ngAcceptInputType_mobile;
  static ngAcceptInputType_markAsCompleted;
  static ɵfac = function MdbStepperComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbStepperComponent)(ɵɵdirectiveInject(ChangeDetectorRef));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbStepperComponent,
    selectors: [["mdb-stepper"]],
    contentQueries: function MdbStepperComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        ɵɵcontentQuery(dirIndex, MdbStepComponent, 4);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.steps = _t);
      }
    },
    viewQuery: function MdbStepperComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(_c1, 7);
        ɵɵviewQuery(_c2, 5);
        ɵɵviewQuery(_c3, 5);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.container = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.stepTitles = _t);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.stepContents = _t);
      }
    },
    hostVars: 6,
    hostBindings: function MdbStepperComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        ɵɵclassProp("d-block", ctx.display)("w-100", ctx.width)("position-relative", ctx.position);
      }
    },
    inputs: {
      orientation: "orientation",
      linear: "linear",
      stepperHeadClick: "stepperHeadClick",
      mobile: "mobile",
      mobileBarBreakpoint: "mobileBarBreakpoint",
      stepperMobileStepTxt: "stepperMobileStepTxt",
      stepperMobileBackBtn: "stepperMobileBackBtn",
      stepperMobileNextBtn: "stepperMobileNextBtn",
      stepperMobileOfTxt: "stepperMobileOfTxt",
      markAsCompleted: "markAsCompleted"
    },
    outputs: {
      stepChange: "stepChange",
      stepValid: "stepValid",
      stepInvalid: "stepInvalid"
    },
    exportAs: ["mdbStepper"],
    decls: 3,
    vars: 3,
    consts: [[3, "ngSwitch"], [4, "ngSwitchCase"], ["class", "stepper-mobile-head", 4, "ngIf"], [1, "stepper", "stepper-horizontal", 3, "ngClass"], ["class", "stepper-step", 3, "ngClass", 4, "ngFor", "ngForOf"], [1, "stepper-horizontal-content-container"], [4, "ngFor", "ngForOf"], ["class", "stepper-mobile-footer", 4, "ngIf"], [1, "stepper-mobile-head"], [1, "stepper-step", 3, "ngClass"], [1, "stepper-head", 3, "click"], [1, "stepper-head-icon"], [4, "ngIf"], [3, "ngIf"], ["class", "stepper-head-text", 4, "ngIf"], [3, "cdkPortalOutlet"], [1, "stepper-head-text"], [1, "stepper-content"], [3, "ngTemplateOutlet"], [1, "stepper-mobile-footer"], [1, "stepper-back-btn"], ["type", "button", 1, "btn", "btn-link", 3, "click"], [1, "fas", "fa-chevron-left"], ["class", "stepper-mobile-progress gray-500", 4, "ngIf"], [1, "stepper-next-btn"], [1, "fas", "fa-chevron-right"], [1, "stepper-mobile-progress", "gray-500"], [1, "stepper-mobile-progress-bar"], [1, "stepper", "stepper-vertical"], [1, "stepper-vertical-content-container"]],
    template: function MdbStepperComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵelementContainerStart(0, 0);
        ɵɵtemplate(1, MdbStepperComponent_ng_container_1_Template, 7, 8, "ng-container", 1)(2, MdbStepperComponent_ng_container_2_Template, 3, 1, "ng-container", 1);
        ɵɵelementContainerEnd();
      }
      if (rf & 2) {
        ɵɵproperty("ngSwitch", ctx.orientation);
        ɵɵadvance();
        ɵɵproperty("ngSwitchCase", "horizontal");
        ɵɵadvance();
        ɵɵproperty("ngSwitchCase", "vertical");
      }
    },
    dependencies: [NgClass, NgForOf, NgIf, NgTemplateOutlet, NgSwitch, NgSwitchCase, CdkPortalOutlet],
    encapsulation: 2,
    data: {
      animation: [horizontalAnimation, verticalAnimation]
    },
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbStepperComponent, [{
    type: Component,
    args: [{
      selector: "mdb-stepper",
      exportAs: "mdbStepper",
      animations: [horizontalAnimation, verticalAnimation],
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false,
      template: `<ng-container [ngSwitch]="orientation">
  <ng-container *ngSwitchCase="'horizontal'">
    <div *ngIf="mobile" class="stepper-mobile-head">
      {{ stepperMobileStepTxt }} {{ activeStepIndex + 1 }} {{ stepperMobileOfTxt }}
      {{ allStepsNumber }}
    </div>
    <ul
      class="stepper stepper-horizontal"
      [ngClass]="{
        'stepper-mobile bottom-0 position-absolute': mobile,
        'stepper-progress-bar': mobile && steps.length > mobileBarBreakpoint
      }"
    >
      <li
        [ngClass]="{
          'stepper-active': step.isActive,
          'stepper-completed': step.isCompleted,
          'stepper-invalid': step.isInvalid
        }"
        class="stepper-step"
        *ngFor="let step of steps; let i = index"
      >
        <div class="stepper-head" (click)="handleHeaderClick(i)">
          <span class="stepper-head-icon">
            <ng-container *ngIf="!step.icon">{{ i + 1 }}</ng-container>
            <ng-template [ngIf]="step.icon">
              <ng-template [cdkPortalOutlet]="step.icon"></ng-template>
            </ng-template>
          </span>
          <span
            *ngIf="!step.header"
            class="stepper-head-text"
            [attr.data-mdb-content]="step.optional ? step.optionalText : null"
            >{{ step.name }}</span
          >
          <span *ngIf="step.header" class="stepper-head-text">
            <ng-template [ngIf]="step.header">
              <ng-template [cdkPortalOutlet]="step.header"></ng-template>
            </ng-template>
          </span>
        </div>
      </li>
    </ul>
    <div class="stepper-horizontal-content-container">
      <ng-container *ngFor="let step of steps; let i = index">
        <div
          class="stepper-content"
          [attr.aria-expanded]="activeStepIndex === i"
          [@horizontalAnimation]="getAnimationState(i)"
        >
          <ng-container [ngTemplateOutlet]="step.content"></ng-container>
        </div>
      </ng-container>
    </div>
    <div *ngIf="mobile" class="stepper-mobile-footer">
      <div class="stepper-back-btn">
        <button (click)="previous()" type="button" class="btn btn-link">
          <i class="fas fa-chevron-left"></i>{{ stepperMobileBackBtn }}
        </button>
      </div>
      <div *ngIf="steps.length > mobileBarBreakpoint" class="stepper-mobile-progress gray-500">
        <div class="stepper-mobile-progress-bar" [style.width.%]="getProgressBarWidth()"></div>
      </div>
      <div class="stepper-next-btn">
        <button (click)="next()" type="button" class="btn btn-link">
          {{ stepperMobileNextBtn }}<i class="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  </ng-container>

  <ng-container *ngSwitchCase="'vertical'">
    <ul class="stepper stepper-vertical">
      <li
        [ngClass]="{
          'stepper-active': step.isActive,
          'stepper-completed': step.isCompleted,
          'stepper-invalid': step.isInvalid
        }"
        class="stepper-step"
        *ngFor="let step of steps; let i = index"
      >
        <div class="stepper-head" (click)="handleHeaderClick(i)">
          <span class="stepper-head-icon">
            <ng-container *ngIf="!step.icon">{{ i + 1 }}</ng-container>
            <ng-template [ngIf]="step.icon">
              <ng-template [cdkPortalOutlet]="step.icon"></ng-template>
            </ng-template>
          </span>
          <span
            class="stepper-head-text"
            [attr.data-mdb-content]="step.optional ? step.optionalText : null"
          >
            <ng-container *ngIf="!step.header">{{ step.name }}</ng-container>
            <ng-template [ngIf]="step.header">
              <ng-template [cdkPortalOutlet]="step.header"></ng-template>
            </ng-template>
          </span>
        </div>
        <div class="stepper-vertical-content-container" [@verticalAnimation]="getAnimationState(i)">
          <div class="stepper-content">
            <ng-container [ngTemplateOutlet]="step.content"></ng-container>
          </div>
        </div>
      </li>
    </ul>
  </ng-container>
</ng-container>
`
    }]
  }], () => [{
    type: ChangeDetectorRef
  }], {
    steps: [{
      type: ContentChildren,
      args: [MdbStepComponent]
    }],
    stepTitles: [{
      type: ViewChildren,
      args: ["stepTitle"]
    }],
    stepContents: [{
      type: ViewChildren,
      args: ["stepContent"]
    }],
    container: [{
      type: ViewChild,
      args: ["container", {
        static: true
      }]
    }],
    orientation: [{
      type: Input
    }],
    linear: [{
      type: Input
    }],
    stepperHeadClick: [{
      type: Input
    }],
    mobile: [{
      type: Input
    }],
    mobileBarBreakpoint: [{
      type: Input
    }],
    stepperMobileStepTxt: [{
      type: Input
    }],
    stepperMobileBackBtn: [{
      type: Input
    }],
    stepperMobileNextBtn: [{
      type: Input
    }],
    stepperMobileOfTxt: [{
      type: Input
    }],
    markAsCompleted: [{
      type: Input
    }],
    stepChange: [{
      type: Output
    }],
    stepValid: [{
      type: Output
    }],
    stepInvalid: [{
      type: Output
    }],
    display: [{
      type: HostBinding,
      args: ["class.d-block"]
    }],
    width: [{
      type: HostBinding,
      args: ["class.w-100"]
    }],
    position: [{
      type: HostBinding,
      args: ["class.position-relative"]
    }]
  });
})();
var MdbStepperModule = class _MdbStepperModule {
  static ɵfac = function MdbStepperModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbStepperModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbStepperModule,
    declarations: [MdbStepperComponent, MdbStepComponent, MdbStepIconDirective, MdbStepHeaderDirective],
    imports: [CommonModule, PortalModule],
    exports: [MdbStepperComponent, MdbStepComponent, MdbStepIconDirective, MdbStepHeaderDirective]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [CommonModule, PortalModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbStepperModule, [{
    type: NgModule,
    args: [{
      declarations: [MdbStepperComponent, MdbStepComponent, MdbStepIconDirective, MdbStepHeaderDirective],
      exports: [MdbStepperComponent, MdbStepComponent, MdbStepIconDirective, MdbStepHeaderDirective],
      imports: [CommonModule, PortalModule]
    }]
  }], null, null);
})();
export {
  MdbStepComponent,
  MdbStepHeaderDirective,
  MdbStepIconDirective,
  MdbStepperComponent,
  MdbStepperModule
};
//# sourceMappingURL=mdb-angular-ui-kit_stepper.js.map
