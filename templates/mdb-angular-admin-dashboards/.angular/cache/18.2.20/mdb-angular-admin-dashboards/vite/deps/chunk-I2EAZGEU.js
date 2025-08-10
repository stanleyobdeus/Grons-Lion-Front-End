import {
  coerceBooleanProperty
} from "./chunk-EDMOTP46.js";
import {
  CommonModule,
  NgClass,
  NgIf
} from "./chunk-4H25X24T.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  HostBinding,
  HostListener,
  Inject,
  InjectionToken,
  Input,
  NgModule,
  Optional,
  Output,
  setClassMetadata,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-HXWH6KZ3.js";
import {
  Subject
} from "./chunk-JJFP6CAS.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-option.mjs
var _c0 = ["*", [["", 8, "option-icon-container"]]];
var _c1 = ["*", ".option-icon-container"];
function MdbOptionComponent_input_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "input", 2);
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵproperty("checked", ctx_r0.selected)("disabled", ctx_r0.disabled);
  }
}
var _c2 = [[["mdb-option"]]];
var _c3 = ["mdb-option"];
var MDB_OPTION_PARENT = new InjectionToken("MDB_OPTION_PARENT");
var MDB_OPTION_GROUP = new InjectionToken("MDB_OPTION_GROUP");
var MdbOptionComponent = class _MdbOptionComponent {
  _el;
  _cdRef;
  _parent;
  group;
  value;
  hidden = false;
  get label() {
    return this._label || this._el.nativeElement.textContent;
  }
  set label(newValue) {
    this._label = newValue;
  }
  _label;
  get isHidden() {
    return this.hidden;
  }
  get disabled() {
    return this._disabled || this.group && this.group.disabled;
  }
  set disabled(value) {
    this._disabled = coerceBooleanProperty(value);
  }
  _disabled = false;
  selectionChange = new EventEmitter();
  _optionHeight;
  _selected = false;
  _active = false;
  _previousLabelValue = "";
  _multiple = false;
  clicked = false;
  _labelChange = new Subject();
  clickSource = new Subject();
  click$ = this.clickSource.asObservable();
  constructor(_el, _cdRef, _parent, group) {
    this._el = _el;
    this._cdRef = _cdRef;
    this._parent = _parent;
    this.group = group;
    this.clicked = false;
  }
  option = true;
  get active() {
    return this._active;
  }
  get selected() {
    return this._selected;
  }
  get optionHeight() {
    return this._optionHeight;
  }
  get role() {
    return "option";
  }
  get isDisabled() {
    return this.disabled ? true : false;
  }
  get isSelected() {
    return this.selected;
  }
  onClick() {
    this.clickSource.next(this);
  }
  getLabel() {
    return this._el.nativeElement.textContent;
  }
  get offsetHeight() {
    return this._el.nativeElement.offsetHeight;
  }
  ngOnInit() {
    if (this._parent && this._parent.optionHeight) {
      this._optionHeight = this._parent.optionHeight;
    }
    if (this._parent && this._parent.multiple) {
      this._multiple = true;
    }
  }
  ngAfterViewChecked() {
    if (this._selected) {
      const label = this.getLabel();
      if (label !== this._previousLabelValue) {
        this._previousLabelValue = label;
        this._labelChange.next();
      }
    }
  }
  ngOnDestroy() {
    this._labelChange.complete();
  }
  select() {
    if (!this._selected) {
      this._selected = this._multiple ? !this._selected : true;
      this.selectionChange.emit(this);
      this._cdRef.markForCheck();
    }
  }
  deselect() {
    if (this._selected) {
      this._selected = false;
      this.selectionChange.emit(this);
      this._cdRef.markForCheck();
    }
  }
  setActiveStyles() {
    if (!this._active) {
      this._active = true;
      this._cdRef.markForCheck();
    }
  }
  setInactiveStyles() {
    if (this._active) {
      this._active = false;
      this._cdRef.markForCheck();
    }
  }
  static ngAcceptInputType_disabled;
  static ɵfac = function MdbOptionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbOptionComponent)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(MDB_OPTION_PARENT, 8), ɵɵdirectiveInject(MDB_OPTION_GROUP, 8));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbOptionComponent,
    selectors: [["mdb-option"]],
    hostVars: 15,
    hostBindings: function MdbOptionComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("click", function MdbOptionComponent_click_HostBindingHandler() {
          return ctx.onClick();
        });
      }
      if (rf & 2) {
        ɵɵattribute("role", ctx.role)("aria-disabled", ctx.isDisabled)("aria-selected", ctx.isSelected);
        ɵɵstyleProp("height", ctx.optionHeight, "px");
        ɵɵclassProp("hidden", ctx.isHidden)("disabled", ctx.disabled)("option", ctx.option)("active", ctx.active)("selected", ctx.selected);
      }
    },
    inputs: {
      value: "value",
      label: "label",
      disabled: "disabled"
    },
    outputs: {
      selectionChange: "selectionChange"
    },
    ngContentSelectors: _c1,
    decls: 4,
    vars: 1,
    consts: [["ngClass", "{'active', active}", 1, "option-text"], ["class", "form-check-input", "type", "checkbox", 3, "checked", "disabled", 4, "ngIf"], ["type", "checkbox", 1, "form-check-input", 3, "checked", "disabled"]],
    template: function MdbOptionComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵprojectionDef(_c0);
        ɵɵelementStart(0, "span", 0);
        ɵɵtemplate(1, MdbOptionComponent_input_1_Template, 1, 2, "input", 1);
        ɵɵprojection(2);
        ɵɵelementEnd();
        ɵɵprojection(3, 1);
      }
      if (rf & 2) {
        ɵɵadvance();
        ɵɵproperty("ngIf", ctx._multiple);
      }
    },
    dependencies: [NgClass, NgIf],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbOptionComponent, [{
    type: Component,
    args: [{
      selector: "mdb-option",
      standalone: false,
      template: `<span class="option-text" ngClass="{'active', active}">
  <input *ngIf="_multiple" class="form-check-input" type="checkbox" [checked]="selected" [disabled]="disabled" />
  <ng-content></ng-content>
</span>
<ng-content select=".option-icon-container"></ng-content>
`
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: ChangeDetectorRef
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [MDB_OPTION_PARENT]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [MDB_OPTION_GROUP]
    }]
  }], {
    value: [{
      type: Input
    }],
    label: [{
      type: Input
    }],
    isHidden: [{
      type: HostBinding,
      args: ["class.hidden"]
    }],
    disabled: [{
      type: HostBinding,
      args: ["class.disabled"]
    }, {
      type: Input
    }],
    selectionChange: [{
      type: Output
    }],
    option: [{
      type: HostBinding,
      args: ["class.option"]
    }],
    active: [{
      type: HostBinding,
      args: ["class.active"]
    }],
    selected: [{
      type: HostBinding,
      args: ["class.selected"]
    }],
    optionHeight: [{
      type: HostBinding,
      args: ["style.height.px"]
    }],
    role: [{
      type: HostBinding,
      args: ["attr.role"]
    }],
    isDisabled: [{
      type: HostBinding,
      args: ["attr.aria-disabled"]
    }],
    isSelected: [{
      type: HostBinding,
      args: ["attr.aria-selected"]
    }],
    onClick: [{
      type: HostListener,
      args: ["click"]
    }]
  });
})();
var MdbOptionGroupComponent = class _MdbOptionGroupComponent {
  _parent;
  optionGroup = true;
  _optionHeight = 48;
  hidden = false;
  get isHidden() {
    return this.hidden;
  }
  label;
  get disabled() {
    return this._disabled;
  }
  set disabled(value) {
    this._disabled = value;
  }
  _disabled = false;
  constructor(_parent) {
    this._parent = _parent;
  }
  ngOnInit() {
    if (this._parent && this._parent.visibleOptions && this._parent.optionHeight) {
      this._optionHeight = this._parent.optionHeight;
    }
  }
  static ɵfac = function MdbOptionGroupComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbOptionGroupComponent)(ɵɵdirectiveInject(MDB_OPTION_PARENT, 8));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbOptionGroupComponent,
    selectors: [["mdb-option-group"]],
    hostVars: 4,
    hostBindings: function MdbOptionGroupComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        ɵɵclassProp("option-group", ctx.optionGroup)("d-none", ctx.isHidden);
      }
    },
    inputs: {
      label: "label",
      disabled: "disabled"
    },
    features: [ɵɵProvidersFeature([{
      provide: MDB_OPTION_GROUP,
      useExisting: _MdbOptionGroupComponent
    }])],
    ngContentSelectors: _c3,
    decls: 3,
    vars: 5,
    consts: [[1, "option-group-label"]],
    template: function MdbOptionGroupComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵprojectionDef(_c2);
        ɵɵelementStart(0, "label", 0);
        ɵɵtext(1);
        ɵɵelementEnd();
        ɵɵprojection(2);
      }
      if (rf & 2) {
        ɵɵstyleProp("height", ctx._optionHeight, "px")("line-height", ctx._optionHeight, "px");
        ɵɵadvance();
        ɵɵtextInterpolate(ctx.label);
      }
    },
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbOptionGroupComponent, [{
    type: Component,
    args: [{
      selector: "mdb-option-group",
      changeDetection: ChangeDetectionStrategy.OnPush,
      providers: [{
        provide: MDB_OPTION_GROUP,
        useExisting: MdbOptionGroupComponent
      }],
      standalone: false,
      template: '<label\n  class="option-group-label"\n  [style.height.px]="_optionHeight"\n  [style.line-height.px]="_optionHeight"\n  >{{ label }}</label\n>\n<ng-content select="mdb-option"></ng-content>\n'
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [MDB_OPTION_PARENT]
    }]
  }], {
    optionGroup: [{
      type: HostBinding,
      args: ["class.option-group"]
    }],
    isHidden: [{
      type: HostBinding,
      args: ["class.d-none"]
    }],
    label: [{
      type: Input
    }],
    disabled: [{
      type: Input
    }]
  });
})();
var MdbOptionModule = class _MdbOptionModule {
  static ɵfac = function MdbOptionModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbOptionModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbOptionModule,
    declarations: [MdbOptionComponent, MdbOptionGroupComponent],
    imports: [CommonModule],
    exports: [MdbOptionComponent, MdbOptionGroupComponent]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [CommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbOptionModule, [{
    type: NgModule,
    args: [{
      declarations: [MdbOptionComponent, MdbOptionGroupComponent],
      imports: [CommonModule],
      exports: [MdbOptionComponent, MdbOptionGroupComponent]
    }]
  }], null, null);
})();

export {
  MDB_OPTION_PARENT,
  MDB_OPTION_GROUP,
  MdbOptionComponent,
  MdbOptionGroupComponent,
  MdbOptionModule
};
//# sourceMappingURL=chunk-I2EAZGEU.js.map
