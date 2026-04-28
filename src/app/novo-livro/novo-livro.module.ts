import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NovoLivroPageRoutingModule } from './novo-livro-routing.module';

import { NovoLivroPage } from './novo-livro.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NovoLivroPageRoutingModule
  ],
  declarations: [NovoLivroPage]
})
export class NovoLivroPageModule {}
