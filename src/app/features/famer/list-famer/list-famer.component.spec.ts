import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListFamerComponent } from './list-famer.component';

describe('ListFamerComponent', () => {
  let component: ListFamerComponent;
  let fixture: ComponentFixture<ListFamerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListFamerComponent]
    });
    fixture = TestBed.createComponent(ListFamerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
