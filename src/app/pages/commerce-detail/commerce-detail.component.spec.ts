import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommerceDetailComponent } from './commerce-detail.component';

describe('CommerceDetailComponent', () => {
  let component: CommerceDetailComponent;
  let fixture: ComponentFixture<CommerceDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommerceDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommerceDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
