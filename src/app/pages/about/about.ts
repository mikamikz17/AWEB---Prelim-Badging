import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class About {
  intro = 'Learn how the team and committee leadership are shaping the world of conferences...';
  details = 'We believe in transparency, cooperation globally, and the free exchange of talent and ideas...';
  showDetails = false;

  toggleDetails() {
    this.showDetails = !this.showDetails;
  }
}
