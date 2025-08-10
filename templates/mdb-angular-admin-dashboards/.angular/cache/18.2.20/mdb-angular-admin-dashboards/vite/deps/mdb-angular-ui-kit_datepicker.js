import {
  A11yModule,
  CdkTrapFocus
} from "./chunk-TGUK2NUR.js";
import "./chunk-CRN3UL4W.js";
import {
  Overlay,
  OverlayConfig,
  OverlayModule
} from "./chunk-FYO7SMRM.js";
import {
  DOWN_ARROW,
  END,
  ENTER,
  HOME,
  LEFT_ARROW,
  PAGE_DOWN,
  PAGE_UP,
  RIGHT_ARROW,
  SPACE,
  UP_ARROW
} from "./chunk-HKOFUEFD.js";
import {
  CdkPortalOutlet,
  ComponentPortal,
  PortalModule,
  TemplatePortal
} from "./chunk-DXX4B5SQ.js";
import "./chunk-SAQALQYL.js";
import "./chunk-W4G5VJTJ.js";
import {
  NG_VALUE_ACCESSOR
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
  DOCUMENT,
  DatePipe,
  NgClass,
  NgForOf,
  NgIf,
  NgSwitch,
  NgSwitchCase
} from "./chunk-4H25X24T.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Inject,
  InjectionToken,
  Input,
  NgModule,
  Output,
  Renderer2,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  ViewEncapsulation$1,
  forwardRef,
  setClassMetadata,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMapInterpolate1,
  ɵɵclassProp,
  ɵɵcontentQuery,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-HXWH6KZ3.js";
