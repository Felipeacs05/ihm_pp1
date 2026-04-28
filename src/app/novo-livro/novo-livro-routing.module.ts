import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { NovoLivroPage } from './novo-livro.page';

const routes: Routes = [
  {
    path: '',
    component: NovoLivroPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NovoLivroPageRoutingModule {}
