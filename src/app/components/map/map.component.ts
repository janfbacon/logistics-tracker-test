import { Component, OnInit, OnDestroy, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GpsTrackingService, Vehicle } from '../../services/gps-tracking.service';
import * as L from 'leaflet';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map.component.html',
  styleUrl: './map.component.scss'
})
export class MapComponent implements OnInit, OnDestroy {
  private gpsService = inject(GpsTrackingService);
  private map: L.Map | null = null;
  private markers: Map<string, L.Marker> = new Map();

  constructor() {
    // Watch for vehicle updates using effect
    effect(() => {
      const vehicles = this.gpsService.vehicles();
      if (this.map) {
        this.updateMarkers();
      }
    });
  }

  ngOnInit(): void {
    this.initMap();
    this.updateMarkers();
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
    }
  }

  private initMap(): void {
    // Initialize map centered on New York
    this.map = L.map('map').setView([40.7128, -74.0060], 12);

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(this.map);
  }

  private updateMarkers(): void {
    if (!this.map) return;

    const vehicles = this.gpsService.vehicles();

    vehicles.forEach(vehicle => {
      const existingMarker = this.markers.get(vehicle.id);

      if (existingMarker) {
        // Update existing marker position
        existingMarker.setLatLng([vehicle.latitude, vehicle.longitude]);
        existingMarker.setPopupContent(this.getPopupContent(vehicle));
      } else {
        // Create new marker
        const icon = this.getVehicleIcon(vehicle.status);
        const marker = L.marker([vehicle.latitude, vehicle.longitude], { icon })
          .addTo(this.map!)
          .bindPopup(this.getPopupContent(vehicle));

        this.markers.set(vehicle.id, marker);
      }
    });

    // Remove markers for vehicles that no longer exist
    const currentIds = new Set(vehicles.map(v => v.id));
    this.markers.forEach((marker, id) => {
      if (!currentIds.has(id)) {
        this.map?.removeLayer(marker);
        this.markers.delete(id);
      }
    });
  }

  private getVehicleIcon(status: string): L.Icon {
    // Use default Leaflet icon with custom color
    const defaultIcon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });

    // For different statuses, you could use different icons
    // For now, using default icon - can be enhanced with custom colored markers
    return defaultIcon;
  }

  private getPopupContent(vehicle: Vehicle): string {
    return `
      <div style="font-family: Arial, sans-serif;">
        <h3 style="margin: 0 0 8px 0;">${vehicle.name}</h3>
        <p style="margin: 4px 0;"><strong>Driver:</strong> ${vehicle.driver}</p>
        <p style="margin: 4px 0;"><strong>Status:</strong> ${vehicle.status}</p>
        <p style="margin: 4px 0;"><strong>Speed:</strong> ${vehicle.speed} mph</p>
        <p style="margin: 4px 0; font-size: 11px; color: #666;">
          Last Update: ${vehicle.lastUpdate.toLocaleTimeString()}
        </p>
      </div>
    `;
  }
}
