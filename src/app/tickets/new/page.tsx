import { TicketForm } from '@/components/ticket-form';

export default function NewTicketPage() {
  return (
    <div>
       <div className="flex items-center mb-4">
        <h1 className="text-lg font-semibold md:text-2xl">Crear Nuevo Ticket</h1>
      </div>
      <TicketForm />
    </div>
  );
}
