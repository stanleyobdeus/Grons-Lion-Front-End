import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MdbCalendarEvent } from './calendar.event.interface';
import {
  addDays,
  MdbCalendarViews,
  capitalize,
  generateEvent,
  getDayNumber,
  getMonth,
  getYear,
  MdbCalendarView,
} from './calendar.utils';
import { MdbCalendarOptions } from './calendar.options.interface';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'mdb-tools-calendar',
  templateUrl: './calendar-tools.component.html',
  styles: [],
  standalone: false,
})
export class MdbCalendarToolsComponent implements OnInit, OnDestroy {
  @Input() options: MdbCalendarOptions;
  @Input()
  get activeDate(): Date {
    return this._activeDate;
  }
  set activeDate(date: Date) {
    this._activeDate = date;
    this.setPeriod();
  }
  private _activeDate: Date;
  @Input() mondayFirst;
  @Input()
  get activeView(): MdbCalendarView {
    return this._activeView;
  }
  set activeView(view: MdbCalendarView) {
    if (this.activeView !== view) {
      this._activeView = view;
      this.viewControl.setValue(view);
      this.setPeriod();
    }
  }
  private _activeView: MdbCalendarView;
  @Input() navigation: boolean;
  @Input() viewSelect: boolean;
  @Input() addEventButton: boolean;
  private _destroy$ = new Subject<void>();

  @Output() viewChange: EventEmitter<string> = new EventEmitter();
  @Output() previousBtnClick: EventEmitter<string> = new EventEmitter();
  @Output() nextBtnClick: EventEmitter<string> = new EventEmitter();
  @Output() todayBtnClick: EventEmitter<string> = new EventEmitter();
  @Output() addEventBtnClick: EventEmitter<MdbCalendarEvent> = new EventEmitter();
  public viewsSelectOptions: { value: MdbCalendarView; caption: string }[] = [];
  viewControl = new FormControl<MdbCalendarView>(MdbCalendarViews.Month);
  period;

  constructor() {
    this.viewControl.valueChanges
      .pipe(takeUntil(this._destroy$))
      .subscribe((value: MdbCalendarView) => {
        this.toggleView(value);
      });
  }
  ngOnInit(): void {
    this._generateCalendarSelectOptions();
  }

  setPeriod(): void {
    const { months, monthsShort } = this.options;
    const { activeDate, activeView, mondayFirst } = this;

    if (activeView === MdbCalendarViews.Month) {
      this.period = `${months[activeDate.getMonth()]} ${activeDate.getFullYear()}`;
      return;
    }

    const sundayIndex = mondayFirst ? 1 : 0;
    const firstDay = addDays(activeDate, -getDayNumber(activeDate) + sundayIndex);
    const lastDay = addDays(firstDay, 6);
    const startMonth = monthsShort[getMonth(firstDay)];
    const endMonth = monthsShort[getMonth(lastDay)];
    const year = getYear(lastDay);

    this.period =
      startMonth !== endMonth
        ? `${startMonth} - ${endMonth}, ${year}`
        : `${months[activeDate.getMonth()]} ${activeDate.getFullYear()}`;
  }

  onAddEventClick(): void {
    const newCalendarEvent = generateEvent(new Date());
    this.addEventBtnClick.emit(newCalendarEvent);
  }

  toggleView(view: MdbCalendarView): void {
    this.viewChange.emit(view);
  }

  handlePreviousBtnClick(): void {
    this.previousBtnClick.emit();
  }

  handleNextBtnClick(): void {
    this.nextBtnClick.emit();
  }

  handleTodayBtnClick(): void {
    this.todayBtnClick.emit();
  }

  ngOnDestroy(): void {
    this._destroy$.next();
    this._destroy$.complete();
  }

  private _generateCalendarSelectOptions(): void {
    this.viewsSelectOptions = [
      {
        value: MdbCalendarViews.Month,
        caption: capitalize(this.options.monthCaption),
      },
      {
        value: MdbCalendarViews.Week,
        caption: capitalize(this.options.weekCaption),
      },
      {
        value: MdbCalendarViews.List,
        caption: capitalize(this.options.listCaption),
      },
    ];
  }
}
