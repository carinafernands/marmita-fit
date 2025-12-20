import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon'

import { ContactRoutingModule } from './contact-routing-module';
import { Contact } from './contact';
import { MatAccordion } from "@angular/material/expansion";



@NgModule({
  declarations: [
    Contact
  ],
  imports: [
    CommonModule,
    ContactRoutingModule,
    MatIconModule,
    MatAccordion
],
  exports: [
    Contact
  ]
})
export class ContactModule { }