import {
  Subject,
  filter,
  fromEvent,
  merge,
  take,
  takeUntil
} from "./chunk-JJFP6CAS.js";
import {
  __spreadValues
} from "./chunk-WDMUDEB6.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-datepicker.mjs
var _c0 = ["datesContainer"];
function MdbDatepickerDayViewComponent_th_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "th", 5);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const day_r2 = ctx.$implicit;
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", day_r2, " ");
  }
}
function MdbDatepickerDayViewComponent_tr_6_td_1_div_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 9);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const day_r4 = ɵɵnextContext().$implicit;
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", day_r4.dayNumber, " ");
  }
}
function MdbDatepickerDayViewComponent_tr_6_td_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "td", 7);
    ɵɵpipe(1, "date");
    ɵɵlistener("click", function MdbDatepickerDayViewComponent_tr_6_td_1_Template_td_click_0_listener($event) {
      const day_r4 = ɵɵrestoreView(_r3).$implicit;
      const ctx_r4 = ɵɵnextContext(2);
      ctx_r4._selectDate(day_r4.date);
      return ɵɵresetView($event.stopPropagation());
    });
    ɵɵtemplate(2, MdbDatepickerDayViewComponent_tr_6_td_1_div_2_Template, 2, 1, "div", 8);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const day_r4 = ctx.$implicit;
    const ctx_r4 = ɵɵnextContext(2);
    ɵɵclassProp("selected", ctx_r4._isSameDate(day_r4.date, ctx_r4.selectedDate))("focused", ctx_r4._isSameDate(day_r4.date, ctx_r4.activeDate))("disabled", day_r4.disabled || !day_r4.currentMonth)("current", day_r4.isToday);
    ɵɵattribute("aria-selected", ctx_r4._isSameDate(day_r4.date, ctx_r4.selectedDate))("aria-label", ɵɵpipeBind2(1, 12, day_r4.date, "EEEE, MMMM d, y"))("aria-disabled", day_r4.disabled);
    ɵɵadvance(2);
    ɵɵproperty("ngIf", day_r4.currentMonth);
  }
}
function MdbDatepickerDayViewComponent_tr_6_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "tr");
    ɵɵtemplate(1, MdbDatepickerDayViewComponent_tr_6_td_1_Template, 3, 15, "td", 6);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const date_r6 = ctx.$implicit;
    ɵɵadvance();
    ɵɵproperty("ngForOf", date_r6);
  }
}
var _c1 = ["monthsContainer"];
function MdbDatepickerMonthViewComponent_tr_3_td_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "td", 5);
    ɵɵlistener("click", function MdbDatepickerMonthViewComponent_tr_3_td_1_Template_td_click_0_listener($event) {
      const month_r3 = ɵɵrestoreView(_r2).$implicit;
      const ctx_r3 = ɵɵnextContext(2);
      ctx_r3._selectMonth(month_r3.index);
      return ɵɵresetView($event.stopPropagation());
    });
    ɵɵelementStart(1, "div", 6);
    ɵɵtext(2);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const month_r3 = ctx.$implicit;
    const ctx_r3 = ɵɵnextContext(2);
    ɵɵclassProp("selected", month_r3.index === ctx_r3.selectedMonth && month_r3.year === ctx_r3.selectedYear)("focused", ctx_r3.isActive(month_r3.index))("disabled", month_r3.disabled)("current", month_r3.current);
    ɵɵattribute("aria-label", month_r3.label)("aria-disabled", month_r3.disabled);
    ɵɵadvance(2);
    ɵɵtextInterpolate1(" ", month_r3.name, " ");
  }
}
function MdbDatepickerMonthViewComponent_tr_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "tr");
    ɵɵtemplate(1, MdbDatepickerMonthViewComponent_tr_3_td_1_Template, 3, 11, "td", 4);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const monthsRow_r5 = ctx.$implicit;
    ɵɵadvance();
    ɵɵproperty("ngForOf", monthsRow_r5);
  }
}
var _c2 = ["yearsContainer"];
function MdbDatepickerYearViewComponent_tr_3_td_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "td", 5);
    ɵɵlistener("click", function MdbDatepickerYearViewComponent_tr_3_td_1_Template_td_click_0_listener($event) {
      const year_r3 = ɵɵrestoreView(_r2).$implicit;
      const ctx_r3 = ɵɵnextContext(2);
      ctx_r3._selectYear(year_r3.name);
      return ɵɵresetView($event.stopPropagation());
    });
    ɵɵelementStart(1, "div", 6);
    ɵɵtext(2);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const year_r3 = ctx.$implicit;
    const ctx_r3 = ɵɵnextContext(2);
    ɵɵclassProp("disabled", year_r3.disabled)("selected", year_r3.name === ctx_r3.selectedYear)("current", year_r3.current)("focused", ctx_r3.isActive(year_r3.name));
    ɵɵattribute("aria-label", year_r3.name)("aria-disabled", year_r3.disabled);
    ɵɵadvance(2);
    ɵɵtextInterpolate1(" ", year_r3.name, " ");
  }
}
function MdbDatepickerYearViewComponent_tr_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "tr");
    ɵɵtemplate(1, MdbDatepickerYearViewComponent_tr_3_td_1_Template, 3, 11, "td", 4);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const yearsRow_r5 = ctx.$implicit;
    ɵɵadvance();
    ɵɵproperty("ngForOf", yearsRow_r5);
  }
}
var _c3 = (a0, a1) => ({
  "datepicker-modal-container": a0,
  "datepicker-dropdown-container": a1
});
function MdbDatepickerContentComponent_ng_container_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 15)(1, "div", 16)(2, "span", 17);
    ɵɵtext(3);
    ɵɵelementEnd()();
    ɵɵelementStart(4, "div", 18)(5, "span", 19);
    ɵɵtext(6);
    ɵɵelementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext(2);
    ɵɵadvance(3);
    ɵɵtextInterpolate(ctx_r0.datepicker.options.title);
    ɵɵadvance(3);
    ɵɵtextInterpolate(ctx_r0.datepicker._headerDate);
  }
}
function MdbDatepickerContentComponent_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtemplate(1, MdbDatepickerContentComponent_ng_container_1_div_1_Template, 7, 2, "div", 14);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("ngIf", !ctx_r0.datepicker.inline);
  }
}
function MdbDatepickerContentComponent_ng_template_2_ng_template_0_Template(rf, ctx) {
}
function MdbDatepickerContentComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtemplate(0, MdbDatepickerContentComponent_ng_template_2_ng_template_0_Template, 0, 0, "ng-template", 20);
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵproperty("cdkPortalOutlet", ctx_r0.datepicker.headerRef);
  }
}
function MdbDatepickerContentComponent_mdb_datepicker_day_view_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "mdb-datepicker-day-view", 21);
    ɵɵtwoWayListener("activeDateChange", function MdbDatepickerContentComponent_mdb_datepicker_day_view_12_Template_mdb_datepicker_day_view_activeDateChange_0_listener($event) {
      ɵɵrestoreView(_r2);
      const ctx_r0 = ɵɵnextContext();
      ɵɵtwoWayBindingSet(ctx_r0.datepicker._activeDate, $event) || (ctx_r0.datepicker._activeDate = $event);
      return ɵɵresetView($event);
    });
    ɵɵlistener("dateSelected", function MdbDatepickerContentComponent_mdb_datepicker_day_view_12_Template_mdb_datepicker_day_view_dateSelected_0_listener($event) {
      ɵɵrestoreView(_r2);
      const ctx_r0 = ɵɵnextContext();
      return ɵɵresetView(ctx_r0.onDateSelect($event));
    });
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵtwoWayProperty("activeDate", ctx_r0.datepicker._activeDate);
    ɵɵproperty("selectedDate", ctx_r0.datepicker._selectedDate)("startDay", ctx_r0.datepicker.startDay)("options", ctx_r0.datepicker.options)("minDate", ctx_r0.datepicker.minDate)("maxDate", ctx_r0.datepicker.maxDate)("filter", ctx_r0.datepicker.filter);
  }
}
function MdbDatepickerContentComponent_mdb_datepicker_year_view_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "mdb-datepicker-year-view", 22);
    ɵɵtwoWayListener("activeDateChange", function MdbDatepickerContentComponent_mdb_datepicker_year_view_13_Template_mdb_datepicker_year_view_activeDateChange_0_listener($event) {
      ɵɵrestoreView(_r3);
      const ctx_r0 = ɵɵnextContext();
      ɵɵtwoWayBindingSet(ctx_r0.datepicker._activeDate, $event) || (ctx_r0.datepicker._activeDate = $event);
      return ɵɵresetView($event);
    });
    ɵɵlistener("yearSelected", function MdbDatepickerContentComponent_mdb_datepicker_year_view_13_Template_mdb_datepicker_year_view_yearSelected_0_listener($event) {
      ɵɵrestoreView(_r3);
      const ctx_r0 = ɵɵnextContext();
      return ɵɵresetView(ctx_r0.onYearSelect($event));
    });
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵtwoWayProperty("activeDate", ctx_r0.datepicker._activeDate);
    ɵɵproperty("minDate", ctx_r0.datepicker.minDate)("maxDate", ctx_r0.datepicker.maxDate)("selectedYear", ctx_r0.datepicker._selectedYear);
  }
}
function MdbDatepickerContentComponent_mdb_datepicker_month_view_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "mdb-datepicker-month-view", 23);
    ɵɵtwoWayListener("activeDateChange", function MdbDatepickerContentComponent_mdb_datepicker_month_view_14_Template_mdb_datepicker_month_view_activeDateChange_0_listener($event) {
      ɵɵrestoreView(_r4);
      const ctx_r0 = ɵɵnextContext();
      ɵɵtwoWayBindingSet(ctx_r0.datepicker._activeDate, $event) || (ctx_r0.datepicker._activeDate = $event);
      return ɵɵresetView($event);
    });
    ɵɵlistener("monthSelected", function MdbDatepickerContentComponent_mdb_datepicker_month_view_14_Template_mdb_datepicker_month_view_monthSelected_0_listener($event) {
      ɵɵrestoreView(_r4);
      const ctx_r0 = ɵɵnextContext();
      return ɵɵresetView(ctx_r0.onMonthSelect($event));
    });
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵtwoWayProperty("activeDate", ctx_r0.datepicker._activeDate);
    ɵɵproperty("selectedMonth", ctx_r0.datepicker._selectedMonth)("selectedYear", ctx_r0.datepicker._selectedYear)("options", ctx_r0.datepicker.options)("minDate", ctx_r0.datepicker.minDate)("maxDate", ctx_r0.datepicker.maxDate);
  }
}
function MdbDatepickerContentComponent_div_15_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 28);
    ɵɵlistener("click", function MdbDatepickerContentComponent_div_15_button_1_Template_button_click_0_listener() {
      ɵɵrestoreView(_r5);
      const ctx_r0 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r0.datepicker._handleClearClick());
    });
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext(2);
    ɵɵattribute("aria-label", ctx_r0.datepicker.options.clearBtnLabel);
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r0.datepicker.options.clearBtnText, " ");
  }
}
function MdbDatepickerContentComponent_div_15_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 29);
    ɵɵlistener("click", function MdbDatepickerContentComponent_div_15_button_2_Template_button_click_0_listener() {
      ɵɵrestoreView(_r6);
      const ctx_r0 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r0.datepicker._handleCancelClick());
    });
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext(2);
    ɵɵattribute("aria-label", ctx_r0.datepicker.options.cancelBtnLabel);
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r0.datepicker.options.cancelBtnText, " ");
  }
}
function MdbDatepickerContentComponent_div_15_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 30);
    ɵɵlistener("click", function MdbDatepickerContentComponent_div_15_button_3_Template_button_click_0_listener() {
      ɵɵrestoreView(_r7);
      const ctx_r0 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r0.datepicker._handleOkClick());
    });
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext(2);
    ɵɵattribute("aria-label", ctx_r0.datepicker.options.okBtnLabel);
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r0.datepicker.options.okBtnText, " ");
  }
}
function MdbDatepickerContentComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 24);
    ɵɵtemplate(1, MdbDatepickerContentComponent_div_15_button_1_Template, 2, 2, "button", 25)(2, MdbDatepickerContentComponent_div_15_button_2_Template, 2, 2, "button", 26)(3, MdbDatepickerContentComponent_div_15_button_3_Template, 2, 2, "button", 27);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("ngIf", !ctx_r0.datepicker.removeClearBtn);
    ɵɵadvance();
    ɵɵproperty("ngIf", !ctx_r0.datepicker.removeCancelBtn);
    ɵɵadvance();
    ɵɵproperty("ngIf", !ctx_r0.datepicker.removeOkBtn);
  }
}
var _c4 = ["button"];
function MdbDatepickerToggleComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵelement(1, "i");
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵclassMapInterpolate1("", ctx_r0.icon, " datepicker-toggle-icon");
  }
}
function MdbDatepickerToggleComponent_ng_template_3_ng_template_0_Template(rf, ctx) {
}
function MdbDatepickerToggleComponent_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtemplate(0, MdbDatepickerToggleComponent_ng_template_3_ng_template_0_Template, 0, 0, "ng-template", 4);
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵproperty("cdkPortalOutlet", ctx_r0.iconRef);
  }
}
var YEARS_IN_ROW = 4;
var YEARS_IN_VIEW = 24;
var MONTHS_IN_ROW = 4;
function getDate(date) {
  return date.getDate();
}
function getDayNumber(date) {
  return date.getDay();
}
function getMonth(date) {
  return date.getMonth();
}
function getYear(date) {
  return date.getFullYear();
}
function isFullYearFormat(format) {
  return format.toLowerCase().includes("yyyy");
}
function getFirstDayOfWeek(year, month, startDay) {
  const firstDayIndex = startDay;
  const sundayIndex = firstDayIndex > 0 ? 7 - firstDayIndex : 0;
  const date = new Date(year, month);
  const index = date.getDay() + sundayIndex;
  const newIndex = index >= 7 ? index - 7 : index;
  return newIndex;
}
function getDaysInMonth(date) {
  return getMonthEnd(date).getDate();
}
function getMonthEnd(date) {
  return createDate(date.getFullYear(), date.getMonth() + 1, 0);
}
function getToday() {
  return /* @__PURE__ */ new Date();
}
function addYears(date, years) {
  return addMonths(date, years * 12);
}
function addMonths(date, months) {
  const month = createDate(date.getFullYear(), date.getMonth() + months, date.getDate());
  const dayOfPreviousMonth = getDate(date);
  const dayOfNewMonth = getDate(month);
  if (dayOfPreviousMonth !== dayOfNewMonth) {
    month.setDate(0);
  }
  return month;
}
function addDays(date, days) {
  return createDate(date.getFullYear(), date.getMonth(), date.getDate() + days);
}
function createDate(year, month, day) {
  const result = new Date(year, month, day);
  if (year >= 0 && year < 100) {
    result.setFullYear(result.getFullYear() - 1900);
  }
  return result;
}
function isValidDate(date) {
  return !Number.isNaN(date.getTime());
}
function compareDates(date1, date2) {
  return getYear(date1) - getYear(date2) || getMonth(date1) - getMonth(date2) || getDate(date1) - getDate(date2);
}
function isSameDate(date1, date2) {
  date1.setHours(0, 0, 0, 0);
  date2.setHours(0, 0, 0, 0);
  return date1.getTime() === date2.getTime();
}
function getYearsOffset(activeDate, yearsInView, minDate, maxDate) {
  const activeYear = getYear(activeDate);
  const yearsDifference = activeYear - getStartYear(yearsInView, minDate, maxDate);
  return modulo(yearsDifference, yearsInView);
}
function modulo(a, b) {
  return (a % b + b) % b;
}
function getStartYear(yearsInView, minDate, maxDate) {
  let startYear = 0;
  if (maxDate) {
    const maxYear = getYear(maxDate);
    startYear = maxYear - yearsInView + 1;
  } else if (minDate) {
    startYear = getYear(minDate);
  }
  return startYear;
}
function isDateDisabled(date, minDate, maxDate, filter2) {
  const isBeforeMin = minDate && compareDates(date, minDate) <= 0;
  const isAfterMax = maxDate && compareDates(date, maxDate) >= 0;
  const isDisabled = filter2 && filter2(date) === false;
  return isBeforeMin || isAfterMax || isDisabled;
}
function isMonthDisabled(month, year, minDate, maxDate) {
  const maxYear = maxDate && getYear(maxDate);
  const maxMonth = maxDate && getMonth(maxDate);
  const minYear = minDate && getYear(minDate);
  const minMonth = minDate && getMonth(minDate);
  const isMonthAndYearAfterMax = maxMonth && maxYear && (year > maxYear || year === maxYear && month > maxMonth);
  const isMonthAndYearBeforeMin = minMonth && minYear && (year < minYear || year === minYear && month < minMonth);
  return isMonthAndYearAfterMax || isMonthAndYearBeforeMin;
}
function isYearDisabled(year, minDate, maxDate) {
  const min = minDate && getYear(minDate);
  const max = maxDate && getYear(maxDate);
  const isAfterMax = max && year > max;
  const isBeforeMin = min && year < min;
  return isAfterMax || isBeforeMin;
}
function isNextDateDisabled(activeDate, view, yearsInView, minDate, maxDate) {
  return maxDate && areDatesInSameView(activeDate, maxDate, view, yearsInView, minDate, maxDate);
}
function isPreviousDateDisabled(activeDate, view, yearsInView, minDate, maxDate) {
  return minDate && areDatesInSameView(activeDate, minDate, view, yearsInView, minDate, maxDate);
}
function areDatesInSameView(date1, date2, view, yearsInView, minDate, maxDate) {
  if (view === "days") {
    return getYear(date1) === getYear(date2) && getMonth(date1) === getMonth(date2);
  }
  if (view === "months") {
    return getYear(date1) === getYear(date2);
  }
  if (view === "years") {
    const startYear = getStartYear(yearsInView, minDate, maxDate);
    return Math.floor((getYear(date1) - startYear) / yearsInView) === Math.floor((getYear(date2) - startYear) / yearsInView);
  }
  return false;
}
var MdbDatepickerDayViewComponent = class _MdbDatepickerDayViewComponent {
  datesContainer;
  selectedDate;
  minDate;
  maxDate;
  filter;
  startDay;
  get activeDate() {
    return this._activeDate;
  }
  set activeDate(date) {
    const oldActiveDate = this._activeDate;
    this._activeDate = date;
    if (this._isInitialized) {
      if (!areDatesInSameView(oldActiveDate, date, "days", YEARS_IN_VIEW, this.minDate, this.maxDate)) {
        this.dates = this._generateDayView(date);
      }
    }
  }
  _activeDate;
  options;
  dateSelected = new EventEmitter();
  activeDateChange = new EventEmitter();
  dates;
  weekdays;
  _isInitialized = false;
  ngOnInit() {
    this.init();
  }
  init() {
    this.dates = this._generateDayView(this.activeDate);
    this.weekdays = this._getWeekdays(this.startDay);
    this._isInitialized = true;
    setTimeout(() => {
      this.datesContainer.nativeElement.focus();
    }, 0);
  }
  _generateDayView(activeDate) {
    const dates = [];
    const month = getMonth(activeDate);
    const previousMonth = getMonth(addMonths(activeDate, -1));
    const nextMonth = getMonth(addMonths(activeDate, 1));
    const year = getYear(activeDate);
    const firstDay = getFirstDayOfWeek(year, month, this.startDay);
    const daysInMonth = getDaysInMonth(activeDate);
    const daysInPreviousMonth = getDaysInMonth(addMonths(activeDate, -1));
    const daysInWeek = 7;
    let dayNumber = 1;
    let isCurrentMonth = false;
    for (let i = 1; i < daysInWeek; i++) {
      const week = [];
      if (i === 1) {
        const previousMonthDay = daysInPreviousMonth - firstDay + 1;
        for (let j = previousMonthDay; j <= daysInPreviousMonth; j++) {
          const date = createDate(year, previousMonth, j);
          week.push({
            date,
            currentMonth: isCurrentMonth,
            isToday: isSameDate(date, getToday()),
            dayNumber: getDate(date),
            disabled: isDateDisabled(date, this.minDate, this.maxDate, this.filter)
          });
        }
        isCurrentMonth = true;
        const daysLeft = daysInWeek - week.length;
        for (let j = 0; j < daysLeft; j++) {
          const date = createDate(year, month, dayNumber);
          week.push({
            date,
            currentMonth: isCurrentMonth,
            isToday: isSameDate(date, getToday()),
            dayNumber: getDate(date),
            disabled: isDateDisabled(date, this.minDate, this.maxDate, this.filter)
          });
          dayNumber++;
        }
      } else {
        for (let j = 1; j < 8; j++) {
          if (dayNumber > daysInMonth) {
            dayNumber = 1;
            isCurrentMonth = false;
          }
          const date = createDate(year, isCurrentMonth ? month : nextMonth, dayNumber);
          week.push({
            date,
            currentMonth: isCurrentMonth,
            isToday: isSameDate(date, getToday()),
            dayNumber: getDate(date),
            disabled: isDateDisabled(date, this.minDate, this.maxDate, this.filter)
          });
          dayNumber++;
        }
      }
      dates.push(week);
    }
    return dates;
  }
  _getWeekdays(startDay) {
    const weekdays = this.options.weekdaysNarrow;
    const sortedWeekdays = weekdays.slice(startDay).concat(weekdays.slice(0, startDay));
    return startDay !== 0 ? sortedWeekdays : weekdays;
  }
  _handleDaysViewKeydown(event) {
    const isRTL = false;
    switch (event.keyCode) {
      case LEFT_ARROW:
        this.activeDate = addDays(this.activeDate, isRTL ? 1 : -1);
        break;
      case RIGHT_ARROW:
        this.activeDate = addDays(this.activeDate, isRTL ? -1 : 1);
        break;
      case UP_ARROW:
        this.activeDate = addDays(this.activeDate, -7);
        break;
      case DOWN_ARROW:
        this.activeDate = addDays(this.activeDate, 7);
        break;
      case HOME:
        this.activeDate = addDays(this.activeDate, 1 - getDate(this.activeDate));
        break;
      case END:
        this.activeDate = addDays(this.activeDate, getDaysInMonth(this.activeDate) - getDate(this.activeDate));
        break;
      case PAGE_UP:
        this.activeDate = addMonths(this._activeDate, -1);
        break;
      case PAGE_DOWN:
        this.activeDate = addMonths(this._activeDate, 1);
        break;
      case ENTER:
      case SPACE:
        this.dateSelected.emit(this._activeDate);
        event.preventDefault();
        return;
      default:
        return;
    }
    this.activeDateChange.emit(this._activeDate);
    event.preventDefault();
  }
  _isSameDate(date, selectedDate) {
    if (!selectedDate) {
      return;
    }
    return isSameDate(date, selectedDate);
  }
  _selectDate(date) {
    this.dateSelected.emit(date);
  }
  static ɵfac = function MdbDatepickerDayViewComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbDatepickerDayViewComponent)();
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbDatepickerDayViewComponent,
    selectors: [["mdb-datepicker-day-view"]],
    viewQuery: function MdbDatepickerDayViewComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(_c0, 7);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.datesContainer = _t.first);
      }
    },
    inputs: {
      selectedDate: "selectedDate",
      minDate: "minDate",
      maxDate: "maxDate",
      filter: "filter",
      startDay: "startDay",
      activeDate: "activeDate",
      options: "options"
    },
    outputs: {
      dateSelected: "dateSelected",
      activeDateChange: "activeDateChange"
    },
    decls: 7,
    vars: 3,
    consts: [["datesContainer", ""], [1, "datepicker-table"], ["class", "datepicker-day-heading", "scope", "col", 4, "ngFor", "ngForOf"], [1, "datepicker-table-body", 3, "keydown", "tabindex"], [4, "ngFor", "ngForOf"], ["scope", "col", 1, "datepicker-day-heading"], ["class", "datepicker-cell datepicker-small-cell datepicker-day-cell", 3, "selected", "focused", "disabled", "current", "click", 4, "ngFor", "ngForOf"], [1, "datepicker-cell", "datepicker-small-cell", "datepicker-day-cell", 3, "click"], ["class", "datepicker-cell-content datepicker-small-cell-content", 4, "ngIf"], [1, "datepicker-cell-content", "datepicker-small-cell-content"]],
    template: function MdbDatepickerDayViewComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = ɵɵgetCurrentView();
        ɵɵelementStart(0, "table", 1)(1, "thead")(2, "tr");
        ɵɵtemplate(3, MdbDatepickerDayViewComponent_th_3_Template, 2, 1, "th", 2);
        ɵɵelementEnd()();
        ɵɵelementStart(4, "tbody", 3, 0);
        ɵɵlistener("keydown", function MdbDatepickerDayViewComponent_Template_tbody_keydown_4_listener($event) {
          ɵɵrestoreView(_r1);
          return ɵɵresetView(ctx._handleDaysViewKeydown($event));
        });
        ɵɵtemplate(6, MdbDatepickerDayViewComponent_tr_6_Template, 2, 1, "tr", 4);
        ɵɵelementEnd()();
      }
      if (rf & 2) {
        ɵɵadvance(3);
        ɵɵproperty("ngForOf", ctx.weekdays);
        ɵɵadvance();
        ɵɵproperty("tabindex", 0);
        ɵɵadvance(2);
        ɵɵproperty("ngForOf", ctx.dates);
      }
    },
    dependencies: [NgForOf, NgIf, DatePipe],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbDatepickerDayViewComponent, [{
    type: Component,
    args: [{
      selector: "mdb-datepicker-day-view",
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false,
      template: `<table class="datepicker-table">
  <thead>
    <tr>
      <th class="datepicker-day-heading" scope="col" *ngFor="let day of weekdays">
        {{ day }}
      </th>
    </tr>
  </thead>
  <tbody
    #datesContainer
    class="datepicker-table-body"
    (keydown)="_handleDaysViewKeydown($event)"
    [tabindex]="0"
  >
    <tr *ngFor="let date of dates">
      <td
        class="datepicker-cell datepicker-small-cell datepicker-day-cell"
        [class.selected]="_isSameDate(day.date, selectedDate)"
        [class.focused]="_isSameDate(day.date, activeDate)"
        [class.disabled]="day.disabled || !day.currentMonth"
        [class.current]="day.isToday"
        [attr.aria-selected]="_isSameDate(day.date, selectedDate)"
        [attr.aria-label]="day.date | date : 'EEEE, MMMM d, y'"
        [attr.aria-disabled]="day.disabled"
        *ngFor="let day of date"
        (click)="_selectDate(day.date); $event.stopPropagation()"
      >
        <div class="datepicker-cell-content datepicker-small-cell-content" *ngIf="day.currentMonth">
          {{ day.dayNumber }}
        </div>
      </td>
    </tr>
  </tbody>
</table>
`
    }]
  }], null, {
    datesContainer: [{
      type: ViewChild,
      args: ["datesContainer", {
        static: true
      }]
    }],
    selectedDate: [{
      type: Input
    }],
    minDate: [{
      type: Input
    }],
    maxDate: [{
      type: Input
    }],
    filter: [{
      type: Input
    }],
    startDay: [{
      type: Input
    }],
    activeDate: [{
      type: Input
    }],
    options: [{
      type: Input
    }],
    dateSelected: [{
      type: Output
    }],
    activeDateChange: [{
      type: Output
    }]
  });
})();
var MdbDatepickerMonthViewComponent = class _MdbDatepickerMonthViewComponent {
  monthsContainer;
  options;
  minDate;
  maxDate;
  get activeDate() {
    return this._activeDate;
  }
  set activeDate(date) {
    const oldActiveDate = this._activeDate;
    this._activeDate = date;
    if (this._isInitialized && date) {
      if (!areDatesInSameView(oldActiveDate, date, "months", YEARS_IN_VIEW, this.minDate, this.maxDate)) {
        this.months = this._generateMonthsView(this.options, MONTHS_IN_ROW);
      }
    }
  }
  _activeDate;
  selectedMonth;
  selectedYear;
  monthSelected = new EventEmitter();
  activeDateChange = new EventEmitter();
  months;
  _isInitialized = false;
  ngOnInit() {
    this._init();
  }
  _init() {
    this.months = this._generateMonthsView(this.options, MONTHS_IN_ROW);
    this._isInitialized = true;
    setTimeout(() => {
      this.monthsContainer.nativeElement.focus();
    }, 0);
  }
  _generateMonthsView(options, monthsInRow) {
    const months = [];
    const currentMonth = getMonth(getToday());
    const currentYear = getYear(getToday());
    const activeYear = getYear(this.activeDate);
    let row = [];
    for (let i = 0; i < options.monthsShort.length; i++) {
      row.push({
        name: options.monthsShort[i],
        index: i,
        year: activeYear,
        disabled: isMonthDisabled(i, activeYear, this.minDate, this.maxDate),
        current: i === currentMonth && activeYear === currentYear,
        label: `${options.monthsShort[i]}, ${activeYear}`
      });
      if (row.length === monthsInRow) {
        const monthsRow = row;
        months.push(monthsRow);
        row = [];
      }
    }
    return months;
  }
  _handleMonthsViewKeydown(event) {
    const isRTL = false;
    switch (event.keyCode) {
      case LEFT_ARROW:
        this.activeDate = addMonths(this.activeDate, isRTL ? 1 : -1);
        break;
      case RIGHT_ARROW:
        this.activeDate = addMonths(this.activeDate, isRTL ? -1 : 1);
        break;
      case UP_ARROW:
        this.activeDate = addMonths(this.activeDate, -4);
        break;
      case DOWN_ARROW:
        this.activeDate = addMonths(this.activeDate, 4);
        break;
      case HOME:
        this.activeDate = addMonths(this.activeDate, -getMonth(this.activeDate));
        break;
      case END:
        this.activeDate = addMonths(this.activeDate, 11 - getMonth(this.activeDate));
        break;
      case PAGE_UP:
        this.activeDate = addYears(this.activeDate, -1);
        break;
      case PAGE_DOWN:
        this.activeDate = addYears(this.activeDate, 1);
        break;
      case ENTER:
      case SPACE:
        const activeMonth = getMonth(this.activeDate);
        this._selectMonth(activeMonth);
        return;
      default:
        return;
    }
    this.activeDateChange.emit(this.activeDate);
    event.preventDefault();
  }
  _selectMonth(month) {
    this.monthSelected.emit(month);
  }
  isActive(index) {
    return getMonth(this.activeDate) === index;
  }
  static ɵfac = function MdbDatepickerMonthViewComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbDatepickerMonthViewComponent)();
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbDatepickerMonthViewComponent,
    selectors: [["mdb-datepicker-month-view"]],
    viewQuery: function MdbDatepickerMonthViewComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.monthsContainer = _t.first);
      }
    },
    inputs: {
      options: "options",
      minDate: "minDate",
      maxDate: "maxDate",
      activeDate: "activeDate",
      selectedMonth: "selectedMonth",
      selectedYear: "selectedYear"
    },
    outputs: {
      monthSelected: "monthSelected",
      activeDateChange: "activeDateChange"
    },
    decls: 4,
    vars: 2,
    consts: [["monthsContainer", ""], [1, "datepicker-table"], [1, "datepicker-table-body", 3, "keydown", "tabindex"], [4, "ngFor", "ngForOf"], ["class", "datepicker-cell datepicker-large-cell datepicker-month-cell", 3, "selected", "focused", "disabled", "current", "click", 4, "ngFor", "ngForOf"], [1, "datepicker-cell", "datepicker-large-cell", "datepicker-month-cell", 3, "click"], [1, "datepicker-cell-content", "datepicker-large-cell-content"]],
    template: function MdbDatepickerMonthViewComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = ɵɵgetCurrentView();
        ɵɵelementStart(0, "table", 1)(1, "tbody", 2, 0);
        ɵɵlistener("keydown", function MdbDatepickerMonthViewComponent_Template_tbody_keydown_1_listener($event) {
          ɵɵrestoreView(_r1);
          return ɵɵresetView(ctx._handleMonthsViewKeydown($event));
        });
        ɵɵtemplate(3, MdbDatepickerMonthViewComponent_tr_3_Template, 2, 1, "tr", 3);
        ɵɵelementEnd()();
      }
      if (rf & 2) {
        ɵɵadvance();
        ɵɵproperty("tabindex", 0);
        ɵɵadvance(2);
        ɵɵproperty("ngForOf", ctx.months);
      }
    },
    dependencies: [NgForOf],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbDatepickerMonthViewComponent, [{
    type: Component,
    args: [{
      selector: "mdb-datepicker-month-view",
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false,
      template: '<table class="datepicker-table">\n  <tbody\n    #monthsContainer\n    class="datepicker-table-body"\n    (keydown)="_handleMonthsViewKeydown($event)"\n    [tabindex]="0"\n  >\n    <tr *ngFor="let monthsRow of months">\n      <td\n        class="datepicker-cell datepicker-large-cell datepicker-month-cell"\n        [class.selected]="month.index === selectedMonth && month.year === selectedYear"\n        [class.focused]="isActive(month.index)"\n        [class.disabled]="month.disabled"\n        [class.current]="month.current"\n        [attr.aria-label]="month.label"\n        [attr.aria-disabled]="month.disabled"\n        *ngFor="let month of monthsRow"\n        (click)="_selectMonth(month.index); $event.stopPropagation()"\n      >\n        <div class="datepicker-cell-content datepicker-large-cell-content">\n          {{ month.name }}\n        </div>\n      </td>\n    </tr>\n  </tbody>\n</table>\n'
    }]
  }], null, {
    monthsContainer: [{
      type: ViewChild,
      args: ["monthsContainer", {
        static: true
      }]
    }],
    options: [{
      type: Input
    }],
    minDate: [{
      type: Input
    }],
    maxDate: [{
      type: Input
    }],
    activeDate: [{
      type: Input
    }],
    selectedMonth: [{
      type: Input
    }],
    selectedYear: [{
      type: Input
    }],
    monthSelected: [{
      type: Output
    }],
    activeDateChange: [{
      type: Output
    }]
  });
})();
var MdbDatepickerYearViewComponent = class _MdbDatepickerYearViewComponent {
  yearsContainer;
  get activeDate() {
    return this._activeDate;
  }
  set activeDate(date) {
    const oldActiveDate = this._activeDate;
    this._activeDate = date;
    if (this._isInitialized && date) {
      if (!areDatesInSameView(oldActiveDate, date, "years", YEARS_IN_VIEW, this.minDate, this.maxDate)) {
        this.years = this._generateYearsView(date, YEARS_IN_VIEW, YEARS_IN_ROW);
      }
    }
  }
  _activeDate;
  yearSelected = new EventEmitter();
  activeDateChange = new EventEmitter();
  minDate;
  maxDate;
  selectedYear;
  options;
  years;
  _isInitialized = false;
  ngOnInit() {
    this.years = this._generateYearsView(this._activeDate, YEARS_IN_VIEW, YEARS_IN_ROW);
    this._isInitialized = true;
    setTimeout(() => {
      this.yearsContainer.nativeElement.focus();
    }, 0);
  }
  _generateYearsView(date, yearsInView, yearsInRow) {
    const years = [];
    const activeYear = getYear(date);
    const currentYear = getYear(getToday());
    const yearsOffset = getYearsOffset(date, yearsInView, this.minDate, this.maxDate);
    const firstYearInView = activeYear - yearsOffset;
    let row = [];
    for (let i = 0; i < yearsInView; i++) {
      const year = firstYearInView + i;
      row.push({
        name: year,
        current: currentYear === year,
        disabled: isYearDisabled(year, this.minDate, this.maxDate)
      });
      if (row.length === yearsInRow) {
        const yearsRow = row;
        years.push(yearsRow);
        row = [];
      }
    }
    return years;
  }
  _handleYearsViewKeydown(event) {
    const isRTL = false;
    switch (event.keyCode) {
      case LEFT_ARROW:
        this._activeDate = addYears(this.activeDate, isRTL ? 1 : -1);
        break;
      case RIGHT_ARROW:
        this._activeDate = addYears(this.activeDate, isRTL ? -1 : 1);
        break;
      case UP_ARROW:
        this._activeDate = addYears(this.activeDate, -YEARS_IN_ROW);
        break;
      case DOWN_ARROW:
        this._activeDate = addYears(this.activeDate, YEARS_IN_ROW);
        break;
      case HOME:
        this._activeDate = addYears(this.activeDate, -getYearsOffset(this.activeDate, YEARS_IN_VIEW, this.minDate, this.maxDate));
        break;
      case END:
        this._activeDate = addYears(this._activeDate, YEARS_IN_VIEW - getYearsOffset(this.activeDate, YEARS_IN_VIEW, this.minDate, this.maxDate) - 1);
        break;
      case PAGE_UP:
        this._activeDate = addYears(this.activeDate, -YEARS_IN_VIEW);
        break;
      case PAGE_DOWN:
        this._activeDate = addYears(this.activeDate, YEARS_IN_VIEW);
        break;
      case ENTER:
      case SPACE:
        const activeYear = getYear(this.activeDate);
        this._selectYear(activeYear);
        return;
      default:
        return;
    }
    this.activeDateChange.emit(this.activeDate);
    event.preventDefault();
  }
  _selectYear(year) {
    this.yearSelected.emit(year);
  }
  isActive(year) {
    return getYear(this._activeDate) === year;
  }
  static ɵfac = function MdbDatepickerYearViewComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbDatepickerYearViewComponent)();
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbDatepickerYearViewComponent,
    selectors: [["mdb-datepicker-year-view"]],
    viewQuery: function MdbDatepickerYearViewComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.yearsContainer = _t.first);
      }
    },
    inputs: {
      activeDate: "activeDate",
      minDate: "minDate",
      maxDate: "maxDate",
      selectedYear: "selectedYear",
      options: "options"
    },
    outputs: {
      yearSelected: "yearSelected",
      activeDateChange: "activeDateChange"
    },
    decls: 4,
    vars: 2,
    consts: [["yearsContainer", ""], [1, "datepicker-table"], [1, "datepicker-table-body", 3, "keydown", "tabindex"], [4, "ngFor", "ngForOf"], ["class", "datepicker-cell datepicker-large-cell datepicker-year-cell", 3, "disabled", "selected", "current", "focused", "click", 4, "ngFor", "ngForOf"], [1, "datepicker-cell", "datepicker-large-cell", "datepicker-year-cell", 3, "click"], [1, "datepicker-cell-content", "datepicker-large-cell-content"]],
    template: function MdbDatepickerYearViewComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = ɵɵgetCurrentView();
        ɵɵelementStart(0, "table", 1)(1, "tbody", 2, 0);
        ɵɵlistener("keydown", function MdbDatepickerYearViewComponent_Template_tbody_keydown_1_listener($event) {
          ɵɵrestoreView(_r1);
          return ɵɵresetView(ctx._handleYearsViewKeydown($event));
        });
        ɵɵtemplate(3, MdbDatepickerYearViewComponent_tr_3_Template, 2, 1, "tr", 3);
        ɵɵelementEnd()();
      }
      if (rf & 2) {
        ɵɵadvance();
        ɵɵproperty("tabindex", 0);
        ɵɵadvance(2);
        ɵɵproperty("ngForOf", ctx.years);
      }
    },
    dependencies: [NgForOf],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbDatepickerYearViewComponent, [{
    type: Component,
    args: [{
      selector: "mdb-datepicker-year-view",
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false,
      template: '<table class="datepicker-table">\n  <tbody\n    #yearsContainer\n    class="datepicker-table-body"\n    (keydown)="_handleYearsViewKeydown($event)"\n    [tabindex]="0"\n  >\n    <tr *ngFor="let yearsRow of years">\n      <td\n        class="datepicker-cell datepicker-large-cell datepicker-year-cell"\n        [class.disabled]="year.disabled"\n        [class.selected]="year.name === selectedYear"\n        [class.current]="year.current"\n        [class.focused]="isActive(year.name)"\n        [attr.aria-label]="year.name"\n        [attr.aria-disabled]="year.disabled"\n        *ngFor="let year of yearsRow"\n        (click)="_selectYear(year.name); $event.stopPropagation()"\n      >\n        <div class="datepicker-cell-content datepicker-large-cell-content">\n          {{ year.name }}\n        </div>\n      </td>\n    </tr>\n  </tbody>\n</table>\n'
    }]
  }], null, {
    yearsContainer: [{
      type: ViewChild,
      args: ["yearsContainer", {
        static: true
      }]
    }],
    activeDate: [{
      type: Input
    }],
    yearSelected: [{
      type: Output
    }],
    activeDateChange: [{
      type: Output
    }],
    minDate: [{
      type: Input
    }],
    maxDate: [{
      type: Input
    }],
    selectedYear: [{
      type: Input
    }],
    options: [{
      type: Input
    }]
  });
})();
var MdbDatepickerContentComponent = class _MdbDatepickerContentComponent {
  _cdRef;
  datepicker;
  _hideAnimationDone = new Subject();
  _contentAnimationState = "show";
  constructor(_cdRef) {
    this._cdRef = _cdRef;
  }
  detectChanges() {
    this._cdRef.markForCheck();
  }
  ngOnDestroy() {
    this._hideAnimationDone.complete();
  }
  onDateSelect(date) {
    this.datepicker._selectDate(date);
  }
  onYearSelect(year) {
    this.datepicker._selectYear(year);
  }
  onMonthSelect(month) {
    this.datepicker._selectMonth(month);
  }
  _startHideAnimation() {
    this._contentAnimationState = "hide";
    this._cdRef.markForCheck();
  }
  _onAnimationDone(event) {
    if (event.toState === "hide") {
      this._hideAnimationDone.next();
    }
  }
  static ɵfac = function MdbDatepickerContentComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbDatepickerContentComponent)(ɵɵdirectiveInject(ChangeDetectorRef));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbDatepickerContentComponent,
    selectors: [["mdb-datepicker-content"]],
    exportAs: ["mdbDatepickerContent"],
    decls: 16,
    vars: 18,
    consts: [["cdkTrapFocus", "", 3, "ngClass"], [4, "ngIf"], [3, "ngIf"], [1, "datepicker-main"], [1, "datepicker-date-controls"], ["type", "button", 1, "datepicker-view-change-button", 3, "click"], [1, "datepicker-arrow-controls"], ["type", "button", 1, "datepicker-previous-button", 3, "click", "disabled"], ["type", "button", 1, "datepicker-next-button", 3, "click", "disabled"], [1, "datepicker-view", 3, "ngSwitch"], [3, "activeDate", "selectedDate", "startDay", "options", "minDate", "maxDate", "filter", "activeDateChange", "dateSelected", 4, "ngSwitchCase"], [3, "activeDate", "minDate", "maxDate", "selectedYear", "activeDateChange", "yearSelected", 4, "ngSwitchCase"], [3, "activeDate", "selectedMonth", "selectedYear", "options", "minDate", "maxDate", "activeDateChange", "monthSelected", 4, "ngSwitchCase"], ["class", "datepicker-footer", 4, "ngIf"], ["class", "datepicker-header", 4, "ngIf"], [1, "datepicker-header"], [1, "datepicker-title"], [1, "datepicker-title-text"], [1, "datepicker-date"], [1, "datepicker-date-text"], [3, "cdkPortalOutlet"], [3, "activeDateChange", "dateSelected", "activeDate", "selectedDate", "startDay", "options", "minDate", "maxDate", "filter"], [3, "activeDateChange", "yearSelected", "activeDate", "minDate", "maxDate", "selectedYear"], [3, "activeDateChange", "monthSelected", "activeDate", "selectedMonth", "selectedYear", "options", "minDate", "maxDate"], [1, "datepicker-footer"], ["type", "button", "class", "datepicker-footer-btn datepicker-clear-btn", 3, "click", 4, "ngIf"], ["type", "button", "class", "datepicker-footer-btn datepicker-cancel-btn", 3, "click", 4, "ngIf"], ["type", "button", "class", "datepicker-footer-btn datepicker-ok-btn", 3, "click", 4, "ngIf"], ["type", "button", 1, "datepicker-footer-btn", "datepicker-clear-btn", 3, "click"], ["type", "button", 1, "datepicker-footer-btn", "datepicker-cancel-btn", 3, "click"], ["type", "button", 1, "datepicker-footer-btn", "datepicker-ok-btn", 3, "click"]],
    template: function MdbDatepickerContentComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵelementStart(0, "div", 0);
        ɵɵlistener("@fadeInOutDatepicker.done", function MdbDatepickerContentComponent_Template_div_animation_fadeInOutDatepicker_done_0_listener($event) {
          return ctx._onAnimationDone($event);
        });
        ɵɵtemplate(1, MdbDatepickerContentComponent_ng_container_1_Template, 2, 1, "ng-container", 1)(2, MdbDatepickerContentComponent_ng_template_2_Template, 1, 1, "ng-template", 2);
        ɵɵelementStart(3, "div", 3)(4, "div", 4)(5, "button", 5);
        ɵɵlistener("click", function MdbDatepickerContentComponent_Template_button_click_5_listener($event) {
          ctx.datepicker.viewChange();
          $event.preventDefault;
          return $event.stopPropagation();
        });
        ɵɵelementContainerStart(6);
        ɵɵtext(7);
        ɵɵelementContainerEnd();
        ɵɵelementEnd();
        ɵɵelementStart(8, "div", 6)(9, "button", 7);
        ɵɵlistener("click", function MdbDatepickerContentComponent_Template_button_click_9_listener() {
          return ctx.datepicker._handlePreviousButtonClick();
        });
        ɵɵelementEnd();
        ɵɵelementStart(10, "button", 8);
        ɵɵlistener("click", function MdbDatepickerContentComponent_Template_button_click_10_listener() {
          return ctx.datepicker._handleNextButtonClick();
        });
        ɵɵelementEnd()()();
        ɵɵelementStart(11, "div", 9);
        ɵɵtemplate(12, MdbDatepickerContentComponent_mdb_datepicker_day_view_12_Template, 1, 7, "mdb-datepicker-day-view", 10)(13, MdbDatepickerContentComponent_mdb_datepicker_year_view_13_Template, 1, 4, "mdb-datepicker-year-view", 11)(14, MdbDatepickerContentComponent_mdb_datepicker_month_view_14_Template, 1, 6, "mdb-datepicker-month-view", 12);
        ɵɵelementEnd();
        ɵɵtemplate(15, MdbDatepickerContentComponent_div_15_Template, 4, 3, "div", 13);
        ɵɵelementEnd()();
      }
      if (rf & 2) {
        ɵɵproperty("@fadeInOutDatepicker", ctx._contentAnimationState)("ngClass", ɵɵpureFunction2(15, _c3, !ctx.datepicker.inline, ctx.datepicker.inline));
        ɵɵadvance();
        ɵɵproperty("ngIf", !ctx.datepicker.headerRef);
        ɵɵadvance();
        ɵɵproperty("ngIf", ctx.datepicker.headerRef);
        ɵɵadvance(3);
        ɵɵattribute("aria-label", ctx.datepicker.viewChangeButtonLabel);
        ɵɵadvance(2);
        ɵɵtextInterpolate(ctx.datepicker.viewChangeButtonText);
        ɵɵadvance(2);
        ɵɵproperty("disabled", ctx.datepicker._prevBtnDisabled);
        ɵɵattribute("aria-label", ctx.datepicker.prevButtonLabel);
        ɵɵadvance();
        ɵɵproperty("disabled", ctx.datepicker._nextBtnDisabled);
        ɵɵattribute("aria-label", ctx.datepicker.nextButtonLabel);
        ɵɵadvance();
        ɵɵproperty("ngSwitch", ctx.datepicker._currentView);
        ɵɵadvance();
        ɵɵproperty("ngSwitchCase", "days");
        ɵɵadvance();
        ɵɵproperty("ngSwitchCase", "years");
        ɵɵadvance();
        ɵɵproperty("ngSwitchCase", "months");
        ɵɵadvance();
        ɵɵproperty("ngIf", !ctx.datepicker.inline);
      }
    },
    dependencies: [NgClass, NgIf, NgSwitch, NgSwitchCase, CdkTrapFocus, CdkPortalOutlet, MdbDatepickerDayViewComponent, MdbDatepickerMonthViewComponent, MdbDatepickerYearViewComponent],
    encapsulation: 2,
    data: {
      animation: [trigger("fadeInOutDatepicker", [state("void", style({
        opacity: 0
      })), state("hide", style({
        opacity: 0
      })), state("show", style({
        opacity: 1
      })), transition("* <=> *", animate("300ms ease-in-out"))])]
    },
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbDatepickerContentComponent, [{
    type: Component,
    args: [{
      selector: "mdb-datepicker-content",
      exportAs: "mdbDatepickerContent",
      changeDetection: ChangeDetectionStrategy.OnPush,
      animations: [trigger("fadeInOutDatepicker", [state("void", style({
        opacity: 0
      })), state("hide", style({
        opacity: 0
      })), state("show", style({
        opacity: 1
      })), transition("* <=> *", animate("300ms ease-in-out"))])],
      standalone: false,
      template: `<div
  [@fadeInOutDatepicker]="_contentAnimationState"
  (@fadeInOutDatepicker.done)="_onAnimationDone($event)"
  cdkTrapFocus
  [ngClass]="{
    'datepicker-modal-container': !datepicker.inline,
    'datepicker-dropdown-container': datepicker.inline
  }"
>
  <ng-container *ngIf="!datepicker.headerRef">
    <div class="datepicker-header" *ngIf="!datepicker.inline">
      <div class="datepicker-title">
        <span class="datepicker-title-text">{{ datepicker.options.title }}</span>
      </div>
      <div class="datepicker-date">
        <span class="datepicker-date-text">{{ datepicker._headerDate }}</span>
      </div>
    </div>
  </ng-container>
  <ng-template [ngIf]="datepicker.headerRef">
    <ng-template [cdkPortalOutlet]="datepicker.headerRef"></ng-template>
  </ng-template>
  <div class="datepicker-main">
    <div class="datepicker-date-controls">
      <button
        type="button"
        [attr.aria-label]="datepicker.viewChangeButtonLabel"
        class="datepicker-view-change-button"
        (click)="datepicker.viewChange(); ($event.preventDefault); $event.stopPropagation()"
      >
        <ng-container>{{ datepicker.viewChangeButtonText }}</ng-container>
      </button>
      <div class="datepicker-arrow-controls">
        <button
          type="button"
          [attr.aria-label]="datepicker.prevButtonLabel"
          class="datepicker-previous-button"
          [disabled]="datepicker._prevBtnDisabled"
          (click)="datepicker._handlePreviousButtonClick()"
        ></button>
        <button
          type="button"
          [attr.aria-label]="datepicker.nextButtonLabel"
          class="datepicker-next-button"
          [disabled]="datepicker._nextBtnDisabled"
          (click)="datepicker._handleNextButtonClick()"
        ></button>
      </div>
    </div>
    <div class="datepicker-view" [ngSwitch]="datepicker._currentView">
      <mdb-datepicker-day-view
        *ngSwitchCase="'days'"
        [(activeDate)]="datepicker._activeDate"
        [selectedDate]="datepicker._selectedDate"
        [startDay]="datepicker.startDay"
        [options]="datepicker.options"
        [minDate]="datepicker.minDate"
        [maxDate]="datepicker.maxDate"
        [filter]="datepicker.filter"
        (dateSelected)="onDateSelect($event)"
      ></mdb-datepicker-day-view>
      <mdb-datepicker-year-view
        *ngSwitchCase="'years'"
        [(activeDate)]="datepicker._activeDate"
        [minDate]="datepicker.minDate"
        [maxDate]="datepicker.maxDate"
        [selectedYear]="datepicker._selectedYear"
        (yearSelected)="onYearSelect($event)"
      ></mdb-datepicker-year-view>
      <mdb-datepicker-month-view
        *ngSwitchCase="'months'"
        [(activeDate)]="datepicker._activeDate"
        [selectedMonth]="datepicker._selectedMonth"
        [selectedYear]="datepicker._selectedYear"
        [options]="datepicker.options"
        [minDate]="datepicker.minDate"
        [maxDate]="datepicker.maxDate"
        (monthSelected)="onMonthSelect($event)"
      ></mdb-datepicker-month-view>
    </div>
    <div class="datepicker-footer" *ngIf="!datepicker.inline">
      <button
        *ngIf="!datepicker.removeClearBtn"
        type="button"
        [attr.aria-label]="datepicker.options.clearBtnLabel"
        class="datepicker-footer-btn datepicker-clear-btn"
        (click)="datepicker._handleClearClick()"
      >
        {{ datepicker.options.clearBtnText }}
      </button>
      <button
        *ngIf="!datepicker.removeCancelBtn"
        type="button"
        [attr.aria-label]="datepicker.options.cancelBtnLabel"
        class="datepicker-footer-btn datepicker-cancel-btn"
        (click)="datepicker._handleCancelClick()"
      >
        {{ datepicker.options.cancelBtnText }}
      </button>
      <button
        *ngIf="!datepicker.removeOkBtn"
        type="button"
        [attr.aria-label]="datepicker.options.okBtnLabel"
        class="datepicker-footer-btn datepicker-ok-btn"
        (click)="datepicker._handleOkClick()"
      >
        {{ datepicker.options.okBtnText }}
      </button>
    </div>
  </div>
</div>
`
    }]
  }], () => [{
    type: ChangeDetectorRef
  }], null);
})();
var MDB_DATEPICKER_HEADER = new InjectionToken("MdbDatepickerHeaderDirective");
var MdbDatepickerHeaderDirective = class _MdbDatepickerHeaderDirective {
  template;
  constructor(template) {
    this.template = template;
  }
  static ɵfac = function MdbDatepickerHeaderDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbDatepickerHeaderDirective)(ɵɵdirectiveInject(TemplateRef));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _MdbDatepickerHeaderDirective,
    selectors: [["", "mdbDatepickerHeader", ""]],
    features: [ɵɵProvidersFeature([{
      provide: MDB_DATEPICKER_HEADER,
      useExisting: _MdbDatepickerHeaderDirective
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbDatepickerHeaderDirective, [{
    type: Directive,
    args: [{
      // tslint:disable-next-line: directive-selector
      selector: "[mdbDatepickerHeader]",
      providers: [{
        provide: MDB_DATEPICKER_HEADER,
        useExisting: MdbDatepickerHeaderDirective
      }],
      standalone: false
    }]
  }], () => [{
    type: TemplateRef
  }], null);
})();
var MdbDatepickerComponent = class _MdbDatepickerComponent {
  _document;
  _overlay;
  _vcr;
  _renderer;
  _cdRef;
  _headerRef;
  get confirmDateOnSelect() {
    return this._confirmDateOnSelect;
  }
  set confirmDateOnSelect(value) {
    this._confirmDateOnSelect = coerceBooleanProperty(value);
  }
  _confirmDateOnSelect = false;
  get disabled() {
    return this._disabled;
  }
  set disabled(value) {
    this._disabled = coerceBooleanProperty(value);
  }
  _disabled = false;
  get inline() {
    return this._inline;
  }
  set inline(value) {
    this._inline = coerceBooleanProperty(value);
  }
  _inline = false;
  get removeCancelBtn() {
    return this._removeCancelBtn;
  }
  set removeCancelBtn(value) {
    this._removeCancelBtn = coerceBooleanProperty(value);
  }
  _removeCancelBtn = false;
  get removeClearBtn() {
    return this._removeClearBtn;
  }
  set removeClearBtn(value) {
    this._removeClearBtn = coerceBooleanProperty(value);
  }
  _removeClearBtn = false;
  get removeOkBtn() {
    return this._removeOkBtn;
  }
  set removeOkBtn(value) {
    this._removeOkBtn = coerceBooleanProperty(value);
  }
  _removeOkBtn = false;
  format = "dd/mm/yyyy";
  filter;
  get openOnInputClick() {
    return this._openOnInputClick;
  }
  set openOnInputClick(value) {
    this._openOnInputClick = coerceBooleanProperty(value);
  }
  _openOnInputClick = false;
  get headerRef() {
    return this._headerPortal;
  }
  _headerPortal = null;
  get options() {
    return this._options;
  }
  set options(value) {
    this._options = __spreadValues(__spreadValues({}, this._options), value);
  }
  _options = {
    cancelBtnLabel: "Cancel selection",
    cancelBtnText: "Cancel",
    clearBtnLabel: "Clear selection",
    clearBtnText: "Clear",
    monthsFull: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    nextMonthLabel: "Next month",
    nextMultiYearLabel: "Next 24 years",
    nextYearLabel: "Next year",
    okBtnLabel: "Confirm selection",
    okBtnText: "Ok",
    prevMonthLabel: "Previous month",
    prevMultiYearLabel: "Previous 24 years",
    prevYearLabel: "Previous year",
    switchToDayViewLabel: "Choose date",
    switchToMultiYearViewLabel: "Choose year and month",
    title: "Select date",
    weekdaysFull: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    weekdaysNarrow: ["S", "M", "T", "W", "T", "F", "S"],
    weekdaysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  };
  startDate;
  startDay = 0;
  startView = "days";
  minDate;
  maxDate;
  dateChanged = new EventEmitter();
  viewChanged = new EventEmitter();
  opened = new EventEmitter();
  closed = new EventEmitter();
  _overlayRef;
  _portal;
  _pickerRef;
  _activeDate = /* @__PURE__ */ new Date();
  _selectedDate;
  _selectedYear;
  _selectedMonth;
  _prevBtnDisabled = false;
  _nextBtnDisabled = false;
  _currentView;
  _input;
  _inputDirective;
  _toggle;
  _headerDate;
  _isOpen = false;
  get activeDay() {
    return getDate(this._activeDate);
  }
  get activeMonth() {
    return getMonth(this._activeDate);
  }
  get activeYear() {
    return getYear(this._activeDate);
  }
  get firstYearInView() {
    return this.activeYear - getYearsOffset(this._activeDate, YEARS_IN_VIEW, this.minDate, this.maxDate);
  }
  get lastYearInView() {
    return this.firstYearInView + YEARS_IN_VIEW - 1;
  }
  get viewChangeButtonText() {
    if (this._currentView === "days") {
      return `${this.options.monthsFull[this.activeMonth]} ${this.activeYear}`;
    }
    if (this._currentView === "years") {
      return `${this.firstYearInView} - ${this.lastYearInView}`;
    }
    if (this._currentView === "months") {
      return `${this.activeYear}`;
    }
  }
  get viewChangeButtonLabel() {
    if (this._currentView === "days") {
      return this.options.switchToMultiYearViewLabel;
    } else if (this._currentView === "years" || this._currentView === "months") {
      return this.options.switchToDayViewLabel;
    }
  }
  get nextButtonLabel() {
    if (this._currentView === "days") {
      return this.options.nextMonthLabel;
    } else if (this._currentView === "years") {
      return this.options.nextMultiYearLabel;
    } else {
      return this.options.nextYearLabel;
    }
  }
  get prevButtonLabel() {
    if (this._currentView === "days") {
      return this.options.prevMonthLabel;
    } else if (this._currentView === "years") {
      return this.options.prevMultiYearLabel;
    } else {
      return this.options.prevYearLabel;
    }
  }
  constructor(_document, _overlay, _vcr, _renderer, _cdRef) {
    this._document = _document;
    this._overlay = _overlay;
    this._vcr = _vcr;
    this._renderer = _renderer;
    this._cdRef = _cdRef;
  }
  ngOnInit() {
    this._inputDirective.selectionChange.subscribe((date) => {
      this._applyInputDate(date);
    });
    const headerDate = this._selectedDate || this._activeDate;
    this._updateHeaderDate(headerDate);
  }
  ngAfterContentInit() {
    if (this._headerRef) {
      this._createHeaderPortal();
    }
  }
  _updateHeaderDate(date) {
    const day = getDayNumber(date);
    const dayNumber = getDate(date);
    const month = getMonth(date);
    const options = this.options;
    this._headerDate = `${options.weekdaysShort[day]}, ${options.monthsShort[month]} ${dayNumber}`;
  }
  open() {
    if (this._isOpen || this.disabled) {
      return;
    }
    this._currentView = this.startView;
    this._setInitialDate();
    let overlayRef = this._overlayRef;
    if (!overlayRef) {
      this._portal = new ComponentPortal(MdbDatepickerContentComponent, this._vcr);
      overlayRef = this._overlay.create(this._getOverlayConfig());
      this._overlayRef = overlayRef;
    }
    if (overlayRef && !overlayRef.hasAttached()) {
      this._pickerRef = this._overlayRef.attach(this._portal);
      this._pickerRef.instance.datepicker = this;
      this._listenToOutsideClick();
    }
    if (!this.inline && this._hasVerticalScroll()) {
      const widthWithVerticalScroll = this._document.body.offsetWidth;
      this._renderer.setStyle(this._document.body, "overflow", "hidden");
      const widthWithoutVerticalScroll = this._document.body.offsetWidth;
      this._renderer.setStyle(this._document.body, "padding-right", `${widthWithoutVerticalScroll - widthWithVerticalScroll}px`);
    }
    this._isOpen = true;
    this.opened.emit();
    this._cdRef.markForCheck();
  }
  _getOverlayConfig() {
    const inlinePositionStrategy = this._overlay.position().flexibleConnectedTo(this._input).withPositions(this._getPositions()).withFlexibleDimensions(false);
    const dialogPositionStrategy = this._overlay.position().global().centerHorizontally().centerVertically();
    const inlineScrollStrategy = this._overlay.scrollStrategies.reposition();
    const dialogScrollStrategy = this._overlay.scrollStrategies.noop();
    const positionStrategy = this.inline ? inlinePositionStrategy : dialogPositionStrategy;
    const scrollStrategy = this.inline ? inlineScrollStrategy : dialogScrollStrategy;
    const overlayConfig = new OverlayConfig({
      hasBackdrop: this.inline ? false : true,
      backdropClass: "mdb-backdrop",
      scrollStrategy,
      positionStrategy
    });
    return overlayConfig;
  }
  _getPositions() {
    return [{
      originX: "start",
      originY: "bottom",
      overlayX: "start",
      overlayY: "top"
    }, {
      originX: "start",
      originY: "top",
      overlayX: "start",
      overlayY: "bottom"
    }];
  }
  _hasVerticalScroll() {
    return this._document.body.scrollHeight > this._document.documentElement.clientHeight;
  }
  _listenToOutsideClick() {
    merge(this._overlayRef.keydownEvents().pipe(filter((event) => {
      return event.key === "Escape";
    })), fromEvent(document, "click").pipe(takeUntil(this.closed), filter((event) => {
      const toggleButton = this._toggle ? this._toggle.button.nativeElement : null;
      const target = event.target;
      const notToggle = toggleButton ? target !== toggleButton && !toggleButton.contains(target) : true;
      const notOrigin = target !== this._input;
      const notOverlay = !!this._overlayRef && this._overlayRef.overlayElement && !this._overlayRef.overlayElement.contains(target);
      return notToggle && notOrigin && notOverlay;
    }))).subscribe(() => {
      this.close();
    });
  }
  close() {
    if (!this._isOpen) {
      return;
    }
    this._pickerRef.instance._startHideAnimation();
    if (this._overlayRef.backdropElement) {
      this._renderer.setStyle(this._overlayRef.backdropElement, "opacity", "0");
    }
    this._pickerRef.instance._hideAnimationDone.pipe(take(1)).subscribe(() => {
      if (this._overlayRef && this._overlayRef.hasAttached()) {
        this._overlayRef.dispose();
        this._overlayRef = null;
        this._isOpen = false;
      }
      if (!this.inline) {
        this._renderer.removeStyle(this._document.body, "overflow");
        this._renderer.removeStyle(this._document.body, "padding-right");
      }
      this.closed.emit();
      if (this._toggle) {
        this._toggle.button.nativeElement.focus();
      } else {
        this._input.focus();
      }
    });
    this._cdRef.markForCheck();
  }
  toggle() {
    this._isOpen ? this.close() : this.open();
  }
  viewChange() {
    this._setView(this._currentView === "days" ? "years" : "days");
    this._updateControlsDisabledState();
  }
  _handlePreviousButtonClick() {
    if (this._currentView === "days") {
      this._previousMonth();
    } else if (this._currentView === "years") {
      this._previousYears();
    } else {
      this._previousYear();
    }
    this._updateControlsDisabledState();
  }
  _handleNextButtonClick() {
    if (this._currentView === "days") {
      this._nextMonth();
    } else if (this._currentView === "years") {
      this._nextYears();
    } else {
      this._nextYear();
    }
    this._updateControlsDisabledState();
  }
  _updateControlsDisabledState() {
    if (isNextDateDisabled(this._activeDate, this._currentView, YEARS_IN_VIEW, this.minDate, this.maxDate)) {
      this._nextBtnDisabled = true;
    } else {
      this._nextBtnDisabled = false;
    }
    if (isPreviousDateDisabled(this._activeDate, this._currentView, YEARS_IN_VIEW, this.minDate, this.maxDate)) {
      this._prevBtnDisabled = true;
    } else {
      this._prevBtnDisabled = false;
    }
  }
  _nextMonth() {
    this._activeDate = addMonths(this._activeDate, 1);
  }
  _previousMonth() {
    this._activeDate = addMonths(this._activeDate, -1);
  }
  _nextYear() {
    this._activeDate = addYears(this._activeDate, 1);
  }
  _previousYear() {
    this._activeDate = addYears(this._activeDate, -1);
  }
  _nextYears() {
    this._activeDate = addYears(this._activeDate, 24);
  }
  _previousYears() {
    this._activeDate = addYears(this._activeDate, -24);
  }
  _handleUserInput(input, emitChanges = true) {
    const delimeters = this._getDelimeters(this.format);
    const date = this._parseDate(input, this.format, delimeters);
    if (isValidDate(date) && !isDateDisabled(date, this.minDate, this.maxDate, this.filter)) {
      this._activeDate = date;
      this._selectedDate = date;
    } else {
      this._activeDate = /* @__PURE__ */ new Date();
      this._selectedDate = null;
      this._selectedMonth = null;
      this._selectedYear = null;
    }
    if (emitChanges) {
      const valueToEmit = isValidDate(date) ? date : null;
      this._inputDirective.onChange(valueToEmit);
    }
  }
  _getDelimeters(format) {
    return format.match(/[^(dmy)]{1,}/g);
  }
  _parseDate(dateString, format, delimeters) {
    if (!dateString) {
      return /* @__PURE__ */ new Date(NaN);
    }
    let delimeterPattern;
    if (delimeters[0] !== delimeters[1]) {
      delimeterPattern = delimeters[0] + delimeters[1];
    } else {
      delimeterPattern = delimeters[0];
    }
    const regExp = new RegExp(`[${delimeterPattern}]`);
    const dateParts = dateString.split(regExp);
    const formatParts = format.split(regExp);
    const isMonthString = format.indexOf("mmm") !== -1;
    const datesArray = [];
    for (let i = 0; i < formatParts.length; i++) {
      if (formatParts[i].indexOf("yy") !== -1) {
        datesArray[0] = {
          value: dateParts[i],
          format: formatParts[i]
        };
      }
      if (formatParts[i].indexOf("m") !== -1) {
        datesArray[1] = {
          value: dateParts[i],
          format: formatParts[i]
        };
      }
      if (formatParts[i].indexOf("d") !== -1 && formatParts[i].length <= 2) {
        datesArray[2] = {
          value: dateParts[i],
          format: formatParts[i]
        };
      }
    }
    let monthsNames;
    if (format.indexOf("mmmm") !== -1) {
      monthsNames = this.options.monthsFull;
    } else {
      monthsNames = this.options.monthsShort;
    }
    let year = Number(datesArray[0].value);
    if (!isFullYearFormat(datesArray[0].value) && year < 100) {
      year += year >= 50 ? 1900 : 2e3;
    }
    const month = isMonthString ? this._getMonthNumberByMonthName(datesArray[1].value, monthsNames) : Number(datesArray[1].value) - 1;
    const day = Number(datesArray[2].value);
    const parsedDate = createDate(year, month, day);
    if (month > 11 || month < 0 || day > getDaysInMonth(createDate(year, month, 1)) || day < 1) {
      return /* @__PURE__ */ new Date(NaN);
    }
    return parsedDate;
  }
  _getMonthNumberByMonthName(monthValue, monthLabels) {
    return monthLabels.findIndex((monthLabel) => monthLabel === monthValue);
  }
  _applyInputDate(date) {
    if (!date) {
      this._clearDate();
      return;
    }
    if (isDateDisabled(date, this.minDate, this.maxDate, this.filter)) {
      return;
    }
    this._selectedDate = date;
    this._activeDate = date;
    this._updateHeaderDate(date);
    const dateString = this._formatDate(date);
    this._input.value = dateString;
    this._renderer.addClass(this._input, "active");
    if (this._pickerRef) {
      this._pickerRef.instance.detectChanges();
    }
    this.dateChanged.emit(this._selectedDate);
  }
  _selectDate(date) {
    if (isDateDisabled(date, this.minDate, this.maxDate, this.filter)) {
      return;
    }
    this._selectedDate = date;
    this._activeDate = date;
    this._updateHeaderDate(date);
    if (this.inline || this._confirmDateOnSelect) {
      this._confirmSelection(this._selectedDate);
      this.close();
    }
  }
  _confirmSelection(date) {
    if (date) {
      const dateString = this._formatDate(date);
      this._input.value = dateString;
      this._renderer.addClass(this._input, "active");
      this._inputDirective.onChange(date);
      this.dateChanged.emit(this._selectedDate);
    }
  }
  _formatDate(date) {
    const d = getDate(date);
    const dd = this._addLeadingZero(getDate(date));
    const ddd = this.options.weekdaysShort[getDayNumber(date)];
    const dddd = this.options.weekdaysFull[getDayNumber(date)];
    const m = getMonth(date) + 1;
    const mm = this._addLeadingZero(getMonth(date) + 1);
    const mmm = this.options.monthsShort[getMonth(date)];
    const mmmm = this.options.monthsFull[getMonth(date)];
    const yy = getYear(date).toString().length === 2 ? getYear(date) : getYear(date).toString().slice(2, 4);
    const yyyy = getYear(date);
    const preformatted = this.format.split(/(d{1,4}|m{1,4}|y{4}|yy|!.)/g);
    let formatted = "";
    preformatted.forEach((datePart) => {
      switch (datePart) {
        case "dddd":
          datePart = datePart.replace(datePart, dddd.toString());
          break;
        case "ddd":
          datePart = datePart.replace(datePart, ddd.toString());
          break;
        case "dd":
          datePart = datePart.replace(datePart, dd.toString());
          break;
        case "d":
          datePart = datePart.replace(datePart, d.toString());
          break;
        case "mmmm":
          datePart = datePart.replace(datePart, mmmm.toString());
          break;
        case "mmm":
          datePart = datePart.replace(datePart, mmm.toString());
          break;
        case "mm":
          datePart = datePart.replace(datePart, mm.toString());
          break;
        case "m":
          datePart = datePart.replace(datePart, m.toString());
          break;
        case "yyyy":
          datePart = datePart.replace(datePart, yyyy.toString());
          break;
        case "yy":
          datePart = datePart.replace(datePart, yy.toString());
          break;
        default:
      }
      formatted += datePart;
    });
    return formatted;
  }
  _addLeadingZero(value) {
    return parseInt(value, 10) < 10 ? `0${value}` : value;
  }
  _selectYear(year) {
    if (isYearDisabled(year, this.minDate, this.maxDate)) {
      return;
    }
    const daysInMonth = getDaysInMonth(createDate(year, this.activeMonth, 1));
    const day = Math.min(this.activeDay, daysInMonth);
    const newDate = createDate(year, this.activeMonth, day);
    this._activeDate = newDate;
    this._selectedYear = year;
    this._setView("months");
    this._updateHeaderDate(newDate);
    this._updateControlsDisabledState();
  }
  _selectMonth(month) {
    const year = this.activeYear;
    if (isMonthDisabled(month, year, this.minDate, this.maxDate) || isYearDisabled(year, this.minDate, this.maxDate)) {
      return;
    }
    const daysInMonth = getDaysInMonth(createDate(year, month, 1));
    const day = Math.min(this.activeDay, daysInMonth);
    const newDate = createDate(year, month, day);
    this._activeDate = newDate;
    this._selectedMonth = month;
    this._setView("days");
    this._updateHeaderDate(newDate);
    this._updateControlsDisabledState();
  }
  _handleOkClick() {
    this._confirmSelection(this._selectedDate);
    this.close();
  }
  _handleCancelClick() {
    this._selectedDate = null;
    this._selectedMonth = null;
    this._selectedYear = null;
    this.close();
  }
  _handleClearClick() {
    this._clearDate();
    this._inputDirective.onChange(null);
  }
  _clearDate() {
    this._selectedDate = null;
    this._selectedMonth = null;
    this._selectedYear = null;
    this._input.value = "";
    this._renderer.removeClass(this._input, "active");
    this._setInitialDate();
    this._updateHeaderDate(this._activeDate);
    this._setView("days");
  }
  _setView(view) {
    this._currentView = view;
    this.viewChanged.emit(this._currentView);
  }
  _setInitialDate() {
    if (this._input.value) {
      this._handleUserInput(this._input.value, false);
    } else if (this.startDate) {
      this._activeDate = this.startDate;
    } else {
      this._activeDate = /* @__PURE__ */ new Date();
    }
    this._updateHeaderDate(this._activeDate);
    this._updateControlsDisabledState();
  }
  _createHeaderPortal() {
    this._headerPortal = new TemplatePortal(this._headerRef, this._vcr);
  }
  ngOnDestroy() {
    if (this._overlayRef) {
      this.close();
      this._overlayRef.dispose();
    }
  }
  static ngAcceptInputType_confirmDateOnSelect;
  static ngAcceptInputType_disabled;
  static ngAcceptInputType_inline;
  static ngAcceptInputType_openOnInputClick;
  static ngAcceptInputType_removeCancelBtn;
  static ngAcceptInputType_removeClearBtn;
  static ngAcceptInputType_removeOkBtn;
  static ɵfac = function MdbDatepickerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbDatepickerComponent)(ɵɵdirectiveInject(DOCUMENT), ɵɵdirectiveInject(Overlay), ɵɵdirectiveInject(ViewContainerRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ChangeDetectorRef));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbDatepickerComponent,
    selectors: [["mdb-datepicker"]],
    contentQueries: function MdbDatepickerComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        ɵɵcontentQuery(dirIndex, MDB_DATEPICKER_HEADER, 7, TemplateRef);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._headerRef = _t.first);
      }
    },
    inputs: {
      confirmDateOnSelect: "confirmDateOnSelect",
      disabled: "disabled",
      inline: "inline",
      removeCancelBtn: "removeCancelBtn",
      removeClearBtn: "removeClearBtn",
      removeOkBtn: "removeOkBtn",
      format: "format",
      filter: "filter",
      openOnInputClick: "openOnInputClick",
      options: "options",
      startDate: "startDate",
      startDay: "startDay",
      startView: "startView",
      minDate: "minDate",
      maxDate: "maxDate"
    },
    outputs: {
      dateChanged: "dateChanged",
      viewChanged: "viewChanged",
      opened: "opened",
      closed: "closed"
    },
    exportAs: ["mdbDatepicker"],
    decls: 0,
    vars: 0,
    template: function MdbDatepickerComponent_Template(rf, ctx) {
    },
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbDatepickerComponent, [{
    type: Component,
    args: [{
      selector: "mdb-datepicker",
      exportAs: "mdbDatepicker",
      template: "",
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }, {
    type: Overlay
  }, {
    type: ViewContainerRef
  }, {
    type: Renderer2
  }, {
    type: ChangeDetectorRef
  }], {
    _headerRef: [{
      type: ContentChild,
      args: [MDB_DATEPICKER_HEADER, {
        read: TemplateRef,
        static: true
      }]
    }],
    confirmDateOnSelect: [{
      type: Input
    }],
    disabled: [{
      type: Input
    }],
    inline: [{
      type: Input
    }],
    removeCancelBtn: [{
      type: Input
    }],
    removeClearBtn: [{
      type: Input
    }],
    removeOkBtn: [{
      type: Input
    }],
    format: [{
      type: Input
    }],
    filter: [{
      type: Input
    }],
    openOnInputClick: [{
      type: Input
    }],
    options: [{
      type: Input
    }],
    startDate: [{
      type: Input
    }],
    startDay: [{
      type: Input
    }],
    startView: [{
      type: Input
    }],
    minDate: [{
      type: Input
    }],
    maxDate: [{
      type: Input
    }],
    dateChanged: [{
      type: Output
    }],
    viewChanged: [{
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
var MDB_DATEPICKER_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => MdbDatepickerInputDirective),
  multi: true
};
var MdbDatepickerInputDirective = class _MdbDatepickerInputDirective {
  _elementRef;
  selectionChange = new Subject();
  onChange = () => {
  };
  onTouched = () => {
  };
  get disabled() {
    return this._disabled;
  }
  set disabled(value) {
    this._disabled = coerceBooleanProperty(value);
  }
  _disabled = false;
  mdbDatepicker;
  onBlur() {
    this.onTouched();
  }
  constructor(_elementRef) {
    this._elementRef = _elementRef;
  }
  ngOnInit() {
    this.mdbDatepicker._input = this._elementRef.nativeElement;
    this.mdbDatepicker._inputDirective = this;
    fromEvent(this._elementRef.nativeElement, "input").subscribe((event) => {
      this.mdbDatepicker._handleUserInput(event.target.value);
    });
  }
  // Control value accessor methods
  writeValue(value) {
    Promise.resolve().then(() => {
      this.selectionChange.next(value);
    });
  }
  registerOnChange(fn) {
    this.onChange = fn;
  }
  registerOnTouched(fn) {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled) {
    this.disabled = isDisabled;
    this.mdbDatepicker.disabled = this.disabled;
  }
  static ɵfac = function MdbDatepickerInputDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbDatepickerInputDirective)(ɵɵdirectiveInject(ElementRef));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _MdbDatepickerInputDirective,
    selectors: [["input", "mdbDatepicker", ""]],
    hostBindings: function MdbDatepickerInputDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("blur", function MdbDatepickerInputDirective_blur_HostBindingHandler() {
          return ctx.onBlur();
        });
      }
    },
    inputs: {
      disabled: "disabled",
      mdbDatepicker: "mdbDatepicker"
    },
    exportAs: ["mdbDatepickerInput"],
    features: [ɵɵProvidersFeature([MDB_DATEPICKER_VALUE_ACCESSOR])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbDatepickerInputDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "input[mdbDatepicker]",
      exportAs: "mdbDatepickerInput",
      providers: [MDB_DATEPICKER_VALUE_ACCESSOR],
      standalone: false
    }]
  }], () => [{
    type: ElementRef
  }], {
    disabled: [{
      type: Input
    }],
    mdbDatepicker: [{
      type: Input
    }],
    onBlur: [{
      type: HostListener,
      args: ["blur"]
    }]
  });
})();
var MDB_DATEPICKER_TOGGLE_ICON = new InjectionToken("MdbDatepickerToggleIconDirective");
var MdbDatepickerToggleIconDirective = class _MdbDatepickerToggleIconDirective {
  template;
  constructor(template) {
    this.template = template;
  }
  static ɵfac = function MdbDatepickerToggleIconDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbDatepickerToggleIconDirective)(ɵɵdirectiveInject(TemplateRef));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _MdbDatepickerToggleIconDirective,
    selectors: [["", "mdbDatepickerToggleIcon", ""]],
    features: [ɵɵProvidersFeature([{
      provide: MDB_DATEPICKER_TOGGLE_ICON,
      useExisting: _MdbDatepickerToggleIconDirective
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbDatepickerToggleIconDirective, [{
    type: Directive,
    args: [{
      // tslint:disable-next-line: directive-selector
      selector: "[mdbDatepickerToggleIcon]",
      providers: [{
        provide: MDB_DATEPICKER_TOGGLE_ICON,
        useExisting: MdbDatepickerToggleIconDirective
      }],
      standalone: false
    }]
  }], () => [{
    type: TemplateRef
  }], null);
})();
var MdbDatepickerToggleComponent = class _MdbDatepickerToggleComponent {
  _vcr;
  button;
  _iconRef;
  get disabled() {
    return this._disabled;
  }
  set disabled(value) {
    this._disabled = coerceBooleanProperty(value);
  }
  _disabled = false;
  icon = "far fa-calendar";
  mdbDatepicker;
  get iconRef() {
    return this._iconPortal;
  }
  _iconPortal = null;
  constructor(_vcr) {
    this._vcr = _vcr;
  }
  onClick() {
    if (this.disabled) {
      return;
    }
    this.toggle();
  }
  ngOnInit() {
    this.mdbDatepicker._toggle = this;
  }
  ngAfterContentInit() {
    if (this._iconRef) {
      this._createIconPortal();
    }
  }
  open() {
    this.mdbDatepicker.open();
  }
  close() {
    this.mdbDatepicker.close();
  }
  toggle() {
    this.mdbDatepicker.toggle();
  }
  _createIconPortal() {
    this._iconPortal = new TemplatePortal(this._iconRef, this._vcr);
  }
  static ngAcceptInputType_disabled;
  static ɵfac = function MdbDatepickerToggleComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbDatepickerToggleComponent)(ɵɵdirectiveInject(ViewContainerRef));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbDatepickerToggleComponent,
    selectors: [["mdb-datepicker-toggle"]],
    contentQueries: function MdbDatepickerToggleComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        ɵɵcontentQuery(dirIndex, MDB_DATEPICKER_TOGGLE_ICON, 7, TemplateRef);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._iconRef = _t.first);
      }
    },
    viewQuery: function MdbDatepickerToggleComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(_c4, 7);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.button = _t.first);
      }
    },
    hostBindings: function MdbDatepickerToggleComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("click", function MdbDatepickerToggleComponent_click_HostBindingHandler() {
          return ctx.onClick();
        });
      }
    },
    inputs: {
      disabled: "disabled",
      icon: "icon",
      mdbDatepicker: "mdbDatepicker"
    },
    decls: 4,
    vars: 3,
    consts: [["button", ""], ["type", "button", 1, "datepicker-toggle-button", 3, "disabled"], [4, "ngIf"], [3, "ngIf"], [3, "cdkPortalOutlet"]],
    template: function MdbDatepickerToggleComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵelementStart(0, "button", 1, 0);
        ɵɵtemplate(2, MdbDatepickerToggleComponent_ng_container_2_Template, 2, 3, "ng-container", 2)(3, MdbDatepickerToggleComponent_ng_template_3_Template, 1, 1, "ng-template", 3);
        ɵɵelementEnd();
      }
      if (rf & 2) {
        ɵɵproperty("disabled", ctx.disabled);
        ɵɵadvance(2);
        ɵɵproperty("ngIf", !ctx.iconRef);
        ɵɵadvance();
        ɵɵproperty("ngIf", ctx.iconRef);
      }
    },
    dependencies: [NgIf, CdkPortalOutlet],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbDatepickerToggleComponent, [{
    type: Component,
    args: [{
      selector: "mdb-datepicker-toggle",
      encapsulation: ViewEncapsulation$1.None,
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false,
      template: '<button type="button" [disabled]="disabled" #button class="datepicker-toggle-button">\n  <ng-container *ngIf="!iconRef">\n    <i class="{{ icon }} datepicker-toggle-icon"></i>\n  </ng-container>\n  <ng-template [ngIf]="iconRef">\n    <ng-template [cdkPortalOutlet]="iconRef"></ng-template>\n  </ng-template>\n</button>\n'
    }]
  }], () => [{
    type: ViewContainerRef
  }], {
    button: [{
      type: ViewChild,
      args: ["button", {
        static: true
      }]
    }],
    _iconRef: [{
      type: ContentChild,
      args: [MDB_DATEPICKER_TOGGLE_ICON, {
        read: TemplateRef,
        static: true
      }]
    }],
    disabled: [{
      type: Input
    }],
    icon: [{
      type: Input
    }],
    mdbDatepicker: [{
      type: Input
    }],
    onClick: [{
      type: HostListener,
      args: ["click"]
    }]
  });
})();
var MdbDatepickerModule = class _MdbDatepickerModule {
  static ɵfac = function MdbDatepickerModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbDatepickerModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbDatepickerModule,
    declarations: [MdbDatepickerComponent, MdbDatepickerContentComponent, MdbDatepickerInputDirective, MdbDatepickerToggleComponent, MdbDatepickerDayViewComponent, MdbDatepickerMonthViewComponent, MdbDatepickerYearViewComponent, MdbDatepickerToggleIconDirective, MdbDatepickerHeaderDirective],
    imports: [CommonModule, OverlayModule, A11yModule, PortalModule],
    exports: [MdbDatepickerComponent, MdbDatepickerContentComponent, MdbDatepickerInputDirective, MdbDatepickerToggleComponent, MdbDatepickerDayViewComponent, MdbDatepickerMonthViewComponent, MdbDatepickerYearViewComponent, MdbDatepickerToggleIconDirective, MdbDatepickerHeaderDirective]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [CommonModule, OverlayModule, A11yModule, PortalModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbDatepickerModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, OverlayModule, A11yModule, PortalModule],
      declarations: [MdbDatepickerComponent, MdbDatepickerContentComponent, MdbDatepickerInputDirective, MdbDatepickerToggleComponent, MdbDatepickerDayViewComponent, MdbDatepickerMonthViewComponent, MdbDatepickerYearViewComponent, MdbDatepickerToggleIconDirective, MdbDatepickerHeaderDirective],
      exports: [MdbDatepickerComponent, MdbDatepickerContentComponent, MdbDatepickerInputDirective, MdbDatepickerToggleComponent, MdbDatepickerDayViewComponent, MdbDatepickerMonthViewComponent, MdbDatepickerYearViewComponent, MdbDatepickerToggleIconDirective, MdbDatepickerHeaderDirective]
    }]
  }], null, null);
})();
export {
  MdbDatepickerComponent,
  MdbDatepickerContentComponent,
  MdbDatepickerDayViewComponent,
  MdbDatepickerHeaderDirective,
  MdbDatepickerInputDirective,
  MdbDatepickerModule,
  MdbDatepickerMonthViewComponent,
  MdbDatepickerToggleComponent,
  MdbDatepickerToggleIconDirective,
  MdbDatepickerYearViewComponent
};
//# sourceMappingURL=mdb-angular-ui-kit_datepicker.js.map
