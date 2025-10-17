import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShoplistAdminComponent } from './shoplist-admin.component';

describe('ShoplistAdminComponent', () => {
  let component: ShoplistAdminComponent;
  let fixture: ComponentFixture<ShoplistAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShoplistAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShoplistAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
