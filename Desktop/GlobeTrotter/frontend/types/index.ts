export interface Destination {
  _id: string;
  name: string;
  description: string;
  location: string;
  imageUrl: string;
  price: number;
}

export interface Booking {
  _id: string;
  userId: string;
  destinationId: string;
  date: string;
}

export interface User {
  _id: string;
  username: string;
  email: string;
}
