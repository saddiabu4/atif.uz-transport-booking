
export interface City {
  id: string;
  name: string;
  region: string;
}

export interface Route {
  id: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  vehicleType: 'Bus' | 'Microbus';
  availableSeats: number;
  totalSeats: number;
  operator: string;
}

export interface BookingState {
  fromCity: string;
  toCity: string;
  date: string;
  selectedRouteId: string | null;
  selectedSeats: number[];
  passengerInfo: {
    fullName: string;
    phone: string;
    email: string;
  };
}
