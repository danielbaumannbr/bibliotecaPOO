import { Injectable } from '@nestjs/common';
import { CreateLivroDto } from './dto/create-livro.dto';
import { UpdateLivroDto } from './dto/update-livro.dto';
import { Livro } from './entities/livro.entity';

@Injectable()
export class LivrosService {
  //encapsulamento
  // Pilar POO: Encapsulamento,Herança,Polimorfismo  
  private livros:Livro[]=[];

  create(titulo:string,autor:string,qtd_pagina:number) {
    //Instanciar novo objeto livro
    const novoLivro = new Livro();
    novoLivro.id=this.livros.length++;
    novoLivro.titulo=titulo;
    novoLivro.autor=autor;
    novoLivro.qtd_pagina=qtd_pagina;
    this.livros.push(novoLivro);
    return novoLivro;
  }

  findAll() {
    return this.livros;
  }

  findOne(id: number) {
    return `This action returns a #${id} livro`;
  }

  update(id: number, updateLivroDto: UpdateLivroDto) {
    return `This action updates a #${id} livro`;
  }

  remove(id: number) {
    return `This action removes a #${id} livro`;
  }
}
