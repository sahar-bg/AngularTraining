import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Eventy } from '../../models/eventy';
import { EventsService } from '../../shared/data/events.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';

@Component({
  selector: 'app-cart-event',
  standalone: true,
  imports: [CommonModule,RouterModule,SharedModule  ],
  templateUrl: './cart-event.component.html',
  styleUrl: './cart-event.component.css'
})
export class CartEventComponent {
 constructor(private eventService: EventsService) {
  }
  searchValue: string;
  @Input() e:Eventy;
  @Output() notificationLike:EventEmitter<Eventy>
    = new EventEmitter();
  nbrPlaceDecr(e:Eventy){
    e.nbPlaces --
    this.eventService.updateEvent(e.id,e).subscribe()
  }
  //Marwa
  nbrLike(e:Eventy){
    e.nbrLike ++
    this.eventService.updateEvent(e.id,e).subscribe()
  }

}