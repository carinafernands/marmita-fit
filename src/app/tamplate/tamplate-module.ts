import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TamplateRoutingModule } from './tamplate-routing-module';
import { Layout } from './layout/layout';
import { HeaderModule } from '../header/header-module';
import { AboutModule } from '../about/about-module';
import { BenefitsModule } from '../benefits/benefits-module';
import { OptionsModule } from '../options/options-module';
import { MenuModule } from '../menu/menu-module';
import { ContactModule } from "../contact/contact-module";
import { Section } from "../shared/section/section";


@NgModule({
  declarations: [
    Layout,
  ],
  imports: [
    CommonModule,
    TamplateRoutingModule,
    HeaderModule,
    AboutModule,
    BenefitsModule,
    OptionsModule,
    MenuModule,
    ContactModule,
    Section
]
})
export class TamplateModule { }
