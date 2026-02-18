import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class AboutComponent {
  constructor(private router: Router) {}

  goToGroup() {
    const groupId = "6131-020402D"; // номер твоей группы
    this.router.navigate(['/groups', groupId]);
  }
}
