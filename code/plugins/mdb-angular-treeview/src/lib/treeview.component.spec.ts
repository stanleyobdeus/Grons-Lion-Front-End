import { Component, ElementRef, ViewChild } from '@angular/core';
import { ComponentFixture, fakeAsync, flush, TestBed } from '@angular/core/testing';
import { MdbTreeviewModule } from './treeview.module';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MdbTreeviewComponent } from './treeview.component';
import { MdbTreeviewItemComponent } from './treeview-item.component';
import { By } from '@angular/platform-browser';

function createKeyboardEvent(type: string, key: string, modifier?: string): KeyboardEvent {
  const event = new KeyboardEvent(type, { key, bubbles: true, cancelable: true });

  if (modifier === 'alt') {
    Object.defineProperty(event, 'altKey', {
      get: () => true,
    });
  }

  return event;
}

describe('Mdb Treeview', () => {
  let fixture: ComponentFixture<DefaultTreeviewComponent>;
  let treeviewElement: HTMLElement;
  let testComponent: DefaultTreeviewComponent;
  let items: MdbTreeviewItemComponent[];
  let item1: MdbTreeviewItemComponent;
  let item2: MdbTreeviewItemComponent;
  let item3: MdbTreeviewItemComponent;
  let item4: MdbTreeviewItemComponent;
  let item5: MdbTreeviewItemComponent;
  let item6: MdbTreeviewItemComponent;
  let item7: MdbTreeviewItemComponent;
  let item8: MdbTreeviewItemComponent;
  let item9: MdbTreeviewItemComponent;
  let item10: MdbTreeviewItemComponent;
  let item11: MdbTreeviewItemComponent;
  let item12: MdbTreeviewItemComponent;
  let item13: MdbTreeviewItemComponent;
  let item14: MdbTreeviewItemComponent;
  let item15: MdbTreeviewItemComponent;
  let downArrowEvent: KeyboardEvent;
  let leftArrowEvent: KeyboardEvent;
  let rightArrowEvent: KeyboardEvent;
  let upArrowEvent: KeyboardEvent;
  let homeEvent: KeyboardEvent;
  let endEvent: KeyboardEvent;
  let enterEvent: KeyboardEvent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DefaultTreeviewComponent],
      imports: [MdbTreeviewModule, NoopAnimationsModule],
    });
    fixture = TestBed.createComponent(DefaultTreeviewComponent);
    fixture.detectChanges();
    testComponent = fixture.componentInstance;
    treeviewElement = fixture.debugElement.query(By.directive(MdbTreeviewComponent)).nativeElement;
    items = fixture.componentInstance.treeview.items;
    item1 = items[0];
    item2 = items[1];
    item3 = items[2];
    item4 = items[3];
    item5 = items[4];
    item6 = items[5];
    item7 = items[6];
    item8 = items[7];
    item9 = items[8];
    item10 = items[9];
    item11 = items[10];
    item12 = items[11];
    item13 = items[12];
    item14 = items[13];
    item15 = items[14];
    downArrowEvent = createKeyboardEvent('keydown', 'ArrowDown');
    leftArrowEvent = createKeyboardEvent('keydown', 'ArrowLeft');
    rightArrowEvent = createKeyboardEvent('keydown', 'ArrowRight');
    upArrowEvent = createKeyboardEvent('keydown', 'ArrowUp');
    homeEvent = createKeyboardEvent('keydown', 'Home');
    endEvent = createKeyboardEvent('keydown', 'End');
    enterEvent = createKeyboardEvent('keydown', 'Enter');
  });

  describe('Inputs', () => {
    it('should collapse sibling items if accordion input is set to true', fakeAsync(() => {
      testComponent.accordion = true;
      fixture.detectChanges();

      item3.anchor.nativeElement.click();
      item6.anchor.nativeElement.click();
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
      expect(item6.collapse.collapsed).toBe(false);
      expect(item7.collapse.collapsed).toBe(true);
      expect(item12.collapse.collapsed).toBe(true);

      item7.anchor.nativeElement.click();
      fixture.detectChanges();
      flush();

      expect(item7.collapse.collapsed).toBe(false);
      expect(item12.collapse.collapsed).toBe(true);

      item12.anchor.nativeElement.click();
      fixture.detectChanges();
      flush();

      expect(item7.collapse.collapsed).toBe(true);
      expect(item12.collapse.collapsed).toBe(false);
    }));

    it('should update treeview color class if color input is set', fakeAsync(() => {
      expect(treeviewElement.classList.contains('treeview-primary')).toBe(true);
      expect(treeviewElement.classList.contains('treeview-secondary')).toBe(false);

      testComponent.color = 'secondary';
      fixture.detectChanges();
      flush();

      expect(treeviewElement.classList.contains('treeview-primary')).toBe(false);
      expect(treeviewElement.classList.contains('treeview-secondary')).toBe(true);
    }));

    it('should add treeview-line class to nested list elements if line input is set to true', () => {
      const ulElements: HTMLUListElement[] =
        fixture.debugElement.nativeElement.querySelectorAll('ul');

      // Check that the first <ul> element does not have the treeview-line class
      expect(ulElements[0].classList.contains('treeview-line')).toBe(false);

      // Check that every other <ul> element does not have the treeview-line class
      for (let i = 1; i < ulElements.length; i++) {
        expect(ulElements[i].classList.contains('treeview-line')).toBe(false);
      }

      testComponent.line = true;
      fixture.detectChanges();

      // Check that the first <ul> element does not have the treeview-line class
      expect(ulElements[0].classList.contains('treeview-line')).toBe(false);

      // Check that every other <ul> element has the treeview-line class
      for (let i = 1; i < ulElements.length; i++) {
        expect(ulElements[i].classList.contains('treeview-line')).toBe(true);
      }
    });

    it('should toggle item only when clicked on an arrow icon if openOnClick input is set to false', fakeAsync(() => {
      testComponent.openOnClick = false;
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(true);

      item3.anchor.nativeElement.click();
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(true);

      const arrowElement = item3.elRef.nativeElement.querySelector('span[aria-label="toggle"]');
      arrowElement.click();
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
    }));

    it('should update arrow rotation angle if rotationAngle input is set', fakeAsync(() => {
      const arrowIcon: HTMLElement = item3.elRef.nativeElement.querySelector('i');
      item3.anchor.nativeElement.click();
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
      expect(arrowIcon.style.transform).toBe('rotate(90deg)');

      testComponent.rotationAngle = 70;
      fixture.detectChanges();
      flush();

      expect(arrowIcon.style.transform).toBe('rotate(70deg)');
    }));

    it('should render checkboxes for each item if selectable input is set to true', () => {
      let checkboxElements: NodeListOf<HTMLInputElement> =
        fixture.debugElement.nativeElement.querySelectorAll('input[type="checkbox"]');

      expect(checkboxElements.length).toBe(0);

      testComponent.selectable = true;
      fixture.detectChanges();

      checkboxElements =
        fixture.debugElement.nativeElement.querySelectorAll('input[type="checkbox"]');

      expect(checkboxElements.length).toBe(items.length);
    });
  });

  describe('Public Methods', () => {
    it('should expand item with specified expandId with public expand method', fakeAsync(() => {
      expect(item3.collapse.collapsed).toBe(true);
      const expandIdValue: string = item3.node.expandId; // 'expand-example-item'

      testComponent.treeview.expand(expandIdValue);
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
    }));

    it('should collapse all items with public collapse method', fakeAsync(() => {
      expect(item3.collapse.collapsed).toBe(true);
      expect(item6.collapse.collapsed).toBe(true);
      expect(item7.collapse.collapsed).toBe(true);
      expect(item12.collapse.collapsed).toBe(true);

      item3.anchor.nativeElement.click();
      item6.anchor.nativeElement.click();
      item7.anchor.nativeElement.click();
      item12.anchor.nativeElement.click();
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
      expect(item6.collapse.collapsed).toBe(false);
      expect(item7.collapse.collapsed).toBe(false);
      expect(item12.collapse.collapsed).toBe(false);

      fixture.componentInstance.treeview.collapse(); // trigger public method
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(true);
      expect(item6.collapse.collapsed).toBe(true);
      expect(item7.collapse.collapsed).toBe(true);
      expect(item12.collapse.collapsed).toBe(true);
    }));

    it('should look for item with searched phrase and open it if found with public filter method', fakeAsync(() => {
      expect(item3.collapse.collapsed).toBe(true);
      expect(item6.collapse.collapsed).toBe(true);
      expect(item7.collapse.collapsed).toBe(true);
      expect(item12.collapse.collapsed).toBe(true);

      fixture.componentInstance.treeview.filter('Third-one'); // trigger public method
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
      expect(item6.collapse.collapsed).toBe(false);
      expect(item7.collapse.collapsed).toBe(false);
      expect(item12.collapse.collapsed).toBe(true);
    }));
  });

  describe('Mouse and keyboard interactions', () => {
    it('should open and collapse items on click', fakeAsync(() => {
      expect(item3.collapse.collapsed).toBe(true);
      expect(item6.collapse.collapsed).toBe(true);
      expect(item7.collapse.collapsed).toBe(true);
      expect(item12.collapse.collapsed).toBe(true);

      item3.anchor.nativeElement.click();
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
      expect(item6.collapse.collapsed).toBe(true);
      expect(item7.collapse.collapsed).toBe(true);
      expect(item12.collapse.collapsed).toBe(true);

      item6.anchor.nativeElement.click();
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
      expect(item6.collapse.collapsed).toBe(false);
      expect(item7.collapse.collapsed).toBe(true);
      expect(item12.collapse.collapsed).toBe(true);

      item7.anchor.nativeElement.click();
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
      expect(item6.collapse.collapsed).toBe(false);
      expect(item7.collapse.collapsed).toBe(false);
      expect(item12.collapse.collapsed).toBe(true);

      item12.anchor.nativeElement.click();
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
      expect(item6.collapse.collapsed).toBe(false);
      expect(item7.collapse.collapsed).toBe(false);
      expect(item12.collapse.collapsed).toBe(false);

      item6.anchor.nativeElement.click();
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
      expect(item6.collapse.collapsed).toBe(true);
      expect(item7.collapse.collapsed).toBe(true);
      expect(item12.collapse.collapsed).toBe(true);

      item3.anchor.nativeElement.click();
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(true);
      expect(item6.collapse.collapsed).toBe(true);
      expect(item7.collapse.collapsed).toBe(true);
      expect(item12.collapse.collapsed).toBe(true);
    }));

    it('should open and collapse items on keyboard LEFT and RIGHT', fakeAsync(() => {
      expect(item3.collapse.collapsed).toBe(true);

      item1.elRef.nativeElement.click(); // set focus on first item just to focus treeview and enable keyboard navigation
      treeviewElement.dispatchEvent(downArrowEvent);
      treeviewElement.dispatchEvent(downArrowEvent);
      treeviewElement.dispatchEvent(rightArrowEvent);
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);

      treeviewElement.dispatchEvent(leftArrowEvent);
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(true);
    }));

    it('should navigate the treeview structure with keyboard arrows keys', fakeAsync(() => {
      item1.elRef.nativeElement.click(); // set focus on the first item just to focus treeview and enable keyboard navigation
      treeviewElement.dispatchEvent(downArrowEvent);
      treeviewElement.dispatchEvent(downArrowEvent);
      treeviewElement.dispatchEvent(rightArrowEvent); // open first collapsible item
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
      expect(item6.collapse.collapsed).toBe(true);
      expect(item7.collapse.collapsed).toBe(true);
      expect(item12.collapse.collapsed).toBe(true);

      treeviewElement.dispatchEvent(downArrowEvent);
      treeviewElement.dispatchEvent(downArrowEvent);
      treeviewElement.dispatchEvent(downArrowEvent);
      treeviewElement.dispatchEvent(rightArrowEvent); // open second collapsible item
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
      expect(item6.collapse.collapsed).toBe(false);
      expect(item7.collapse.collapsed).toBe(true);
      expect(item12.collapse.collapsed).toBe(true);

      treeviewElement.dispatchEvent(downArrowEvent);
      treeviewElement.dispatchEvent(downArrowEvent);
      treeviewElement.dispatchEvent(downArrowEvent);
      treeviewElement.dispatchEvent(rightArrowEvent); // open fourth collapsible item
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
      expect(item6.collapse.collapsed).toBe(false);
      expect(item7.collapse.collapsed).toBe(true);
      expect(item12.collapse.collapsed).toBe(false);

      treeviewElement.dispatchEvent(upArrowEvent);
      treeviewElement.dispatchEvent(upArrowEvent);
      treeviewElement.dispatchEvent(rightArrowEvent); // open third collapsible item
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
      expect(item6.collapse.collapsed).toBe(false);
      expect(item7.collapse.collapsed).toBe(false);
      expect(item12.collapse.collapsed).toBe(false);
    }));

    it('should navigate the treeview structure with keyboard arrows keys, END and HOME keys', fakeAsync(() => {
      item1.elRef.nativeElement.click(); // set focus on the first item just to focus treeview and enable keyboard navigation
      treeviewElement.dispatchEvent(endEvent);
      treeviewElement.dispatchEvent(rightArrowEvent); // open the first collapsible item
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
      expect(item6.collapse.collapsed).toBe(true);

      treeviewElement.dispatchEvent(endEvent);
      treeviewElement.dispatchEvent(rightArrowEvent); // open the second collapsible item
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(false);
      expect(item6.collapse.collapsed).toBe(false);

      treeviewElement.dispatchEvent(homeEvent); // go to the first item
      treeviewElement.dispatchEvent(downArrowEvent);
      treeviewElement.dispatchEvent(downArrowEvent);
      treeviewElement.dispatchEvent(leftArrowEvent); // collapse the first collapsible item
      fixture.detectChanges();
      flush();

      expect(item3.collapse.collapsed).toBe(true);
      expect(item6.collapse.collapsed).toBe(true);
    }));

    it('should apply active class on item click', fakeAsync(() => {
      const item1classList = item1.elRef.nativeElement.classList; // items without children attach active class to their root element
      const item3classList = item3.anchor.nativeElement.classList; // items with children attach active class to their anchor element

      expect(item1classList.contains('active')).toBe(false);
      expect(item3classList.contains('active')).toBe(false);

      item1.elRef.nativeElement.click();
      fixture.detectChanges();
      flush();

      expect(item1classList.contains('active')).toBe(true);
      expect(item3classList.contains('active')).toBe(false);

      item3.anchor.nativeElement.click();
      fixture.detectChanges();
      flush();

      expect(item1classList.contains('active')).toBe(false);
      expect(item3classList.contains('active')).toBe(true);
    }));

    it('should apply active class on keydown ENTER', fakeAsync(() => {
      const item1classList = item1.elRef.nativeElement.classList; // items without children attach active class to their root element
      const item3classList = item3.anchor.nativeElement.classList; // items with children attach active class to their anchor element

      expect(item1classList.contains('active')).toBe(false);
      expect(item3classList.contains('active')).toBe(false);

      item1.elRef.nativeElement.click(); // set focus on the first item just to focus treeview and enable keyboard navigation
      fixture.detectChanges();
      flush();

      expect(item1classList.contains('active')).toBe(true);
      expect(item3classList.contains('active')).toBe(false);

      treeviewElement.dispatchEvent(downArrowEvent);
      treeviewElement.dispatchEvent(downArrowEvent);
      treeviewElement.dispatchEvent(enterEvent);
      fixture.detectChanges();
      flush();

      expect(item1classList.contains('active')).toBe(false);
      expect(item3classList.contains('active')).toBe(true);
    }));
  });

  describe('Events', () => {
    it('should emit activeItemChange event when item is activated', fakeAsync(() => {
      let activeItemChange: ElementRef | undefined;
      const activeItemChangeSpy = jest.spyOn(
        fixture.componentInstance.treeview.activeItemChange,
        'emit'
      );

      fixture.componentInstance.treeview.activeItemChange.subscribe(
        (event) => (activeItemChange = event)
      );

      item1.elRef.nativeElement.click();
      fixture.detectChanges();
      flush();
      expect(activeItemChangeSpy).toHaveBeenCalledTimes(1);
      expect(activeItemChange).toEqual(item1.elRef);

      treeviewElement.dispatchEvent(downArrowEvent);
      treeviewElement.dispatchEvent(enterEvent);
      fixture.detectChanges();
      flush();

      expect(activeItemChangeSpy).toHaveBeenCalledTimes(2);
      expect(activeItemChange).toEqual(item2.elRef);
    }));

    it('should emit selected event when item is checked', fakeAsync(() => {
      fixture.componentInstance.selectable = true;
      fixture.detectChanges();

      let selectedNode: any;
      const checkboxElements: NodeListOf<HTMLInputElement> =
        fixture.debugElement.nativeElement.querySelectorAll('input[type="checkbox"]');

      const selectedSpy = jest.spyOn(fixture.componentInstance.treeview.selected, 'emit');

      fixture.componentInstance.treeview.selected.subscribe((event) => (selectedNode = event));

      expect(selectedSpy).toHaveBeenCalledTimes(0);
      expect(selectedNode).toEqual(undefined);
      expect(checkboxElements[0].checked).toBe(false);

      checkboxElements[0].click();
      fixture.detectChanges();
      flush();

      expect(selectedSpy).toHaveBeenCalledTimes(1);
      expect(selectedNode).toEqual(item1.node);
      expect(checkboxElements[0].checked).toBe(true);

      checkboxElements[0].click();
      fixture.detectChanges();
      flush();
    }));
  });
});

