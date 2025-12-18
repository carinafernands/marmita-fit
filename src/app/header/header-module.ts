import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HeaderRoutingModule } from './header-routing-module';
import { Header } from './header';
import { MatButtonModule } from '@angular/material/button'


@NgModule({
  declarations: [
    Header
  ],
  imports: [
    CommonModule,
    HeaderRoutingModule,
    MatButtonModule
  ],
  exports:[
    Header
  ]
})
export class HeaderModule { }
