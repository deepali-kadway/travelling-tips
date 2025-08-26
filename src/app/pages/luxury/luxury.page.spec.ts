import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LuxuryPage } from './luxury.page';

describe('LuxuryPage', () => {
  let component: LuxuryPage;
  let fixture: ComponentFixture<LuxuryPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LuxuryPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
