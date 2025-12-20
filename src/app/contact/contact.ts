import { Component } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})

export class Contact {

  constructor(
    private iconRegistry: MatIconRegistry,
    private sanitizer: DomSanitizer
  ){
    this.iconRegistry.addSvgIcon(
      'whatsapp',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        'assets/icons/whatsapp.svg'
      )
    );

    this.iconRegistry.addSvgIcon(
      'instagram',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        'assets/icons/instagram.svg'
      )
    );

  }

  abrirWpp(){
    const mensagem = "Olá, gostaria de tirar uma dúvida"
    const numeroWpp = '5581999399920'

    const url = `https://wa.me/${numeroWpp}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, '_blank')
  }

  abrirInsta(){
    window.open('https://www.instagram.com/carinafernands/', '_blank');
  }

  abrirEmail(){
    window.open('mailto:carinafernandes.b@gmail.com', '_blank');
  }
}
