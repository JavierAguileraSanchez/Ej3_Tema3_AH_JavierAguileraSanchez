import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { GpsService } from '../../services/gps.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  position = this.gpsService.position;
  hasPermission = this.gpsService.hasPermission;

  constructor(private gpsService: GpsService) {
    this.gpsService.startTracking();
  }
}
