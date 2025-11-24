// src/app/feedbacks/form/form.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { FeedbackService } from '../../../shared/data/feedback.service';
import { Feedback } from '../../../models/feedback';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent implements OnInit {

  feedbackForm!: FormGroup;
  feedbacks: Feedback[] = [];
  id_event!: number;
  editingFeedback: Feedback | null = null;

  constructor(
    private fb: FormBuilder,
    private feedbackService: FeedbackService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.id_event = +this.route.snapshot.paramMap.get('id')!;

    this.initForm();
    this.loadFeedbacks();
  }

  initForm() {
    this.feedbackForm = this.fb.group({
      comment: ['', [Validators.required, Validators.minLength(10)]],
      rating: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
      id_user: [999],
      id_event: [this.id_event],
      date: [new Date().toISOString()]
    });
  }

  loadFeedbacks() {
    this.feedbackService.getFeedbacksByEvent(this.id_event).subscribe({
      next: (data) => this.feedbacks = data
    });
  }

  onSubmit() {
    if (this.feedbackForm.invalid) return;

    const data = this.feedbackForm.value;

    if (this.editingFeedback) {
      // Modification
      data.id = this.editingFeedback.id;
      this.feedbackService.updateFeedback(data).subscribe({
        next: () => {
          this.loadFeedbacks();
          this.cancelEdit();
          alert('Avis modifié !');
        }
      });
    } else {
      // Ajout
      this.feedbackService.createFeedback(data).subscribe({
        next: () => {
          this.loadFeedbacks();
          this.feedbackForm.patchValue({ comment: '' });
          alert('Merci pour votre avis !');
        }
      });
    }
  }

  editFeedback(f: Feedback) {
    this.editingFeedback = f;
    this.feedbackForm.patchValue({
      comment: f.comment,
      rating: f.rating
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit() {
    this.editingFeedback = null;
    this.feedbackForm.patchValue({ comment: '', rating: 5 });
  }

  deleteFeedback(id: number) {
    if (confirm('Supprimer cet avis ?')) {
      this.feedbackService.deleteFeedback(id).subscribe({
        next: () => this.loadFeedbacks()
      });
    }
  }
}