describe('Mdb Treeview with disabled data', () => {
  let fixture: ComponentFixture<DisabledDataTreeviewComponent>;
  let treeviewElement: HTMLElement;
  let testComponent: DisabledDataTreeviewComponent;
  let items: MdbTreeviewItemComponent[];
  let item1: MdbTreeviewItemComponent;
  let item2: MdbTreeviewItemComponent;
  let item3: MdbTreeviewItemComponent;
  let item4: MdbTreeviewItemComponent;
  let item5: MdbTreeviewItemComponent;
  let item6: MdbTreeviewItemComponent;
  let item7: MdbTreeviewItemComponent;
  let item8: MdbTreeviewItemComponent;
  let item9: MdbTreeviewItemComponent;
  let item10: MdbTreeviewItemComponent;
  let item11: MdbTreeviewItemComponent;
  let item12: MdbTreeviewItemComponent;
  let item13: MdbTreeviewItemComponent;
  let item14: MdbTreeviewItemComponent;
  let item15: MdbTreeviewItemComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DisabledDataTreeviewComponent],
      imports: [MdbTreeviewModule, NoopAnimationsModule],
    });
    fixture = TestBed.createComponent(DisabledDataTreeviewComponent);
    fixture.detectChanges();
    testComponent = fixture.componentInstance;
    treeviewElement = fixture.debugElement.query(By.directive(MdbTreeviewComponent)).nativeElement;
    items = fixture.componentInstance.treeview.items;
    item1 = items[0];
    item2 = items[1];
    item3 = items[2];
    item4 = items[3];
    item5 = items[4];
    item6 = items[5];
    item7 = items[6];
    item8 = items[7];
    item9 = items[8];
    item10 = items[9];
    item11 = items[10];
    item12 = items[11];
    item13 = items[12];
    item14 = items[13];
    item15 = items[14];
  });

  it('should add treeview-disabled class to items with disabled property in node and propagate the disabled state to its children', () => {
    // treeview-disabled class is added to anchor elements of items with children
    expect(item1.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(false);
    expect(item2.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(true); // node with disabled property
    expect(item3.anchor.nativeElement.classList.contains('treeview-disabled')).toBe(false);
    expect(item4.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(false);
    expect(item5.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(false);
    expect(item6.anchor.nativeElement.classList.contains('treeview-disabled')).toBe(true); // node with disabled property
    // all children items are propagated with disabled state
    expect(item7.anchor.nativeElement.classList.contains('treeview-disabled')).toBe(true);
    expect(item8.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(true);
    expect(item9.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(true);
    expect(item10.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(true);
    expect(item11.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(true);
    expect(item12.anchor.nativeElement.classList.contains('treeview-disabled')).toBe(true);
    expect(item13.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(true);
    expect(item14.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(true);
    expect(item15.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(true);
  });

  it('should not add the active class to disabled items on clicks', () => {
    expect(item1.elRef.nativeElement.classList.contains('active')).toBe(false);
    expect(item1.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(false);
    expect(item2.elRef.nativeElement.classList.contains('active')).toBe(false);
    expect(item2.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(true);

    item1.elRef.nativeElement.click();
    fixture.detectChanges();

    expect(item1.elRef.nativeElement.classList.contains('active')).toBe(true);
    expect(item1.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(false);
    expect(item2.elRef.nativeElement.classList.contains('active')).toBe(false);
    expect(item2.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(true);

    item2.elRef.nativeElement.click();
    fixture.detectChanges();

    expect(item1.elRef.nativeElement.classList.contains('active')).toBe(true); // active remains on first item
    expect(item1.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(false);
    expect(item2.elRef.nativeElement.classList.contains('active')).toBe(false);
    expect(item2.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(true);
  });

  it('should not allow to select disabled items', () => {
    fixture.componentInstance.selectable = true;
    fixture.detectChanges();

    const item1CheckboxElement: HTMLInputElement =
      item1.elRef.nativeElement.querySelector('input[type="checkbox"]');
    const item2CheckboxElement: HTMLInputElement =
      item2.elRef.nativeElement.querySelector('input[type="checkbox"]');

    expect(item1.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(false);
    expect(item1.checkbox.checked).toBe(false);
    expect(item2.elRef.nativeElement.classList.contains('treeview-disabled')).toBe(true);
    expect(item2.checkbox.checked).toBe(false);

    item1CheckboxElement.click();
    fixture.detectChanges();

    expect(item1.checkbox.checked).toBe(true);
    expect(item2.checkbox.checked).toBe(false);

    item2CheckboxElement.click();
    fixture.detectChanges();

    expect(item1.checkbox.checked).toBe(true);
    expect(item2.checkbox.checked).toBe(false);
  });
});

describe('Mdb Treeview with not collapsed data', () => {
  let fixture: ComponentFixture<NotCollapsedDataTreeviewComponent>;
  let items: MdbTreeviewItemComponent[];
  let item3: MdbTreeviewItemComponent;
  let item6: MdbTreeviewItemComponent;
  let item7: MdbTreeviewItemComponent;
  let item12: MdbTreeviewItemComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NotCollapsedDataTreeviewComponent],
      imports: [MdbTreeviewModule, NoopAnimationsModule],
    });
    fixture = TestBed.createComponent(NotCollapsedDataTreeviewComponent);
    fixture.detectChanges();
    items = fixture.componentInstance.treeview.items;
    item3 = items[2];
    item6 = items[5];
    item7 = items[6];
    item12 = items[11];
  });

  it("should render the treeview with expanded items if the node's collapsed property is set to false.", () => {
    expect(item3.collapse.collapsed).toBe(false);
    expect(item6.collapse.collapsed).toBe(false);
    expect(item7.collapse.collapsed).toBe(false);
    expect(item12.collapse.collapsed).toBe(true);
  });
});

describe('Mdb Treeview with custom icons data', () => {
  let fixture: ComponentFixture<CustomIconsDataTreeviewComponent>;
  let items: MdbTreeviewItemComponent[];
  let item1: MdbTreeviewItemComponent;
  let item3: MdbTreeviewItemComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CustomIconsDataTreeviewComponent],
      imports: [MdbTreeviewModule, NoopAnimationsModule],
    });
    fixture = TestBed.createComponent(CustomIconsDataTreeviewComponent);
    fixture.detectChanges();
    items = fixture.componentInstance.treeview.items;
    item1 = items[0];
    item3 = items[2];
  });

  it("should render the item's icons with custom classes if the node's icon property is set and the collapsible item has the collapseIcon property set", () => {
    const item1IconElement = item1.elRef.nativeElement.querySelector('i');
    const item3IconElement = item3.anchor.nativeElement.querySelector('a > i');
    const item3ToggleIconElement = item3.anchor.nativeElement.querySelector(
      'span[aria-label="toggle"] i'
    );
    expect(item1IconElement.classList.contains('fas')).toBe(true);
    expect(item1IconElement.classList.contains('fa-dot-circle')).toBe(true);

    expect(item3IconElement.classList.contains('fas')).toBe(true);
    expect(item3IconElement.classList.contains('fa-dot-circle')).toBe(true);
    expect(item3ToggleIconElement.classList.contains('fas')).toBe(true);
    expect(item3ToggleIconElement.classList.contains('fa-angle-double-right')).toBe(true);
  });
});

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'mdb-test-default-treeview',
  template: `
    <mdb-treeview
      [accordion]="accordion"
      [line]="line"
      [color]="color"
      [nodes]="data"
      [openOnClick]="openOnClick"
      [rotationAngle]="rotationAngle"
      [selectable]="selectable"
    ></mdb-treeview>
  `,
})
class DefaultTreeviewComponent {
  @ViewChild(MdbTreeviewComponent) treeview: MdbTreeviewComponent;
  accordion = false;
  line = false;
  openOnClick = true;
  rotationAngle = 90;
  color = 'primary';
  selectable = false;

  data = [
    { name: 'One' },
    { name: 'Two' },
    {
      name: 'Three',
      expandId: 'expand-example-item',
      children: [
        { name: 'Second-one' },
        { name: 'Second-two' },
        {
          name: 'Second-three',
          children: [
            {
              name: 'Third-one',
              children: [{ name: 'Fourth-one' }, { name: 'Fourth-two' }, { name: 'Fourth-three' }],
            },
            { name: 'Third-two' },
            {
              name: 'Third-three',
              children: [{ name: 'Fourth-one' }, { name: 'Fourth-two' }, { name: 'Fourth-three' }],
            },
          ],
        },
      ],
    },
  ];
}

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'mdb-test-disabled-data-treeview',
  template: ` <mdb-treeview [nodes]="disabledData" [selectable]="selectable"></mdb-treeview> `,
})
class DisabledDataTreeviewComponent {
  @ViewChild(MdbTreeviewComponent) treeview: MdbTreeviewComponent;
  selectable = false;
  disabledData = [
    { name: 'One' },
    { name: 'Two', disabled: true },
    {
      name: 'Three',
      children: [
        { name: 'Second-one' },
        { name: 'Second-two' },
        {
          name: 'Second-three',
          disabled: true,
          children: [
            {
              name: 'Third-one',
              children: [{ name: 'Fourth-one' }, { name: 'Fourth-two' }, { name: 'Fourth-three' }],
            },
            { name: 'Third-two' },
            {
              name: 'Third-three',
              children: [{ name: 'Fourth-one' }, { name: 'Fourth-two' }, { name: 'Fourth-three' }],
            },
          ],
        },
      ],
    },
  ];
}

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'mdb-test-collapse-data-treeview',
  template: ` <mdb-treeview [nodes]="notCollapsedData"></mdb-treeview> `,
})
class NotCollapsedDataTreeviewComponent {
  @ViewChild(MdbTreeviewComponent) treeview: MdbTreeviewComponent;

