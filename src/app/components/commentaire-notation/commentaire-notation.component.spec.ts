import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommentaireNotationComponent } from './commentaire-notation.component';

describe('CommentaireNotationComponent', () => {
  let component: CommentaireNotationComponent;
  let fixture: ComponentFixture<CommentaireNotationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommentaireNotationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommentaireNotationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
