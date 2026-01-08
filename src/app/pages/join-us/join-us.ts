import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-join-us',
  standalone: true,
  imports: [CommonModule, FormsModule],   // ✅ ngModel support
  templateUrl: './join-us.html',
  styleUrls: ['./join-us.css']
})
export class JoinUs {
  user = {
    firstname: '',
    lastname: '',
    fullname: '',
    email: '',
    institution: ''
  };
}
