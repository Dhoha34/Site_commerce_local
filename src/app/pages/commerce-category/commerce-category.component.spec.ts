import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommerceCategoryComponent } from './commerce-category.component';

describe('CommerceCategoryComponent', () => {
  let component: CommerceCategoryComponent;
  let fixture: ComponentFixture<CommerceCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommerceCategoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommerceCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
