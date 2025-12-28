
import { City, Route } from './types';

export const CITIES: City[] = [
  { id: '1', name: 'Tashkent', region: 'Tashkent' },
  { id: '2', name: 'Samarkand', region: 'Samarkand' },
  { id: '3', name: 'Bukhara', region: 'Bukhara' },
  { id: '4', name: 'Khiva', region: 'Khorezm' },
  { id: '5', name: 'Namangan', region: 'Namangan' },
  { id: '6', name: 'Andijan', region: 'Andijan' },
  { id: '7', name: 'Fergana', region: 'Fergana' },
];

export const MOCK_ROUTES: Route[] = [
  {
    id: 'r1',
    from: 'Tashkent',
    to: 'Samarkand',
    departureTime: '08:30',
    arrivalTime: '12:00',
    price: 85000,
    vehicleType: 'Bus',
    availableSeats: 45,
    totalSeats: 50,
    operator: 'SilkRoad Express',
  },
  {
    id: 'r2',
    from: 'Tashkent',
    to: 'Bukhara',
    departureTime: '21:00',
    arrivalTime: '05:30',
    price: 150000,
    vehicleType: 'Bus',
    availableSeats: 12,
    totalSeats: 45,
    operator: 'UzTrans Global',
  },
  {
    id: 'r3',
    from: 'Samarkand',
    to: 'Bukhara',
    departureTime: '14:00',
    arrivalTime: '17:30',
    price: 60000,
    vehicleType: 'Microbus',
    availableSeats: 8,
    totalSeats: 18,
    operator: 'Registan Transit',
  },
  {
    id: 'r4',
    from: 'Tashkent',
    to: 'Fergana',
    departureTime: '10:00',
    arrivalTime: '14:30',
    price: 95000,
    vehicleType: 'Microbus',
    availableSeats: 4,
    totalSeats: 18,
    operator: 'Valley Wings',
  },
];
