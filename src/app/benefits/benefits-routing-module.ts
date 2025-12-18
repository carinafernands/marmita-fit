import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Benefits } from './benefits';

const routes: Routes = [
  {
    path:'',
    component: Benefits
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BenefitsRoutingModule { }
