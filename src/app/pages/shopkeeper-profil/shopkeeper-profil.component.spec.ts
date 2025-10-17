import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopkeeperProfilComponent } from './shopkeeper-profil.component';

describe('ShopkeeperProfilComponent', () => {
  let component: ShopkeeperProfilComponent;
  let fixture: ComponentFixture<ShopkeeperProfilComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopkeeperProfilComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShopkeeperProfilComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
