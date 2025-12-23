import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.html',
  imports:[CommonModule],
  styleUrl: './menu.scss',
})
export class Menu {

  numeroWpp = '5581999399920';

  cardapio = [
    {
      nome:"Frango Grelhado Fit",
      descricao:"Frango grelhado, arroz integral e legumes no vapor.",
      preco:"20,00",
      imagem:'assets/menu/carnemoida.png'
    },
     {
      nome:"Carne Moída Saudável",
      descricao:"Carne moída magra, purê de batata doce e brócolis.",
      preco:"20,00",
      imagem:'assets/menu/frangofit.jpeg'
    },
     {
      nome:"Vegana Balanceada",
      descricao:"Grão-de-bico, quinoa, legumes assados e salada fresca.",
      preco:"20,00",
      imagem:'assets/menu/marmitavegana.jpg'
    }
  ];

  pedirAgora(item:any){
    const mensagem = `Olá! Gostaria de pedir a marmita **${item.nome} no valor de R$ ${item.preco}.`;
    const url = `https://wa.me/${this.numeroWpp}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, '_blank');
  }
}
