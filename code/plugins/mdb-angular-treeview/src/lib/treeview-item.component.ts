import {
  booleanAttribute,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostBinding,
  HostListener,
  Inject,
  InjectionToken,
  Input,
  numberAttribute,
  OnInit,
  Optional,
  QueryList,
  SkipSelf,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { MdbCollapseDirective } from 'mdb-angular-ui-kit/collapse';
import { MdbCheckboxDirective } from 'mdb-angular-ui-kit/checkbox';

export const MDB_TREEVIEW_PARENT = new InjectionToken<{}>('MDB_TREEVIEW_PARENT');

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'mdb-treeview-item',
  templateUrl: 'treeview-item.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class MdbTreeviewItemComponent implements OnInit {
  @ViewChild('anchor') anchor: ElementRef<HTMLAnchorElement>;
  @ViewChild(MdbCheckboxDirective) checkbox: MdbCheckboxDirective;
  @ViewChildren('childItem') children: QueryList<MdbTreeviewItemComponent>;
  @ViewChild(MdbCollapseDirective) collapse: MdbCollapseDirective;

  @Input({ transform: booleanAttribute }) accordion = false;
  @Input() checkedField = 'checked';
  @Input() childrenField = 'children';
  @Input({ transform: booleanAttribute }) line = false;
  @Input({ required: true }) node: any;
  @Input({ transform: booleanAttribute }) openOnClick = true;
  @Input({ transform: numberAttribute }) rotationAngle = 90;
  @Input({ transform: booleanAttribute }) selectable = false;
  @Input() textField = 'name';

  @HostBinding('attr.level')
  get levelAttribute(): boolean {
    return this.node.level + 1;
  }
  @HostBinding('attr.role') roleItemAttribute = 'tree-item';
  @HostBinding('attr.tabindex') tabindexAttribute = -1;
  @HostBinding('class.active')
  get activeClass(): boolean {
    return !this.hasChildren && this.active;
  }
  @HostBinding('class.treeview-category')
  get treeviewCategoryClass(): boolean {
    return !this.hasChildren;
  }
  @HostBinding('class.treeview-disabled')
  get treeviewDisabledClass(): boolean {
    return !this.hasChildren && this.node.disabled;
  }
  @HostBinding('class.treeview-item') treeviewItemClass = true;

  @HostListener('click', ['$event'])
  _onHostClick(event: any) {
    if (!this.hasChildren) {
      this._onClick(event);
    }
  }

  get collapseIconClass(): string {
    return this.node.collapseIcon || 'fas fa-angle-right';
  }
  get hasChildren(): boolean {
    return this.node[this.childrenField]?.length > 0;
  }
  get rotationStyle(): { transform: string } {
    const isCollapsed = this.collapse ? this.collapse.collapsed : this.node.collapsed;
    const angle = isCollapsed ? 0 : this.rotationAngle;
    return {
      transform: `rotate(${angle}deg)`,
    };
  }

  public active = false;

  constructor(
    public readonly cdRef: ChangeDetectorRef,
    public elRef: ElementRef,
    @Optional() @SkipSelf() public readonly parentItem: MdbTreeviewItemComponent,
    @Inject(MDB_TREEVIEW_PARENT) public readonly treeview: any
  ) {}

  ngOnInit(): void {
    this.treeview._registerItem(this);
  }

  _onCheckboxChange(): void {
    this.treeview.selected.emit(this.node);
  }

  _onClick(event: Event): void {
    this.treeview._setActiveItem(this);
    this.treeview._setFocusedItem(this);
    const eventTarget = event.target as HTMLElement;
    if (this.collapse) {
      const isNotCheckbox = !(
        eventTarget instanceof HTMLInputElement && eventTarget.type === 'checkbox'
      );
      const isToggle = eventTarget.closest('span[aria-label="toggle"]') != null;
      const shouldToggle = (this.openOnClick || isToggle) && isNotCheckbox;
      if (shouldToggle) {
        this.collapse.toggle();
      }
    }
  }

  _onCollapseHide(): void {
    this._collapseChildren();
  }

  _onCollapseShow(): void {
    if (this.accordion) {
      const siblings = this.parentItem?.children?.toArray();
      if (siblings?.length) {
        siblings.forEach((sibling) => sibling.collapse?.hide());
      }
    }
  }

  _onCheckboxClick(): void {
    this._propagateChangeToChildren(this, this.checkbox.checked);
    this._updateParentNodeState();
  }

  private _collapseChildren(): void {
    const children = this.children.toArray();
    if (children.length) {
      children.forEach((child) => {
        child.collapse?.hide();
        child._collapseChildren();
      });
    }
  }

  private _propagateChangeToChildren(parent: MdbTreeviewItemComponent, state: boolean): void {
    const children = parent.children.toArray();
    const notDisabledChildren = children.filter((child) => !child.node.disabled);
    if (notDisabledChildren.length) {
      notDisabledChildren.forEach((child) => {
        child.checkbox.checked = state;
        child.cdRef.markForCheck();
        if (child.hasChildren) {
          this._propagateChangeToChildren(child, state);
        }
      });
    }
  }

  private _updateParentNodeState(): void {
    if (this.parentItem && !this.parentItem.node.disabled) {
      const siblings = this.parentItem.children.toArray();
      const allSiblingsChecked = siblings.every((sibling) => sibling.checkbox.checked);
      this.parentItem.checkbox.checked = allSiblingsChecked;
      this.parentItem._updateParentNodeState();
    }
  }
}
