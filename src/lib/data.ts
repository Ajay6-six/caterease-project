import type { Service, Staff } from './definitions';

export const services: Service[] = [
  {
    id: 'corp-cater',
    name: 'Corporate Catering',
    type: 'Catering',
    description: 'Professional catering for your business meetings, conferences, and corporate events. Impress your clients and colleagues with our delicious and beautifully presented food.',
    price: 'Starting at $45/person',
    imageId: 'catering-corporate'
  },
  {
    id: 'wed-cater',
    name: 'Wedding Catering',
    type: 'Catering',
    description: 'Let us make your special day even more memorable with a bespoke wedding menu. From elegant canapés to a stunning sit-down dinner, we cater to your every need.',
    price: 'Starting at $90/person',
    imageId: 'catering-wedding'
  },
  {
    id: 'private-cater',
    name: 'Private Party Catering',
    type: 'Catering',
    description: 'Whether it\'s a birthday, anniversary, or a simple get-together, our private party catering services bring the flavor and fun to your celebration.',
    price: 'Starting at $60/person',
    imageId: 'catering-private'
  },
  {
    id: 'aud-large',
    name: 'The Grand Hall',
    type: 'Auditorium',
    description: 'A magnificent hall perfect for large weddings, galas, and corporate functions. Features state-of-the-art AV equipment and a customizable layout.',
    price: '$2500/day',
    capacity: 'Up to 300 guests',
    features: ['Stage', 'Projector & Screen', 'Sound System', 'Adjustable Lighting'],
    imageId: 'auditorium-large'
  },
  {
    id: 'aud-small',
    name: 'The Boardroom',
    type: 'Auditorium',
    description: 'An intimate and sophisticated space ideal for executive meetings, workshops, or small private dinners. Fully equipped for presentations.',
    price: '$800/day',
    capacity: 'Up to 50 guests',
    features: ['4K Display', 'Conference Phone', 'Whiteboard', 'High-Speed Wi-Fi'],
    imageId: 'auditorium-small'
  },
];

export const staff: Staff[] = [
    { id: 'staff-1', name: 'Alice Johnson', skillLevel: 'Lead Chef', availability: true },
    { id: 'staff-2', name: 'Bob Williams', skillLevel: 'Sous Chef', availability: true },
    { id: 'staff-3', name: 'Charlie Brown', skillLevel: 'Server', availability: false },
    { id: 'staff-4', name: 'Diana Miller', skillLevel: 'Bartender', availability: true },
    { id: 'staff-5', name: 'Ethan Davis', skillLevel: 'Server', availability: true },
];
