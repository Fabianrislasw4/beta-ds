import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TkButtonComponent } from '../button/button.component';

describe('Button', () => {
  let component: TkButtonComponent;
  let fixture: ComponentFixture<TkButtonComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TkButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TkButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
