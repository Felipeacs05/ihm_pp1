import { Component } from '@angular/core';
import { AlertController, MenuController } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(
    private alertController: AlertController,
    private menuCtrl: MenuController
  ) {}

  async mostrarAjuda() {
    // Fecha o menu lateral
    this.menuCtrl.close();
    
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
