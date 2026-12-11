import { ArrowLeft, Mail, MessageCircle, Search, StickyNote, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { notify } from '../../controllers/toast';
import { useBookingController } from '../../controllers/useBookingController';
import { useCMSController } from '../../controllers/useCMSController';
import {
  BOOKING_STATUSES, CATEGORY_IDS, STATUS_LABELS,
  type Booking, type BookingAnswer, type BookingReply, type BookingStatus, type CategoryId,
} from '../../models/types';
import { formatCOP, formatDate } from '../../models/utils';
import { Modal } from '../components/Modal';
import { PageHeader } from './ui';

const STATUS_STYLES: Record<BookingStatus, string> = {
  new: 'border-crimson-light/60 text-crimson-light',
  quoting: 'border-champagne/60 text-champagne',
  approved: 'border-emerald-400/60 text-emerald-300',
  archived: 'border-ivory/25 text-ivory/45',
};

const Badge = ({ status }: { status: BookingStatus }) => (
  <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] uppercase tracking-wider ${STATUS_STYLES[status]}`}>
    {STATUS_LABELS[status]}
  </span>
);

const displayAnswer = (a: BookingAnswer) =>
  a.type === 'budget' ? formatCOP(a.value) : a.type === 'date' ? formatDate(a.value) : a.value;

function ReplyModal({ booking, channel, onClose }: { booking: Booking; channel: BookingReply['channel']; onClose: () => void }) {
  const { content } = useCMSController();
  const { addReply } = useBookingController();
  const [message, setMessage] = useState(
    `Hola ${booking.name.split(' ')[0]}, gracias por contactar a ${content.brand.name}. Recibimos tu solicitud para "${content.categories[booking.category]}" y queremos coordinar una visita técnica. ¿Qué día te queda mejor?`,
  );
  const name = channel === 'whatsapp' ? 'WhatsApp' : 'correo';
  const send = () => {
    addReply(booking.id, channel, message);
    notify(`Envío por ${name} simulado y registrado en el historial.`);
    onClose();
  };
  return (
    <Modal title={`Responder por ${name}`} onClose={onClose}>
      <p className="mb-3 text-sm text-ivory/55">Para: {channel === 'whatsapp' ? booking.phone : booking.email}</p>
      <textarea className="input" rows={6} value={message} onChange={(e) => setMessage(e.target.value)} aria-label="Mensaje" />
      <p className="mt-2 text-xs text-ivory/40">Simulación: no se envía ningún mensaje real.</p>
      <button type="button" className="btn-gold mt-4 w-full" disabled={!message.trim()} onClick={send}>Simular envío</button>
    </Modal>
  );
}

function Detail({ booking, onBack }: { booking: Booking; onBack: () => void }) {
  const { content } = useCMSController();
  const { setStatus, addNote, remove } = useBookingController();
  const [note, setNote] = useState('');
  const [channel, setChannel] = useState<BookingReply['channel'] | null>(null);

  return (
    <article className="panel flex flex-col gap-6">
      <button type="button" className="inline-flex items-center gap-2 self-start text-xs text-champagne xl:hidden" onClick={onBack}>
        <ArrowLeft className="h-4 w-4" /> Volver al listado
      </button>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-display text-3xl">{booking.name}</h2>
          <p className="break-words text-sm text-ivory/55">{booking.email}{booking.phone && ` · ${booking.phone}`}</p>
          <p className="mt-1 text-xs text-ivory/40">{formatDate(booking.createdAt, true)} · {content.categories[booking.category]}</p>
        </div>
        <Badge status={booking.status} />
      </header>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Estado">
        {BOOKING_STATUSES.map((status) => (
          <button key={status} type="button" aria-pressed={booking.status === status} onClick={() => setStatus(booking.id, status)} className={`rounded-full border px-4 py-1.5 text-xs ${booking.status === status ? 'border-champagne bg-champagne text-obsidian' : 'border-champagne/25 text-ivory/65 hover:border-champagne'}`}>
            {STATUS_LABELS[status]}
          </button>
        ))}
      </div>

      <dl className="grid gap-4 border-y border-champagne/10 py-5 sm:grid-cols-2">
        {booking.answers.map((a) => (
          <div key={a.fieldId} className={a.type === 'textarea' ? 'sm:col-span-2' : ''}>
            <dt className="label">{a.label}</dt>
            <dd className="whitespace-pre-line text-sm">{displayAnswer(a)}</dd>
          </div>
        ))}
        {booking.answers.length === 0 && <p className="text-sm text-ivory/40">Sin datos adicionales.</p>}
      </dl>

      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn-gold btn-sm" onClick={() => setChannel('whatsapp')}><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</button>
        <button type="button" className="btn-ghost btn-sm" onClick={() => setChannel('email')}><Mail className="h-3.5 w-3.5" /> Email</button>
        <button type="button" className="btn-danger ml-auto" onClick={() => window.confirm('¿Eliminar definitivamente esta solicitud?') && remove(booking.id)}>
          <Trash2 className="h-3.5 w-3.5" /> Eliminar
        </button>
      </div>

      {booking.replies.length > 0 && (
        <section>
          <h3 className="label">Respuestas (simuladas)</h3>
          <ul className="space-y-2">
            {booking.replies.map((r) => (
              <li key={r.id} className="rounded-lg border border-champagne/15 p-3 text-sm">
                <p className="text-[10px] uppercase tracking-wider text-champagne">{r.channel === 'whatsapp' ? 'WhatsApp' : 'Email'} · {formatDate(r.createdAt, true)}</p>
                <p className="mt-1 whitespace-pre-line text-ivory/75">{r.message}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h3 className="label flex items-center gap-2"><StickyNote className="h-3.5 w-3.5" /> Notas internas</h3>
        <ul className="mb-3 space-y-2">
          {booking.notes.map((n) => (
            <li key={n.id} className="rounded-lg bg-champagne/10 p-3 text-sm">
              <p className="whitespace-pre-line">{n.text}</p>
              <p className="mt-1 text-[10px] text-ivory/40">{formatDate(n.createdAt, true)}</p>
            </li>
          ))}
        </ul>
        <form onSubmit={(e) => { e.preventDefault(); if (note.trim()) { addNote(booking.id, note); setNote(''); } }} className="flex gap-2">
          <input className="input" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Agregar nota privada…" aria-label="Nueva nota" />
          <button type="submit" className="btn-ghost btn-sm" disabled={!note.trim()}>Guardar</button>
        </form>
      </section>

      {channel && <ReplyModal booking={booking} channel={channel} onClose={() => setChannel(null)} />}
    </article>
  );
}

export default function InboxPage() {
  const { content } = useCMSController();
  const { bookings, unread, markRead } = useBookingController();
  const [status, setStatusFilter] = useState<BookingStatus | 'all'>('all');
  const [category, setCategory] = useState<CategoryId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bookings
      .filter((b) => (status === 'all' || b.status === status) && (category === 'all' || b.category === category))
      .filter((b) => !q || [b.name, b.email, b.phone, ...b.answers.map((a) => a.value)].join(' ').toLowerCase().includes(q))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [bookings, status, category, query]);

  const selected = bookings.find((b) => b.id === selectedId) ?? null;
  const open = (id: string) => {
    setSelectedId(id);
    markRead(id);
  };

  return (
    <>
      <PageHeader title="Buzón de reservas" description={`${bookings.length} solicitudes · ${unread} sin leer`} />
      <div className="mb-5 flex flex-wrap gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-ivory/35" />
          <input className="input !pl-10" placeholder="Buscar…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Buscar solicitudes" />
        </div>
        <select className="input !w-auto" value={status} onChange={(e) => setStatusFilter(e.target.value as BookingStatus | 'all')} aria-label="Filtrar por estado">
          <option value="all">Todos los estados</option>
          {BOOKING_STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
        </select>
        <select className="input !w-auto" value={category} onChange={(e) => setCategory(e.target.value as CategoryId | 'all')} aria-label="Filtrar por categoría">
          <option value="all">Todas las categorías</option>
          {CATEGORY_IDS.map((c) => <option key={c} value={c}>{content.categories[c]}</option>)}
        </select>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(320px,2fr)_3fr]">
        <ul className={`space-y-2 ${selected ? 'hidden xl:block' : ''}`}>
          {visible.map((b) => (
            <li key={b.id}>
              <button type="button" onClick={() => open(b.id)} className={`w-full rounded-xl border p-4 text-left transition ${b.id === selectedId ? 'border-champagne bg-champagne/10' : 'border-champagne/15 bg-obsidian/40 hover:border-champagne/50'}`}>
                <span className="flex items-center justify-between gap-2">
                  <span className={`flex min-w-0 items-center gap-2 ${b.read ? 'text-ivory/80' : 'font-semibold'}`}>
                    {!b.read && <span className="h-2 w-2 shrink-0 rounded-full bg-champagne" aria-label="Sin leer" />}
                    <span className="truncate">{b.name}</span>
                  </span>
                  <Badge status={b.status} />
                </span>
                <span className="mt-1 block truncate text-xs text-ivory/50">{content.categories[b.category]}</span>
                <span className="mt-1 block text-[11px] text-ivory/35">{formatDate(b.createdAt, true)}</span>
              </button>
            </li>
          ))}
          {visible.length === 0 && <li className="panel text-center text-sm text-ivory/45">No hay solicitudes con estos filtros.</li>}
        </ul>
        {selected
          ? <Detail key={selected.id} booking={selected} onBack={() => setSelectedId(null)} />
          : <div className="panel hidden text-center text-sm text-ivory/40 xl:block">Selecciona una solicitud para ver el detalle.</div>}
      </div>
    </>
  );
}
