import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OptionsRoutingModule } from './options-routing-module';
import { Options } from './options';

import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon'


@NgModule({
  declarations: [
    Options
  ],
  imports: [
    CommonModule,
    OptionsRoutingModule,
    MatExpansionModule,
    MatIconModule
  ],
  exports: [
    Options
  ]
})
export class OptionsModule { }
