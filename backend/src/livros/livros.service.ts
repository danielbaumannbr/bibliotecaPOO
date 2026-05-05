import { Injectable, NotFoundException } from '@nestjs/common';

import { Livro } from './entities/livro.entity';

@Injectable()
export class LivrosService {
  //encapsulamento
  // Pilar POO: Encapsulamento,Herança,Polimorfismo  
  private livros: Livro[] = [];

  create(titulo: string, autor: string, qtd_pagina: number) {
    //Instanciar novo objeto livro
    const novoLivro = new Livro();
    novoLivro.id = this.livros.length+1;
    novoLivro.titulo = titulo;
    novoLivro.autor = autor;
    novoLivro.qtd_pagina = qtd_pagina;
    this.livros.push(novoLivro);
    return novoLivro;
  }

  findAll() {
    return this.livros;
  }

// Jeito seguro de buscar
findOne(id: number) {
  const livro = this.livros.find(l => l && l.id === id); // O 'l &&' ignora os nulls
  if (!livro) throw new NotFoundException('Livro não existe');
  return livro;
}

  // Adicione esses métodos dentro da classe LivrosService
  update(id: number, dadosAtualizados: Partial<Livro>) {
    const index = this.livros.findIndex(l => l.id === id);
    if (index >= 0) {
      // Mesclamos os dados antigos com os novos (POO: alterando o estado do objeto)
      this.livros[index] = { ...this.livros[index], ...dadosAtualizados };
      return this.livros[index];
    }
    return { erro: 'Livro não encontrado' };
  }
  remove(id: number) {
    const index = this.livros.findIndex(l => l.id === id);
    if (index >= 0) {
      this.livros.splice(index, 1);
      return { mensagem: `Livro ${id} removido com sucesso` };
    }
    return { erro: 'Livro não encontrado' };
  }
}
