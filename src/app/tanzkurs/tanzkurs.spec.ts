import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TanzkursComponent } from './tanzkurs';

describe('Bar', () => {
  let component: TanzkursComponent;
  let fixture: ComponentFixture<TanzkursComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TanzkursComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TanzkursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
