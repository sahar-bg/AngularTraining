// src/app/feedbacks/feedbacks-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FeedbacksComponent } from './feedbacks.component';
import { FormComponent } from './form/form.component';

const routes: Routes = [
  {
    path: '',
    component: FeedbacksComponent,
    children: [
      { path: 'event/:id', component: FormComponent }   // enfant
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FeedbacksRoutingModule { }