import { Component, OnInit } from '@angular/core';
import { NavController, ToastController } from '@ionic/angular';
import { Livro } from '../models/livro.model';
import { LivroService } from '../services/livro.service';

@Component({
  selector: 'app-novo-livro',
  templateUrl: './novo-livro.page.html',
  styleUrls: ['./novo-livro.page.scss'],
  standalone: false
})
export class NovoLivroPage implements OnInit {

  novoLivro: Livro = {
    id: 0,
    titulo: '',
    autor: '',
    genero: '',
    ano: new Date().getFullYear(),
    sinopse: '',
    avaliacao: 0,
    citacao: '',
    opiniao: '',
    estado: 'por ler',
    imagemCapa: ''
  };

  constructor(
    private navCtrl: NavController,
    private toastController: ToastController,
    private livroService: LivroService
  ) { }

  ngOnInit() {
  }

  async guardarLivro() {
    if (this.novoLivro.titulo && this.novoLivro.autor && this.novoLivro.genero && this.novoLivro.ano) {
      if (!this.novoLivro.imagemCapa) {
        this.novoLivro.imagemCapa = 'https://ionicframework.com/docs/img/demos/thumbnail.svg';
      }
      this.livroService.adicionarLivro({...this.novoLivro});
      
      const toast = await this.toastController.create({
        message: 'Livro adicionado com sucesso à biblioteca!',
        duration: 2500,
        position: 'bottom',
        color: 'success',
        icon: 'checkmark-circle'
      });
      await toast.present();

      this.navCtrl.back();
    }
  }
}
