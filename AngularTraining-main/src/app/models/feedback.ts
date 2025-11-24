// src/app/models/feedback.ts   (ou le chemin exact où tu as ton model)
export interface Feedback {
  id?: number;
  id_user: number;
  id_event: number;
  comment: string;
  rating: number;        // AJOUTÉ ICI (c’était manquant !)
  date?: string;
}