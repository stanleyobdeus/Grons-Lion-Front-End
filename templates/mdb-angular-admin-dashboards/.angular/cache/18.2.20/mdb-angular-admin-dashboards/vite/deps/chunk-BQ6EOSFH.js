import {
  MDB_OPTION_GROUP,
  MDB_OPTION_PARENT,
  MdbOptionComponent,
  MdbOptionGroupComponent,
  MdbOptionModule
} from "./chunk-I2EAZGEU.js";
import {
  ActiveDescendantKeyManager
} from "./chunk-TGUK2NUR.js";
import {
  Overlay,
  OverlayModule,
  SelectionModel,
  ViewportRuler
} from "./chunk-FYO7SMRM.js";
import {
  DOWN_ARROW,
  END,
  ENTER,
  ESCAPE,
  HOME,
  SPACE,
  TAB,
  UP_ARROW
} from "./chunk-HKOFUEFD.js";
import {
  TemplatePortal
} from "./chunk-DXX4B5SQ.js";
import {
  MdbAbstractFormControl,
  MdbFormsModule
} from "./chunk-SNIOALJV.js";
import {
  DefaultValueAccessor,
  FormControlDirective,
  NgControl,
  NgControlStatus,
  ReactiveFormsModule,
  UntypedFormControl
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
  NgClass,
  NgIf,
  NgStyle
} from "./chunk-4H25X24T.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ContentChildren,
  ElementRef,
  EventEmitter,
  HostBinding,
  HostListener,
  Inject,
  Input,
  NgModule,
  Optional,
  Output,
  Renderer2,
  Self,
  ViewChild,
  ViewContainerRef,
  numberAttribute,
  setClassMetadata,
  ɵɵInheritDefinitionFeature,
  ɵɵInputTransformsFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassMapInterpolate1,
  ɵɵclassProp,
  ɵɵcontentQuery,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵviewQuery
} from "./chunk-HXWH6KZ3.js";
import {
  Subject,
  debounceTime,
  filter,
  fromEvent,
  merge,
  startWith,
  switchMap,
  takeUntil,
  tap
} from "./chunk-JJFP6CAS.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-select.mjs
var _c0 = ["*", [["", 8, "select-option-icon-container"]]];
var _c1 = ["*", ".select-option-icon-container"];
function MdbSelectAllOptionComponent_input_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "input", 2);
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵproperty("checked", ctx_r0.selected)("disabled", ctx_r0.disabled);
  }
}
var _c2 = ["input"];
var _c3 = ["dropdownTemplate"];
var _c4 = ["dropdown"];
var _c5 = ["optionsWrapper"];
var _c6 = ["customContent"];
var _c7 = ["filterInput"];
var _c8 = [[["mdb-select-all-option"]], [["mdb-option"], ["mdb-option-group"]], [["", 8, "select-custom-content"]]];
var _c9 = ["mdb-select-all-option", "mdb-option, mdb-option-group", ".select-custom-content"];
var _c10 = (a0, a1) => ({
  "form-control-sm": a0,
  "form-control-lg": a1
});
var _c11 = (a0) => ({
  "max-height.px": a0
});
function MdbSelectComponent_span_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "span", 8);
    ɵɵlistener("keydown.enter", function MdbSelectComponent_span_2_Template_span_keydown_enter_0_listener($event) {
      ɵɵrestoreView(_r2);
      const ctx_r2 = ɵɵnextContext();
      ctx_r2.handleSelectionClear();
      return ɵɵresetView($event.stopPropagation());
    })("click", function MdbSelectComponent_span_2_Template_span_click_0_listener($event) {
      ɵɵrestoreView(_r2);
      const ctx_r2 = ɵɵnextContext();
      ctx_r2.handleSelectionClear($event);
      return ɵɵresetView($event.stopPropagation());
    });
    ɵɵtext(1, "✕");
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = ɵɵnextContext();
    ɵɵproperty("tabIndex", ctx_r2.clearButtonTabindex);
  }
}
function MdbSelectComponent_ng_template_4_div_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 15);
    ɵɵelement(1, "input", 16, 4);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = ɵɵnextContext(2);
    ɵɵadvance();
    ɵɵproperty("formControl", ctx_r2.selectFilter)("placeholder", ctx_r2.filterPlaceholder);
    ɵɵattribute("role", "searchbox")("id", ctx_r2.inputFilterId ? ctx_r2.inputFilterId : null);
  }
}
function MdbSelectComponent_ng_template_4_span_8_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "span", 17);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = ɵɵnextContext(2);
    ɵɵstyleProp("height", ctx_r2.optionHeight, "px");
    ɵɵadvance();
    ɵɵtextInterpolate(ctx_r2.notFoundMsg);
  }
}
function MdbSelectComponent_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 9, 2)(2, "div", 10);
    ɵɵtemplate(3, MdbSelectComponent_ng_template_4_div_3_Template, 3, 4, "div", 11);
    ɵɵelementStart(4, "div", 12, 3)(6, "div", 13);
    ɵɵprojection(7);
    ɵɵtemplate(8, MdbSelectComponent_ng_template_4_span_8_Template, 2, 3, "span", 14);
    ɵɵprojection(9, 1);
    ɵɵelementEnd()();
    ɵɵprojection(10, 2);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = ɵɵnextContext();
    ɵɵclassMapInterpolate1("select-dropdown-container ", ctx_r2.dropdownClass, " w-100");
    ɵɵproperty("@dropdownContainerAnimation", void 0);
    ɵɵadvance(2);
    ɵɵproperty("@dropdownAnimation", "visible");
    ɵɵadvance();
    ɵɵproperty("ngIf", ctx_r2.filter);
    ɵɵadvance();
    ɵɵproperty("ngStyle", ɵɵpureFunction1(8, _c11, ctx_r2.dropdownHeight));
    ɵɵadvance(4);
    ɵɵproperty("ngIf", ctx_r2.filter && ctx_r2._showNoResultsMsg && ctx_r2.notFoundMsg);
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
var MdbSelectAllOptionComponent = class _MdbSelectAllOptionComponent extends MdbOptionComponent {
  _multiple = true;
  _optionHeight = 38;
  constructor(_el, _cdRef, _parent, group) {
    super(_el, _cdRef, _parent, group);
  }
  ngOnInit() {
    if (this._parent && this._parent.visibleOptions && this._parent.optionHeight) {
      this._optionHeight = this._parent.optionHeight;
    }
  }
  static ɵfac = function MdbSelectAllOptionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbSelectAllOptionComponent)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(MDB_OPTION_PARENT, 8), ɵɵdirectiveInject(MDB_OPTION_GROUP, 8));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbSelectAllOptionComponent,
    selectors: [["mdb-select-all-option"]],
    features: [ɵɵInheritDefinitionFeature],
    ngContentSelectors: _c1,
    decls: 4,
    vars: 1,
    consts: [["ngClass", "{'active', active}", 1, "select-option-text"], ["class", "form-check-input", "type", "checkbox", 3, "checked", "disabled", 4, "ngIf"], ["type", "checkbox", 1, "form-check-input", 3, "checked", "disabled"]],
    template: function MdbSelectAllOptionComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵprojectionDef(_c0);
        ɵɵelementStart(0, "span", 0);
        ɵɵtemplate(1, MdbSelectAllOptionComponent_input_1_Template, 1, 2, "input", 1);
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
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbSelectAllOptionComponent, [{
    type: Component,
    args: [{
      selector: "mdb-select-all-option",
      template: `
    <span class="select-option-text" ngClass="{'active', active}">
      <input
        *ngIf="_multiple"
        class="form-check-input"
        type="checkbox"
        [checked]="selected"
        [disabled]="disabled"
      />
      <ng-content></ng-content>
    </span>
    <ng-content select=".select-option-icon-container"></ng-content>
  `,
      standalone: false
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
  }], null);
})();
var MdbSelectComponent = class _MdbSelectComponent {
  _overlay;
  _viewportRuler;
  _vcr;
  _cdRef;
  _renderer;
  ngControl;
  _input;
  _dropdownTemplate;
  dropdown;
  _optionsWrapper;
  _customContent;
  _filterInput;
  selectAllOption;
  options;
  optionGroups;
  get autoSelect() {
    return this._autoSelect;
  }
  set autoSelect(value) {
    this._autoSelect = coerceBooleanProperty(value);
  }
  _autoSelect = false;
  get clearButton() {
    return this._clearButton;
  }
  set clearButton(value) {
    this._clearButton = coerceBooleanProperty(value);
  }
  _clearButton = false;
  clearButtonTabindex = 0;
  get disabled() {
    return this._disabled;
  }
  set disabled(value) {
    this._disabled = coerceBooleanProperty(value);
  }
  _disabled = false;
  dropdownClass;
  displayedLabels = 5;
  get highlightFirst() {
    return this._highlightFirst;
  }
  set highlightFirst(value) {
    this._highlightFirst = coerceBooleanProperty(value);
  }
  _highlightFirst = true;
  get multiple() {
    return this._multiple;
  }
  set multiple(value) {
    this._multiple = coerceBooleanProperty(value);
  }
  _multiple = false;
  notFoundMsg = "No results found";
  optionsSelectedLabel = "options selected";
  placeholder = "";
  tabindex = 0;
  get required() {
    return this._required;
  }
  set required(value) {
    this._required = coerceBooleanProperty(value);
  }
  _required = false;
  get filter() {
    return this._filter;
  }
  set filter(value) {
    this._filter = coerceBooleanProperty(value);
  }
  _filter = false;
  filterFn = (option, filterValue) => option.includes(filterValue);
  filterPlaceholder = "Search...";
  filterDebounce = 300;
  ariaLabel;
  ariaLabelledby;
  get visibleOptions() {
    return this._visibleOptions;
  }
  set visibleOptions(value) {
    if (value !== 0) {
      this._visibleOptions = value;
      this.dropdownHeight = this.visibleOptions * this.optionHeight;
    }
  }
  _visibleOptions = 5;
  get optionHeight() {
    return this._optionHeight;
  }
  set optionHeight(value) {
    if (value !== 0) {
      this._optionHeight = value;
      this.dropdownHeight = this.visibleOptions * this.optionHeight;
    }
  }
  _optionHeight = 38;
  get dropdownHeight() {
    return this._dropdownHeight;
  }
  set dropdownHeight(value) {
    if (value !== 0) {
      this._dropdownHeight = value;
    }
  }
  _dropdownHeight = this.visibleOptions * this.optionHeight;
  get value() {
    return this._value;
  }
  set value(newValue) {
    if (newValue !== this._value) {
      if (this.options) {
        this._setSelection(newValue);
      }
      this._value = newValue;
    }
  }
  _value;
  get compareWith() {
    return this._compareWith;
  }
  set compareWith(fn) {
    if (typeof fn === "function") {
      this._compareWith = fn;
    }
  }
  sortComparator;
  size = "default";
  inputId;
  inputFilterId;
  valueChange = new EventEmitter();
  opened = new EventEmitter();
  closed = new EventEmitter();
  // eslint-disable-next-line @angular-eslint/no-output-native
  search = new EventEmitter();
  selected = new EventEmitter();
  deselected = new EventEmitter();
  stateChanges = new Subject();
  selectFilter = new UntypedFormControl();
  get activeOption() {
    if (this._keyManager) {
      return this._keyManager.activeItem;
    }
    return null;
  }
  get selectionView() {
    if (this.multiple && this.displayedLabels !== -1 && this._selectionModel.selected.length > this.displayedLabels) {
      return `${this._selectionModel.selected.length} ${this.optionsSelectedLabel}`;
    }
    if (this.multiple) {
      const selectedOptions = this._selectionModel.selected.map((option) => option.label.trim());
      return selectedOptions.join(", ");
    }
    if (this._selectionModel.selected[0]) {
      return this._selectionModel.selected[0].label;
    }
    return "";
  }
  get hasSelection() {
    return this._selectionModel && !this._selectionModel.isEmpty();
  }
  get allChecked() {
    const selectionsNumber = this._selectionModel.selected.length;
    const optionsNumber = this.options.length;
    return selectionsNumber === optionsNumber;
  }
  _keyManager;
  _overlayRef;
  _portal;
  _selectionModel;
  previousSelectedValues;
  _destroy = new Subject();
  _isOpen = false;
  _hasFocus = false;
  _labelActive = false;
  _showNoResultsMsg = false;
  _selectAllChecked = false;
  _compareWith = (o1, o2) => o1 === o2;
  handleKeydown(event) {
    if (!this.disabled) {
      this._handleClosedKeydown(event);
    }
  }
  get select() {
    return true;
  }
  get display() {
    return true;
  }
  get isFocused() {
    return this._hasFocus || this._isOpen;
  }
  get isActive() {
    return this.hasSelected || this.isFocused;
  }
  get isMultiselectable() {
    return this.multiple;
  }
  get hasPopup() {
    return true;
  }
  get isDisabled() {
    return this.disabled;
  }
  get isExpanded() {
    return this._isOpen;
  }
  get role() {
    return this.filter ? "combobox" : "listbox";
  }
  get sizeClass() {
    return this.size === "lg" ? "select-lg" : this.size === "sm" ? "select-sm" : "";
  }
  get ariaLabelValue() {
    return this.ariaLabel;
  }
  get ariaLabelledbyValue() {
    return this.ariaLabelledby;
  }
  constructor(_overlay, _viewportRuler, _vcr, _cdRef, _renderer, ngControl) {
    this._overlay = _overlay;
    this._viewportRuler = _viewportRuler;
    this._vcr = _vcr;
    this._cdRef = _cdRef;
    this._renderer = _renderer;
    this.ngControl = ngControl;
    if (this.ngControl) {
      this.ngControl.valueAccessor = this;
    }
  }
  ngAfterContentInit() {
    this._initKeyManager(this.options);
    this._setInitialValue();
    this._listenToOptionClick();
    if (this.selectAllOption) {
      this._listenToSelectAllClick();
    }
    this._listenToSelectedLabelChange();
  }
  _initKeyManager(viewOptions) {
    const options = this.selectAllOption ? [this.selectAllOption, ...viewOptions] : viewOptions;
    if (this.filter) {
      this._keyManager = new ActiveDescendantKeyManager(options).withVerticalOrientation();
    } else {
      this._keyManager = new ActiveDescendantKeyManager(options).withTypeAhead(200).withVerticalOrientation();
    }
  }
  _listenToOptionClick() {
    this.options.changes.pipe(startWith(this.options), tap(() => {
      this._setInitialValue();
      setTimeout(() => {
        this._showNoResultsMsg = this.options.length === 0;
        this._keyManager.setActiveItem(null);
        this._initKeyManager(this.options);
        if (this._isOpen) {
          this._highlightFirstOption();
          if (this._keyManager.activeItem) {
            this._scrollToOption(this._keyManager.activeItem);
          }
        }
      }, 0);
    }), switchMap((options) => {
      return merge(...options.map((option) => option.click$));
    }), takeUntil(this._destroy)).subscribe((clickedOption) => this._handleOptionClick(clickedOption));
  }
  _listenToSelectAllClick() {
    this.selectAllOption.click$.pipe(takeUntil(this._destroy)).subscribe((option) => {
      this.onSelectAll(option);
    });
  }
  _listenToSelectedLabelChange() {
    this.options.changes.pipe(startWith(null), takeUntil(this._destroy)).subscribe(() => {
      merge(...this.options.map((option) => option._labelChange)).pipe(takeUntil(merge(this._destroy, this.options.changes))).subscribe(() => {
        this.stateChanges.next();
        this._cdRef.markForCheck();
      });
    });
  }
  _updateValue() {
    let updatedValue = null;
    if (this.multiple) {
      updatedValue = this._selectionModel.selected.map((option) => option.value);
    } else {
      updatedValue = this._selectionModel.selected[0].value;
    }
    this._value = updatedValue;
    this._cdRef.markForCheck();
  }
  _handleOptionClick(option) {
    if (option.disabled) {
      return;
    }
    if (this.multiple) {
      this._handleMultipleSelection(option);
    } else {
      this._handleSingleSelection(option);
    }
    this.stateChanges.next();
    this._cdRef.markForCheck();
  }
  _handleSingleSelection(option) {
    const currentSelection = this._selectionModel.selected[0];
    this._selectionModel.select(option);
    option.select();
    if (currentSelection && currentSelection !== option) {
      this._selectionModel.deselect(currentSelection);
      currentSelection.deselect();
      this.deselected.emit(currentSelection.value);
    }
    if (!currentSelection || currentSelection && currentSelection !== option) {
      this._updateValue();
      this.valueChange.emit(this.value);
      this._onChange(this.value);
      this.selected.emit(option.value);
    }
    this.close();
    this._focus();
  }
  _handleMultipleSelection(option) {
    if (option.selected) {
      this._selectionModel.deselect(option);
      option.deselect();
      this.deselected.emit(option.value);
    } else {
      this._selectionModel.select(option);
      option.select();
      this.selected.emit(option.value);
    }
    this._selectAllChecked = this.allChecked ? true : false;
    if (this.selectAllOption && !this._selectAllChecked) {
      this.selectAllOption.deselect();
    } else if (this.selectAllOption && this._selectAllChecked) {
      this.selectAllOption.select();
    }
    this._updateValue();
    this._sortValues();
    this.valueChange.emit(this.value);
    this._onChange(this.value);
    this._cdRef.markForCheck();
  }
  _setSelection(selectValue) {
    const previousSelected = this._selectionModel.selected;
    previousSelected.forEach((selectedOption) => {
      selectedOption.deselect();
    });
    this._selectionModel.clear();
    if (selectValue != null) {
      if (this.multiple) {
        selectValue.forEach((value) => this._selectByValue(value));
        this._sortValues();
      } else {
        this._selectByValue(selectValue);
      }
    }
    if (this.selectAllOption) {
      if (this.allChecked) {
        this.selectAllOption.select();
        this._selectAllChecked = true;
      } else {
        this.selectAllOption.deselect();
        this._selectAllChecked = false;
      }
    }
    this.stateChanges.next();
    this._cdRef.markForCheck();
  }
  _showFilteredOptions() {
    this.options.toArray().forEach((option) => {
      option.hidden = false;
    });
    this.optionGroups.toArray().forEach((group) => {
      group.hidden = false;
    });
    this._showNoResultsMsg = false;
  }
  _selectByValue(value) {
    const matchingOption = this.options.toArray().find((option) => option.value != null && this._compareWith(option.value, value));
    if (matchingOption) {
      this._selectionModel.select(matchingOption);
      matchingOption.select();
    }
  }
  _setInitialValue() {
    Promise.resolve().then(() => {
      const value = this.ngControl ? this.ngControl.value : this._value;
      this._setSelection(value);
    });
  }
  onSelectAll(selectAlloption) {
    if (selectAlloption.disabled) {
      return;
    }
    if (!selectAlloption.selected && !this._selectAllChecked) {
      this._selectAllChecked = true;
      this.options.forEach((option) => {
        if (!option.disabled && !option.hidden) {
          this._selectionModel.select(option);
          option.select();
        }
      });
      this._updateValue();
      this._sortValues();
      this.valueChange.emit(this.value);
      this._onChange(this.value);
      selectAlloption.select();
    } else {
      this._selectAllChecked = false;
      this.options.forEach((option) => {
        if (!option.hidden) {
          option.deselect();
          this._selectionModel.deselect(option);
        }
      });
      selectAlloption.deselect();
      this._updateValue();
      this.valueChange.emit(this.value);
      this._onChange(this.value);
    }
  }
  open() {
    if (this.disabled) {
      return;
    }
    let overlayRef = this._overlayRef;
    if (!overlayRef) {
      this._portal = new TemplatePortal(this._dropdownTemplate, this._vcr);
      overlayRef = this._overlay.create({
        width: this.input.offsetWidth,
        scrollStrategy: this._overlay.scrollStrategies.reposition(),
        positionStrategy: this._getOverlayPosition()
      });
      this._overlayRef = overlayRef;
    }
    if (this.filter) {
      this._showFilteredOptions();
      this.selectFilter.setValue("");
      this._initKeyManager(this.options);
    }
    if (overlayRef && !overlayRef.hasAttached()) {
      overlayRef.attach(this._portal);
      this._listenToOutSideClick(overlayRef, this.input).subscribe(() => this.close());
      this._highlightFirstOption();
    }
    this._cdRef.detectChanges();
    if (this._viewportRuler) {
      this._viewportRuler.change().pipe(takeUntil(this._destroy)).subscribe(() => {
        if (this._isOpen && overlayRef) {
          overlayRef.updateSize({
            width: this.input.offsetWidth
          });
        }
      });
    }
    setTimeout(() => {
      if (this.filter) {
        this._filterInput.nativeElement.focus();
        this.selectFilter.valueChanges.pipe(debounceTime(this.filterDebounce), takeUntil(this.closed)).subscribe((value) => {
          this.search.emit(value);
          const filterValue = value.toLowerCase();
          const options = this.options.toArray().filter((option) => {
            if (this.filterFn(option.label.toLowerCase().trim(), filterValue)) {
              option.hidden = false;
              return option;
            } else {
              option.hidden = true;
              return false;
            }
          });
          this.optionGroups.toArray().filter((group) => {
            if (options.some((option) => option.group === group)) {
              group.hidden = false;
              return group;
            } else {
              group.hidden = true;
              return false;
            }
          });
          this._selectAllChecked = options.every((option) => option.selected);
          if (this.selectAllOption && !this._selectAllChecked) {
            this.selectAllOption.deselect();
          } else if (this.selectAllOption && this._selectAllChecked) {
            this.selectAllOption.select();
          }
          this._showNoResultsMsg = options.length === 0;
          this._keyManager.setActiveItem(null);
          this._initKeyManager(options);
          if (filterValue.length === 0) {
            this._highlightFirstOption();
          }
        });
      }
    }, 0);
    setTimeout(() => {
      const firstSelected = this._selectionModel.selected[0];
      if (firstSelected) {
        this._scrollToOption(firstSelected);
      }
    }, 0);
    this.opened.emit();
    setTimeout(() => {
      this._renderer.listen(this.dropdown.nativeElement, "keydown", (event) => {
        this._handleOpenKeydown(event);
      });
    }, 0);
    if (!this.filter) {
      setTimeout(() => {
        this.dropdown.nativeElement.focus();
      }, 0);
    }
    this._isOpen = true;
    this._cdRef.markForCheck();
  }
  _sortValues() {
    if (this.multiple) {
      const options = this.options.toArray();
      this._selectionModel.sort((a, b) => {
        return this.sortComparator ? this.sortComparator(a, b, options) : options.indexOf(a) - options.indexOf(b);
      });
    }
  }
  _listenToOutSideClick(overlayRef, origin) {
    return fromEvent(document, "click").pipe(filter((event) => {
      const target = event.target;
      const notOrigin = target !== origin;
      const notOverlay = !!overlayRef && overlayRef.overlayElement.contains(target) === false;
      return notOrigin && notOverlay;
    }), takeUntil(overlayRef.detachments()));
  }
  _getOverlayPosition() {
    const positionStrategy = this._overlay.position().flexibleConnectedTo(this.input).withPositions(this._getPositions()).withFlexibleDimensions(false).withPush(false);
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
  close() {
    if (!this._isOpen) {
      return;
    }
    if (this._overlayRef && this._overlayRef.hasAttached()) {
      this._overlayRef.detach();
      this._isOpen = false;
    }
    this.closed.emit();
    this._keyManager.setActiveItem(null);
    this._onTouched();
    this._cdRef.markForCheck();
  }
  toggle() {
    this._isOpen ? this.close() : this.open();
  }
  get hasSelected() {
    return this._selectionModel.selected.length !== 0;
  }
  get input() {
    return this._input.nativeElement;
  }
  get labelActive() {
    return this.hasSelected;
  }
  _scrollToOption(option) {
    let optionIndex;
    if (this.multiple && this.selectAllOption) {
      optionIndex = this.options.toArray().indexOf(option) + 1;
    } else {
      optionIndex = this.options.toArray().indexOf(option);
    }
    const groupsNumber = this._getNumberOfGroupsBeforeOption(optionIndex);
    const scrollToIndex = optionIndex + groupsNumber;
    const list = this._optionsWrapper.nativeElement;
    const listHeight = list.offsetHeight;
    if (optionIndex > -1) {
      const optionTop = scrollToIndex * this.optionHeight;
      const optionBottom = optionTop + this.optionHeight;
      const viewTop = list.scrollTop;
      const viewBottom = this.dropdownHeight;
      if (optionBottom > viewBottom) {
        list.scrollTop = optionBottom - listHeight;
      } else if (optionTop < viewTop) {
        list.scrollTop = optionTop;
      }
    }
  }
  _getNumberOfGroupsBeforeOption(optionIndex) {
    if (this.optionGroups.length) {
      const optionsList = this.options.toArray();
      const groupsList = this.optionGroups.toArray();
      const index = this.multiple ? optionIndex - 1 : optionIndex;
      let groupsNumber = 0;
      for (let i = 0; i <= index; i++) {
        if (optionsList[i].group && optionsList[i].group === groupsList[groupsNumber]) {
          groupsNumber++;
        }
      }
      return groupsNumber;
    }
    return 0;
  }
  handleSelectionClear(event) {
    if (this.disabled || event && event.button === 2) {
      return;
    }
    this._selectionModel.clear();
    this.options.forEach((option) => {
      option.deselect();
    });
    if (this.selectAllOption && this._selectAllChecked) {
      this.selectAllOption.deselect();
      this._selectAllChecked = false;
    }
    this.value = null;
    this.valueChange.emit(null);
    this._onChange(null);
    this._selectAllChecked = false;
  }
  _handleOpenKeydown(event) {
    const key = event.keyCode;
    const manager = this._keyManager;
    const isUserTyping = manager.isTyping();
    const previousActiveItem = manager.activeItem;
    manager.onKeydown(event);
    if (key === TAB || key === TAB && event.shiftKey) {
      if (this.autoSelect && !this.multiple && manager.activeItem) {
        this._handleOptionClick(manager.activeItem);
      }
      this._focus();
      this.close();
    }
    if (key === HOME || key === END) {
      event.preventDefault();
      key === HOME ? manager.setFirstItemActive() : manager.setLastItemActive();
      if (manager.activeItem) {
        this._scrollToOption(manager.activeItem);
      }
    } else if (this._overlayRef && this._overlayRef.hasAttached() && !isUserTyping && manager.activeItem && (key === ENTER || key === SPACE && !this.filter)) {
      event.preventDefault();
      if (this.multiple && this.selectAllOption && manager.activeItemIndex === 0) {
        this.onSelectAll(this.selectAllOption);
      } else {
        this._handleOptionClick(manager.activeItem);
      }
    } else if ((key === UP_ARROW || key === DOWN_ARROW) && event.altKey || key === ESCAPE) {
      event.preventDefault();
      this.close();
      this._focus();
    } else if (key === UP_ARROW || key === DOWN_ARROW) {
      if (manager.activeItem && manager.activeItem !== previousActiveItem) {
        this._scrollToOption(manager.activeItem);
      }
    }
  }
  _handleClosedKeydown(event) {
    const key = event.keyCode;
    const manager = this._keyManager;
    if ((key === DOWN_ARROW || key === UP_ARROW) && event.altKey || key === ENTER || key === SPACE) {
      event.preventDefault();
      this.open();
    } else if (!this.multiple && key === DOWN_ARROW) {
      event.preventDefault();
      manager.setNextItemActive();
      if (manager.activeItem) {
        this._handleOptionClick(manager.activeItem);
      }
    } else if (!this.multiple && key === UP_ARROW) {
      event.preventDefault();
      manager.setPreviousItemActive();
      if (manager.activeItem) {
        this._handleOptionClick(manager.activeItem);
      }
    } else if (!this.multiple && key === HOME) {
      event.preventDefault();
      manager.setFirstItemActive();
      if (manager.activeItem) {
        this._handleOptionClick(manager.activeItem);
      }
    } else if (!this.multiple && key === END) {
      event.preventDefault();
      manager.setLastItemActive();
      if (manager.activeItem) {
        this._handleOptionClick(manager.activeItem);
      }
    } else if (this.multiple && (key === DOWN_ARROW || key === UP_ARROW)) {
      event.preventDefault();
      this.open();
    }
  }
  handleOptionsWheel(event) {
    const optionsList = this._optionsWrapper.nativeElement;
    const atTop = optionsList.scrollTop === 0;
    const atBottom = optionsList.offsetHeight + optionsList.scrollTop === optionsList.scrollHeight;
    if (atTop && event.deltaY < 0) {
      event.preventDefault();
    } else if (atBottom && event.deltaY > 0) {
      event.preventDefault();
    }
  }
  _focus() {
    this._hasFocus = true;
    this.input.focus();
  }
  _highlightFirstOption() {
    if (!this.highlightFirst) return;
    if (!this.hasSelection) {
      this._keyManager.setFirstItemActive();
    } else if (this.hasSelection && !this._selectionModel.selected[0].disabled) {
      this._keyManager.setActiveItem(this._selectionModel.selected[0]);
    }
  }
  onFocus() {
    if (!this.disabled) {
      this._focus();
      this.stateChanges.next();
    }
  }
  onBlur() {
    if (!this._isOpen && !this.disabled) {
      this._onTouched();
    }
    this._hasFocus = false;
    this.stateChanges.next();
  }
  ngOnInit() {
    this._selectionModel = new SelectionModel(this.multiple);
  }
  ngOnDestroy() {
    this._destroy.next();
    this._destroy.complete();
    this._destroyDropdown();
  }
  _destroyDropdown() {
    if (this._overlayRef) {
      this.close();
      this._overlayRef.dispose();
      this._overlayRef = null;
    }
  }
  // ControlValueAccessor interface methods.
  _onChange = (_) => {
  };
  _onTouched = () => {
  };
  writeValue(value) {
    this.value = value;
  }
  setDisabledState(isDisabled) {
    this.disabled = isDisabled;
    this._cdRef.markForCheck();
  }
  registerOnChange(fn) {
    this._onChange = fn;
  }
  registerOnTouched(fn) {
    this._onTouched = fn;
  }
  static ngAcceptInputType_clearButton;
  static ngAcceptInputType_disabled;
  static ngAcceptInputType_highlightFirst;
  static ngAcceptInputType_multiple;
  static ngAcceptInputType_required;
  static ngAcceptInputType_filter;
  static ɵfac = function MdbSelectComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbSelectComponent)(ɵɵdirectiveInject(Overlay), ɵɵdirectiveInject(ViewportRuler), ɵɵdirectiveInject(ViewContainerRef), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(NgControl, 10));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbSelectComponent,
    selectors: [["mdb-select"]],
    contentQueries: function MdbSelectComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        ɵɵcontentQuery(dirIndex, MdbSelectAllOptionComponent, 5);
        ɵɵcontentQuery(dirIndex, MdbOptionComponent, 5);
        ɵɵcontentQuery(dirIndex, MdbOptionGroupComponent, 4);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.selectAllOption = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.options = _t);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.optionGroups = _t);
      }
    },
    viewQuery: function MdbSelectComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(_c2, 7);
        ɵɵviewQuery(_c3, 5);
        ɵɵviewQuery(_c4, 5);
        ɵɵviewQuery(_c5, 5);
        ɵɵviewQuery(_c6, 5);
        ɵɵviewQuery(_c7, 5);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._input = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._dropdownTemplate = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.dropdown = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._optionsWrapper = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._customContent = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._filterInput = _t.first);
      }
    },
    hostVars: 17,
    hostBindings: function MdbSelectComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("keydown", function MdbSelectComponent_keydown_HostBindingHandler($event) {
          return ctx.handleKeydown($event);
        });
      }
      if (rf & 2) {
        ɵɵattribute("aria-multiselectable", ctx.isMultiselectable)("aria-haspopup", ctx.hasPopup)("aria-disabled", ctx.isDisabled)("aria-expanded", ctx.isExpanded)("aria-role", ctx.role)("aria-label", ctx.ariaLabelValue)("aria-labelledby", ctx.ariaLabelledbyValue);
        ɵɵclassMap(ctx.sizeClass);
        ɵɵclassProp("select", ctx.select)("d-block", ctx.display)("focused", ctx.isFocused)("active", ctx.isActive);
      }
    },
    inputs: {
      autoSelect: "autoSelect",
      clearButton: "clearButton",
      clearButtonTabindex: "clearButtonTabindex",
      disabled: "disabled",
      dropdownClass: "dropdownClass",
      displayedLabels: "displayedLabels",
      highlightFirst: "highlightFirst",
      multiple: "multiple",
      notFoundMsg: "notFoundMsg",
      optionsSelectedLabel: "optionsSelectedLabel",
      placeholder: "placeholder",
      tabindex: [2, "tabindex", "tabindex", numberAttribute],
      required: "required",
      filter: "filter",
      filterFn: "filterFn",
      filterPlaceholder: "filterPlaceholder",
      filterDebounce: "filterDebounce",
      ariaLabel: [0, "aria-label", "ariaLabel"],
      ariaLabelledby: [0, "aria-labelledby", "ariaLabelledby"],
      visibleOptions: "visibleOptions",
      optionHeight: "optionHeight",
      dropdownHeight: "dropdownHeight",
      value: "value",
      compareWith: "compareWith",
      sortComparator: "sortComparator",
      size: "size",
      inputId: "inputId",
      inputFilterId: "inputFilterId"
    },
    outputs: {
      valueChange: "valueChange",
      opened: "opened",
      closed: "closed",
      search: "search",
      selected: "selected",
      deselected: "deselected"
    },
    features: [ɵɵProvidersFeature([{
      provide: MdbAbstractFormControl,
      useExisting: _MdbSelectComponent
    }, {
      provide: MDB_OPTION_PARENT,
      useExisting: _MdbSelectComponent
    }]), ɵɵInputTransformsFeature],
    ngContentSelectors: _c9,
    decls: 6,
    vars: 10,
    consts: [["input", ""], ["dropdownTemplate", ""], ["dropdown", ""], ["optionsWrapper", ""], ["filterInput", ""], ["mdbInput", "", "type", "text", "readonly", "", 1, "form-control", "select-input", 3, "click", "focus", "blur", "value", "disabled", "placeholder", "ngClass", "tabIndex"], ["class", "select-clear-btn d-block", 3, "tabIndex", "keydown.enter", "click", 4, "ngIf"], [1, "select-arrow", 3, "click"], [1, "select-clear-btn", "d-block", 3, "keydown.enter", "click", "tabIndex"], ["tabindex", "-1"], [1, "select-dropdown", "overflow-auto"], ["class", "input-group", 4, "ngIf"], [1, "select-options-wrapper", 3, "ngStyle"], [1, "select-options-list"], ["class", "select-no-results", 3, "height", 4, "ngIf"], [1, "input-group"], ["type", "text", 1, "form-control", "select-filter-input", "w-100", "d-block", 3, "formControl", "placeholder"], [1, "select-no-results"]],
    template: function MdbSelectComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = ɵɵgetCurrentView();
        ɵɵprojectionDef(_c8);
        ɵɵelementStart(0, "input", 5, 0);
        ɵɵlistener("click", function MdbSelectComponent_Template_input_click_0_listener() {
          ɵɵrestoreView(_r1);
          return ɵɵresetView(ctx.toggle());
        })("focus", function MdbSelectComponent_Template_input_focus_0_listener() {
          ɵɵrestoreView(_r1);
          return ɵɵresetView(ctx.onFocus());
        })("blur", function MdbSelectComponent_Template_input_blur_0_listener() {
          ɵɵrestoreView(_r1);
          return ɵɵresetView(ctx.onBlur());
        });
        ɵɵelementEnd();
        ɵɵtemplate(2, MdbSelectComponent_span_2_Template, 2, 1, "span", 6);
        ɵɵelementStart(3, "span", 7);
        ɵɵlistener("click", function MdbSelectComponent_Template_span_click_3_listener($event) {
          ɵɵrestoreView(_r1);
          ctx.toggle();
          return ɵɵresetView($event.stopPropagation());
        });
        ɵɵelementEnd();
        ɵɵtemplate(4, MdbSelectComponent_ng_template_4_Template, 11, 10, "ng-template", null, 1, ɵɵtemplateRefExtractor);
      }
      if (rf & 2) {
        ɵɵproperty("value", ctx.selectionView)("disabled", ctx.disabled)("placeholder", ctx.placeholder)("ngClass", ɵɵpureFunction2(7, _c10, ctx.size === "sm", ctx.size === "lg"))("tabIndex", ctx.tabindex);
        ɵɵattribute("id", ctx.inputId ? ctx.inputId : null);
        ɵɵadvance(2);
        ɵɵproperty("ngIf", ctx.clearButton && ctx.hasSelected);
      }
    },
    dependencies: [NgClass, NgIf, NgStyle, DefaultValueAccessor, NgControlStatus, FormControlDirective],
    encapsulation: 2,
    data: {
      animation: [dropdownAnimation, dropdownContainerAnimation]
    },
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbSelectComponent, [{
    type: Component,
    args: [{
      selector: "mdb-select",
      changeDetection: ChangeDetectionStrategy.OnPush,
      animations: [dropdownAnimation, dropdownContainerAnimation],
      providers: [{
        provide: MdbAbstractFormControl,
        useExisting: MdbSelectComponent
      }, {
        provide: MDB_OPTION_PARENT,
        useExisting: MdbSelectComponent
      }],
      standalone: false,
      template: `<input
  #input
  mdbInput
  type="text"
  class="form-control select-input"
  readonly
  (click)="toggle()"
  (focus)="onFocus()"
  (blur)="onBlur()"
  [value]="selectionView"
  [disabled]="disabled"
  [placeholder]="placeholder"
  [ngClass]="{
    'form-control-sm': size === 'sm',
    'form-control-lg': size === 'lg'
  }"
  [attr.id]="inputId ? inputId : null"
  [tabIndex]="tabindex"
/>
<span
  *ngIf="clearButton && hasSelected"
  class="select-clear-btn d-block"
  [tabIndex]="clearButtonTabindex"
  (keydown.enter)="handleSelectionClear(); $event.stopPropagation()"
  (click)="handleSelectionClear($event); $event.stopPropagation()"
  >&#x2715;</span
>
<span class="select-arrow" (click)="toggle(); $event.stopPropagation()"></span>

<ng-template #dropdownTemplate>
  <div
    #dropdown
    [@dropdownContainerAnimation]
    tabindex="-1"
    class="select-dropdown-container {{ dropdownClass }} w-100"
  >
    <div [@dropdownAnimation]="'visible'" class="select-dropdown overflow-auto">
      <div class="input-group" *ngIf="filter">
        <input
          #filterInput
          [formControl]="selectFilter"
          [attr.role]="'searchbox'"
          type="text"
          class="form-control select-filter-input w-100 d-block"
          [placeholder]="filterPlaceholder"
          [attr.id]="inputFilterId ? inputFilterId : null"
        />
      </div>
      <div
        #optionsWrapper
        class="select-options-wrapper"
        [ngStyle]="{ 'max-height.px': dropdownHeight }"
      >
        <div class="select-options-list">
          <ng-content select="mdb-select-all-option"></ng-content>
          <span
            class="select-no-results"
            [style.height.px]="optionHeight"
            *ngIf="filter && _showNoResultsMsg && notFoundMsg"
            >{{ notFoundMsg }}</span
          >
          <ng-content select="mdb-option, mdb-option-group"></ng-content>
        </div>
      </div>
      <ng-content select=".select-custom-content"></ng-content>
    </div>
  </div>
</ng-template>
`
    }]
  }], () => [{
    type: Overlay
  }, {
    type: ViewportRuler
  }, {
    type: ViewContainerRef
  }, {
    type: ChangeDetectorRef
  }, {
    type: Renderer2
  }, {
    type: NgControl,
    decorators: [{
      type: Self
    }, {
      type: Optional
    }]
  }], {
    _input: [{
      type: ViewChild,
      args: ["input", {
        static: true
      }]
    }],
    _dropdownTemplate: [{
      type: ViewChild,
      args: ["dropdownTemplate"]
    }],
    dropdown: [{
      type: ViewChild,
      args: ["dropdown"]
    }],
    _optionsWrapper: [{
      type: ViewChild,
      args: ["optionsWrapper"]
    }],
    _customContent: [{
      type: ViewChild,
      args: ["customContent"]
    }],
    _filterInput: [{
      type: ViewChild,
      args: ["filterInput", {
        static: false
      }]
    }],
    selectAllOption: [{
      type: ContentChild,
      args: [MdbSelectAllOptionComponent]
    }],
    options: [{
      type: ContentChildren,
      args: [MdbOptionComponent, {
        descendants: true
      }]
    }],
    optionGroups: [{
      type: ContentChildren,
      args: [MdbOptionGroupComponent]
    }],
    autoSelect: [{
      type: Input
    }],
    clearButton: [{
      type: Input
    }],
    clearButtonTabindex: [{
      type: Input
    }],
    disabled: [{
      type: Input
    }],
    dropdownClass: [{
      type: Input
    }],
    displayedLabels: [{
      type: Input
    }],
    highlightFirst: [{
      type: Input
    }],
    multiple: [{
      type: Input
    }],
    notFoundMsg: [{
      type: Input
    }],
    optionsSelectedLabel: [{
      type: Input
    }],
    placeholder: [{
      type: Input
    }],
    tabindex: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    required: [{
      type: Input
    }],
    filter: [{
      type: Input
    }],
    filterFn: [{
      type: Input
    }],
    filterPlaceholder: [{
      type: Input
    }],
    filterDebounce: [{
      type: Input
    }],
    ariaLabel: [{
      type: Input,
      args: ["aria-label"]
    }],
    ariaLabelledby: [{
      type: Input,
      args: ["aria-labelledby"]
    }],
    visibleOptions: [{
      type: Input
    }],
    optionHeight: [{
      type: Input
    }],
    dropdownHeight: [{
      type: Input
    }],
    value: [{
      type: Input
    }],
    compareWith: [{
      type: Input
    }],
    sortComparator: [{
      type: Input
    }],
    size: [{
      type: Input
    }],
    inputId: [{
      type: Input
    }],
    inputFilterId: [{
      type: Input
    }],
    valueChange: [{
      type: Output
    }],
    opened: [{
      type: Output
    }],
    closed: [{
      type: Output
    }],
    search: [{
      type: Output
    }],
    selected: [{
      type: Output
    }],
    deselected: [{
      type: Output
    }],
    handleKeydown: [{
      type: HostListener,
      args: ["keydown", ["$event"]]
    }],
    select: [{
      type: HostBinding,
      args: ["class.select"]
    }],
    display: [{
      type: HostBinding,
      args: ["class.d-block"]
    }],
    isFocused: [{
      type: HostBinding,
      args: ["class.focused"]
    }],
    isActive: [{
      type: HostBinding,
      args: ["class.active"]
    }],
    isMultiselectable: [{
      type: HostBinding,
      args: ["attr.aria-multiselectable"]
    }],
    hasPopup: [{
      type: HostBinding,
      args: ["attr.aria-haspopup"]
    }],
    isDisabled: [{
      type: HostBinding,
      args: ["attr.aria-disabled"]
    }],
    isExpanded: [{
      type: HostBinding,
      args: ["attr.aria-expanded"]
    }],
    role: [{
      type: HostBinding,
      args: ["attr.aria-role"]
    }],
    sizeClass: [{
      type: HostBinding,
      args: ["class"]
    }],
    ariaLabelValue: [{
      type: HostBinding,
      args: ["attr.aria-label"]
    }],
    ariaLabelledbyValue: [{
      type: HostBinding,
      args: ["attr.aria-labelledby"]
    }]
  });
})();
var MdbSelectModule = class _MdbSelectModule {
  static ɵfac = function MdbSelectModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbSelectModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbSelectModule,
    declarations: [MdbSelectComponent, MdbSelectAllOptionComponent],
    imports: [CommonModule, OverlayModule, ReactiveFormsModule],
    exports: [MdbSelectComponent, MdbSelectAllOptionComponent, MdbFormsModule, MdbOptionModule]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [CommonModule, OverlayModule, ReactiveFormsModule, MdbFormsModule, MdbOptionModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbSelectModule, [{
    type: NgModule,
    args: [{
      declarations: [MdbSelectComponent, MdbSelectAllOptionComponent],
      imports: [CommonModule, OverlayModule, ReactiveFormsModule],
      exports: [MdbSelectComponent, MdbSelectAllOptionComponent, MdbFormsModule, MdbOptionModule]
    }]
  }], null, null);
})();

export {
  MdbSelectAllOptionComponent,
  MdbSelectComponent,
  MdbSelectModule
};
//# sourceMappingURL=chunk-BQ6EOSFH.js.map
