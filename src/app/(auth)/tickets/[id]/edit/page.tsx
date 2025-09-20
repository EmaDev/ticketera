import { TicketForm } from '@/components/ticket-form';
import { tickets } from '@/lib/data';
import type { Ticket } from '@/lib/types';
import { notFound } from 'next/navigation';

const getTicket = (id: string): Ticket | undefined => {
  return tickets.find((ticket) => ticket.id === id);
};

export default function EditTicketPage({ params }: { params: { id: string } }) {
  const ticket = getTicket(params.id);

  if (!ticket) {
    notFound();
  }

  return (
    <div>
      <div className="flex items-center mb-4">
        <h1 className="text-lg font-semibold md:text-2xl">Editar Ticket: {ticket.id}</h1>
      </div>
      <TicketForm ticket={ticket} />
    </div>
  );
}
