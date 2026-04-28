// src/app/models/livro.model.ts
export interface Livro {
  id: number;
  titulo: string;
  autor: string;
  genero: string;
  ano: number;
  sinopse: string;
  avaliacao: number; // 1 a 5 estrelas
  citacao: string;
  opiniao: string;
  estado: 'lido' | 'por ler';
  imagemCapa: string;
}