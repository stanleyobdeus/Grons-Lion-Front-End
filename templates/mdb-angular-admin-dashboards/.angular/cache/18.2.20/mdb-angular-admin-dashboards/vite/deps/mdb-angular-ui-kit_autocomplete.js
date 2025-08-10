import {
  MDB_OPTION_PARENT,
  MdbOptionComponent,
  MdbOptionModule
} from "./chunk-I2EAZGEU.js";
import {
  ActiveDescendantKeyManager
} from "./chunk-TGUK2NUR.js";
import "./chunk-CRN3UL4W.js";
import {
  Overlay,
  OverlayModule,
  ViewportRuler
} from "./chunk-FYO7SMRM.js";
import {
  DOWN_ARROW,
  END,
  ENTER,
  ESCAPE,
  HOME,
  TAB,
  UP_ARROW
} from "./chunk-HKOFUEFD.js";
import {
  TemplatePortal
} from "./chunk-DXX4B5SQ.js";
import "./chunk-SAQALQYL.js";
import "./chunk-W4G5VJTJ.js";
import {
  FormsModule,
  NG_VALUE_ACCESSOR
} from "./chunk-OBNVQAFP.js";
import {
  animate,
  animateChild,
  query,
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
  DOCUMENT,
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
  Output,
  ViewChild,
  ViewContainerRef,
  ViewEncapsulation$1,
  forwardRef,
  setClassMetadata,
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
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵviewQuery
} from "./chunk-HXWH6KZ3.js";
import {
  Subject,
  filter,
  fromEvent,
  merge,
  startWith,
  switchMap,
  takeUntil,
  tap
} from "./chunk-JJFP6CAS.js";
import "./chunk-WDMUDEB6.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-autocomplete.mjs
var _c0 = ["dropdown"];
var _c1 = ["dropdownTemplate"];
var _c2 = ["*", [["", 8, "autocomplete-no-results"]], [["", 8, "autocomplete-custom-content"]]];
var _c3 = ["*", ".autocomplete-no-results", ".autocomplete-custom-content"];
var _c4 = (a0) => ({
  "max-height.px": a0
});
function MdbAutocompleteComponent_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 2)(1, "div", 3)(2, "div", 4, 1);
    ɵɵprojection(4);
    ɵɵelementEnd();
    ɵɵprojection(5, 1);
    ɵɵprojection(6, 2);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵproperty("@dropdownContainerAnimation", void 0);
    ɵɵadvance();
    ɵɵproperty("@dropdownAnimation", void 0);
    ɵɵadvance();
    ɵɵproperty("ngStyle", ɵɵpureFunction1(3, _c4, ctx_r0.listHeight));
  }
}
var dropdownContainerAnimation = trigger("dropdownContainerAnimation", [transition("* => void", [query("@*", [animateChild()], {
  optional: true
})])]);
var dropdownAnimation = trigger("dropdownAnimation", [state("void", style({
  transform: "scaleY(0.8)",
  opacity: 0
})), state("visible", style({
  opacity: 1,
  transform: "scaleY(1)"
})), transition("void => *", animate("200ms")), transition("* => void", animate("200ms"))]);
var MdbAutocompleteComponent = class _MdbAutocompleteComponent {
  _cdRef;
  options;
  dropdown;
  dropdownTemplate;
  get autoSelect() {
    return this._autoSelect;
  }
  set autoSelect(value) {
    this._autoSelect = coerceBooleanProperty(value);
  }
  _autoSelect;
  get disabled() {
    return this._disabled;
  }
  set disabled(value) {
    this._disabled = coerceBooleanProperty(value);
  }
  _disabled;
  get optionHeight() {
    return this._optionHeight;
  }
  set optionHeight(value) {
    if (value !== 0) {
      this._optionHeight = value;
    }
  }
  _optionHeight = 38;
  get listHeight() {
    return this._listHeight;
  }
  set listHeight(value) {
    if (value !== 0) {
      this._listHeight = value;
    }
  }
  // Equal to 5 * optionHeight (which is 38px by default)
  _listHeight = 190;
  displayValue;
  selected = new EventEmitter();
  opened = new EventEmitter();
  closed = new EventEmitter();
  _destroy$ = new Subject();
  _keyManager;
  _isOpen = false;
  showNoResultText = false;
  constructor(_cdRef) {
    this._cdRef = _cdRef;
  }
  _getOptionsArray() {
    return this.options.toArray();
  }
  get isOpen() {
    return this._isOpen;
  }
  _getScrollTop() {
    return this.dropdown ? this.dropdown.nativeElement.scrollTop : 0;
  }
  _setScrollTop(scrollPosition) {
    if (this.dropdown) {
      this.dropdown.nativeElement.scrollTop = scrollPosition;
    }
  }
  _markForCheck() {
    this._cdRef.markForCheck();
  }
  ngAfterContentInit() {
    this._keyManager = new ActiveDescendantKeyManager(this.options);
  }
  ngOnDestroy() {
    this._destroy$.next();
    this._destroy$.complete();
  }
  static ngAcceptInputType_disabled;
  static ɵfac = function MdbAutocompleteComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbAutocompleteComponent)(ɵɵdirectiveInject(ChangeDetectorRef));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbAutocompleteComponent,
    selectors: [["mdb-autocomplete"]],
    contentQueries: function MdbAutocompleteComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        ɵɵcontentQuery(dirIndex, MdbOptionComponent, 5);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.options = _t);
      }
    },
    viewQuery: function MdbAutocompleteComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(_c0, 5);
        ɵɵviewQuery(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.dropdown = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.dropdownTemplate = _t.first);
      }
    },
    inputs: {
      autoSelect: "autoSelect",
      disabled: "disabled",
      optionHeight: "optionHeight",
      listHeight: "listHeight",
      displayValue: "displayValue"
    },
    outputs: {
      selected: "selected",
      opened: "opened",
      closed: "closed"
    },
    exportAs: ["mdbAutocomplete"],
    features: [ɵɵProvidersFeature([{
      provide: MDB_OPTION_PARENT,
      useExisting: _MdbAutocompleteComponent
    }])],
    ngContentSelectors: _c3,
    decls: 2,
    vars: 0,
    consts: [["dropdownTemplate", ""], ["dropdown", ""], [1, "autocomplete-dropdown-container", "w-100"], ["role", "listbox", 1, "autocomplete-dropdown"], [1, "autocomplete-items-list", 3, "ngStyle"]],
    template: function MdbAutocompleteComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵprojectionDef(_c2);
        ɵɵtemplate(0, MdbAutocompleteComponent_ng_template_0_Template, 7, 5, "ng-template", null, 0, ɵɵtemplateRefExtractor);
      }
    },
    dependencies: [NgStyle],
    encapsulation: 2,
    data: {
      animation: [dropdownAnimation, dropdownContainerAnimation]
    },
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbAutocompleteComponent, [{
    type: Component,
    args: [{
      selector: "mdb-autocomplete",
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation$1.None,
      exportAs: "mdbAutocomplete",
      animations: [dropdownAnimation, dropdownContainerAnimation],
      providers: [{
        provide: MDB_OPTION_PARENT,
        useExisting: MdbAutocompleteComponent
      }],
      standalone: false,
      template: `<ng-template #dropdownTemplate>
  <div [@dropdownContainerAnimation] class="autocomplete-dropdown-container w-100">
    <div [@dropdownAnimation] role="listbox" class="autocomplete-dropdown">
      <div
        #dropdown
        class="autocomplete-items-list"
        [ngStyle]="{
          'max-height.px': listHeight
        }"
      >
        <ng-content></ng-content>
      </div>
      <ng-content select=".autocomplete-no-results"></ng-content>
      <ng-content select=".autocomplete-custom-content"></ng-content>
    </div>
  </div>
</ng-template>
`
    }]
  }], () => [{
    type: ChangeDetectorRef
  }], {
    options: [{
      type: ContentChildren,
      args: [MdbOptionComponent, {
        descendants: true
      }]
    }],
    dropdown: [{
      type: ViewChild,
      args: ["dropdown", {
        static: false
      }]
    }],
    dropdownTemplate: [{
      type: ViewChild,
      args: ["dropdownTemplate", {
        static: true
      }]
    }],
    autoSelect: [{
      type: Input
    }],
    disabled: [{
      type: Input
    }],
    optionHeight: [{
      type: Input
    }],
    listHeight: [{
      type: Input
    }],
    displayValue: [{
      type: Input
    }],
    selected: [{
      type: Output
    }],
    opened: [{
      type: Output
    }],
    closed: [{
      type: Output
    }]
  });
})();
var MDB_AUTOCOMPLETE_VALUE_ACCESOR = {
  provide: NG_VALUE_ACCESSOR,
  // tslint:disable-next-line: no-use-before-declare
  useExisting: forwardRef(() => MdbAutocompleteDirective),
  multi: true
};
var MdbAutocompleteDirective = class _MdbAutocompleteDirective {
  _overlay;
  _vcr;
  _elementRef;
  _viewportRuler;
  document;
  mdbAutocomplete;
  _overlayRef;
  _portal;
  _canOpenOnFocus = true;
  _isDropdownOpen = false;
  _destroy$ = new Subject();
  get input() {
    return this._elementRef.nativeElement;
  }
  // get labelActive(): boolean {
  //   return this._isDropdownOpen || this.hasValue;
  // }
  get hasValue() {
    return this._elementRef.nativeElement.value;
  }
  onKeydown(event) {
    this._handleKeyDown(event);
    const isTabKey = event.keyCode === TAB;
    if (isTabKey) {
      if (this.mdbAutocomplete.autoSelect && this.activeOption && this._isDropdownOpen) {
        this._setValue(this.activeOption);
        this.activeOption.select();
        this._resetHighlight();
        this._clearPreviousSelection();
      }
      this.close();
    }
  }
  _handleInput(event) {
    if (!this._isDropdownOpen) {
      this.open();
    }
    this._onChange(event.target.value);
    this._resetHighlight();
  }
  _handleFocusIn() {
    if (!this._canOpenOnFocus) {
      this._canOpenOnFocus = true;
    } else {
      this.open();
    }
  }
  _handleBlur() {
    this._canOpenOnFocus = this.document.activeElement !== this.input;
    this._onTouched();
  }
  autocomplete = true;
  get isOpen() {
    return this._isDropdownOpen;
  }
  get labelActive() {
    return this._isDropdownOpen || this.hasValue;
  }
  get isExpanded() {
    return this._isDropdownOpen;
  }
  constructor(_overlay, _vcr, _elementRef, _viewportRuler, document2) {
    this._overlay = _overlay;
    this._vcr = _vcr;
    this._elementRef = _elementRef;
    this._viewportRuler = _viewportRuler;
    this.document = document2;
  }
  _handleKeyDown(event) {
    const key = event.keyCode;
    const manager = this.mdbAutocomplete._keyManager;
    if (this.activeOption && this._isDropdownOpen && key === ENTER) {
      this._setValue(this.activeOption);
      this.activeOption.select();
      this._clearPreviousSelection();
      this.close();
      event.preventDefault();
    }
    if (this.mdbAutocomplete) {
      const previousActiveItem = manager.activeItem;
      if (this._isDropdownOpen || key === TAB) {
        manager.onKeydown(event);
      }
      if (!this._isDropdownOpen && key === DOWN_ARROW && event.altKey) {
        this.open();
      }
      if (key === HOME && !event.shiftKey) {
        if (this.activeOption && this._isDropdownOpen) {
          manager.setFirstItemActive();
          event.preventDefault();
        } else {
          this.input.setSelectionRange(0, 0);
        }
      } else if (key === END && !event.shiftKey) {
        if (this.activeOption && this._isDropdownOpen) {
          manager.setLastItemActive();
          event.preventDefault();
        } else {
          const end = this.input.value.length;
          this.input.setSelectionRange(end, end);
        }
      }
      if (manager.activeItem !== previousActiveItem) {
        this._moveHighlightedIntoView();
      }
    }
  }
  _moveHighlightedIntoView() {
    const index = this.mdbAutocomplete._keyManager.activeItemIndex;
    if (index === 0) {
      this.mdbAutocomplete._setScrollTop(0);
    } else if (index && index > -1) {
      let newScrollPosition;
      const option = this.mdbAutocomplete._getOptionsArray()[index];
      const optionHeight = option.offsetHeight;
      const listHeight = this.mdbAutocomplete.listHeight;
      const itemTop = index * optionHeight;
      const itemBottom = itemTop + optionHeight;
      const viewTop = this.mdbAutocomplete._getScrollTop();
      const viewBottom = viewTop + listHeight;
      if (itemBottom > viewBottom) {
        newScrollPosition = itemBottom - listHeight;
        this.mdbAutocomplete._setScrollTop(newScrollPosition);
      } else if (itemTop < viewTop) {
        newScrollPosition = itemTop;
        this.mdbAutocomplete._setScrollTop(newScrollPosition);
      }
    }
  }
  _setValue(option) {
    this._clearPreviousSelection();
    const value = this.mdbAutocomplete && this.mdbAutocomplete.displayValue ? this.mdbAutocomplete.displayValue(option.value) : option.value;
    this._setInputValue(value);
    this._onChange(option.value);
    this.mdbAutocomplete.selected.emit({
      component: this.mdbAutocomplete,
      option
    });
  }
  _clearPreviousSelection() {
    this.mdbAutocomplete.options.forEach((option) => {
      if (option.selected) {
        option.deselect();
      }
    });
  }
  _setInputValue(value) {
    this.input.value = value;
  }
  get activeOption() {
    if (this.mdbAutocomplete && this.mdbAutocomplete._keyManager) {
      return this.mdbAutocomplete._keyManager.activeItem;
    }
    return null;
  }
  _resetHighlight() {
    if (this.activeOption) {
      this.mdbAutocomplete._keyManager.setActiveItem(null);
    }
  }
  open() {
    let overlayRef = this._overlayRef;
    if (this.input?.disabled) {
      return;
    }
    if (!overlayRef) {
      this._portal = new TemplatePortal(this.mdbAutocomplete.dropdownTemplate, this._vcr);
      overlayRef = this._overlay.create({
        width: this.input.offsetWidth,
        scrollStrategy: this._overlay.scrollStrategies.reposition(),
        positionStrategy: this._getOverlayPosition()
      });
      this._overlayRef = overlayRef;
      overlayRef.keydownEvents().subscribe((event) => {
        const key = event.keyCode;
        if (key === ESCAPE || key === UP_ARROW && event.altKey) {
          event.preventDefault();
          event.stopPropagation();
          this.close();
        }
      });
      this._listenToOptionChange();
    }
    if (overlayRef && !overlayRef.hasAttached()) {
      overlayRef.attach(this._portal);
      this._listenToOutSideCick(overlayRef, this.input).subscribe(() => this.close());
    }
    if (this._viewportRuler) {
      this._viewportRuler.change().pipe(takeUntil(this._destroy$)).subscribe(() => {
        if (this._isDropdownOpen && overlayRef) {
          overlayRef.updateSize({
            width: this.input.offsetWidth
          });
        }
      });
    }
    this.mdbAutocomplete._markForCheck();
    this._isDropdownOpen = true;
    this.mdbAutocomplete.opened.emit();
  }
  _listenToOptionChange() {
    this.mdbAutocomplete.options.changes.pipe(startWith(this.mdbAutocomplete.options), tap(() => {
      if (this._overlayRef && this._overlayRef.hasAttached()) {
        this._overlayRef.updatePosition();
      }
    }), switchMap((options) => {
      return merge(...options.map((option) => option.click$));
    }), takeUntil(this._destroy$)).subscribe((clickedOption) => this._handleOptionClick(clickedOption));
  }
  _handleOptionClick(option) {
    this._setValue(option);
    option.select();
    this._clearPreviousSelection();
    this._canOpenOnFocus = false;
    this.input.focus();
    this.close();
  }
  close() {
    if (!this._isDropdownOpen) {
      return;
    }
    this._resetHighlight();
    if (this._overlayRef && this._overlayRef.hasAttached()) {
      this._overlayRef.detach();
      this._isDropdownOpen = false;
      this.mdbAutocomplete.closed.emit();
    }
  }
  _listenToOutSideCick(overlayRef, origin) {
    return fromEvent(document, "click").pipe(filter((event) => {
      const target = event.target;
      const notOrigin = target !== origin;
      const notOverlay = !!overlayRef && overlayRef.overlayElement.contains(target) === false;
      return notOrigin && notOverlay;
    }), takeUntil(overlayRef.detachments()));
  }
  _getOverlayPosition() {
    const positionStrategy = this._overlay.position().flexibleConnectedTo(this.input).withPositions(this._getPositions()).withPush(false);
    return positionStrategy;
  }
  _getPositions() {
    const bottomOffset = 1;
    const topOffset = -6;
    return [{
      originX: "start",
      originY: "bottom",
      offsetY: bottomOffset,
      overlayX: "start",
      overlayY: "top"
    }, {
      originX: "start",
      originY: "top",
      offsetY: topOffset,
      overlayX: "start",
      overlayY: "bottom"
    }];
  }
  ngOnDestroy() {
    this._destroy$.next();
    this._destroy$.complete();
    this._destroyDropdown();
  }
  _destroyDropdown() {
    if (this._overlayRef) {
      this.close();
      this._overlayRef.dispose();
      this._overlayRef = null;
    }
  }
  /** Control value accessor methods */
  setDisabledState(isDisabled) {
    this.input.disabled = isDisabled;
  }
  _onChange = () => {
  };
  _onTouched = () => {
  };
  writeValue(value) {
    Promise.resolve().then(() => {
      const displayValue = this.mdbAutocomplete && this.mdbAutocomplete.displayValue ? this.mdbAutocomplete.displayValue(value) : value;
      const newValue = displayValue != null ? displayValue : "";
      this.input.value = newValue;
    });
  }
  registerOnChange(fn) {
    this._onChange = fn;
  }
  registerOnTouched(fn) {
    this._onTouched = fn;
  }
  static ɵfac = function MdbAutocompleteDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbAutocompleteDirective)(ɵɵdirectiveInject(Overlay), ɵɵdirectiveInject(ViewContainerRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(ViewportRuler), ɵɵdirectiveInject(DOCUMENT));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _MdbAutocompleteDirective,
    selectors: [["input", "mdbAutocomplete", ""], ["textarea", "mdbAutocomplete", ""]],
    hostVars: 7,
    hostBindings: function MdbAutocompleteDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("keydown", function MdbAutocompleteDirective_keydown_HostBindingHandler($event) {
          return ctx.onKeydown($event);
        })("input", function MdbAutocompleteDirective_input_HostBindingHandler($event) {
          return ctx._handleInput($event);
        })("focusin", function MdbAutocompleteDirective_focusin_HostBindingHandler() {
          return ctx._handleFocusIn();
        })("blur", function MdbAutocompleteDirective_blur_HostBindingHandler() {
          return ctx._handleBlur();
        });
      }
      if (rf & 2) {
        ɵɵattribute("aria-expanded", ctx.isExpanded);
        ɵɵclassProp("autocomplete-input", ctx.autocomplete)("focused", ctx.isOpen)("autocomplete-active", ctx.labelActive);
      }
    },
    inputs: {
      mdbAutocomplete: "mdbAutocomplete"
    },
    exportAs: ["mdbAutocompleteInput"],
    features: [ɵɵProvidersFeature([MDB_AUTOCOMPLETE_VALUE_ACCESOR])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbAutocompleteDirective, [{
    type: Directive,
    args: [{
      selector: "input[mdbAutocomplete], textarea[mdbAutocomplete]",
      exportAs: "mdbAutocompleteInput",
      providers: [MDB_AUTOCOMPLETE_VALUE_ACCESOR],
      standalone: false
    }]
  }], () => [{
    type: Overlay
  }, {
    type: ViewContainerRef
  }, {
    type: ElementRef
  }, {
    type: ViewportRuler
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }], {
    mdbAutocomplete: [{
      type: Input
    }],
    onKeydown: [{
      type: HostListener,
      args: ["keydown", ["$event"]]
    }],
    _handleInput: [{
      type: HostListener,
      args: ["input", ["$event"]]
    }],
    _handleFocusIn: [{
      type: HostListener,
      args: ["focusin"]
    }],
    _handleBlur: [{
      type: HostListener,
      args: ["blur"]
    }],
    autocomplete: [{
      type: HostBinding,
      args: ["class.autocomplete-input"]
    }],
    isOpen: [{
      type: HostBinding,
      args: ["class.focused"]
    }],
    labelActive: [{
      type: HostBinding,
      args: ["class.autocomplete-active"]
    }],
    isExpanded: [{
      type: HostBinding,
      args: ["attr.aria-expanded"]
    }]
  });
})();
var MdbAutocompleteModule = class _MdbAutocompleteModule {
  static ɵfac = function MdbAutocompleteModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbAutocompleteModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbAutocompleteModule,
    declarations: [MdbAutocompleteComponent, MdbAutocompleteDirective],
    imports: [CommonModule, FormsModule, MdbOptionModule, OverlayModule],
    exports: [MdbAutocompleteComponent, MdbAutocompleteDirective, MdbOptionModule]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [CommonModule, FormsModule, MdbOptionModule, OverlayModule, MdbOptionModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbAutocompleteModule, [{
    type: NgModule,
    args: [{
      declarations: [MdbAutocompleteComponent, MdbAutocompleteDirective],
      exports: [MdbAutocompleteComponent, MdbAutocompleteDirective, MdbOptionModule],
      imports: [CommonModule, FormsModule, MdbOptionModule, OverlayModule]
    }]
  }], null, null);
})();
export {
  MdbAutocompleteComponent,
  MdbAutocompleteDirective,
  MdbAutocompleteModule
};
//# sourceMappingURL=mdb-angular-ui-kit_autocomplete.js.map
