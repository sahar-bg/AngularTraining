// src/app/feedbacks/feedbacks.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';   // AJOUTÉ

import { FeedbacksRoutingModule } from './feedbacks-routing.module';
import { FeedbacksComponent } from './feedbacks.component';
import { FormComponent } from './form/form.component';

@NgModule({
  declarations: [
    FeedbacksComponent,   // tu le gardes
    FormComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,           // OBLIGATOIRE pour le formulaire
    FeedbacksRoutingModule
  ]
})
export class FeedbacksModule { }