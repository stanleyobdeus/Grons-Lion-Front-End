import {
  coerceBooleanProperty
} from "./chunk-EDMOTP46.js";
import {
  CommonModule,
  NgClass,
  NgStyle
} from "./chunk-4H25X24T.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChildren,
  EventEmitter,
  Input,
  NgModule,
  Output,
  setClassMetadata,
  ɵɵadvance,
  ɵɵcontentQuery,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-HXWH6KZ3.js";
import {
  Subject,
  merge,
  startWith,
  switchMap,
  takeUntil
} from "./chunk-JJFP6CAS.js";
import "./chunk-WDMUDEB6.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-rating.mjs
var _c0 = (a0) => ({
  color: a0
});
var _c1 = ["*"];
var MdbRatingIconComponent = class _MdbRatingIconComponent {
  _cdRef;
  set icon(value) {
    this._icon = value;
  }
  get icon() {
    return this._icon;
  }
  color = "primary";
  set active(value) {
    this._active = coerceBooleanProperty(value);
  }
  get active() {
    return this._active;
  }
  set after(value) {
    this._after = value;
  }
  get after() {
    return this._after;
  }
  set before(value) {
    this._before = value;
  }
  get before() {
    return this._before;
  }
  activeIcon = new EventEmitter();
  _active = false;
  _icon = "fa-star fa-sm";
  _originalIconClass;
  _after = "";
  _before = "";
  disabled = false;
  constructor(_cdRef) {
    this._cdRef = _cdRef;
  }
  onMouseenter() {
    if (this.disabled) {
      return;
    }
    this.setActive(true);
    this.activeIcon.emit(this);
  }
  setActive(isActive, iconClass) {
    this.active = isActive;
    if (iconClass) {
      this.setDynamicIcon(iconClass);
    } else {
      this.resetIcon();
    }
    this._cdRef.markForCheck();
  }
  setDynamicIcon(iconClass) {
    if (!this._originalIconClass) {
      this._originalIconClass = this.icon;
    }
    this.icon = iconClass.replace("far", "");
  }
  resetIcon() {
    this.icon = this._originalIconClass || this.icon;
  }
  static ngAcceptInputType_active;
  static ɵfac = function MdbRatingIconComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbRatingIconComponent)(ɵɵdirectiveInject(ChangeDetectorRef));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbRatingIconComponent,
    selectors: [["mdb-rating-icon"]],
    inputs: {
      icon: "icon",
      color: "color",
      active: "active",
      after: "after",
      before: "before"
    },
    outputs: {
      activeIcon: "activeIcon"
    },
    decls: 6,
    vars: 6,
    consts: [[1, "text-body"], [3, "mouseenter", "ngClass", "ngStyle"]],
    template: function MdbRatingIconComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵelementStart(0, "span")(1, "span", 0);
        ɵɵtext(2);
        ɵɵelementEnd();
        ɵɵelementStart(3, "i", 1);
        ɵɵlistener("mouseenter", function MdbRatingIconComponent_Template_i_mouseenter_3_listener() {
          return ctx.onMouseenter();
        });
        ɵɵelementEnd();
        ɵɵelementStart(4, "span", 0);
        ɵɵtext(5);
        ɵɵelementEnd()();
      }
      if (rf & 2) {
        ɵɵadvance(2);
        ɵɵtextInterpolate(ctx.before);
        ɵɵadvance();
        ɵɵproperty("ngClass", ctx.active ? "fas " + ctx.icon + " active" : "far " + ctx.icon)("ngStyle", ɵɵpureFunction1(4, _c0, ctx.color));
        ɵɵadvance(2);
        ɵɵtextInterpolate(ctx.after);
      }
    },
    dependencies: [NgClass, NgStyle],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbRatingIconComponent, [{
    type: Component,
    args: [{
      selector: "mdb-rating-icon",
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false,
      template: `<span>
  <span class="text-body">{{ before }}</span>
  <i
    [ngClass]="active ? 'fas ' + icon + ' active' : 'far ' + icon"
    [ngStyle]="{ color: color }"
    (mouseenter)="onMouseenter()"
  ></i>
  <span class="text-body">{{ after }}</span>
</span>
`
    }]
  }], () => [{
    type: ChangeDetectorRef
  }], {
    icon: [{
      type: Input
    }],
    color: [{
      type: Input
    }],
    active: [{
      type: Input
    }],
    after: [{
      type: Input
    }],
    before: [{
      type: Input
    }],
    activeIcon: [{
      type: Output
    }]
  });
})();
var MdbRatingComponent = class _MdbRatingComponent {
  icons;
  readonly = false;
  get value() {
    return this._value;
  }
  set value(newValue) {
    if (newValue !== this.value && typeof newValue === "number" && !isNaN(newValue)) {
      this._value = newValue < 0 ? 0 : newValue;
    }
    if (this.icons) {
      this.setActive(this.value);
    }
  }
  _value = 0;
  // eslint-disable-next-line @angular-eslint/no-output-on-prefix
  onSelect = new EventEmitter();
  // eslint-disable-next-line @angular-eslint/no-output-on-prefix
  onHover = new EventEmitter();
  _iconIndex;
  _icon;
  _selectedIcon;
  _destroy$ = new Subject();
  constructor() {
  }
  ngAfterContentInit() {
    this.setActive(this.value);
  }
  ngAfterViewInit() {
    if (this.readonly) {
      this.icons.forEach((icon) => {
        icon.disabled = true;
      });
      return;
    }
    this.icons.changes.pipe(startWith(this.icons), switchMap((icons) => {
      return merge(...icons.map((icon) => icon.activeIcon));
    }), takeUntil(this._destroy$)).subscribe((icon) => {
      const index = this.icons.toArray().findIndex((el) => {
        return el === icon;
      });
      this._iconIndex = index;
      this._icon = icon.icon;
      this.setActive(index + 1, this._icon);
      this.onHover.emit(this._iconIndex + 1);
    });
  }
  ngOnDestroy() {
    this._destroy$.next();
    this._destroy$.unsubscribe();
  }
  setActive(iconIndex, iconClass) {
    this.icons.forEach((icon, index) => {
      if (index >= iconIndex) {
        icon.setActive(false);
      } else {
        const properIcon = iconClass || (icon.icon ? icon.icon : "");
        icon.setActive(true, properIcon);
      }
    });
  }
  onClick() {
    if (this.readonly) {
      return;
    }
    this.value = this._iconIndex + 1;
    this._selectedIcon = this._icon;
    this.onSelect.emit(this.value);
  }
  onMouseleave() {
    if (this.readonly) {
      return;
    }
    if (this.value) {
      this.setActive(this.value, this._selectedIcon);
    } else {
      this.setActive(-1);
    }
  }
  static ɵfac = function MdbRatingComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbRatingComponent)();
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbRatingComponent,
    selectors: [["mdb-rating"]],
    contentQueries: function MdbRatingComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        ɵɵcontentQuery(dirIndex, MdbRatingIconComponent, 4);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.icons = _t);
      }
    },
    inputs: {
      readonly: "readonly",
      value: "value"
    },
    outputs: {
      onSelect: "onSelect",
      onHover: "onHover"
    },
    ngContentSelectors: _c1,
    decls: 2,
    vars: 0,
    consts: [[1, "rating", 3, "click", "mouseleave"]],
    template: function MdbRatingComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵprojectionDef();
        ɵɵelementStart(0, "div", 0);
        ɵɵlistener("click", function MdbRatingComponent_Template_div_click_0_listener() {
          return ctx.onClick();
        })("mouseleave", function MdbRatingComponent_Template_div_mouseleave_0_listener() {
          return ctx.onMouseleave();
        });
        ɵɵprojection(1);
        ɵɵelementEnd();
      }
    },
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbRatingComponent, [{
    type: Component,
    args: [{
      selector: "mdb-rating",
      standalone: false,
      template: '<div class="rating" (click)="onClick()" (mouseleave)="onMouseleave()">\n  <ng-content></ng-content>\n</div>\n'
    }]
  }], () => [], {
    icons: [{
      type: ContentChildren,
      args: [MdbRatingIconComponent]
    }],
    readonly: [{
      type: Input
    }],
    value: [{
      type: Input
    }],
    onSelect: [{
      type: Output
    }],
    onHover: [{
      type: Output
    }]
  });
})();
var MdbRatingModule = class _MdbRatingModule {
  static ɵfac = function MdbRatingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbRatingModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbRatingModule,
    declarations: [MdbRatingComponent, MdbRatingIconComponent],
    imports: [CommonModule],
    exports: [MdbRatingComponent, MdbRatingIconComponent]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [CommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbRatingModule, [{
    type: NgModule,
    args: [{
      declarations: [MdbRatingComponent, MdbRatingIconComponent],
      imports: [CommonModule],
      exports: [MdbRatingComponent, MdbRatingIconComponent]
    }]
  }], null, null);
})();
export {
  MdbRatingComponent,
  MdbRatingIconComponent,
  MdbRatingModule
};
//# sourceMappingURL=mdb-angular-ui-kit_rating.js.map
