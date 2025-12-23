import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval, Subscription} from 'rxjs';

interface CardapioItem {
  nome: string;
  descricao: string;
  preco: string;
  imagens: string[];
  imagemAtual: number;
}

@Component({
  selector: 'app-menu',
  templateUrl: './menu.html',
  imports:[CommonModule],
  styleUrl: './menu.scss',
})
export class Menu implements OnDestroy, OnInit{

  private sub!: Subscription;

  constructor(private cdr: ChangeDetectorRef) {}

  intervalo: any;

  numeroWpp = '5581999399920';

  cardapio = [
    {
      nome:"Frango Grelhado Fit",
      descricao:"Frango grelhado, arroz integral e legumes no vapor.",
      preco:"20,00",
      imagens:[
        'assets/menu/frangofit.jpeg',
        'assets/menu/frangofit1.jpg',
        'assets/menu/frangofit2.jpg'
      ],
      imagemAtual: 0
    },
     {
      nome:"Carne Moída Saudável",
      descricao:"Carne moída magra, purê de batata doce e brócolis.",
      preco:"20,00",
      imagens:[
        'assets/menu/carnemoida.png',
        'assets/menu/carnemoida1.png',
        'assets/menu/carnemoida2.jpg'
      ],
      imagemAtual: 0
    },
     {
      nome:"Vegana Balanceada",
      descricao:"Grão-de-bico, quinoa, legumes assados e salada fresca.",
      preco:"20,00",
      imagens:[
        'assets/menu/marmitavegana.jpg',
        'assets/menu/vegana1.jpg',
        'assets/menu/vegana2.jpg'
      ],
      imagemAtual: 0
    }
  ];

  ngOnInit(){
    this.sub = interval(3000).subscribe(() => {
      this.cardapio.forEach(item => {
        item.imagemAtual =
          (item.imagemAtual + 1) % item.imagens.length;
      });

      this.cdr.detectChanges();
    })
  }

  ngOnDestroy(){
    this.sub?.unsubscribe();
  }

  iniciarTrocaDeImagens(){
    this.intervalo = setInterval(() =>{
      this.cardapio.forEach(item => {
        item.imagemAtual =
          (item.imagemAtual + 1) % item.imagens.length;
      });
    }, 3000);
  }

  pedirAgora(item: CardapioItem){
    const mensagem = `Olá! Gostaria de pedir a marmita **${item.nome} no valor de R$ ${item.preco}.`;
    const url = `https://wa.me/${this.numeroWpp}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, '_blank');
  }
}
