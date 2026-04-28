import { Component, OnInit } from '@angular/core';
import { LivroService } from '../services/livro.service';

@Component({
  selector: 'app-estatisticas',
  templateUrl: './estatisticas.page.html',
  styleUrls: ['./estatisticas.page.scss'],
  standalone: false
})
export class EstatisticasPage implements OnInit {

  constructor(private livroService: LivroService) { }

  ngOnInit() {
  }

  get totalLivros(): number {
    return this.livroService.getLivros().length;
  }

  get livrosLidos(): number {
    return this.livroService.getLivros().filter(l => l.estado === 'lido').length;
  }

  get livrosPorLer(): number {
    return this.livroService.getLivros().filter(l => l.estado === 'por ler').length;
  }

  get progressoLeitura(): number {
    if (this.totalLivros === 0) return 0;
    return this.livrosLidos / this.totalLivros;
  }

  get generosFavoritos(): { nome: string, quantidade: number, cor: string }[] {
    const livros = this.livroService.getLivros();
    const contagem: { [key: string]: number } = {};
    
    livros.forEach(l => {
      contagem[l.genero] = (contagem[l.genero] || 0) + 1;
    });

    // Converter para array e ordenar
    const arrayGeneros = Object.keys(contagem).map(key => ({
      nome: key,
      quantidade: contagem[key]
    })).sort((a, b) => b.quantidade - a.quantidade);

    // Atribuir cores padrão do Ionic baseadas na posição
    const cores = ['primary', 'secondary', 'tertiary', 'success', 'warning'];
    return arrayGeneros.map((g, index) => ({
      ...g,
      cor: cores[index % cores.length]
    }));
  }
}
