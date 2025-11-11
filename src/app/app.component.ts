import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { HomeComponent } from './pages/home/home.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonicModule, HomeComponent],
  template: `<ion-app><app-home></app-home></ion-app>`
})
export class AppComponent {}