  notCollapsedData = [
    { name: 'One' },
    { name: 'Two' },
    {
      name: 'Three',
      collapsed: false,
      children: [
        { name: 'Second-one' },
        { name: 'Second-two' },
        {
          name: 'Second-three',
          collapsed: false,
          children: [
            {
              name: 'Third-one',
              collapsed: false,
              children: [{ name: 'Fourth-one' }, { name: 'Fourth-two' }, { name: 'Fourth-three' }],
            },
            { name: 'Third-two' },
            {
              name: 'Third-three',
              children: [{ name: 'Fourth-one' }, { name: 'Fourth-two' }, { name: 'Fourth-three' }],
            },
          ],
        },
      ],
    },
  ];
}

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'mdb-test-custom-icons-data-treeview',
  template: ` <mdb-treeview [nodes]="customIconsData"></mdb-treeview> `,
})
class CustomIconsDataTreeviewComponent {
  @ViewChild(MdbTreeviewComponent) treeview: MdbTreeviewComponent;

  customIconsData = [
    { name: 'One', icon: 'fas fa-dot-circle' },
    { name: 'Two', icon: 'fas fa-dot-circle' },
    {
      name: 'Three',
      icon: 'fas fa-dot-circle',
      collapseIcon: 'fas fa-angle-double-right',
      children: [
        { name: 'Second-one', icon: 'fas fa-dot-circle' },
        { name: 'Second-two', icon: 'fas fa-dot-circle' },
        {
          name: 'Second-three',
          collapseIcon: 'fas fa-angle-double-right',
          children: [
            {
              name: 'Third-one',
              collapseIcon: 'fas fa-angle-double-right',

              children: [
                { name: 'Fourth-one', icon: 'fas fa-dot-circle' },
                { name: 'Fourth-two', icon: 'fas fa-dot-circle' },
                { name: 'Fourth-three', icon: 'fas fa-dot-circle' },
              ],
            },
            { name: 'Third-two', icon: 'fas fa-dot-circle' },
            {
              name: 'Third-three',
              collapseIcon: 'fas fa-angle-double-right',
              children: [
                { name: 'Fourth-one', icon: 'fas fa-dot-circle' },
                { name: 'Fourth-two', icon: 'fas fa-dot-circle' },
                { name: 'Fourth-three', icon: 'fas fa-dot-circle' },
              ],
            },
          ],
        },
      ],
    },
  ];
}
