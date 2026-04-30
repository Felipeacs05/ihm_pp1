import { Injectable } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class AjudaService {

  constructor(private alertController: AlertController) { }

  async mostrarAjuda() {
    const alert = await this.alertController.create({
      header: 'Ajuda',
      subHeader: 'Como usar a aplicação',
      message: 
        '• Biblioteca: Pressione (+) para adicionar um livro.\n\n' +
        '• Avaliação: Clique nas estrelas nos detalhes.\n\n' +
        '• Estado: Alterne Lido/Por Ler clicando na badge.\n\n' +
        '• Pesquisa: Use a barra na lista para pesquisar.',
      cssClass: 'help-alert',
      buttons: ['Entendido!']
    });

    await alert.present();
  }
}
