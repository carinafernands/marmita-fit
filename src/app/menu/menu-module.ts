import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MenuRoutingModule } from './menu-routing-module';
import { Menu } from './menu';


@NgModule({
  declarations: [
    Menu
  ],
  imports: [
    CommonModule,
    MenuRoutingModule
  ],
  exports:[
    Menu
  ]
})
export class MenuModule { }
