import { Component, OnInit, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule, MatCardHeader, MatCardTitle, MatCardContent } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { GpsTrackingService } from '../../services/gps-tracking.service';
import { ShipmentService } from '../../services/shipment.service';
import { AuthService } from '../../services/auth.service';
import { MapComponent } from '../map/map.component';
import { ShipmentLogsComponent } from '../shipment-logs/shipment-logs.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatButtonModule,
    MatIconModule,
    MatGridListModule,
    MapComponent,
    ShipmentLogsComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private gpsService = inject(GpsTrackingService);
  private shipmentService = inject(ShipmentService);
  authService = inject(AuthService);
  router = inject(Router);

  vehicles = this.gpsService.vehicles;
  shipments = this.shipmentService.shipments;
  currentUser = this.authService.currentUser;

  // Computed statistics
  totalVehicles = computed(() => this.vehicles().length);
  activeVehicles = computed(() => 
    this.vehicles().filter(v => v.status === 'active').length
  );
  totalShipments = computed(() => this.shipments().length);
  inTransitShipments = computed(() => 
    this.shipments().filter(s => s.status === 'in-transit').length
  );

  ngOnInit(): void {
    // Component initialization
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
