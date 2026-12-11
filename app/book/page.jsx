import { Suspense } from 'react';
import BookingClient from '../../components/booking';

export const metadata = {
  title: 'Book a visit — Nile Smile (demo)',
  description: 'A four-step demo booking flow: service, date and time, details, confirmation.',
};

export default function BookPage() {
  return (
    <main id="main">
      <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
        <BookingClient />
      </Suspense>
    </main>
  );
}
