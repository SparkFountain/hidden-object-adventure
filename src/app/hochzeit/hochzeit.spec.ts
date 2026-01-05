import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hotel } from './hochzeit';

describe('Hotel', () => {
  let component: Hotel;
  let fixture: ComponentFixture<Hotel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hotel],
    }).compileComponents();

    fixture = TestBed.createComponent(Hotel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
