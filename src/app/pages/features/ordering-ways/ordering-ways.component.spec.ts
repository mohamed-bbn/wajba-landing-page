import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderingWaysComponent } from './ordering-ways.component';

describe('OrderingWaysComponent', () => {
  let component: OrderingWaysComponent;
  let fixture: ComponentFixture<OrderingWaysComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderingWaysComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderingWaysComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
