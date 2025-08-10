import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  HostBinding,
  HostListener,
  Input,
  OnInit,
  Output,
  booleanAttribute,
  numberAttribute,
} from '@angular/core';
import { MdbTreeviewItemComponent, MDB_TREEVIEW_PARENT } from './treeview-item.component';

export type MdbTreeviewColor =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'info'
  | 'warning'
  | 'danger'
  | 'light'
  | 'dark';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'mdb-treeview',
  exportAs: 'mdbTreeview',
  templateUrl: 'treeview.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: MDB_TREEVIEW_PARENT, useExisting: MdbTreeviewComponent }],
  standalone: false,
})
export class MdbTreeviewComponent implements OnInit {
  @Input({ transform: booleanAttribute }) accordion = false;
  @Input() checkedField = 'checked';
  @Input() childrenField = 'children';
  @Input() color: MdbTreeviewColor = 'primary';
  @Input({ transform: booleanAttribute }) line = false;
  @Input()
  get nodes(): any[] {
    return this._nodes;
  }
  set nodes(newData: any[]) {
    this._nodes = newData;
    if (this._isLoaded) {
      this._updateData(newData);
      this._cdRef.markForCheck();
    }
  }
  private _nodes: any[];
  @Input({ transform: booleanAttribute }) openOnClick = true;
  @Input({ transform: numberAttribute }) rotationAngle = 90;
  @Input({ transform: booleanAttribute }) selectable = false;
  @Input() textField = 'name';

  @Output() selected = new EventEmitter<any>();
  @Output() activeItemChange = new EventEmitter<ElementRef>();

  @HostBinding('attr.tabindex') tabindexAttribute = 0;
  @HostBinding('class.treeview') treeviewClass = true;
  @HostBinding('class') get colorClass() {
    return `treeview-${this.color}`;
  }

  @HostListener('keydown', ['$event'])
  _onKeydown(event: KeyboardEvent) {
    const { key } = event;
    const isSpace = key === ' ';
    const isTab = key === 'Tab';

    if (!isSpace && !isTab) {
      event.stopPropagation();
      event.preventDefault();
    }

    switch (key) {
      case 'ArrowDown':
        this._onKeydownArrowDown();
        break;
      case 'ArrowLeft':
        this._onKeydownArrowLeft();
        break;
      case 'ArrowRight':
        this._onKeydownArrowRight();
        break;
      case 'ArrowUp':
        this._onKeydownArrowUp();
        break;
      case 'End':
        this._onKeydownEnd();
        break;
      case 'Enter':
        this._onKeydownEnter();
        break;
      case 'Home':
        this._onKeydownHome();
        break;
    }
  }

  private _activeItem: MdbTreeviewItemComponent | null = null;
  private _focusedItem: MdbTreeviewItemComponent | null = null;
  private _isLoaded = false;
  public data: any = [];
  public items: MdbTreeviewItemComponent[] = [];

  constructor(private _cdRef: ChangeDetectorRef) {}

  ngOnInit(): void {
    this._updateData(this.nodes);
    this._isLoaded = true;
  }

  public collapse(): void {
    this.items.forEach((item) => {
      if (item.collapse) {
        item.collapse.hide();
        item.cdRef.markForCheck();
      }
    });
  }

  public expand(id: string): void {
    const expandItem = this.items.find((item) => item.node.expandId === id);

    if (expandItem) {
      this._expandWithParents(expandItem);
    }
  }

  public filter(value: string): void {
    this.collapse();

    for (let item of this.items) {
      const includes = item.node[this.textField]
        .toLowerCase()
        .trim()
        .includes(value.toLowerCase().trim());

      if (includes) {
        this._expandWithParents(item);
        break;
      }
    }
  }

  _registerItem(item: MdbTreeviewItemComponent): void {
    this.items.push(item);
  }

  _setActiveItem(item: MdbTreeviewItemComponent): void {
    if (item.node.disabled) {
      return;
    }

    if (this._activeItem && this._activeItem !== item) {
      this._activeItem.active = false;
      this._activeItem.cdRef.markForCheck();
    }
    item.active = true;
    item.cdRef.markForCheck();
    const elementToEmit = item.anchor ? item.anchor : item.elRef;
    this.activeItemChange.emit(elementToEmit);
    this._activeItem = item;
  }

  _setFocusedItem(item: MdbTreeviewItemComponent): void {
    this._focusedItem = item;
  }

  private _expandWithParents(item: MdbTreeviewItemComponent): void {
    const itemsToExpand = new Set<MdbTreeviewItemComponent>();

    const addToList = (item: MdbTreeviewItemComponent): void => {
      if (item.collapse) {
        itemsToExpand.add(item);
      }

      const isParentCollapsed = item.parentItem?.collapse.collapsed;

      if (isParentCollapsed) {
        itemsToExpand.add(item.parentItem);
        addToList(item.parentItem);
      }
    };

    const expandItems = (items: Set<MdbTreeviewItemComponent>): void => {
      items.forEach((item) => {
        item.collapse.show();
      });
    };

    addToList(item);
    expandItems(itemsToExpand);
  }

