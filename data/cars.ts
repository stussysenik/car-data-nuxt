export interface Car {
  id: string
  make: string
  model: string
  year: number
  price: number
  mileage: number
  fuel: 'petrol' | 'diesel' | 'electric' | 'hybrid'
  transmission: 'manual' | 'automatic'
  color: string
  location: string
  listed: string // ISO date
}

export const cars: Car[] = [
  { id: '1', make: 'Toyota', model: 'Corolla', year: 2021, price: 18500, mileage: 32000, fuel: 'hybrid', transmission: 'automatic', color: 'Silver', location: 'London', listed: '2024-11-15' },
  { id: '2', make: 'Honda', model: 'Civic', year: 2020, price: 16200, mileage: 41000, fuel: 'petrol', transmission: 'manual', color: 'Blue', location: 'Manchester', listed: '2024-12-01' },
  { id: '3', make: 'Tesla', model: 'Model 3', year: 2023, price: 32000, mileage: 8000, fuel: 'electric', transmission: 'automatic', color: 'White', location: 'Bristol', listed: '2024-12-10' },
  { id: '4', make: 'BMW', model: '3 Series', year: 2019, price: 22000, mileage: 55000, fuel: 'diesel', transmission: 'automatic', color: 'Black', location: 'Edinburgh', listed: '2024-11-28' },
  { id: '5', make: 'Volkswagen', model: 'Golf', year: 2022, price: 19800, mileage: 22000, fuel: 'petrol', transmission: 'manual', color: 'Red', location: 'Leeds', listed: '2024-12-05' },
  { id: '6', make: 'Audi', model: 'A4', year: 2021, price: 24500, mileage: 38000, fuel: 'diesel', transmission: 'automatic', color: 'Grey', location: 'Birmingham', listed: '2024-11-20' },
  { id: '7', make: 'Ford', model: 'Focus', year: 2020, price: 13500, mileage: 48000, fuel: 'petrol', transmission: 'manual', color: 'Blue', location: 'Liverpool', listed: '2024-12-08' },
  { id: '8', make: 'Mercedes', model: 'C-Class', year: 2022, price: 28900, mileage: 19000, fuel: 'hybrid', transmission: 'automatic', color: 'Silver', location: 'London', listed: '2024-12-12' },
  { id: '9', make: 'Hyundai', model: 'Ioniq', year: 2023, price: 26500, mileage: 12000, fuel: 'electric', transmission: 'automatic', color: 'White', location: 'Glasgow', listed: '2024-12-14' },
  { id: '10', make: 'Mazda', model: 'CX-5', year: 2021, price: 21000, mileage: 35000, fuel: 'petrol', transmission: 'automatic', color: 'Red', location: 'Cardiff', listed: '2024-11-25' },
  { id: '11', make: 'Kia', model: 'Niro', year: 2022, price: 23200, mileage: 25000, fuel: 'hybrid', transmission: 'automatic', color: 'Green', location: 'Belfast', listed: '2024-12-03' },
  { id: '12', make: 'Skoda', model: 'Octavia', year: 2020, price: 15800, mileage: 44000, fuel: 'diesel', transmission: 'manual', color: 'Grey', location: 'Newcastle', listed: '2024-12-07' },
]
