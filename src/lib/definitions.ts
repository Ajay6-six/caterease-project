export type Service = {
  id: string;
  name: string;
  type: 'Catering' | 'Auditorium';
  description: string;
  price: string;
  capacity?: string;
  features?: string[];
  imageId: string;
};

export type Staff = {
  id: string;
  name: string;
  skillLevel: 'Lead Chef' | 'Sous Chef' | 'Server' | 'Bartender';
  availability: boolean;
};

export type Booking = {
  id: string;
  userId: string;
  serviceType: 'Catering' | 'Auditorium';
  serviceId: string;
  date: Date;
  time: string;
  numberOfPeople: number;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
};

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
};
