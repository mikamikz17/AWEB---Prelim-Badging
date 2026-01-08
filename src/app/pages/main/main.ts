import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './main.html',
  styleUrls: ['./main.css']
})
export class Main {

  locations = [
    {
      city: 'France',
      description: 'Architecture and Fine Arts',
      field: 'Architecture and Fine Arts',
      image: 'https://i.natgeofe.com/k/04665f4a-3f8d-4b62-8ca3-09ce7dfc5a20/france-eiffel-tower.jpg?wp=1&w=1084.125&h=609'
    },
    {
      city: 'Seoul',
      description: 'Humanities and Arts',
      field: 'Humanities and Arts',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJapI5qbR28K_AVudh3vElVN_gu1uQPWb8CA&s'
    },
    {
      city: 'San Francisco',
      description: 'Science and Technology',
      field: 'Science and Technology',
      image: 'https://cdn.britannica.com/13/77413-050-95217C0B/Golden-Gate-Bridge-San-Francisco.jpg'
    },
    {
      city: 'Boston',
      description: 'Engineering and Tech',
      field: 'Engineering and Tech',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ94qPjtOFplWrp9KdvL-Mi4o1VOjSEiKzbVw&s'
    }
  ];
}
