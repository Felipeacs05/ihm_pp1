import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NovoLivroPage } from './novo-livro.page';

describe('NovoLivroPage', () => {
  let component: NovoLivroPage;
  let fixture: ComponentFixture<NovoLivroPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NovoLivroPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
