import {
  A11yModule,
  CdkTrapFocus,
  FocusMonitor
} from "./chunk-TGUK2NUR.js";
import "./chunk-CRN3UL4W.js";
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
import "./chunk-EDMOTP46.js";
import {
  CommonModule,
  DOCUMENT,
  NgClass,
  NgIf,
  NgStyle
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
  NgZone,
  Output,
  Renderer2,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  ViewEncapsulation$1,
  booleanAttribute,
  forwardRef,
  setClassMetadata,
  signal,
  ɵɵInputTransformsFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMapInterpolate1,
  ɵɵconditional,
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
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-HXWH6KZ3.js";
import {
  Subject,
  filter,
  fromEvent,
  merge,
  raceWith,
  switchMap,
  take,
  takeUntil,
  tap,
  timer
} from "./chunk-JJFP6CAS.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-WDMUDEB6.js";

// node_modules/mdb-angular-ui-kit/fesm2022/mdb-angular-ui-kit-timepicker.mjs
var _c0 = ["plate"];
var _c1 = ["hand"];
var _c2 = ["focus"];
var _c3 = ["digitalMinute"];
var _c4 = ["container"];
var _c5 = ["hourUp"];
var _c6 = ["hourDown"];
var _c7 = ["minuteUp"];
var _c8 = ["minuteDown"];
var _c9 = (a0) => ({
  active: a0
});
var _c10 = (a0) => ({
  pointerEvents: a0
});
var _c11 = (a0) => ({
  "disabled": a0
});
var _c12 = (a0) => ({
  disabled: a0
});
var _c13 = (a0, a1) => ({
  disabled: a0,
  "active": a1
});
var _c14 = (a0, a1) => ({
  left: a0,
  bottom: a1
});
var _c15 = (a0) => ({
  "active": a0
});
function MdbTimepickerContentComponent_Conditional_0_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "div", 20)(1, "button", 31);
    ɵɵlistener("click", function MdbTimepickerContentComponent_Conditional_0_Conditional_16_Template_button_click_1_listener() {
      ɵɵrestoreView(_r3);
      const ctx_r1 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r1._setAmPm("AM"));
    })("keydown.enter", function MdbTimepickerContentComponent_Conditional_0_Conditional_16_Template_button_keydown_enter_1_listener() {
      ɵɵrestoreView(_r3);
      const ctx_r1 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r1._setAmPm("AM"));
    });
    ɵɵtext(2);
    ɵɵelementEnd();
    ɵɵelementStart(3, "button", 32);
    ɵɵlistener("click", function MdbTimepickerContentComponent_Conditional_0_Conditional_16_Template_button_click_3_listener() {
      ɵɵrestoreView(_r3);
      const ctx_r1 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r1._setAmPm("PM"));
    })("keydown.enter", function MdbTimepickerContentComponent_Conditional_0_Conditional_16_Template_button_keydown_enter_3_listener() {
      ɵɵrestoreView(_r3);
      const ctx_r1 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r1._setAmPm("PM"));
    });
    ɵɵtext(4);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext(2);
    ɵɵadvance();
    ɵɵproperty("ngClass", ɵɵpureFunction1(4, _c9, ctx_r1._selectedTime.ampm === "AM"));
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r1.options.amLabel, " ");
    ɵɵadvance();
    ɵɵproperty("ngClass", ɵɵpureFunction1(6, _c9, ctx_r1._selectedTime.ampm === "PM"));
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r1.options.pmLabel, " ");
  }
}
function MdbTimepickerContentComponent_Conditional_0_Conditional_24_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "span", 35)(1, "span", 36);
    ɵɵtext(2);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const tick_r4 = ctx.$implicit;
    const ctx_r1 = ɵɵnextContext(4);
    ɵɵproperty("ngClass", ɵɵpureFunction2(3, _c13, tick_r4.disabled, tick_r4.time === ctx_r1._selectedTime.h || 0 + tick_r4.time === ctx_r1._selectedTime.h))("ngStyle", ɵɵpureFunction2(6, _c14, tick_r4.left + "px", tick_r4.bottom + "px"));
    ɵɵadvance(2);
    ɵɵtextInterpolate(tick_r4.time);
  }
}
function MdbTimepickerContentComponent_Conditional_0_Conditional_24_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 33);
    ɵɵrepeaterCreate(1, MdbTimepickerContentComponent_Conditional_0_Conditional_24_Conditional_0_For_2_Template, 3, 9, "span", 35, ɵɵrepeaterTrackByIndex);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext(3);
    ɵɵadvance();
    ɵɵrepeater(ctx_r1._innerHoursTicks);
  }
}
function MdbTimepickerContentComponent_Conditional_0_Conditional_24_For_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "span", 34)(1, "span", 37);
    ɵɵtext(2);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const tick_r5 = ctx.$implicit;
    const ctx_r1 = ɵɵnextContext(3);
    ɵɵproperty("ngClass", ɵɵpureFunction2(3, _c13, tick_r5.disabled, tick_r5.time === ctx_r1._selectedTime.h || 0 + tick_r5.time === ctx_r1._selectedTime.h))("ngStyle", ɵɵpureFunction2(6, _c14, tick_r5.left + "px", tick_r5.bottom + "px"));
    ɵɵadvance(2);
    ɵɵtextInterpolate(tick_r5.time);
  }
}
function MdbTimepickerContentComponent_Conditional_0_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtemplate(0, MdbTimepickerContentComponent_Conditional_0_Conditional_24_Conditional_0_Template, 3, 0, "div", 33);
    ɵɵrepeaterCreate(1, MdbTimepickerContentComponent_Conditional_0_Conditional_24_For_2_Template, 3, 9, "span", 34, ɵɵrepeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext(2);
    ɵɵconditional(ctx_r1.format24 ? 0 : -1);
    ɵɵadvance();
    ɵɵrepeater(ctx_r1._hoursTicks);
  }
}
function MdbTimepickerContentComponent_Conditional_0_Conditional_25_For_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "span", 38)(1, "span", 37);
    ɵɵtext(2);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const tick_r6 = ctx.$implicit;
    const ctx_r1 = ɵɵnextContext(3);
    ɵɵproperty("ngClass", ɵɵpureFunction2(3, _c13, tick_r6.disabled, tick_r6.time === ctx_r1._selectedTime.m))("ngStyle", ɵɵpureFunction2(6, _c14, tick_r6.left + "px", tick_r6.bottom + "px"));
    ɵɵadvance(2);
    ɵɵtextInterpolate(tick_r6.time);
  }
}
function MdbTimepickerContentComponent_Conditional_0_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵrepeaterCreate(0, MdbTimepickerContentComponent_Conditional_0_Conditional_25_For_1_Template, 3, 9, "span", 38, ɵɵrepeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext(2);
    ɵɵrepeater(ctx_r1._minutesTicks);
  }
}
function MdbTimepickerContentComponent_Conditional_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 39);
    ɵɵlistener("click", function MdbTimepickerContentComponent_Conditional_0_Conditional_28_Template_button_click_0_listener() {
      ɵɵrestoreView(_r7);
      const ctx_r1 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r1._clearBtnClicked());
    });
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext(2);
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r1.options.clearLabel, " ");
  }
}
function MdbTimepickerContentComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "div", 10, 0);
    ɵɵlistener("@fadeInOutTimepicker.done", function MdbTimepickerContentComponent_Conditional_0_Template_div_animation_fadeInOutTimepicker_done_0_listener($event) {
      ɵɵrestoreView(_r1);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._onAnimationDone($event));
    });
    ɵɵelementStart(2, "div", 11)(3, "div", 12)(4, "div", 13)(5, "div", 14)(6, "span", 15, 1);
    ɵɵlistener("click", function MdbTimepickerContentComponent_Conditional_0_Template_span_click_6_listener() {
      ɵɵrestoreView(_r1);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._showHoursClock());
    })("keydown.enter", function MdbTimepickerContentComponent_Conditional_0_Template_span_keydown_enter_6_listener() {
      ɵɵrestoreView(_r1);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._showHoursClock());
    });
    ɵɵelementStart(8, "button", 16);
    ɵɵtext(9);
    ɵɵelementEnd()();
    ɵɵelementStart(10, "button", 17);
    ɵɵtext(11, ":");
    ɵɵelementEnd();
    ɵɵelementStart(12, "span", 18, 2);
    ɵɵlistener("click", function MdbTimepickerContentComponent_Conditional_0_Template_span_click_12_listener() {
      ɵɵrestoreView(_r1);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._showMinutesClock());
    })("keydown.enter", function MdbTimepickerContentComponent_Conditional_0_Template_span_keydown_enter_12_listener() {
      ɵɵrestoreView(_r1);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._showMinutesClock());
    });
    ɵɵelementStart(14, "button", 19);
    ɵɵtext(15);
    ɵɵelementEnd()()();
    ɵɵtemplate(16, MdbTimepickerContentComponent_Conditional_0_Conditional_16_Template, 5, 8, "div", 20);
    ɵɵelementEnd()();
    ɵɵelementStart(17, "div", 21)(18, "div", 22, 3);
    ɵɵelement(20, "span", 23);
    ɵɵelementStart(21, "div", 24, 4);
    ɵɵelement(23, "div", 25);
    ɵɵelementEnd();
    ɵɵtemplate(24, MdbTimepickerContentComponent_Conditional_0_Conditional_24_Template, 3, 1)(25, MdbTimepickerContentComponent_Conditional_0_Conditional_25_Template, 2, 0);
    ɵɵelementEnd()()();
    ɵɵelementStart(26, "div", 26)(27, "div", 27);
    ɵɵtemplate(28, MdbTimepickerContentComponent_Conditional_0_Conditional_28_Template, 2, 1, "button", 28);
    ɵɵelementStart(29, "button", 29);
    ɵɵlistener("click", function MdbTimepickerContentComponent_Conditional_0_Template_button_click_29_listener() {
      ɵɵrestoreView(_r1);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._closeBtnClicked());
    });
    ɵɵtext(30);
    ɵɵelementEnd();
    ɵɵelementStart(31, "button", 30);
    ɵɵlistener("click", function MdbTimepickerContentComponent_Conditional_0_Template_button_click_31_listener() {
      ɵɵrestoreView(_r1);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._okBtnClicked());
    });
    ɵɵtext(32);
    ɵɵelementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵstyleProp("height", 461, "px");
    ɵɵproperty("@fadeInOutTimepicker", ctx_r1._contentAnimationState);
    ɵɵadvance(3);
    ɵɵstyleProp("padding-right", ctx_r1.format24 ? 50 : 0, "px");
    ɵɵadvance(5);
    ɵɵproperty("ngClass", ɵɵpureFunction1(18, _c9, ctx_r1._showHours))("ngStyle", ɵɵpureFunction1(20, _c10, ctx_r1._showHours ? "none" : ""));
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r1._selectedTime.h, " ");
    ɵɵadvance(3);
    ɵɵproperty("ngClass", ɵɵpureFunction1(22, _c11, ctx_r1._minuteDigitalDisabled));
    ɵɵadvance(2);
    ɵɵproperty("ngClass", ɵɵpureFunction1(24, _c9, !ctx_r1._showHours))("ngStyle", ɵɵpureFunction1(26, _c10, ctx_r1._showHours ? "" : "none"));
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r1._selectedTime.m, " ");
    ɵɵadvance();
    ɵɵconditional(ctx_r1.format12 && !ctx_r1.format24 ? 16 : -1);
    ɵɵadvance(8);
    ɵɵconditional(ctx_r1._showHours ? 24 : 25);
    ɵɵadvance(4);
    ɵɵconditional(ctx_r1.showClearBtn ? 28 : -1);
    ɵɵadvance(2);
    ɵɵtextInterpolate1(" ", ctx_r1.options.cancelLabel, " ");
    ɵɵadvance();
    ɵɵproperty("ngClass", ɵɵpureFunction1(28, _c12, ctx_r1._okButtonDisabled));
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r1.options.okLabel, " ");
  }
}
function MdbTimepickerContentComponent_Conditional_1_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 55);
    ɵɵlistener("click", function MdbTimepickerContentComponent_Conditional_1_Conditional_25_Template_button_click_0_listener() {
      ɵɵrestoreView(_r9);
      const ctx_r1 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r1._setAmPm("AM"));
    })("keydown.enter", function MdbTimepickerContentComponent_Conditional_1_Conditional_25_Template_button_keydown_enter_0_listener() {
      ɵɵrestoreView(_r9);
      const ctx_r1 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r1._setAmPm("AM"));
    });
    ɵɵtext(1);
    ɵɵelementEnd();
    ɵɵelementStart(2, "button", 32);
    ɵɵlistener("click", function MdbTimepickerContentComponent_Conditional_1_Conditional_25_Template_button_click_2_listener() {
      ɵɵrestoreView(_r9);
      const ctx_r1 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r1._setAmPm("PM"));
    })("keydown.enter", function MdbTimepickerContentComponent_Conditional_1_Conditional_25_Template_button_keydown_enter_2_listener() {
      ɵɵrestoreView(_r9);
      const ctx_r1 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r1._setAmPm("PM"));
    });
    ɵɵtext(3);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext(2);
    ɵɵproperty("ngClass", ɵɵpureFunction1(4, _c9, ctx_r1._selectedTime.ampm === "AM"));
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r1.options.amLabel, " ");
    ɵɵadvance();
    ɵɵproperty("ngClass", ɵɵpureFunction1(6, _c9, ctx_r1._selectedTime.ampm === "PM"));
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r1.options.pmLabel, " ");
  }
}
function MdbTimepickerContentComponent_Conditional_1_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "button", 54);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext(2);
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r1.options.okLabel, " ");
  }
}
function MdbTimepickerContentComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "div", 10, 0);
    ɵɵlistener("@fadeInOutTimepicker.done", function MdbTimepickerContentComponent_Conditional_1_Template_div_animation_fadeInOutTimepicker_done_0_listener($event) {
      ɵɵrestoreView(_r8);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._onAnimationDone($event));
    });
    ɵɵelementStart(2, "div", 40)(3, "div", 41)(4, "div", 42)(5, "div", 14)(6, "span", 43, 1);
    ɵɵlistener("click", function MdbTimepickerContentComponent_Conditional_1_Template_span_click_6_listener() {
      ɵɵrestoreView(_r8);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._showHoursClock());
    })("keydown.enter", function MdbTimepickerContentComponent_Conditional_1_Template_span_keydown_enter_6_listener() {
      ɵɵrestoreView(_r8);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._showHoursClock());
    });
    ɵɵelement(8, "i", 44, 5);
    ɵɵelementStart(10, "button", 45);
    ɵɵlistener("mouseover", function MdbTimepickerContentComponent_Conditional_1_Template_button_mouseover_10_listener() {
      ɵɵrestoreView(_r8);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._isInlineHourButtonHovered.set(true));
    })("mouseleave", function MdbTimepickerContentComponent_Conditional_1_Template_button_mouseleave_10_listener() {
      ɵɵrestoreView(_r8);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._isInlineHourButtonHovered.set(false));
    });
    ɵɵtext(11);
    ɵɵelementEnd();
    ɵɵelement(12, "i", 46, 6);
    ɵɵelementEnd();
    ɵɵelementStart(14, "button", 47);
    ɵɵtext(15, ":");
    ɵɵelementEnd();
    ɵɵelementStart(16, "span", 48, 2);
    ɵɵlistener("click", function MdbTimepickerContentComponent_Conditional_1_Template_span_click_16_listener() {
      ɵɵrestoreView(_r8);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._showMinutesClock());
    })("keydown.enter", function MdbTimepickerContentComponent_Conditional_1_Template_span_keydown_enter_16_listener() {
      ɵɵrestoreView(_r8);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._showMinutesClock());
    });
    ɵɵelement(18, "i", 49, 7);
    ɵɵelementStart(20, "button", 50);
    ɵɵlistener("mouseover", function MdbTimepickerContentComponent_Conditional_1_Template_button_mouseover_20_listener() {
      ɵɵrestoreView(_r8);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._isInlineMinutButtoneHovered.set(true));
    })("mouseleave", function MdbTimepickerContentComponent_Conditional_1_Template_button_mouseleave_20_listener() {
      ɵɵrestoreView(_r8);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._isInlineMinutButtoneHovered.set(false));
    });
    ɵɵtext(21);
    ɵɵelementEnd();
    ɵɵelement(22, "i", 51, 8);
    ɵɵelementEnd()();
    ɵɵelementStart(24, "div", 52);
    ɵɵtemplate(25, MdbTimepickerContentComponent_Conditional_1_Conditional_25_Template, 4, 8);
    ɵɵelementStart(26, "button", 53);
    ɵɵlistener("click", function MdbTimepickerContentComponent_Conditional_1_Template_button_click_26_listener() {
      ɵɵrestoreView(_r8);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1._okBtnClicked());
    });
    ɵɵtext(27);
    ɵɵelementEnd()();
    ɵɵtemplate(28, MdbTimepickerContentComponent_Conditional_1_Conditional_28_Template, 2, 1, "button", 54);
    ɵɵelementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵproperty("@fadeInOutTimepicker", ctx_r1._contentAnimationState);
    ɵɵadvance(8);
    ɵɵproperty("ngClass", ɵɵpureFunction1(14, _c15, ctx_r1._isInlineHourButtonHovered()));
    ɵɵadvance(2);
    ɵɵproperty("ngClass", ɵɵpureFunction1(16, _c9, ctx_r1._showHours));
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r1._selectedTime.h, " ");
    ɵɵadvance();
    ɵɵproperty("ngClass", ɵɵpureFunction1(18, _c15, ctx_r1._isInlineHourButtonHovered()));
    ɵɵadvance(4);
    ɵɵproperty("ngClass", ɵɵpureFunction1(20, _c11, ctx_r1._minuteDigitalDisabled));
    ɵɵadvance(2);
    ɵɵproperty("ngClass", ɵɵpureFunction1(22, _c15, ctx_r1._isInlineMinutButtoneHovered()));
    ɵɵadvance(2);
    ɵɵproperty("ngClass", ɵɵpureFunction1(24, _c9, !ctx_r1._showHours));
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r1._selectedTime.m, " ");
    ɵɵadvance();
    ɵɵproperty("ngClass", ɵɵpureFunction1(26, _c15, ctx_r1._isInlineMinutButtoneHovered()));
    ɵɵadvance(3);
    ɵɵconditional(ctx_r1.format12 && !ctx_r1.format24 ? 25 : -1);
    ɵɵadvance();
    ɵɵproperty("ngClass", ɵɵpureFunction1(28, _c12, ctx_r1._okButtonDisabled));
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r1.options.okLabel, " ");
    ɵɵadvance();
    ɵɵconditional(!ctx_r1.format12 && ctx_r1.format24 ? 28 : -1);
  }
}
var _c16 = ["button"];
function MdbTimepickerToggleComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵelement(1, "i");
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵclassMapInterpolate1("", ctx_r0.icon, " fa-sm timepicker-icon");
  }
}
function MdbTimepickerToggleComponent_ng_template_3_ng_template_0_Template(rf, ctx) {
}
function MdbTimepickerToggleComponent_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtemplate(0, MdbTimepickerToggleComponent_ng_template_3_ng_template_0_Template, 0, 0, "ng-template", 4);
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵproperty("cdkPortalOutlet", ctx_r0.iconRef);
  }
}
var MdbTimepickerContentComponent = class _MdbTimepickerContentComponent {
  _cdRef;
  _ngZone;
  focusMonitor;
  elem;
  renderer;
  _document;
  plate;
  hand;
  focus;
  digitalMinute;
  container;
  hourUp;
  hourDown;
  minuteUp;
  minuteDown;
  handleKeyboardEvent(event) {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (this._showHours) {
        this._arrowChangeHour(event.key);
      } else {
        this._arrowChangeMinute(event.key);
      }
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (this._showHours) {
        this._arrowChangeHour(event.key);
      } else {
        this._arrowChangeMinute(event.key);
      }
    }
  }
  _hideAnimationDone = new Subject();
  _destroy$ = new Subject();
  _mouseUp$;
  _contentAnimationState = "show";
  autoClose;
  options;
  maxTime;
  minTime;
  picker;
  increment;
  format12;
  format24;
  value;
  inline;
  showClearBtn;
  _isInlineHourButtonHovered = signal(false);
  _isInlineMinutButtoneHovered = signal(false);
  switchHoursToMinutesOnClick;
  _maxTime;
  _minTime;
  _returnHours;
  _disabledHours = [];
  _disabledMinutes = [];
  _isMouseDown = false;
  _hoursTicks = [];
  _innerHoursTicks = [];
  _minuteDigitalDisabled = false;
  _minutesTicks = [];
  _okButtonDisabled = false;
  _selectedTime;
  _showHours = true;
  _radius = {
    dial: 130,
    inner: 80,
    outer: 110,
    tick: 16
  };
  _denominator = {
    1: 30,
    5: 6,
    10: 3,
    15: 2,
    20: 1.5
    // 30: 1,
    // 60: 0.5
  };
  touchSupported = "ontouchstart" in window;
  constructor(_cdRef, _ngZone, focusMonitor, elem, renderer, _document) {
    this._cdRef = _cdRef;
    this._ngZone = _ngZone;
    this.focusMonitor = focusMonitor;
    this.elem = elem;
    this.renderer = renderer;
    this._document = _document;
  }
  ngOnInit() {
    this._maxTime = this.maxTime;
    this._minTime = this.minTime;
    this._selectedTime = this.value;
    const {
      ampm
    } = this._selectedTime;
    if (this.format12 && !this.format24) {
      this._selectedTime.ampm = ampm === "PM" ? "AM" : "PM";
      this._generateTicks();
      this._selectedTime.ampm = this._selectedTime.ampm === "PM" ? "AM" : "PM";
    }
    this._generateTicks();
    this._setOkBtnDisabled();
    this._setMinuteDigitalDisabled();
  }
  ngAfterViewInit() {
    this._checkDraw();
    setTimeout(() => {
      this.focusMonitor.focusVia(this.focus, "keyboard");
      this.container.nativeElement.focus();
    }, 0);
    if (this.inline) {
      this._setupArrowButtons();
      return;
    }
    ["mousedown", "mouseup", "touchend", "touchstart"].forEach((event) => {
      this.renderer.listen(this.plate.nativeElement, event, (ev) => {
        if (event === "mousedown" || event === "touchstart") {
          this._mousedown(ev, false);
        }
      });
    });
  }
  ngOnDestroy() {
    this._hideAnimationDone.complete();
    this._destroy$.next();
    this._destroy$.complete();
  }
  markForCheck() {
    this._cdRef.markForCheck();
  }
  _onAnimationDone(event) {
    if (event.toState === "hide") {
      this._hideAnimationDone.next();
    }
  }
  _startHideAnimation() {
    this._contentAnimationState = "hide";
    this._cdRef.markForCheck();
  }
  _checkDraw() {
    const {
      h,
      m
    } = this._selectedTime;
    const value = this._showHours ? parseInt(h, 0) : parseInt(m, 0);
    const unit = Math.PI / (this._showHours ? 6 : 30);
    const radian = value * unit;
    const radius = this._showHours && value > 0 && value < 13 ? this._radius.outer : this._radius.inner;
    const xd = Math.sin(radian) * radius;
    const yd = -Math.cos(radian) * radius;
    if (this.inline) {
      return;
    }
    this.setClockHand(xd, yd);
  }
  _mousedown(e, space) {
    this._isMouseDown = true;
    const offset = this.plate.nativeElement.getBoundingClientRect();
    const isTouch = /^touch/.test(e.type);
    const x0 = offset.left + this._radius.dial;
    const y0 = offset.top + this._radius.dial;
    const dx = (isTouch ? e.touches[0] : e).clientX - x0;
    const dy = (isTouch ? e.touches[0] : e).clientY - y0;
    const z = Math.sqrt(dx * dx + dy * dy);
    let moved = false;
    if (space && (z < this._radius.outer - this._radius.tick || z > this._radius.outer + this._radius.tick)) {
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    if (this._showHours) {
      this.setClockHand(dx, dy);
    } else {
      this.setClockHand(dx, dy, this.increment);
    }
    const mousemoveEventMethod = (event) => {
      if (!this.touchSupported) {
        event.preventDefault();
      }
      event.stopPropagation();
      const isTouch2 = /^touch/.test(event.type);
      const x = (isTouch2 ? event.touches[0] : event).clientX - x0;
      const y = (isTouch2 ? event.touches[0] : event).clientY - y0;
      if (!moved && x === dx && y === dy) {
        return;
      }
      moved = true;
      this._ngZone.run(() => {
        this.setClockHand(x, y, this.increment);
      });
    };
    const mouseupEventMethod = (event) => {
      this._document.removeEventListener("mousemove", mousemoveEventMethod);
      if (this.touchSupported) {
        this._document.removeEventListener("touchmove", mousemoveEventMethod);
      }
      if (!this.touchSupported) {
        event.preventDefault();
      }
      const x = event.clientX - x0;
      const y = event.clientY - y0;
      if ((space || moved) && x === dx && y === dy) {
        this.setClockHand(x, y);
      }
      this._ngZone.run(() => {
        if (this.autoClose && !this._showHours) {
          this._okBtnClicked();
        }
      });
      this._showMinutesClock();
      this.digitalMinute.nativeElement.focus();
      this._isMouseDown = false;
      this._document.removeEventListener("mouseup", mouseupEventMethod);
      if (this.touchSupported) {
        this._document.removeEventListener("touchend", mouseupEventMethod);
      }
      this.picker._emitTimeChangeEvent(this._selectedTime);
    };
    this._document.addEventListener("mousemove", mousemoveEventMethod);
    if (this.touchSupported) {
      this._document.addEventListener("touchmove", mousemoveEventMethod);
    }
    this._document.addEventListener("mouseup", mouseupEventMethod);
    if (this.touchSupported) {
      this._document.addEventListener("touchend", mouseupEventMethod);
    }
  }
  _closeBtnClicked() {
    const {
      ampm,
      h,
      m
    } = this._selectedTime;
    this._returnHours = this.format12 && !this.format24 ? `${h}:${m}${ampm}` : `${h}:${m}${ampm}`;
    this.picker.close();
  }
  _clearBtnClicked() {
    this._setAmPm("AM");
    this._setHour(12);
    this._setMinute(0);
    this._generateTicks();
    this._showHoursClock();
    this.picker._setValue("");
    this.picker._selectionChange$.next("");
    this.picker.clear.emit();
  }
  _okBtnClicked() {
    if (!this._okButtonDisabled) {
      const {
        ampm,
        h,
        m
      } = this._selectedTime;
      this._returnHours = this.format12 && !this.format24 ? `${h}:${m} ${ampm}` : `${h}:${m} ${ampm}`;
      this.renderer.addClass(this.picker.input, "active");
      this.picker._selectionChange$.next(this.format12 && !this.format24 ? `${h}:${m} ${ampm}` : `${h}:${m}`);
      this.picker._setValue(this._returnHours);
      this.picker.onChangeCb(this._returnHours);
      this.picker.close();
    }
  }
  _arrowChangeHour(key) {
    const {
      h,
      ampm
    } = this._to24(this._selectedTime);
    const selectedHour = Number(h);
    const availableHours = [];
    this._disabledHours.map((hour, index) => !hour && availableHours.push(index));
    let toChange;
    let value = key === "ArrowUp" ? availableHours.indexOf(selectedHour) + 1 : availableHours.indexOf(selectedHour) - 1;
    value = value < 0 ? availableHours.length - 1 : value;
    value = value > availableHours.length - 1 ? 0 : value;
    toChange = availableHours[value];
    if (this.format12 && !this.format24) {
      if (toChange >= 12) {
        toChange = toChange - 12;
        if (ampm === "AM") {
          this._setAmPm("PM");
        }
      } else if (toChange <= 0 || toChange < 12) {
        if (ampm === "PM") {
          this._setAmPm("AM");
        }
      }
    }
    this._showHoursClock();
    this._setHour(toChange);
    this._checkDraw();
  }
  _arrowChangeMinute(key) {
    if (!this._minuteDigitalDisabled) {
      if (this._showHours) {
        this._showMinutesClock();
      }
      const {
        m
      } = this._selectedTime;
      const availableMinutes = [];
      this._generateMinutesDisable();
      this._disabledMinutes.map((disabled, i) => {
        if (!disabled) {
          availableMinutes.push(i);
        }
      });
      let toChange;
      let value = key === "ArrowUp" ? availableMinutes.indexOf(Number(m)) + 1 : availableMinutes.indexOf(Number(m)) - 1;
      value = value < 0 ? availableMinutes.length - 1 : value;
      value = value > availableMinutes.length - 1 ? 0 : value;
      toChange = availableMinutes[value];
      this._setMinute(toChange);
      this._checkDraw();
    }
  }
  _generateMinutesDisable() {
    const rounding = this.increment ? 5 : 1;
    for (let i = 0; i < 60; i++) {
      const disableByRounding = rounding > 1 && i % rounding !== 0;
      const disabled = this._rangeMinute(i, "min") || this._rangeMinute(i, "max") || disableByRounding;
      this._disabledMinutes[i] = disabled;
    }
  }
  _setHour(hour) {
    if (Number(this._selectedTime.h) !== hour) {
      if (this.format12 && !this.format24) {
        hour = hour <= 0 ? 12 : hour;
        hour = hour > 12 ? 1 : hour;
      } else {
        hour = hour >= 24 ? 0 : hour;
        hour = hour <= -1 ? 23 : hour;
      }
      this._selectedTime.h = hour >= 10 ? `${hour}` : `0${hour}`;
      this._setMinuteDigitalDisabled();
    }
  }
  _setMinute(min) {
    if (Number(this._selectedTime.m) !== min) {
      min = min >= 60 ? 0 : min;
      min = min <= -1 ? 59 : min;
      this._selectedTime.m = min >= 10 ? `${min}` : `0${min}`;
      this._setOkBtnDisabled();
    }
  }
  _setAmPm(ampm) {
    this._selectedTime.ampm = ampm;
    this._generateTicks();
    this._setOkBtnDisabled();
    this._setMinuteDigitalDisabled();
    this._checkDraw();
    this.picker._emitTimeChangeEvent(this._selectedTime);
  }
  _showHoursClock() {
    this._generateTicks();
    this._showHours = true;
    this._setOkBtnDisabled();
    this._checkDraw();
  }
  _showMinutesClock() {
    if (!this.switchHoursToMinutesOnClick) {
      return;
    }
    if (!this._minuteDigitalDisabled) {
      this._showHours = false;
      this._generateTicks();
      this._setOkBtnDisabled();
      this._generateMinutesDisable();
      if (this._disabledMinutes[Number(this._selectedTime.m)] === true) {
        this._setMinute(this._disabledMinutes.indexOf(false));
      }
      this._checkDraw();
    }
  }
  _generateTicks() {
    this._generateHoursTicks();
    this._generateMinutesTicks();
    if (this.format24) {
      this._generateInnerHoursTicks();
    }
  }
  _generateHoursTicks() {
    this._hoursTicks = [];
    const hours = ["12", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"];
    const elements = 360 / hours.length;
    const rad = (element) => element * (Math.PI / 180);
    const clockWidth = this._radius.dial - this._radius.tick;
    const clockHeight = this._radius.dial - this._radius.tick;
    const radius = clockWidth - 4;
    hours.forEach((element, i) => {
      const angle = rad(i * elements);
      const tick = {
        time: element,
        left: clockWidth + Math.sin(angle) * radius,
        bottom: clockHeight + Math.cos(angle) * radius,
        disabled: this._rangeHour(Number(element), "min") || this._rangeHour(Number(element), "max")
      };
      this._hoursTicks.push(tick);
    });
  }
  _generateInnerHoursTicks() {
    this._innerHoursTicks = [];
    const innerHours = ["00", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23"];
    const elements = 360 / innerHours.length;
    const rad = (element) => element * (Math.PI / 180);
    const clockWidth = this._radius.inner - this._radius.tick;
    const clockHeight = this._radius.inner - this._radius.tick;
    const radius = clockWidth - 4;
    innerHours.forEach((element, i) => {
      const angle = rad(i * elements);
      const tick = {
        time: element,
        left: clockWidth + Math.sin(angle) * radius,
        bottom: clockHeight + Math.cos(angle) * radius,
        disabled: this._rangeHour(Number(element), "min") || this._rangeHour(Number(element), "max")
      };
      this._innerHoursTicks.push(tick);
    });
  }
  _generateMinutesTicks() {
    this._minutesTicks = [];
    const minutes = ["00", "05", "10", "15", "20", "25", "30", "35", "40", "45", "50", "55"];
    const elements = 360 / minutes.length;
    const rad = (element) => element * (Math.PI / 180);
    const clockWidth = this._radius.dial - this._radius.tick;
    const clockHeight = this._radius.dial - this._radius.tick;
    const radius = clockWidth - 4;
    const rounding = this.increment ? 5 : 1;
    minutes.forEach((element, i) => {
      const angle = rad(i * elements);
      const disableByRounding = rounding > 1 && Number(element) % rounding !== 0;
      const tick = {
        time: element,
        left: clockWidth + Math.sin(angle) * radius,
        bottom: clockHeight + Math.cos(angle) * radius,
        disabled: this._rangeMinute(Number(element), "min") || this._rangeMinute(Number(element), "max") || disableByRounding
      };
      this._minutesTicks.push(tick);
    });
  }
  setClockHand(x, y, roundBy) {
    const rounding = roundBy ? 5 : 1;
    let radian = Math.atan2(x, -y);
    const isHours = this._showHours;
    const unit = Math.PI / (isHours ? 6 : rounding ? this._denominator[rounding] : 30);
    const z = Math.sqrt(x * x + y * y);
    const inner = isHours && z > (this._radius.outer + this._radius.inner) / 2;
    let value = this._showHours ? parseInt(this._selectedTime.h, 0) : parseInt(this._selectedTime.m, 0);
    const radius = inner && (!this.format12 || this.format24) ? this._radius.inner : this._radius.outer;
    if (radian < 0) {
      radian = Math.PI * 2 + radian;
    }
    value = Math.round(radian / unit);
    radian = value * unit;
    if (this.format12 && !this.format24 && isHours) {
      if (value === 0) {
        value = 12;
      }
      if (this._isMouseDown) {
        if (isHours && (this._rangeHour(value, "min") || this._rangeHour(value, "max"))) {
          return;
        }
      }
    } else if ((!this.format12 || this.format24) && isHours) {
      value = !inner ? value + 12 : value;
      value = value === 24 ? 0 : value;
      value = inner && value === 0 ? 12 : value;
      value = !inner && value === 12 ? 0 : value;
      if (this._isMouseDown) {
        if (isHours && (this._rangeHour(value, "min") || this._rangeHour(value, "max"))) {
          return;
        }
      }
    } else {
      if (rounding) {
        value *= rounding;
      }
      if (value === 60) {
        value = 0;
      }
    }
    if (!isHours) {
      if (this._rangeMinute(value, "min") || this._rangeMinute(value, "max")) {
        this._cdRef.markForCheck();
        return;
      }
    }
    const rotationDegree = radian * (180 / Math.PI);
    const isOnInnerClock = Number(this._selectedTime.h) > 12 || Number(this._selectedTime.h) === 0;
    const clockHandHeight = isOnInnerClock && this._showHours ? "21.5%" : "calc(40% + 1px)";
    this.renderer.setStyle(this.hand.nativeElement, "transform", `rotateZ(${rotationDegree}deg)`);
    this.renderer.setStyle(this.hand.nativeElement, "height", clockHandHeight);
    if (this._showHours) {
      if (value !== Number(this._selectedTime.h)) {
        this._setHour(value);
        this._setMinuteDigitalDisabled();
      }
    } else {
      if (value !== Number(this._selectedTime.m)) {
        this._setMinute(value);
      }
    }
    this._cdRef.markForCheck();
  }
  _to24(time) {
    let hour = time.ampm === "PM" ? Number(time.h) + 12 : Number(time.h);
    if (this.format12 && !this.format24) {
      hour = hour === 12 ? 0 : hour;
    }
    hour = hour === 24 ? 12 : hour;
    return __spreadProps(__spreadValues({}, time), {
      h: `${hour}`
    });
  }
  _rangeHour(index, range) {
    let status = false;
    const i = Number(this._to24(__spreadProps(__spreadValues({}, this._selectedTime), {
      h: `${index}`
    })).h);
    if (!this.format12 || this.format24) {
      const minH = this.minTime && Number(this._minTime.h);
      const maxH = this.maxTime && Number(this._maxTime.h);
      if (range === "min" && this.minTime) {
        status = index < minH;
        if (status && this._maxTime && this._maxTime.h < this._minTime.h) {
          status = false;
        }
      } else if (range === "max" && this.maxTime) {
        status = index > maxH;
        if (status && this._minTime && this._minTime.h > this._maxTime.h && minH <= index) {
          status = false;
        }
      }
    } else {
      const min = this._minTime && Number(this._to24(this._minTime).h);
      const max = this._maxTime && Number(this._to24(this._maxTime).h);
      if (range === "min" && this.minTime) {
        status = i < min;
      }
      if (range === "max" && this.maxTime) {
        status = i > max;
      }
      if (min > max) {
        status = false;
        status = min > i && i > max;
      }
    }
    this._disabledHours[i] = status;
    return status;
  }
  _rangeMinute(index, range) {
    let status = false;
    if (!this._showHours) {
      if (range === "min" && this.minTime) {
        const isSameHour = this._minTime.h === this._selectedTime.h;
        const value = index < Number(this._minTime.m);
        status = value && isSameHour;
      } else if (range === "max" && this.maxTime) {
        const isSameHour = this._maxTime.h === this._selectedTime.h;
        const value = index > Number(this._maxTime.m);
        status = value && isSameHour;
      }
    }
    if (this.format12 && !this.format24) {
      const min = this._minTime && Number(this._to24(this._minTime).h);
      const max = this._maxTime && Number(this._to24(this._maxTime).h);
      const i = Number(this._to24(this._selectedTime).h);
      if (range === "min" && min) {
        status = i === min && index < Number(this._minTime.m);
      } else if (range === "max" && max) {
        status = i === max && index > Number(this._maxTime.m);
      }
      status = status || this._disabledHours[i];
    }
    return status;
  }
  _setOkBtnDisabled() {
    const hour = Number(this._to24(this._selectedTime).h);
    this._okButtonDisabled = this._disabledHours[hour];
    if (!this._okButtonDisabled) {
      if (this._minTime && this._selectedTime.h === this._minTime.h && this._selectedTime.ampm === this._minTime.ampm) {
        this._okButtonDisabled = this._selectedTime.m < this._minTime.m;
      }
      if (this._maxTime && this._selectedTime.h === this._maxTime.h && this._selectedTime.ampm === this._maxTime.ampm) {
        this._okButtonDisabled = this._selectedTime.m > this._maxTime.m;
      }
    }
  }
  _setMinuteDigitalDisabled() {
    const {
      h
    } = this._to24(this._selectedTime);
    this._minuteDigitalDisabled = this._disabledHours[Number(h)];
  }
  _setupButtonEvents(button, changeFn) {
    const buttonElement = button.nativeElement;
    const down$ = merge(fromEvent(buttonElement, "mousedown", {
      passive: false
    }), fromEvent(buttonElement, "touchstart", {
      passive: false
    }));
    const up$ = merge(this._mouseUp$, fromEvent(buttonElement, "touchend", {
      passive: false
    }));
    const HOLD_TIME = 500;
    const INTERVAL = 100;
    buttonElement.ondragstart = () => false;
    down$.pipe(takeUntil(this._destroy$), switchMap(() => up$.pipe(
      // Handle click and quick touch
      tap((event) => {
        event.preventDefault();
        changeFn();
        this.markForCheck();
      }),
      raceWith(timer(HOLD_TIME, INTERVAL).pipe(
        takeUntil(up$),
        // Handle mouse hold and long touch
        tap(() => {
          changeFn();
          this.markForCheck();
        })
      ))
    ))).subscribe();
  }
  _setupArrowButtons() {
    this._mouseUp$ = fromEvent(document, "mouseup", {
      passive: false
    }).pipe(take(1)), this._setupButtonEvents(this.hourUp, () => this._arrowChangeHour("ArrowUp"));
    this._setupButtonEvents(this.hourDown, () => this._arrowChangeHour("ArrowDown"));
    this._setupButtonEvents(this.minuteUp, () => this._arrowChangeMinute("ArrowUp"));
    this._setupButtonEvents(this.minuteDown, () => this._arrowChangeMinute("ArrowDown"));
  }
  static ɵfac = function MdbTimepickerContentComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbTimepickerContentComponent)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(NgZone), ɵɵdirectiveInject(FocusMonitor), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(DOCUMENT));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbTimepickerContentComponent,
    selectors: [["mdb-timepicker-content"]],
    viewQuery: function MdbTimepickerContentComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(_c0, 5);
        ɵɵviewQuery(_c1, 5);
        ɵɵviewQuery(_c2, 5);
        ɵɵviewQuery(_c3, 5);
        ɵɵviewQuery(_c4, 5);
        ɵɵviewQuery(_c5, 5);
        ɵɵviewQuery(_c6, 5);
        ɵɵviewQuery(_c7, 5);
        ɵɵviewQuery(_c8, 5);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.plate = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.hand = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.focus = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.digitalMinute = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.container = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.hourUp = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.hourDown = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.minuteUp = _t.first);
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.minuteDown = _t.first);
      }
    },
    hostBindings: function MdbTimepickerContentComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("keydown", function MdbTimepickerContentComponent_keydown_HostBindingHandler($event) {
          return ctx.handleKeyboardEvent($event);
        });
      }
    },
    decls: 2,
    vars: 1,
    consts: [["container", ""], ["focus", ""], ["digitalMinute", ""], ["plate", ""], ["hand", ""], ["hourUp", ""], ["hourDown", ""], ["minuteUp", ""], ["minuteDown", ""], ["cdkTrapFocus", "", "tabindex", "-1", 1, "timepicker-container", "d-flex", "flex-column", "align-items-center", "justify-content-center", 3, "height"], ["cdkTrapFocus", "", "tabindex", "-1", 1, "timepicker-container", "d-flex", "flex-column", "align-items-center", "justify-content-center"], [1, "timepicker-elements", "d-flex", "flex-column", "justify-content-around"], [1, "timepicker-head", "d-flex", "flex-row", "align-items-center", "justify-content-center"], [1, "timepicker-head-content", "d-flex", "w-100", "justify-content-evenly"], [1, "timepicker-current-wrapper"], [1, "position-relative", "h-100", 3, "click", "keydown.enter"], ["type", "button", "tabindex", "0", 1, "timepicker-current", "timepicker-hour", 3, "ngClass", "ngStyle"], ["type", "button", "disabled", "", 1, "timepicker-dot"], [1, "position-relative", "h-100", 3, "click", "keydown.enter", "ngClass"], ["type", "button", "tabindex", "0", 1, "timepicker-current", "timepicker-minute", 3, "ngClass", "ngStyle"], [1, "timepicker-mode-wrapper", "d-flex", "flex-column", "justify-content-center"], [1, "timepicker-clock-wrapper", "d-flex", "justify-content-center", "flex-column", "align-items-center"], [1, "timepicker-clock"], [1, "timepicker-middle-dot", "position-absolute"], [1, "timepicker-hand-pointer", "position-absolute"], [1, "timepicker-circle", "position-absolute"], [1, "timepicker-footer"], [1, "d-flex", "justify-content-between", "w-100"], ["type", "button", "tabindex", "0", 1, "timepicker-button", "timepicker-clear"], ["type", "button", "tabindex", "0", 1, "timepicker-button", "timepicker-cancel", 3, "click"], ["type", "button", "tabindex", "0", 1, "timepicker-button", "timepicker-submit", 3, "click", "ngClass"], ["type", "button", "tabindex", "0", 1, "timepicker-hour-mode", "timepicker-am", 3, "click", "keydown.enter", "ngClass"], ["tabindex", "0", 1, "timepicker-hour-mode", "timepicker-pm", 3, "click", "keydown.enter", "ngClass"], [1, "timepicker-clock-inner"], [1, "timepicker-time-tips-hours", 3, "ngClass", "ngStyle"], [1, "timepicker-time-tips-inner", 3, "ngClass", "ngStyle"], [1, "timepicker-tips-inner-element"], [1, "timepicker-tips-element"], [1, "timepicker-time-tips-minutes", 3, "ngClass", "ngStyle"], ["type", "button", "tabindex", "0", 1, "timepicker-button", "timepicker-clear", 3, "click"], [1, "timepicker-elements", "timepicker-elements-inline", "d-flex", "flex-column", "justify-content-around"], [1, "timepicker-head", "timepicker-head-inline", "d-flex", "flex-row", "align-items-center", "justify-content-center"], [1, "timepicker-head-content", "d-flex", "w-100", "justify-content-evenly", "align-items-center"], [1, "timepicker-inline-hour-icons", "position-relative", "h-100", 3, "click", "keydown.enter"], [1, "timepicker-icon-up", "timepicker-icon-inline-hour", "fas", "fa-chevron-up", "position-absolute", "text-white", 3, "ngClass"], ["type", "button", "tabindex", "0", 1, "timepicker-current", "timepicker-current-inline", "timepicker-hour", 3, "mouseover", "mouseleave", "ngClass"], [1, "timepicker-icon-down", "timepicker-icon-inline-hour", "fas", "fa-chevron-down", "position-absolute", "text-white", 3, "ngClass"], ["type", "button", "disabled", "", 1, "timepicker-dot", "timepicker-current-inline"], [1, "timepicker-inline-minutes-icons", "position-relative", "h-100", 3, "click", "keydown.enter", "ngClass"], [1, "timepicker-icon-up", "timepicker-icon-inline-minute", "fas", "fa-chevron-up", "position-absolute", "text-white", 3, "ngClass"], ["type", "button", "tabindex", "0", 1, "timepicker-current", "timepicker-current-inline", "timepicker-minute", 3, "mouseover", "mouseleave", "ngClass"], [1, "timepicker-icon-down", "timepicker-icon-inline-minute", "fas", "fa-chevron-down", "position-absolute", "text-white", 3, "ngClass"], [1, "timepicker-mode-wrapper", "d-flex", "justify-content-center"], ["type", "button", "tabindex", "0", 1, "timepicker-button", "timepicker-submit", "timepicker-submit-inline", "py-1", "px-2", "mb-0", 3, "click", "ngClass"], ["tabindex", "0", 1, "timepicker-button", "timepicker-submit", "timepicker-submit-inline", "py-1", "px-2", "mb-0"], ["type", "button", "tabindex", "0", 1, "timepicker-hour-mode", "timepicker-am", "me-2", "ms-4", 3, "click", "keydown.enter", "ngClass"]],
    template: function MdbTimepickerContentComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵtemplate(0, MdbTimepickerContentComponent_Conditional_0_Template, 33, 30, "div", 9)(1, MdbTimepickerContentComponent_Conditional_1_Template, 29, 30, "div", 10);
      }
      if (rf & 2) {
        ɵɵconditional(!ctx.inline ? 0 : 1);
      }
    },
    dependencies: [NgClass, NgStyle, CdkTrapFocus],
    encapsulation: 2,
    data: {
      animation: [trigger("fadeInOutTimepicker", [state("void", style({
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
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbTimepickerContentComponent, [{
    type: Component,
    args: [{
      selector: "mdb-timepicker-content",
      encapsulation: ViewEncapsulation$1.None,
      changeDetection: ChangeDetectionStrategy.OnPush,
      animations: [trigger("fadeInOutTimepicker", [state("void", style({
        opacity: 0
      })), state("hide", style({
        opacity: 0
      })), state("show", style({
        opacity: 1
      })), transition("* <=> *", animate("300ms ease-in-out"))])],
      standalone: false,
      template: `@if(!inline){
<div
  #container
  class="timepicker-container d-flex flex-column align-items-center justify-content-center"
  [@fadeInOutTimepicker]="_contentAnimationState"
  (@fadeInOutTimepicker.done)="_onAnimationDone($event)"
  cdkTrapFocus
  tabindex="-1"
  [style.height.px]="461"
>
  <div class="timepicker-elements d-flex flex-column justify-content-around">
    <div
      class="timepicker-head d-flex flex-row align-items-center justify-content-center"
      [style.padding-right.px]="format24 ? 50 : 0"
    >
      <div class="timepicker-head-content d-flex w-100 justify-content-evenly">
        <div class="timepicker-current-wrapper">
          <span
            (click)="_showHoursClock()"
            (keydown.enter)="_showHoursClock()"
            class="position-relative h-100"
            #focus
          >
            <button
              type="button"
              class="timepicker-current timepicker-hour"
              tabindex="0"
              [ngClass]="{active: _showHours}"
              [ngStyle]="{pointerEvents: _showHours ? 'none' : ''}"
            >
              {{ _selectedTime.h }}
            </button>
          </span>
          <button type="button" class="timepicker-dot" disabled>:</button>
          <span
            #digitalMinute
            class="position-relative h-100"
            (click)="_showMinutesClock()"
            (keydown.enter)="_showMinutesClock()"
            [ngClass]="{'disabled': _minuteDigitalDisabled }"
          >
            <button
              type="button"
              class="timepicker-current timepicker-minute"
              tabindex="0"
              [ngClass]="{active: !_showHours}"
              [ngStyle]="{pointerEvents: _showHours ? '' : 'none'}"
            >
              {{ _selectedTime.m }}
            </button>
          </span>
        </div>
        @if(format12 && !format24){
        <div class="timepicker-mode-wrapper d-flex flex-column justify-content-center">
          <button
            type="button"
            class="timepicker-hour-mode timepicker-am"
            (click)="_setAmPm('AM')"
            (keydown.enter)="_setAmPm('AM')"
            tabindex="0"
            [ngClass]="{ active: _selectedTime.ampm === 'AM'}"
          >
            {{options.amLabel}}
          </button>
          <button
            class="timepicker-hour-mode timepicker-pm"
            tabindex="0"
            [ngClass]="{ active: _selectedTime.ampm === 'PM'}"
            (click)="_setAmPm('PM')"
            (keydown.enter)="_setAmPm('PM')"
          >
            {{options.pmLabel}}
          </button>
        </div>
        }
      </div>
    </div>
    <div
      class="timepicker-clock-wrapper d-flex justify-content-center flex-column align-items-center"
    >
      <div class="timepicker-clock" #plate>
        <span class="timepicker-middle-dot position-absolute"></span>
        <div class="timepicker-hand-pointer position-absolute" #hand>
          <div class="timepicker-circle position-absolute"></div>
        </div>
        @if(_showHours){ @if(format24){
        <div class="timepicker-clock-inner">
          @for(tick of _innerHoursTicks; track $index){
          <span
            class="timepicker-time-tips-inner"
            [ngClass]="{ disabled: tick.disabled, 'active': tick.time === _selectedTime.h || 0 + tick.time === _selectedTime.h}"
            [ngStyle]="{ left: tick.left + 'px', bottom: tick.bottom + 'px' }"
          >
            <span class="timepicker-tips-inner-element">{{ tick.time }}</span>
          </span>
          }
        </div>
        } @for (tick of _hoursTicks; track $index) {
        <span
          class="timepicker-time-tips-hours"
          [ngClass]="{ disabled: tick.disabled, 'active': tick.time === _selectedTime.h || 0 + tick.time === _selectedTime.h}"
          [ngStyle]="{ left: tick.left + 'px', bottom: tick.bottom + 'px' }"
          ><span class="timepicker-tips-element">{{ tick.time }}</span></span
        >
        } } @else{ @for (tick of _minutesTicks; track $index) {
        <span
          class="timepicker-time-tips-minutes"
          [ngClass]="{ disabled: tick.disabled, 'active': tick.time === _selectedTime.m }"
          [ngStyle]="{ left: tick.left + 'px', bottom: tick.bottom + 'px' }"
        >
          <span class="timepicker-tips-element">{{ tick.time }}</span>
        </span>
        } }
      </div>
    </div>
  </div>
  <div class="timepicker-footer">
    <div class="d-flex justify-content-between w-100">
      @if(showClearBtn) {
      <button
        type="button"
        class="timepicker-button timepicker-clear"
        (click)="_clearBtnClicked()"
        tabindex="0"
      >
        {{ options.clearLabel }}
      </button>
      }
      <button
        type="button"
        class="timepicker-button timepicker-cancel"
        (click)="_closeBtnClicked()"
        tabindex="0"
      >
        {{ options.cancelLabel }}
      </button>
      <button
        type="button"
        class="timepicker-button timepicker-submit"
        (click)="_okBtnClicked()"
        [ngClass]="{ disabled: _okButtonDisabled }"
        tabindex="0"
      >
        {{ options.okLabel }}
      </button>
    </div>
  </div>
</div>
} @else {
<div
  class="timepicker-container d-flex flex-column align-items-center justify-content-center"
  #container
  [@fadeInOutTimepicker]="_contentAnimationState"
  (@fadeInOutTimepicker.done)="_onAnimationDone($event)"
  cdkTrapFocus
  tabindex="-1"
>
  <div
    class="timepicker-elements timepicker-elements-inline d-flex flex-column justify-content-around"
  >
    <div
      class="timepicker-head timepicker-head-inline d-flex flex-row align-items-center justify-content-center"
    >
      <div class="timepicker-head-content d-flex w-100 justify-content-evenly align-items-center">
        <div class="timepicker-current-wrapper">
          <span
            #focus
            class="timepicker-inline-hour-icons position-relative h-100"
            (click)="_showHoursClock()"
            (keydown.enter)="_showHoursClock()"
          >
            <i
              #hourUp
              class="timepicker-icon-up timepicker-icon-inline-hour fas fa-chevron-up position-absolute text-white"
              [ngClass]="{ 'active': _isInlineHourButtonHovered() }"
            ></i>
            <button
              type="button"
              class="timepicker-current timepicker-current-inline timepicker-hour"
              tabindex="0"
              [ngClass]="{ active: _showHours }"
              (mouseover)="_isInlineHourButtonHovered.set(true)"
              (mouseleave)="_isInlineHourButtonHovered.set(false)"
            >
              {{ _selectedTime.h }}
            </button>
            <i
              #hourDown
              class="timepicker-icon-down timepicker-icon-inline-hour fas fa-chevron-down position-absolute text-white"
              [ngClass]="{ 'active': _isInlineHourButtonHovered() }"
            ></i>
          </span>
          <button type="button" class="timepicker-dot timepicker-current-inline" disabled>:</button>
          <span
            #digitalMinute
            class="timepicker-inline-minutes-icons position-relative h-100"
            [ngClass]="{'disabled': _minuteDigitalDisabled}"
            (click)="_showMinutesClock()"
            (keydown.enter)="_showMinutesClock()"
          >
            <i
              #minuteUp
              class="timepicker-icon-up timepicker-icon-inline-minute fas fa-chevron-up position-absolute text-white"
              [ngClass]="{ 'active': _isInlineMinutButtoneHovered() }"
            ></i>
            <button
              type="button"
              class="timepicker-current timepicker-current-inline timepicker-minute"
              tabindex="0"
              [ngClass]="{ active: !_showHours }"
              (mouseover)="_isInlineMinutButtoneHovered.set(true)"
              (mouseleave)="_isInlineMinutButtoneHovered.set(false)"
            >
              {{ _selectedTime.m }}
            </button>
            <i
              #minuteDown
              class="timepicker-icon-down timepicker-icon-inline-minute fas fa-chevron-down position-absolute text-white"
              [ngClass]="{ 'active': _isInlineMinutButtoneHovered() }"
            ></i>
          </span>
        </div>
        <div class="timepicker-mode-wrapper d-flex justify-content-center">
          @if(format12 && !format24){
          <button
            type="button"
            class="timepicker-hour-mode timepicker-am me-2 ms-4"
            tabindex="0"
            (click)="_setAmPm('AM')"
            (keydown.enter)="_setAmPm('AM')"
            [ngClass]="{ active: _selectedTime.ampm === 'AM'}"
          >
            {{options.amLabel}}
          </button>
          <button
            class="timepicker-hour-mode timepicker-pm"
            (click)="_setAmPm('PM')"
            (keydown.enter)="_setAmPm('PM')"
            [ngClass]="{ active: _selectedTime.ampm === 'PM' }"
            tabindex="0"
          >
            {{options.pmLabel}}
          </button>
          }
          <button
            type="button"
            class="timepicker-button timepicker-submit timepicker-submit-inline py-1 px-2 mb-0"
            tabindex="0"
            (click)="_okBtnClicked()"
            [ngClass]="{ disabled: _okButtonDisabled }"
          >
            {{ options.okLabel }}
          </button>
        </div>
        @if(!format12 && format24){
        <button
          class="timepicker-button timepicker-submit timepicker-submit-inline py-1 px-2 mb-0"
          tabindex="0"
        >
          {{ options.okLabel }}
        </button>
        }
      </div>
    </div>
  </div>
</div>
}
`
    }]
  }], () => [{
    type: ChangeDetectorRef
  }, {
    type: NgZone
  }, {
    type: FocusMonitor
  }, {
    type: ElementRef
  }, {
    type: Renderer2
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }], {
    plate: [{
      type: ViewChild,
      args: ["plate", {
        static: false
      }]
    }],
    hand: [{
      type: ViewChild,
      args: ["hand", {
        static: false
      }]
    }],
    focus: [{
      type: ViewChild,
      args: ["focus", {
        static: false
      }]
    }],
    digitalMinute: [{
      type: ViewChild,
      args: ["digitalMinute", {
        static: false
      }]
    }],
    container: [{
      type: ViewChild,
      args: ["container", {
        static: false
      }]
    }],
    hourUp: [{
      type: ViewChild,
      args: ["hourUp", {
        static: false
      }]
    }],
    hourDown: [{
      type: ViewChild,
      args: ["hourDown", {
        static: false
      }]
    }],
    minuteUp: [{
      type: ViewChild,
      args: ["minuteUp", {
        static: false
      }]
    }],
    minuteDown: [{
      type: ViewChild,
      args: ["minuteDown", {
        static: false
      }]
    }],
    handleKeyboardEvent: [{
      type: HostListener,
      args: ["keydown", ["$event"]]
    }]
  });
})();
var MdbTimepickerComponent = class _MdbTimepickerComponent {
  _document;
  _cdRef;
  _overlay;
  _vcr;
  _renderer;
  autoClose = false;
  disabled = false;
  format12 = true;
  format24 = false;
  increment = false;
  inline = false;
  showClearBtn = true;
  maxTime = "";
  minTime = "";
  get options() {
    return this._options;
  }
  set options(value) {
    this._options = __spreadValues(__spreadValues({}, this._options), value);
  }
  _options = {
    amLabel: "AM",
    cancelLabel: "Cancel",
    clearLabel: "Clear",
    okLabel: "Ok",
    pmLabel: "PM"
  };
  switchHoursToMinutesOnClick = true;
  timeChange = new EventEmitter();
  closed = new EventEmitter();
  opened = new EventEmitter();
  clear = new EventEmitter();
  _value = "12:00AM";
  _contentRef;
  _overlayRef;
  _portal;
  input;
  toggle;
  _selectionChange$ = new Subject();
  constructor(_document, _cdRef, _overlay, _vcr, _renderer) {
    this._document = _document;
    this._cdRef = _cdRef;
    this._overlay = _overlay;
    this._vcr = _vcr;
    this._renderer = _renderer;
  }
  _patchInputValues() {
    this._contentRef.instance.picker = this;
    this._contentRef.instance.autoClose = this.autoClose;
    this._contentRef.instance.options = this.options;
    this._contentRef.instance.increment = this.increment;
    this._contentRef.instance.format12 = this.format12;
    this._contentRef.instance.format24 = this.format24;
    this._contentRef.instance.value = this._timeToObj(this._value);
    this._contentRef.instance.inline = this.inline;
    this._contentRef.instance.showClearBtn = this.showClearBtn;
    this._contentRef.instance.switchHoursToMinutesOnClick = this.switchHoursToMinutesOnClick;
    if (this.maxTime) {
      this._contentRef.instance.maxTime = this._timeToObj(this.maxTime);
    }
    if (this.minTime) {
      this._contentRef.instance.minTime = this._timeToObj(this.minTime);
    }
    this._contentRef.instance.markForCheck();
  }
  _timeToObj(time) {
    const round = (x, roundBy) => {
      return x % roundBy < Math.round(roundBy / 2) ? x % roundBy === 0 ? x : Math.ceil(x / roundBy) * roundBy : Math.floor(x / roundBy) * roundBy;
    };
    function toString(val) {
      return val < 10 ? `0${val}` : `${val}`;
    }
    const hour = Number(time.split(":")[0]);
    let minute = Number(time.split(":")[1].match(/\d+/g));
    const ampm = time.match(/AM|PM/i) || ["AM"];
    if (this.increment) {
      minute = round(minute, 5);
    }
    return {
      h: toString(hour),
      m: toString(minute),
      ampm: ampm[0].toUpperCase()
    };
  }
  markForCheck() {
    this._cdRef.markForCheck();
  }
  open() {
    if (this.disabled) {
      return;
    }
    let overlayRef = this._overlayRef;
    if (!overlayRef) {
      this._portal = new ComponentPortal(MdbTimepickerContentComponent, this._vcr);
      overlayRef = this._overlay.create(this._getOverlayConfig());
      this._overlayRef = overlayRef;
    }
    if (overlayRef && this._overlayRef && !overlayRef.hasAttached()) {
      this._contentRef = this._overlayRef.attach(this._portal);
      this._patchInputValues();
      this._listenToOutsideClick();
    }
    if (!this.inline && this._hasVerticalScroll()) {
      const widthWithVerticalScroll = this._document.body.offsetWidth;
      this._renderer.setStyle(this._document.body, "overflow", "hidden");
      const widthWithoutVerticalScroll = this._document.body.offsetWidth;
      this._renderer.setStyle(this._document.body, "padding-right", `${widthWithoutVerticalScroll - widthWithVerticalScroll}px`);
    }
    this._emitTimeOpenedEvent();
  }
  close() {
    this._contentRef.instance._startHideAnimation();
    if (this._overlayRef.backdropElement) {
      this._renderer.setStyle(this._overlayRef.backdropElement, "opacity", "0");
    }
    this._contentRef.instance._hideAnimationDone.pipe(take(1)).subscribe(() => {
      if (this._overlayRef && this._overlayRef.hasAttached()) {
        this._destroyOverlay();
      }
      if (!this.inline) {
        this._renderer.removeStyle(this._document.body, "overflow");
        this._renderer.removeStyle(this._document.body, "padding-right");
      }
      this._emitTimeClosedEvent();
      if (this.toggle) {
        this.toggle.button.nativeElement.focus();
      } else {
        this.input.focus();
      }
    });
  }
  _emitTimeChangeEvent(value) {
    this.timeChange.emit(value);
  }
  _emitTimeClosedEvent() {
    this.closed.emit();
  }
  _emitTimeOpenedEvent() {
    this.opened.emit();
  }
  _setValue(value) {
    if (value) {
      this._value = value;
    } else {
      this._value = "12:00 AM";
    }
    if (value === "") {
      this._renderer.removeClass(this.input, "active");
    } else {
      this._renderer.addClass(this.input, "active");
    }
  }
  setInput(input) {
    this.input = input.el.nativeElement;
    input._valueChange.subscribe((val) => {
      let match;
      if (this.format24) {
        match = val && val.match(/\d\d:\d\d/gi);
      } else {
        match = val && val.match(/\d\d:\d\d\s?(AM|PM)/gi);
      }
      if (match) {
        this._value = match[0];
      } else {
        this._value = "12:00 AM";
      }
    });
  }
  onChangeCb = () => {
  };
  onTouchedCb = () => {
  };
  registerOnChange(fn) {
    this.onChangeCb = fn;
  }
  registerOnTouched(fn) {
    this.onTouchedCb = fn;
  }
  _hasVerticalScroll() {
    return this._document.body.scrollHeight > this._document.documentElement.clientHeight;
  }
  _getOverlayConfig() {
    const inlinePositionStrategy = this._overlay.position().flexibleConnectedTo(this.input).withPositions(this._getPositions()).withFlexibleDimensions(false);
    const dialogPositionStrategy = this._overlay.position().global().centerHorizontally().centerVertically();
    const inlineScrollStrategy = this._overlay.scrollStrategies.reposition();
    const dialogScrollStrategy = this._overlay.scrollStrategies.noop();
    const positionStrategy = this.inline ? inlinePositionStrategy : dialogPositionStrategy;
    const scrollStrategy = this.inline ? inlineScrollStrategy : dialogScrollStrategy;
    const overlayConfig = new OverlayConfig({
      hasBackdrop: this.inline ? false : true,
      backdropClass: "mdb-timepicker-backdrop",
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
  _destroyOverlay() {
    if (this._overlayRef) {
      this._overlayRef.dispose();
      this._overlayRef = null;
    }
  }
  _listenToOutsideClick() {
    if (this._overlayRef) {
      merge(this._overlayRef.outsidePointerEvents(), this._overlayRef.keydownEvents().pipe(filter((event) => {
        return event.key === "Escape";
      }))).subscribe((event) => {
        if (event) {
          event.preventDefault();
        }
        this.close();
      });
    }
  }
  ngOnDestroy() {
    this._destroyOverlay();
  }
  static ɵfac = function MdbTimepickerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbTimepickerComponent)(ɵɵdirectiveInject(DOCUMENT), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(Overlay), ɵɵdirectiveInject(ViewContainerRef), ɵɵdirectiveInject(Renderer2));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbTimepickerComponent,
    selectors: [["mdb-timepicker"]],
    inputs: {
      autoClose: [2, "autoClose", "autoClose", booleanAttribute],
      disabled: [2, "disabled", "disabled", booleanAttribute],
      format12: [2, "format12", "format12", booleanAttribute],
      format24: [2, "format24", "format24", booleanAttribute],
      increment: [2, "increment", "increment", booleanAttribute],
      inline: [2, "inline", "inline", booleanAttribute],
      showClearBtn: [2, "showClearBtn", "showClearBtn", booleanAttribute],
      maxTime: "maxTime",
      minTime: "minTime",
      options: "options",
      switchHoursToMinutesOnClick: [2, "switchHoursToMinutesOnClick", "switchHoursToMinutesOnClick", booleanAttribute]
    },
    outputs: {
      timeChange: "timeChange",
      closed: "closed",
      opened: "opened",
      clear: "clear"
    },
    exportAs: ["mdbTimePicker"],
    features: [ɵɵInputTransformsFeature],
    decls: 0,
    vars: 0,
    template: function MdbTimepickerComponent_Template(rf, ctx) {
    },
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbTimepickerComponent, [{
    type: Component,
    args: [{
      template: "",
      selector: "mdb-timepicker",
      exportAs: "mdbTimePicker",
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
    type: ChangeDetectorRef
  }, {
    type: Overlay
  }, {
    type: ViewContainerRef
  }, {
    type: Renderer2
  }], {
    autoClose: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    format12: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    format24: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    increment: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    inline: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    showClearBtn: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    maxTime: [{
      type: Input
    }],
    minTime: [{
      type: Input
    }],
    options: [{
      type: Input
    }],
    switchHoursToMinutesOnClick: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    timeChange: [{
      type: Output
    }],
    closed: [{
      type: Output
    }],
    opened: [{
      type: Output
    }],
    clear: [{
      type: Output
    }]
  });
})();
var MDB_TIMEPICKER_TOGGLE_ICON = new InjectionToken("MdbTimepickerToggleIconDirective");
var MdbTimepickerToggleIconDirective = class _MdbTimepickerToggleIconDirective {
  template;
  constructor(template) {
    this.template = template;
  }
  static ɵfac = function MdbTimepickerToggleIconDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbTimepickerToggleIconDirective)(ɵɵdirectiveInject(TemplateRef));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _MdbTimepickerToggleIconDirective,
    selectors: [["", "mdbTimepickerToggleIcon", ""]],
    features: [ɵɵProvidersFeature([{
      provide: MDB_TIMEPICKER_TOGGLE_ICON,
      useExisting: _MdbTimepickerToggleIconDirective
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbTimepickerToggleIconDirective, [{
    type: Directive,
    args: [{
      // tslint:disable-next-line: directive-selector
      selector: "[mdbTimepickerToggleIcon]",
      providers: [{
        provide: MDB_TIMEPICKER_TOGGLE_ICON,
        useExisting: MdbTimepickerToggleIconDirective
      }],
      standalone: false
    }]
  }], () => [{
    type: TemplateRef
  }], null);
})();
var MdbTimepickerToggleComponent = class _MdbTimepickerToggleComponent {
  _cdRef;
  _vcr;
  button;
  _iconRef;
  mdbTimepickerToggle;
  icon = "far fa-clock";
  disabled = false;
  handleClick() {
    if (this.disabled) {
      return;
    }
    this.mdbTimepickerToggle.open();
  }
  get iconRef() {
    return this._iconPortal;
  }
  _iconPortal = null;
  constructor(_cdRef, _vcr) {
    this._cdRef = _cdRef;
    this._vcr = _vcr;
  }
  ngOnInit() {
    this.mdbTimepickerToggle.toggle = this;
  }
  ngAfterContentInit() {
    if (this._iconRef) {
      this._createIconPortal();
    }
  }
  _createIconPortal() {
    this._iconPortal = new TemplatePortal(this._iconRef, this._vcr);
  }
  markForCheck() {
    this._cdRef.markForCheck();
  }
  static ɵfac = function MdbTimepickerToggleComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbTimepickerToggleComponent)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ViewContainerRef));
  };
  static ɵcmp = ɵɵdefineComponent({
    type: _MdbTimepickerToggleComponent,
    selectors: [["mdb-timepicker-toggle"]],
    contentQueries: function MdbTimepickerToggleComponent_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        ɵɵcontentQuery(dirIndex, MDB_TIMEPICKER_TOGGLE_ICON, 7, TemplateRef);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx._iconRef = _t.first);
      }
    },
    viewQuery: function MdbTimepickerToggleComponent_Query(rf, ctx) {
      if (rf & 1) {
        ɵɵviewQuery(_c16, 7);
      }
      if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.button = _t.first);
      }
    },
    hostBindings: function MdbTimepickerToggleComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("click", function MdbTimepickerToggleComponent_click_HostBindingHandler() {
          return ctx.handleClick();
        });
      }
    },
    inputs: {
      mdbTimepickerToggle: "mdbTimepickerToggle",
      icon: "icon",
      disabled: [2, "disabled", "disabled", booleanAttribute]
    },
    features: [ɵɵInputTransformsFeature],
    decls: 4,
    vars: 3,
    consts: [["button", ""], ["type", "button", 1, "timepicker-toggle-button"], [4, "ngIf"], [3, "ngIf"], [3, "cdkPortalOutlet"]],
    template: function MdbTimepickerToggleComponent_Template(rf, ctx) {
      if (rf & 1) {
        ɵɵelementStart(0, "button", 1, 0);
        ɵɵtemplate(2, MdbTimepickerToggleComponent_ng_container_2_Template, 2, 3, "ng-container", 2)(3, MdbTimepickerToggleComponent_ng_template_3_Template, 1, 1, "ng-template", 3);
        ɵɵelementEnd();
      }
      if (rf & 2) {
        ɵɵattribute("disabled", ctx.disabled ? "" : null);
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
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbTimepickerToggleComponent, [{
    type: Component,
    args: [{
      selector: "mdb-timepicker-toggle",
      encapsulation: ViewEncapsulation$1.None,
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: false,
      template: `<button
  type="button"
  [attr.disabled]="disabled ? '' : null"
  #button
  class="timepicker-toggle-button"
>
  <ng-container *ngIf="!iconRef"><i class="{{ icon }} fa-sm timepicker-icon"></i></ng-container>
  <ng-template [ngIf]="iconRef">
    <ng-template [cdkPortalOutlet]="iconRef"></ng-template>
  </ng-template>
</button>
`
    }]
  }], () => [{
    type: ChangeDetectorRef
  }, {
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
      args: [MDB_TIMEPICKER_TOGGLE_ICON, {
        read: TemplateRef,
        static: true
      }]
    }],
    mdbTimepickerToggle: [{
      type: Input
    }],
    icon: [{
      type: Input
    }],
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    handleClick: [{
      type: HostListener,
      args: ["click"]
    }]
  });
})();
var MDB_TIMEPICKER_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => MdbTimepickerDirective),
  multi: true
};
var MdbTimepickerDirective = class _MdbTimepickerDirective {
  el;
  onChange = () => {
  };
  onTouched = () => {
  };
  disabled = false;
  mdbTimepicker;
  get value() {
    return this._value;
  }
  set value(value) {
    this._value = value;
    this._valueChange.emit(this._value);
    if (value) {
      this.el.nativeElement.value = value;
    } else {
      this.el.nativeElement.value = null;
    }
  }
  _value;
  _valueChange = new EventEmitter();
  constructor(el) {
    this.el = el;
  }
  handleInput(event) {
    this.onChange(event.target.value);
    this._valueChange.emit(event.target.value);
  }
  ngAfterViewInit() {
    this.mdbTimepicker.setInput(this);
    this._valueChange.emit(this._value);
    this.mdbTimepicker._selectionChange$.subscribe((selectedValue) => {
      this.value = selectedValue;
      this.onChange(selectedValue);
    });
  }
  // Control value accessor methods
  writeValue(value) {
    this.value = value;
    this.mdbTimepicker._selectionChange$.next(this._value);
  }
  registerOnChange(fn) {
    this.onChange = fn;
  }
  registerOnTouched(fn) {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled) {
    this.disabled = isDisabled;
    this.mdbTimepicker.disabled = this.disabled;
  }
  static ɵfac = function MdbTimepickerDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbTimepickerDirective)(ɵɵdirectiveInject(ElementRef));
  };
  static ɵdir = ɵɵdefineDirective({
    type: _MdbTimepickerDirective,
    selectors: [["", "mdbTimepicker", ""]],
    hostBindings: function MdbTimepickerDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        ɵɵlistener("blur", function MdbTimepickerDirective_blur_HostBindingHandler() {
          return ctx.onTouched();
        })("input", function MdbTimepickerDirective_input_HostBindingHandler($event) {
          return ctx.handleInput($event);
        });
      }
    },
    inputs: {
      disabled: [2, "disabled", "disabled", booleanAttribute],
      mdbTimepicker: "mdbTimepicker",
      value: "value"
    },
    features: [ɵɵProvidersFeature([MDB_TIMEPICKER_VALUE_ACCESSOR]), ɵɵInputTransformsFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbTimepickerDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "[mdbTimepicker]",
      host: {
        "(blur)": "onTouched()"
      },
      providers: [MDB_TIMEPICKER_VALUE_ACCESSOR],
      standalone: false
    }]
  }], () => [{
    type: ElementRef
  }], {
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    mdbTimepicker: [{
      type: Input
    }],
    value: [{
      type: Input
    }],
    handleInput: [{
      type: HostListener,
      args: ["input", ["$event"]]
    }]
  });
})();
var MdbTimepickerModule = class _MdbTimepickerModule {
  static ɵfac = function MdbTimepickerModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MdbTimepickerModule)();
  };
  static ɵmod = ɵɵdefineNgModule({
    type: _MdbTimepickerModule,
    bootstrap: [MdbTimepickerContentComponent],
    declarations: [MdbTimepickerComponent, MdbTimepickerToggleComponent, MdbTimepickerDirective, MdbTimepickerContentComponent, MdbTimepickerToggleIconDirective],
    imports: [CommonModule, OverlayModule, A11yModule, PortalModule],
    exports: [MdbTimepickerComponent, MdbTimepickerToggleComponent, MdbTimepickerDirective, MdbTimepickerToggleIconDirective]
  });
  static ɵinj = ɵɵdefineInjector({
    imports: [CommonModule, OverlayModule, A11yModule, PortalModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MdbTimepickerModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, OverlayModule, A11yModule, PortalModule],
      declarations: [MdbTimepickerComponent, MdbTimepickerToggleComponent, MdbTimepickerDirective, MdbTimepickerContentComponent, MdbTimepickerToggleIconDirective],
      exports: [MdbTimepickerComponent, MdbTimepickerToggleComponent, MdbTimepickerDirective, MdbTimepickerToggleIconDirective],
      bootstrap: [MdbTimepickerContentComponent]
    }]
  }], null, null);
})();
export {
  MDB_TIMEPICKER_VALUE_ACCESSOR,
  MdbTimepickerComponent,
  MdbTimepickerContentComponent,
  MdbTimepickerDirective,
  MdbTimepickerModule,
  MdbTimepickerToggleComponent,
  MdbTimepickerToggleIconDirective
};
//# sourceMappingURL=mdb-angular-ui-kit_timepicker.js.map
