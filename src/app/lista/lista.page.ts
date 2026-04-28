import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { Livro } from '../models/livro.model';
import { LivroService } from '../services/livro.service';

@Component({
  selector: 'app-lista',
  templateUrl: './lista.page.html',
  styleUrls: ['./lista.page.scss'],
  standalone: false
})
export class ListaPage implements OnInit {

  // Propriedade que guarda o estado atual do filtro do utilizador
  categoriaSelecionada: string = 'Todos';
  termoPesquisa: string = '';
  
  constructor(
    private navCtrl: NavController,
    private livroService: LivroService
  ) { }

  ngOnInit() {
  }

  // Obter livros diretamente do serviço
  get livros(): Livro[] {
    return this.livroService.getLivros();
  }

  /**
   * Getter dinâmico que analisa a lista de livros, extrai todos os géneros literários,
   * remove duplicados através de um Set() e retorna um array com a opção 'Todos' no início.
   */
  get categorias(): string[] {
    const cats = this.livros.map(l => l.genero);
    return ['Todos', ...new Set(cats)];
  }

  /**
   * Getter que devolve a lista filtrada com base no segmento ativo e na pesquisa.
   */
  get livrosFiltrados(): Livro[] {
    let filtrados = this.livros;
    
    // Filtrar por categoria
    if (this.categoriaSelecionada !== 'Todos') {
      filtrados = filtrados.filter(l => l.genero === this.categoriaSelecionada);
    }
    
    // Filtrar por termo de pesquisa (título ou autor)
    if (this.termoPesquisa && this.termoPesquisa.trim() !== '') {
      const termo = this.termoPesquisa.toLowerCase().trim();
      filtrados = filtrados.filter(l => 
        l.titulo.toLowerCase().includes(termo) || 
        l.autor.toLowerCase().includes(termo)
      );
    }
    
    return filtrados;
  }

  mudarCategoria(event: any) {
    this.categoriaSelecionada = event.detail.value;
  }

  // Função para navegar para os detalhes, passando o livro via State (Angular Router)
  abrirDetalhes(livro: Livro) {
    this.navCtrl.navigateForward('/detalhe', {
      state: { livroSelecionado: livro }
    });
  }
}