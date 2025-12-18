import { Component } from '@angular/core';

@Component({
  selector: 'app-options',
  standalone: false,
  templateUrl: './options.html',
  styleUrl: './options.scss',
})
export class Options {

  opcoes = [
    {
      titulo:"Vegetariana",
      descricao:"Refeições à base de vegetais, sem carne, ricas em proteínas e fibras."
    },
    {
      titulo:"Fit",
      descricao:"Opções equilibradas para quem busca manter a forma e uma vida saudável."
    },
    {
      titulo:"Vegana",
      descricao:"Refeições 100% livres de ingredientes de origem animal, nutritivas e saborosas."
    },
     {
      titulo:"Low Carb",
      descricao:"Redução de carboidratos, com alto teor de proteínas e gorduras saudáveis."
    }
  ]
}
