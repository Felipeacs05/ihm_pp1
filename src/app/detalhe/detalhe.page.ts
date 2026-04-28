import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { Livro } from '../models/livro.model';

@Component({
  selector: 'app-detalhe',
  templateUrl: './detalhe.page.html',
  styleUrls: ['./detalhe.page.scss'],
  standalone: false
})
export class DetalhePage implements OnInit {
  livro!: Livro;
  estrelas: number[] = [1, 2, 3, 4, 5]; // Array auxiliar para desenhar as 5 estrelas na interface

  constructor(
    private router: Router,
    private toastController: ToastController
  ) {
    // Receber os dados passados pelo estado da rota (Angular Router)
    const navegacao = this.router.getCurrentNavigation();
    if (navegacao?.extras.state && navegacao.extras.state['livroSelecionado']) {
      this.livro = navegacao.extras.state['livroSelecionado'];
    }
  }

  ngOnInit() {
    // Heurística #9 (Recuperação de Erros): Se a página for carregada sem dados (ex: refresh do browser), volta à lista.
    if (!this.livro) {
      this.router.navigate(['/lista']);
    }
  }

  // Interação: Alterar o estado do livro (Lido / Por Ler)
  async alternarEstado() {
    this.livro.estado = this.livro.estado === 'lido' ? 'por ler' : 'lido';
    await this.mostrarFeedback(`O livro foi marcado como "${this.livro.estado}".`);
  }

  // Interação: Avaliar o livro com estrelas
  async avaliar(nota: number) {
    this.livro.avaliacao = nota;
    await this.mostrarFeedback(`Avaliaste este livro com ${nota} estrelas.`);
  }

  // Heurística #1 (Visibilidade do Estado): Feedback visual não intrusivo usando Toast
  async mostrarFeedback(mensagem: string) {
    const toast = await this.toastController.create({
      message: mensagem,
      duration: 2000,
      position: 'bottom',
      color: 'dark'
    });
    await toast.present();
  }
}