  private _focusProperTarget(item: MdbTreeviewItemComponent): void {
    item.collapse ? item.anchor.nativeElement.focus() : item.elRef.nativeElement.focus();
    this._setFocusedItem(item);
  }

  private _getFocusableItems(): MdbTreeviewItemComponent[] {
    let focusableItems = [];

    for (let item of this.items) {
      if (item.parentItem?.collapse.collapsed) {
        continue;
      }

      focusableItems.push(item);
    }

    return focusableItems;
  }

  private _onKeydownArrowDown(): void {
    const focusableItems = this._getFocusableItems();

    if (this._focusedItem === null) {
      const [firstItem] = this.items;
      this._focusProperTarget(firstItem);
      return;
    }

    const currentItemIndex = focusableItems.indexOf(this._focusedItem);

    const nextItem = focusableItems[currentItemIndex + 1];

    if (nextItem) {
      this._focusProperTarget(nextItem);
    }
  }

  private _onKeydownArrowLeft(): void {
    this._focusedItem.collapse?.hide();
  }

  private _onKeydownArrowRight(): void {
    this._focusedItem.collapse?.show();
  }

  private _onKeydownArrowUp(): void {
    const focusableItems = this._getFocusableItems();
    const currentItemIndex = focusableItems.indexOf(this._focusedItem);
    const previousItem = focusableItems[currentItemIndex - 1];

    if (previousItem) {
      this._focusProperTarget(previousItem);
    }
  }

  private _onKeydownEnd(): void {
    const focusableItems = this._getFocusableItems();
    const lastItem = focusableItems[focusableItems.length - 1];
    this._focusProperTarget(lastItem);
  }

  private _onKeydownEnter(): void {
    this._setActiveItem(this._focusedItem);
  }

  private _onKeydownHome(): void {
    const [firstItem] = this.items;
    this._focusProperTarget(firstItem);
  }

  private _updateData(
    data: any[],
    level: number = 0,
    parentChecked: boolean = false,
    parentCollapsed: boolean = false,
    parentDisabled: boolean = false
  ): any[] {
    const isNodeChecked = (node: any, parentChecked: boolean): boolean => {
      return (
        parentChecked || node[this.checkedField] === true || node[this.checkedField] === 'true'
      );
    };

    const isNodeCollapsed = (node: any, parentCollapsed: boolean): boolean => {
      const hasChildren = node[this.childrenField] && node[this.childrenField].length > 0;

      if (hasChildren) {
        const nodeIsCollapsed =
          node.collapsed === true || node.collapsed === 'true' || node.collapsed === 'True';
        const nodeIsExpanded =
          node.collapsed === false || node.collapsed === 'false' || node.collapsed === 'False';
        // If the parent is collapsed, all children are forced to collapse
        if (parentCollapsed) {
          return true; // Parent is collapsed, so collapse all descendants
        }
        // If the node explicitly says 'collapsed: true', collapse it
        else if (nodeIsCollapsed) {
          return true;
        }
        // If the node explicitly says 'collapsed: false', expand it
        else if (nodeIsExpanded) {
          return false;
        }
        // If no collapsed property is set, default to collapsed
        else {
          return true; // Default to collapsed when no property is specified
        }
      }

      // If the node has no children, collapsed state doesn't apply
      return undefined;
    };

    const isNodeDisabled = (node: any, parentDisabled: boolean): boolean => {
      return parentDisabled || node.disabled === true || node.disabled === 'true';
    };

    const updateChildrenNodes = (
      node: any,
      level: number,
      checked: boolean,
      collapsed: boolean,
      disabled: boolean
    ) => {
      return this._updateData(node[this.childrenField], level + 1, checked, collapsed, disabled);
    };

    const updatedData = data.map((node: any) => {
      node.level = level;

      if (this.selectable) {
        node[this.checkedField] = isNodeChecked(node, parentChecked);
      }

      node.collapsed = isNodeCollapsed(node, parentCollapsed);
      node.disabled = isNodeDisabled(node, parentDisabled);

      // Recursively update children if they exist
      if (node[this.childrenField] && node[this.childrenField].length > 0) {
        node[this.childrenField] = updateChildrenNodes(
          node,
          level,
          node[this.checkedField],
          node.collapsed,
          node.disabled
        );
      }

      return node;
    });

    // Because of the recursive nature of this function we want to update data just once at level 0
    // to avoid redundant updates at deeper levels
    if (level === 0) {
      this.data = updatedData;
    }

    return updatedData;
  }
}
