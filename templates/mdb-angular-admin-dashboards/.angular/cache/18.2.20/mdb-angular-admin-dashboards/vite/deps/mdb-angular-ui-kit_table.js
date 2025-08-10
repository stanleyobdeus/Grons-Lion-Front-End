import {
  MdbSelectComponent,
  MdbSelectModule
} from "./chunk-BQ6EOSFH.js";
import {
  MdbOptionComponent
} from "./chunk-I2EAZGEU.js";
import "./chunk-TGUK2NUR.js";
import "./chunk-CRN3UL4W.js";
import "./chunk-FYO7SMRM.js";
import "./chunk-HKOFUEFD.js";
import "./chunk-DXX4B5SQ.js";
import {
  MdbFormControlComponent,
  MdbFormsModule
} from "./chunk-SNIOALJV.js";
import "./chunk-SAQALQYL.js";
import "./chunk-W4G5VJTJ.js";
import {
  FormsModule
} from "./chunk-OBNVQAFP.js";
import "./chunk-CEQFLUKD.js";
import {
  coerceBooleanProperty
} from "./chunk-EDMOTP46.js";
import {
  CommonModule,
  NgClass,
  NgForOf,
  NgIf
} from "./chunk-4H25X24T.js";
import {
  ChangeDetectorRef,
  Component,
  Directive,
  ElementRef,
  EventEmitter,
  HostBinding,
  HostListener,
  Inject,
  Input,
  NgModule,
  Output,
  Renderer2,
  forwardRef,
  numberAttribute,
  setClassMetadata,
  ɵɵInputTransformsFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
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
  ɵɵpureFunction1,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-HXWH6KZ3.js";
import {
  Observable,
  Subject,
  takeUntil
} from "./chunk-JJFP6CAS.js";
import "./chunk-WDMUDEB6.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-table.mjs
var _c0 = ["mdbTable", ""];
var _c1 = ["*"];
var _c2 = ["mdbTableSortHeader", ""];
function MdbTableSortHeaderDirective_i_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "i", 1);
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵstyleProp("transform", ctx_r0.rotate);
    ɵɵclassProp("active", ctx_r0.direction === "asc" || ctx_r0.direction === "desc");
  }
}
var _c3 = (a0) => ({
  disabled: a0
});
function MdbTablePaginationComponent_mdb_option_6_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "mdb-option", 12);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const entry_r1 = ctx.$implicit;
    ɵɵproperty("value", entry_r1);
    ɵɵadvance();
    ɵɵtextInterpolate(entry_r1);
  }
}
function MdbTablePaginationComponent_mdb_option_7_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "mdb-option", 12);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵproperty("value", ctx_r1.allText);
    ɵɵadvance();
    ɵɵtextInterpolate(ctx_r1.allText);
  }
}
var MdbTableDirective = class _MdbTableDirective {
  el;
  renderer;
  _cdRef;
  get bordered() {
    return this._bordered;
  }
  set bordered(value) {
    this._bordered = coerceBooleanProperty(value);
  }
  _bordered = false;
  get borderless() {
    return this._borderless;
  }
  set borderless(value) {
    this._borderless = coerceBooleanProperty(value);
  }
  _borderless = false;
  get dataSource() {
    return this._dataSource;
  }
  set dataSource(newData) {
    if (newData) {
      this._dataSource = newData;
      Promise.resolve().then(() => {
        this._updateData();
      });
    }
  }
  _dataSource = [];
  get fixedHeader() {
    return this._fixedHeader;
  }
  set fixedHeader(value) {
    this._fixedHeader = coerceBooleanProperty(value);
  }
  _fixedHeader = false;
  filterFn = this.defaultFilterFn;
  get hover() {
    return this._hover;
  }
  set hover(value) {
    this._hover = coerceBooleanProperty(value);
  }
  _hover = false;
  pagination;
  get responsive() {
    return this._responsive;
  }
  set responsive(value) {
    this._responsive = coerceBooleanProperty(value);
  }
  _responsive;
  sort;
  get sm() {
    return this._sm;
  }
  set sm(value) {
    this._sm = coerceBooleanProperty(value);
  }
  _sm = false;
  get striped() {
    return this._striped;
  }
  set striped(value) {
    this._striped = coerceBooleanProperty(value);
  }
  _striped = false;
  constructor(el, renderer, _cdRef) {
    this.el = el;
    this.renderer = renderer;
    this._cdRef = _cdRef;
  }
  _filteredData = [];
  _dataSourceChanged = new Subject();
  _searchText = "";
  data;
  _destroy$ = new Subject();
  addRow(newRow) {
    this._dataSource.push(newRow);
  }
  addRowAfter(index, row) {
    this._dataSource.splice(index, 0, row);
  }
  removeRow(index) {
    this._dataSource.splice(index, 1);
  }
  rowRemoved() {
    return new Observable((observer) => {
      observer.next(true);
    });
  }
  removeLastRow() {
    this._dataSource.pop();
  }
  dataSourceChange() {
    return this._dataSourceChanged;
  }
  ngOnInit() {
    this.renderer.addClass(this.el.nativeElement, "table");
  }
  ngAfterViewInit() {
    if (this.pagination) {
      this.pagination.paginationChange.pipe(takeUntil(this._destroy$)).subscribe(() => {
        this._updateData();
      });
    }
    if (this.sort) {
      this.sort.sortChange.pipe(takeUntil(this._destroy$)).subscribe(() => {
        this._updateData();
      });
    }
    if (this.fixedHeader) {
      const tableHead = this.el.nativeElement.querySelector("thead");
      Array.from(tableHead.firstElementChild.children).forEach((child) => {
        this.renderer.addClass(child, "fixed-cell");
      });
    }
  }
  ngOnDestroy() {
    this._destroy$.next();
    this._destroy$.complete();
  }
  search(value) {
    this._searchText = value;
    this._updateData();
  }
  _updateData() {
    let updatedData = [];
    updatedData = this._filterData(this.dataSource);
    if (this.sort && this.sort.active) {
      updatedData = this._sortData(updatedData.slice());
    }
    if (this.pagination) {
      updatedData = this._paginateData(updatedData);
    }
    this.data = updatedData;
    this._cdRef.markForCheck();
  }
  _filterData(data) {
    if (this._searchText === null || this._searchText === "") {
      this._filteredData = data;
    } else {
      this._filteredData = data.filter((obj) => this.filterFn(obj, this._searchText));
    }
    if (this.pagination) {
      this.pagination.total = this._filteredData.length;
      const currentPage = this.pagination.page;
      if (currentPage > 0) {
        const lastPage = Math.max(Math.ceil(this.pagination.total / this.pagination.entries) - 1, 0);
        if (currentPage > lastPage) {
          this.pagination.page = lastPage;
        }
      }
    }
    return this._filteredData;
  }
  defaultFilterFn(data, searchTerm) {
    return Object.keys(data).some((key) => {
      if (data[key]) {
        return data[key].toString().toLowerCase().includes(searchTerm.toLowerCase());
      }
    });
  }
  _sortData(data) {
    const name = this.sort.active.name;
    const direction = this.sort.active.direction;
    if (direction !== "none") {
      return data.sort((a, b) => {
        const result = this._sortFn(a[name], b[name]);
        return direction === "asc" ? result : -result;
      });
    } else {
      return data;
    }
  }
  _sortFn = (a, b) => {
    if (typeof a === typeof b) {
      if (typeof a === "string" && typeof b === "string") {
        a = a.toLowerCase();
        b = b.toLowerCase();
      }
      return a < b ? -1 : a > b ? 1 : 0;
    } else if (typeof a === "number") {
      return -1;
    } else if (typeof b === "number") {
      return 1;
    }
  };
  _paginateData(data) {
    const startIndex = this.pagination.page * this.pagination.entries;
    const endIndex = startIndex + this.pagination.entries;
    return data.slice(startIndex, endIndex);
  }
  static ngAcceptInputType_striped;
  static ngAcceptInputType_bordered;
  static ngAcceptInputType_borderless;
  static ngAcceptInputType_hover;
  static ngAcceptInputType_sm;
  static ngAcceptInputType_responsive;
  static ngAcceptInputType_fixedHeader;
  static ɵfac = function MdbTableDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbTableDirective)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ChangeDetectorRef));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbTableDirective,
    selectors: [["", "mdbTable", ""]],
    hostVars: 12,
    hostBindings: function MdbTableDirective_HostBindings(rf, ctx) {
      if (rf & 2) {
        ɵɵclassProp("table-bordered", ctx.bordered)("table-borderless", ctx.borderless)("table-hover", ctx.hover)("table-responsive", ctx.responsive)("table-sm", ctx.sm)("table-striped", ctx.striped);
      }
    },
    inputs: {
      bordered: "bordered",
      borderless: "borderless",
      dataSource: "dataSource",
      fixedHeader: "fixedHeader",
      filterFn: "filterFn",
      hover: "hover",
      pagination: "pagination",
      responsive: "responsive",
      sort: "sort",
      sm: "sm",
      striped: "striped"
    },
    exportAs: ["mdbTable"],
    attrs: _c0,
    ngContentSelectors: _c1,
    decls: 1,
    vars: 0,
    template: function MdbTableDirective_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵprojectionDef();
        ɵɵprojection(0);
      }
    },
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbTableDirective, [{
    type: Component,
    args: [{
      // eslint-disable-next-line @angular-eslint/component-selector
      selector: "[mdbTable]",
      exportAs: "mdbTable",
      template: "<ng-content></ng-content>",
      standalone: false
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: Renderer2
  }, {
    type: ChangeDetectorRef
  }], {
    bordered: [{
      type: Input
    }, {
      type: HostBinding,
      args: ["class.table-bordered"]
    }],
    borderless: [{
      type: Input
    }, {
      type: HostBinding,
      args: ["class.table-borderless"]
    }],
    dataSource: [{
      type: Input
    }],
    fixedHeader: [{
      type: Input
    }],
    filterFn: [{
      type: Input
    }],
    hover: [{
      type: Input
    }, {
      type: HostBinding,
      args: ["class.table-hover"]
    }],
    pagination: [{
      type: Input
    }],
    responsive: [{
      type: Input
    }, {
      type: HostBinding,
      args: ["class.table-responsive"]
    }],
    sort: [{
      type: Input
    }],
    sm: [{
      type: Input
    }, {
      type: HostBinding,
      args: ["class.table-sm"]
    }],
    striped: [{
      type: Input
    }, {
      type: HostBinding,
      args: ["class.table-striped"]
    }]
  });
})();
var MdbTableSortDirective = class _MdbTableSortDirective {
  headers = /* @__PURE__ */ new Map();
  active;
  sortChange = new EventEmitter();
  sort(header) {
    this.active = header;
    this.headers.forEach((sortHeader) => {
      if (sortHeader.name !== header.name) {
        sortHeader.direction = "none";
      }
    });
    this.sortChange.emit({
      name: header.name,
      direction: header.direction
    });
  }
  addHeader(name, header) {
    this.headers.set(name, header);
  }
  removeHeader(name) {
    this.headers.delete(name);
  }
  static ɵfac = function MdbTableSortDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbTableSortDirective)();
  };
  static ɵdir = ɵɵdefineDirective({
    type: _MdbTableSortDirective,
    selectors: [["", "mdbTableSort", ""]],
    outputs: {
      sortChange: "sortChange"
    },
    exportAs: ["mdbTableSort"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbTableSortDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "[mdbTableSort]",
      exportAs: "mdbTableSort",
      standalone: false
    }]
  }], null, {
    sortChange: [{
      type: Output
    }]
  });
})();
var MdbTableSortHeaderDirective = class _MdbTableSortHeaderDirective {
  _sort;
  // eslint-disable-next-line @angular-eslint/no-input-rename
  get disableSort() {
    return this._disableSort;
  }
  set disableSort(value) {
    this._disableSort = coerceBooleanProperty(value);
  }
  _disableSort = false;
  get forceSort() {
    return this._forceSort;
  }
  set forceSort(value) {
    this._forceSort = coerceBooleanProperty(value);
  }
  _forceSort = false;
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = this._toCamelCase(value);
  }
  _name;
  direction = "none";
  get rotate() {
    if (this.direction === "none" || this.direction === "asc") {
      return "rotate(0deg)";
    } else {
      return "rotate(180deg)";
    }
  }
  get cursor() {
    return this.disableSort ? "" : "pointer";
  }
  onClick() {
    if (this._disableSort) {
      return;
    }
    this.direction = this._getSortingDirection();
    this._sort.sort(this);
  }
  constructor(_sort) {
    this._sort = _sort;
  }
  _toCamelCase(str) {
    return str.replace(/\s(.)/g, (a) => {
      return a.toUpperCase();
    }).replace(/\s/g, "").replace(/^(.)/, (b) => {
      return b.toLowerCase();
    });
  }
  _getSortingDirection() {
    if (this.forceSort) {
      return this.direction === "asc" ? "desc" : "asc";
    }
    if (this.direction === "none") {
      return "asc";
    }
    if (this.direction === "asc") {
      return "desc";
    }
    return "none";
  }
  ngOnInit() {
    this._sort.addHeader(this.name, this);
  }
  ngOnDestroy() {
    this._sort.removeHeader(this.name);
  }
  static ngAcceptInputType_disableSort;
  static ngAcceptInputType_forceSort;
  static ɵfac = function MdbTableSortHeaderDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbTableSortHeaderDirective)(ɵɵdirectiveInject(forwardRef(() => MdbTableSortDirective)));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbTableSortHeaderDirective,
    selectors: [["", "mdbTableSortHeader", ""]],
    hostVars: 2,
    hostBindings: function MdbTableSortHeaderDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("click", function MdbTableSortHeaderDirective_click_HostBindingHandler() {
          return ctx.onClick();
        });
      }
      if (rf & 2) {
        ɵɵstyleProp("cursor", ctx.cursor);
      }
    },
    inputs: {
      disableSort: "disableSort",
      forceSort: "forceSort",
      name: [0, "mdbTableSortHeader", "name"]
    },
    attrs: _c2,
    ngContentSelectors: _c1,
    decls: 2,
    vars: 1,
    consts: [["class", "datatable-sort-icon fas fa-arrow-up", 3, "transform", "active", 4, "ngIf"], [1, "datatable-sort-icon", "fas", "fa-arrow-up"]],
    template: function MdbTableSortHeaderDirective_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵprojectionDef();
        ɵɵtemplate(0, MdbTableSortHeaderDirective_i_0_Template, 1, 4, "i", 0);
        ɵɵprojection(1);
      }
      if (rf & 2) {
        ɵɵproperty("ngIf", !ctx.disableSort);
      }
    },
    dependencies: [NgIf],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbTableSortHeaderDirective, [{
    type: Component,
    args: [{
      selector: "[mdbTableSortHeader]",
      standalone: false,
      template: `<i
  *ngIf="!disableSort"
  class="datatable-sort-icon fas fa-arrow-up"
  [style.transform]="rotate"
  [class.active]="direction === 'asc' || direction === 'desc'"
>
</i>

<ng-content></ng-content>
`
    }]
  }], () => [{
    type: MdbTableSortDirective,
    decorators: [{
      type: Inject,
      args: [forwardRef(() => MdbTableSortDirective)]
    }]
  }], {
    disableSort: [{
      type: Input
    }],
    forceSort: [{
      type: Input
    }],
    name: [{
      type: Input,
      args: ["mdbTableSortHeader"]
    }],
    cursor: [{
      type: HostBinding,
      args: ["style.cursor"]
    }],
    onClick: [{
      type: HostListener,
      args: ["click"]
    }]
  });
})();
var MdbTablePaginationComponent = class _MdbTablePaginationComponent {
  allText = "All";
  get disabled() {
    return this._disabled;
  }
  set disabled(value) {
    this._disabled = coerceBooleanProperty(value);
  }
  _disabled = false;
  set entries(value) {
    this._entries = value;
    if (this._isInitialized) {
      this._updateEntriesOptions();
    }
  }
  get entries() {
    return this._entries;
  }
  _entries = 10;
  get entriesOptions() {
    return this._entriesOptions;
  }
  set entriesOptions(value) {
    this._entriesOptions = value;
    if (this._isInitialized) {
      this._updateEntriesOptions();
    }
  }
  _entriesOptions = [10, 25, 50, 200];
  get nextButtonDisabled() {
    return this._nextButtonDisabled;
  }
  set nextButtonDisabled(value) {
    this._nextButtonDisabled = coerceBooleanProperty(value);
  }
  _nextButtonDisabled = false;
  ofText = "of";
  get prevButtonDisabled() {
    return this._prevButtonDisabled;
  }
  set prevButtonDisabled(value) {
    this._prevButtonDisabled = coerceBooleanProperty(value);
  }
  _prevButtonDisabled = false;
  rowsPerPageText = "Rows per page";
  get showAllEntries() {
    return this._showAllEntries;
  }
  set showAllEntries(value) {
    this._showAllEntries = coerceBooleanProperty(value);
  }
  _showAllEntries = false;
  set total(value) {
    this._total = value;
  }
  get total() {
    return this._total;
  }
  _total = 0;
  get page() {
    return this._page;
  }
  set page(value) {
    this._page = value;
    this.paginationChange.emit({
      page: this.page,
      entries: this.entries,
      total: this.total
    });
  }
  _page = 0;
  _isInitialized = false;
  firstVisibleItem = 1;
  lastVisibleItem = 0;
  activePageNumber = 1;
  display = "block";
  paginationChange = new EventEmitter();
  constructor() {
  }
  ngOnInit() {
    this._isInitialized = true;
    this._updateEntriesOptions();
  }
  getPaginationRangeText() {
    const startIndex = this.page * this.entries;
    const endIndex = Math.min(startIndex + this.entries, this.total);
    return `${this._total ? startIndex + 1 : 0} – ${endIndex} ${this.ofText} ${this.total}`;
  }
  isPreviousPageDisabled() {
    return this.page === 0;
  }
  isNextPageDisabled() {
    const allPages = this._getNumberOfPages();
    return this.page === allPages - 1 || allPages === 0;
  }
  _getNumberOfPages() {
    return Math.ceil(this.total / this.entries);
  }
  nextPage() {
    if (this.isNextPageDisabled()) {
      return;
    }
    this.page++;
  }
  previousPage() {
    if (this.isPreviousPageDisabled()) {
      return;
    }
    this.page--;
  }
  updateRowPerPageNumber(entries) {
    const startIndex = this.page * this.entries;
    if (entries === this.allText) {
      entries = this.total;
    }
    this.entries = entries;
    this.page = Math.floor(startIndex / entries) || 0;
  }
  _updateEntriesOptions() {
    const entriesDefault = 10;
    const hasEntriesOptions = this.entriesOptions.length !== 0;
    const firstOption = hasEntriesOptions && this.entriesOptions[0];
    if (!this.entries) {
      this.entries = firstOption ? firstOption : entriesDefault;
    }
    if (!this.entriesOptions.includes(this.entries) && !this.showAllEntries) {
      this.entriesOptions.push(this.entries);
      this.entriesOptions.sort((a, b) => a - b);
    }
  }
  static ngAcceptInputType_disabled;
  static ngAcceptInputType_prevButtonDisabled;
  static ngAcceptInputType_nextButtonDisabled;
  static ngAcceptInputType_showAllEntries;
  static ɵfac = function MdbTablePaginationComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbTablePaginationComponent)();
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbTablePaginationComponent,
    selectors: [["mdb-table-pagination"]],
    hostVars: 2,
    hostBindings: function MdbTablePaginationComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        ɵɵstyleProp("display", ctx.display);
      }
    },
    inputs: {
      allText: "allText",
      disabled: "disabled",
      entries: [2, "entries", "entries", numberAttribute],
      entriesOptions: "entriesOptions",
      nextButtonDisabled: "nextButtonDisabled",
      ofText: "ofText",
      prevButtonDisabled: "prevButtonDisabled",
      rowsPerPageText: "rowsPerPageText",
      showAllEntries: "showAllEntries",
      total: "total",
      page: "page"
    },
    outputs: {
      paginationChange: "paginationChange"
    },
    exportAs: ["mdbPagination"],
    features: [ɵɵInputTransformsFeature],
    decls: 15,
    vars: 14,
    consts: [[1, "datatable-pagination"], [1, "datatable-select-wrapper"], [1, "datatable-select-text"], [3, "selected", "value", "disabled"], [3, "value", 4, "ngFor", "ngForOf"], [3, "value", 4, "ngIf"], [1, "datatable-pagination-nav"], [1, "datatable-pagination-buttons"], ["type", "button", 1, "btn", "btn-link", "datatable-pagination-button", "datatable-pagination-left", 3, "click", "ngClass", "disabled"], [1, "fa", "fa-chevron-left"], ["type", "button", 1, "btn", "btn-link", "datatable-pagination-button", "datatable-pagination-right", 3, "click", "ngClass", "disabled"], [1, "fa", "fa-chevron-right"], [3, "value"]],
    template: function MdbTablePaginationComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵelementStart(0, "div", 0)(1, "div", 1)(2, "p", 2);
        ɵɵtext(3);
        ɵɵelementEnd();
        ɵɵelementStart(4, "mdb-form-control")(5, "mdb-select", 3);
        ɵɵlistener("selected", function MdbTablePaginationComponent_Template_mdb_select_selected_5_listener($event) {
          return ctx.updateRowPerPageNumber($event);
        });
        ɵɵtemplate(6, MdbTablePaginationComponent_mdb_option_6_Template, 2, 2, "mdb-option", 4)(7, MdbTablePaginationComponent_mdb_option_7_Template, 2, 2, "mdb-option", 5);
        ɵɵelementEnd()()();
        ɵɵelementStart(8, "div", 6);
        ɵɵtext(9);
        ɵɵelementEnd();
        ɵɵelementStart(10, "div", 7)(11, "button", 8);
        ɵɵlistener("click", function MdbTablePaginationComponent_Template_button_click_11_listener() {
          return ctx.previousPage();
        });
        ɵɵelement(12, "i", 9);
        ɵɵelementEnd();
        ɵɵelementStart(13, "button", 10);
        ɵɵlistener("click", function MdbTablePaginationComponent_Template_button_click_13_listener() {
          return ctx.nextPage();
        });
        ɵɵelement(14, "i", 11);
        ɵɵelementEnd()()();
      }
      if (rf & 2) {
        ɵɵadvance(3);
        ɵɵtextInterpolate1("", ctx.rowsPerPageText, ":");
        ɵɵadvance(2);
        ɵɵproperty("value", ctx.showAllEntries ? ctx.entries === ctx.total ? ctx.allText : ctx.entries : ctx.entries)("disabled", ctx.disabled);
        ɵɵadvance();
        ɵɵproperty("ngForOf", ctx.entriesOptions);
        ɵɵadvance();
        ɵɵproperty("ngIf", ctx.showAllEntries);
        ɵɵadvance(2);
        ɵɵtextInterpolate(ctx.getPaginationRangeText());
        ɵɵadvance(2);
        ɵɵproperty("ngClass", ɵɵpureFunction1(10, _c3, ctx.disabled || ctx.isPreviousPageDisabled() || ctx.prevButtonDisabled))("disabled", ctx.disabled || ctx.isPreviousPageDisabled() || ctx.prevButtonDisabled);
        ɵɵadvance(2);
        ɵɵproperty("ngClass", ɵɵpureFunction1(12, _c3, ctx.disabled || ctx.isNextPageDisabled() || ctx.nextButtonDisabled))("disabled", ctx.disabled || ctx.isNextPageDisabled() || ctx.nextButtonDisabled);
      }
    },
    dependencies: [NgClass, NgForOf, NgIf, MdbSelectComponent, MdbFormControlComponent, MdbOptionComponent],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbTablePaginationComponent, [{
    type: Component,
    args: [{
      selector: "mdb-table-pagination",
      exportAs: "mdbPagination",
      standalone: false,
      template: '<div class="datatable-pagination">\n  <div class="datatable-select-wrapper">\n    <p class="datatable-select-text">{{ rowsPerPageText }}:</p>\n    <mdb-form-control>\n      <mdb-select\n        [value]="showAllEntries ? (entries === total ? allText : entries) : entries"\n        (selected)="updateRowPerPageNumber($event)"\n        [disabled]="disabled"\n      >\n        <mdb-option *ngFor="let entry of entriesOptions" [value]="entry">{{ entry }}</mdb-option>\n        <mdb-option *ngIf="showAllEntries" [value]="allText">{{ allText }}</mdb-option>\n      </mdb-select>\n    </mdb-form-control>\n  </div>\n  <div class="datatable-pagination-nav">{{ getPaginationRangeText() }}</div>\n\n  <div class="datatable-pagination-buttons">\n    <button\n      type="button"\n      class="btn btn-link datatable-pagination-button datatable-pagination-left"\n      [ngClass]="{ disabled: disabled || isPreviousPageDisabled() || prevButtonDisabled }"\n      [disabled]="disabled || isPreviousPageDisabled() || prevButtonDisabled"\n      (click)="previousPage()"\n    >\n      <i class="fa fa-chevron-left"></i>\n    </button>\n\n    <button\n      type="button"\n      class="btn btn-link datatable-pagination-button datatable-pagination-right"\n      [ngClass]="{ disabled: disabled || isNextPageDisabled() || nextButtonDisabled }"\n      [disabled]="disabled || isNextPageDisabled() || nextButtonDisabled"\n      (click)="nextPage()"\n    >\n      <i class="fa fa-chevron-right"></i>\n    </button>\n  </div>\n</div>\n'
    }]
  }], () => [], {
    allText: [{
      type: Input
    }],
    disabled: [{
      type: Input
    }],
    entries: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    entriesOptions: [{
      type: Input
    }],
    nextButtonDisabled: [{
      type: Input
    }],
    ofText: [{
      type: Input
    }],
    prevButtonDisabled: [{
      type: Input
    }],
    rowsPerPageText: [{
      type: Input
    }],
    showAllEntries: [{
      type: Input
    }],
    total: [{
      type: Input
    }],
    page: [{
      type: Input
    }],
    display: [{
      type: HostBinding,
      args: ["style.display"]
    }],
    paginationChange: [{
      type: Output
    }]
  });
})();
var MdbTableModule = class _MdbTableModule {
  static ɵfac = function MdbTableModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbTableModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbTableModule,
    declarations: [MdbTablePaginationComponent, MdbTableSortDirective, MdbTableSortHeaderDirective, MdbTableDirective],
    imports: [CommonModule, MdbSelectModule, MdbFormsModule, FormsModule],
    exports: [MdbTablePaginationComponent, MdbTableSortDirective, MdbTableSortHeaderDirective, MdbTableDirective]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [CommonModule, MdbSelectModule, MdbFormsModule, FormsModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbTableModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, MdbSelectModule, MdbFormsModule, FormsModule],
      declarations: [MdbTablePaginationComponent, MdbTableSortDirective, MdbTableSortHeaderDirective, MdbTableDirective],
      exports: [MdbTablePaginationComponent, MdbTableSortDirective, MdbTableSortHeaderDirective, MdbTableDirective]
    }]
  }], null, null);
})();
export {
  MdbTableDirective,
  MdbTableModule,
  MdbTablePaginationComponent,
  MdbTableSortDirective,
  MdbTableSortHeaderDirective
};
//# sourceMappingURL=mdb-angular-ui-kit_table.js.map
