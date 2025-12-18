import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BenefitsRoutingModule } from './benefits-routing-module';
import { Benefits } from './benefits';


@NgModule({
  declarations: [
    Benefits
  ],
  imports: [
    CommonModule,
    BenefitsRoutingModule
  ],
  exports:[
    Benefits
  ]
})
export class BenefitsModule { }
