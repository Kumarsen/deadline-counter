import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeadlineCounter } from './deadline-counter';

describe('DeadlineCounter', () => {
  let component: DeadlineCounter;
  let fixture: ComponentFixture<DeadlineCounter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeadlineCounter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeadlineCounter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
