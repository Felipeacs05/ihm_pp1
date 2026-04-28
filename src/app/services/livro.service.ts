import { Injectable } from '@angular/core';
import { Livro } from '../models/livro.model';

@Injectable({
  providedIn: 'root'
})
export class LivroService {
  
  private livros: Livro[] = [
    {
      id: 1,
      titulo: '1984',
      autor: 'George Orwell',
      genero: 'Ficção Científica',
      ano: 1949,
      sinopse: 'Winston Smith vive num estado totalitário onde a sua liberdade não existe, sendo sempre vigiado pelo Grande Irmão.',
      avaliacao: 5,
      citacao: '"Guerra é paz. Liberdade é escravidão. Ignorância é força."',
      opiniao: 'Obra incrível e assustadoramente atual. O conceito de duplipensar é fascinante.',
      estado: 'lido',
      imagemCapa: 'https://m.media-amazon.com/images/I/71kXa1lJsmL._AC_UF1000,1000_QL80_.jpg'
    },
    {
      id: 2,
      titulo: 'Sapiens: Uma Breve História da Humanidade',
      autor: 'Yuval Noah Harari',
      genero: 'História',
      ano: 2011,
      sinopse: 'Um olhar detalhado sobre a evolução humana, desde a Idade da Pedra até os desafios do século XXI.',
      avaliacao: 4,
      citacao: '"O dinheiro é o sistema de confiança mútua mais universal e eficiente que já foi criado."',
      opiniao: 'Muito informativo, mas denso em algumas partes.',
      estado: 'por ler',
      imagemCapa: 'https://m.media-amazon.com/images/I/71uM1H0yZpL._AC_UF1000,1000_QL80_.jpg'
    }
  ];

  constructor() { }

  getLivros(): Livro[] {
    return this.livros;
  }

  adicionarLivro(livro: Livro) {
    livro.id = this.livros.length > 0 ? Math.max(...this.livros.map(l => l.id)) + 1 : 1;
    this.livros.push(livro);
  }
}
