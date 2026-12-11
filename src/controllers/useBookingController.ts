import { useMemo } from 'react';
import { StorageService } from '../models/storage/StorageService';
import {
  CATEGORY_IDS, type Booking, type BookingReply, type BookingStatus, type CategoryId, type FieldDefinition,
} from '../models/types';
import { todayISO, uid } from '../models/utils';
import { useStore } from './useStore';

export type FormValues = Record<string, string>;
export type FormErrors = Record<string, string>;

export function validateBooking(fields: FieldDefinition[], values: FormValues): FormErrors {
  const errors: FormErrors = {};
  for (const field of fields) {
    const value = (values[field.id] ?? '').trim();
    if (!value) {
      if (field.required) errors[field.id] = 'Este campo es obligatorio.';
      continue;
    }
    if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errors[field.id] = 'Escribe un correo válido.';
    if (field.type === 'tel' && value.replace(/\D/g, '').length < 7) errors[field.id] = 'Escribe un teléfono válido.';
    if ((field.type === 'number' || field.type === 'budget') && !(Number(value) >= 0)) errors[field.id] = 'Escribe un número válido.';
    if (field.type === 'date' && value < todayISO()) errors[field.id] = 'La fecha no puede estar en el pasado.';
  }
  return errors;
}

const updateBooking = (id: string, fn: (b: Booking) => Booking) =>
  void StorageService.set('bookings', (list) => list.map((b) => (b.id === id ? fn(b) : b)));

const actions = {
  /** Guarda la solicitud; devuelve `false` si el navegador no pudo persistirla. */
  async submit(fields: FieldDefinition[], values: FormValues): Promise<boolean> {
    const bySystem = (system: FieldDefinition['system']) => {
      const field = fields.find((f) => f.system === system);
      return field ? (values[field.id] ?? '').trim() : '';
    };
    const rawCategory = bySystem('category') as CategoryId;

    const booking: Booking = {
      id: uid('bk'),
      createdAt: new Date().toISOString(),
      status: 'new',
      read: false,
      name: bySystem('name'),
      email: bySystem('email'),
      phone: bySystem('phone'),
      category: CATEGORY_IDS.includes(rawCategory) ? rawCategory : 'malls',
      answers: fields
        .filter((f) => !f.system && (values[f.id] ?? '').trim())
        .map((f) => ({ fieldId: f.id, label: f.label, type: f.type, value: values[f.id].trim() })),
      notes: [],
      replies: [],
    };
    return StorageService.set('bookings', (list) => [booking, ...list]);
  },
  setStatus: (id: string, status: BookingStatus) => updateBooking(id, (b) => ({ ...b, status })),
  markRead: (id: string) => updateBooking(id, (b) => ({ ...b, read: true })),
  addNote(id: string, text: string) {
    const note = { id: uid('nt'), text: text.trim(), createdAt: new Date().toISOString() };
    updateBooking(id, (b) => ({ ...b, notes: [...b.notes, note] }));
  },
  addReply(id: string, channel: BookingReply['channel'], message: string) {
    const reply = { id: uid('rp'), channel, message: message.trim(), createdAt: new Date().toISOString() };
    updateBooking(id, (b) => ({ ...b, replies: [...b.replies, reply] }));
  },
  remove: (id: string) => void StorageService.set('bookings', (list) => list.filter((b) => b.id !== id)),
};

export function useBookingController() {
  const bookings = useStore('bookings');
  const unread = useMemo(() => bookings.filter((b) => !b.read).length, [bookings]);
  return { bookings, unread, ...actions };
}
