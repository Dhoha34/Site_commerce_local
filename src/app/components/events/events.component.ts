import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-events',
  imports: [CommonModule],
  templateUrl: './events.component.html',
  styleUrl: './events.component.css'
})
export class EventsComponent {
  events = [
    { name: 'Événement 1', date: '2025-02-10', description: 'Description de l\'événement 1' },
    { name: 'Événement 2', date: '2025-03-15', description: 'Description de l\'événement 2' },
  ];

  addEvent() {

  }

  editEvent(event: any) {

  }

  deleteEvent(event: any) {

  }
}
