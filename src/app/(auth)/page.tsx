import Link from 'next/link';
import { PlusCircle, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { tickets } from '@/lib/data';

export default function Dashboard() {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Done':
      case 'Hecho':
        return 'default';
      case 'In Progress':
      case 'En Progreso':
        return 'secondary';
      case 'Blocked':
      case 'Bloqueado':
        return 'destructive';
      default:
        return 'outline';
    }
  };
  return (
    <div className="flex flex-col">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Tickets</h1>
        <div className="ml-auto flex items-center gap-2">
          <Button asChild size="sm" className="h-8 gap-1">
            <Link href="/tickets/new">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Nuevo Ticket
              </span>
            </Link>
          </Button>
        </div>
      </div>
      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Resumen de Tickets</CardTitle>
          <CardDescription>
            Una lista de todos los tickets en tu espacio de trabajo.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="hidden md:table-cell">Prioridad</TableHead>
                <TableHead>Asunto</TableHead>
                <TableHead className="hidden md:table-cell">Creador</TableHead>
                <TableHead className="hidden md:table-cell">Asignado</TableHead>
                <TableHead>
                  <span className="sr-only">Acciones</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tickets.map((ticket) => (
                <TableRow key={ticket.id}>
                  <TableCell className="font-medium">
                    <Link href={`/tickets/${ticket.id}`} className="hover:underline text-primary">
                      {ticket.id}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(ticket.status)}>
                      {ticket.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                     <Badge variant="outline">{ticket.priority}</Badge>
                  </TableCell>
                  <TableCell>{ticket.subject}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    {ticket.creator.name}
                  </TableCell>
                   <TableCell className="hidden md:table-cell">
                    {ticket.assignee.name}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Alternar menú</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                        <DropdownMenuItem asChild><Link href={`/tickets/${ticket.id}/edit`}>Editar</Link></DropdownMenuItem>
                        <DropdownMenuItem asChild><Link href={`/tickets/${ticket.id}`}>Ver Detalles</Link></DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
