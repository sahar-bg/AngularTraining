import { Component } from '@angular/core';
import { EventsService } from '../../shared/data/events.service';
import { Eventy } from '../../models/eventy';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
list:Eventy [];
constructor(private service:EventsService){
  this.service.getAllEvents().subscribe((events:Eventy[])=>{
  
    this.list=events;
  })  
}
}
