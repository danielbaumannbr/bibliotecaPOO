import { Injectable } from '@nestjs/common';
import { CreateLivroDto } from './dto/create-livro.dto';
import { UpdateLivroDto } from './dto/update-livro.dto';
import { Livro } from './entities/livro.entity';

@Injectable()
export class LivrosService {
  //encapsulamento
  // Pilar POO: Encapsulamento,Herança,Polimorfismo  
  private livros: Livro[] = [];

  create(titulo: string, autor: string, qtd_pagina: number) {
    //Instanciar novo objeto livro
    const novoLivro = new Livro();
    novoLivro.id = this.livros.length++;
    novoLivro.titulo = titulo;
    novoLivro.autor = autor;
    novoLivro.qtd_pagina = qtd_pagina;
    this.livros.push(novoLivro);
    return novoLivro;
  }

  findAll() {
    return this.livros;
  }

  findOne(id: number) {
    return `This action returns a #${id} livro`;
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
