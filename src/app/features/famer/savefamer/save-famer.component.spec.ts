import { ComponentFixture, TestBed } from '@angular/core/testing';

describe('SavefamerComponent', () => {
  let component: SavefamerComponent;
  let fixture: ComponentFixture<SavefamerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SavefamerComponent],
    });
    fixture = TestBed.createComponent(SavefamerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
