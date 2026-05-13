import { Injectable, signal } from '@angular/core';

export interface Shipment {
  id: string;
  trackingNumber: string;
  origin: string;
  destination: string;
  vehicleId: string;
  vehicleName: string;
  status: 'pending' | 'in-transit' | 'delivered' | 'delayed';
  weight: number;
  estimatedDelivery: Date;
  actualDelivery?: Date;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class ShipmentService {
  private readonly MOCK_SHIPMENTS: Shipment[] = [
    {
      id: '1',
      trackingNumber: 'TRK-2024-001',
      origin: 'New York, NY',
      destination: 'Boston, MA',
      vehicleId: '1',
      vehicleName: 'Truck-001',
      status: 'in-transit',
      weight: 1500,
      estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
    },
    {
      id: '2',
      trackingNumber: 'TRK-2024-002',
      origin: 'New York, NY',
      destination: 'Philadelphia, PA',
      vehicleId: '2',
      vehicleName: 'Truck-002',
      status: 'in-transit',
      weight: 2300,
      estimatedDelivery: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    },
    {
      id: '3',
      trackingNumber: 'TRK-2024-003',
      origin: 'New York, NY',
      destination: 'Washington, DC',
      vehicleId: '3',
      vehicleName: 'Van-003',
      status: 'pending',
      weight: 800,
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
    },
    {
      id: '4',
      trackingNumber: 'TRK-2024-004',
      origin: 'New York, NY',
      destination: 'Baltimore, MD',
      vehicleId: '4',
      vehicleName: 'Truck-004',
      status: 'in-transit',
      weight: 3200,
      estimatedDelivery: new Date(Date.now() + 1.5 * 24 * 60 * 60 * 1000),
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)
    },
    {
      id: '5',
      trackingNumber: 'TRK-2024-005',
      origin: 'New York, NY',
      destination: 'Newark, NJ',
      vehicleId: '1',
      vehicleName: 'Truck-001',
      status: 'delivered',
      weight: 1200,
      estimatedDelivery: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      actualDelivery: new Date(Date.now() - 0.5 * 24 * 60 * 60 * 1000),
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    },
    {
      id: '6',
      trackingNumber: 'TRK-2024-006',
      origin: 'New York, NY',
      destination: 'Hartford, CT',
      vehicleId: '2',
      vehicleName: 'Truck-002',
      status: 'delayed',
      weight: 1800,
      estimatedDelivery: new Date(Date.now() - 0.5 * 24 * 60 * 60 * 1000),
      createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000)
    }
  ];

  private _shipments = signal<Shipment[]>(this.MOCK_SHIPMENTS);
  public readonly shipments = this._shipments.asReadonly();

  getShipments() {
    return this._shipments();
  }
}
