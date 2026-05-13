import { Injectable, signal, effect } from '@angular/core';

export interface Vehicle {
  id: string;
  name: string;
  driver: string;
  latitude: number;
  longitude: number;
  speed: number;
  status: 'active' | 'idle' | 'offline';
  lastUpdate: Date;
}

@Injectable({
  providedIn: 'root'
})
export class GpsTrackingService {
  private readonly INITIAL_VEHICLES: Vehicle[] = [
    {
      id: '1',
      name: 'Truck-001',
      driver: 'John Doe',
      latitude: 40.7128,
      longitude: -74.0060,
      speed: 45,
      status: 'active',
      lastUpdate: new Date()
    },
    {
      id: '2',
      name: 'Truck-002',
      driver: 'Jane Smith',
      latitude: 40.7580,
      longitude: -73.9855,
      speed: 35,
      status: 'active',
      lastUpdate: new Date()
    },
    {
      id: '3',
      name: 'Van-003',
      driver: 'Bob Johnson',
      latitude: 40.7505,
      longitude: -73.9934,
      speed: 0,
      status: 'idle',
      lastUpdate: new Date()
    },
    {
      id: '4',
      name: 'Truck-004',
      driver: 'Alice Williams',
      latitude: 40.7282,
      longitude: -74.0776,
      speed: 60,
      status: 'active',
      lastUpdate: new Date()
    }
  ];

  private _vehicles = signal<Vehicle[]>(this.INITIAL_VEHICLES);
  public readonly vehicles = this._vehicles.asReadonly();

  constructor() {
    // Simulate real-time GPS updates every 3 seconds
    setInterval(() => {
      this.updateVehiclePositions();
    }, 3000);
  }

  private updateVehiclePositions(): void {
    const currentVehicles = this._vehicles();
    const updated = currentVehicles.map(vehicle => {
      if (vehicle.status === 'offline') {
        return vehicle;
      }

      // Simulate movement with small random changes
      const latChange = (Math.random() - 0.5) * 0.01;
      const lngChange = (Math.random() - 0.5) * 0.01;
      
      const newLat = Math.max(40.5, Math.min(41.0, vehicle.latitude + latChange));
      const newLng = Math.max(-74.2, Math.min(-73.8, vehicle.longitude + lngChange));
      
      const newSpeed = vehicle.status === 'idle' 
        ? 0 
        : Math.max(0, Math.min(80, vehicle.speed + (Math.random() - 0.5) * 10));

      return {
        ...vehicle,
        latitude: newLat,
        longitude: newLng,
        speed: Math.round(newSpeed),
        lastUpdate: new Date()
      };
    });

    this._vehicles.set(updated);
  }

  getVehicleById(id: string): Vehicle | undefined {
    return this._vehicles().find(v => v.id === id);
  }
}
