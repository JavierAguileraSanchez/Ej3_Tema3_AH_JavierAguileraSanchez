import { Injectable, signal } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';

@Injectable({
  providedIn: 'root'
})
export class GpsService {
  public position = signal<{ lat: number, lng: number } | null>(null);
  public hasPermission = signal<boolean>(false);

  constructor() {}

  async startTracking() {
    try {
      const permission = await Geolocation.requestPermissions();
      console.log('Permiso:', permission);

      if (permission.location === 'denied') {
        alert('Activa el permiso de ubicación en los ajustes del sistema.');
        return;
      }

      this.hasPermission.set(true);

      // Obtener posición inicial
      const pos = await Geolocation.getCurrentPosition();
      this.position.set({ lat: pos.coords.latitude, lng: pos.coords.longitude });

      // Escuchar cambios
      Geolocation.watchPosition(
        { enableHighAccuracy: true, timeout: 10000 },
        (pos, err) => {
          if (err) {
            console.error('Error GPS:', err);
            return;
          }
          if (pos) {
            this.position.set({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          }
        }
      );
    } catch (error) {
      console.error('Error al acceder al GPS:', error);
    }
  }
}
