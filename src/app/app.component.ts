import { Component } from '@angular/core';
import { ApiService } from './services/api.service'; // ← ШЛЯХ ВАЖЛИВИЙ

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <h2>HTTP Interceptor Test</h2>
    <button (click)="loadData()">Send Requests</button>
  `
})
export class AppComponent {

  constructor(private apiService: ApiService) {}

  loadData(): void {
    this.apiService.getPosts().subscribe();
    this.apiService.getUsers().subscribe();
    this.apiService.getComments().subscribe();
  }
}
