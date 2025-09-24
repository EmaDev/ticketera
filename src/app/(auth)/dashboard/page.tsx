'use client';

import Link from 'next/link';
import { PlusCircle, MoreHorizontal, ListFilter, Search, X, Flag, ChevronsUp, ChevronUp, Equal, ChevronDown } from 'lucide-react';
import React, { useState, useMemo } from 'react';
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
  DropdownMenuCheckboxItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { tickets } from '@/lib/data';
import type { Ticket, TicketStatus, TicketPriority } from '@/lib/types';
import { DateRange } from 'react-day-picker';
import { DatePickerWithRange } from '@/components/date-picker-with-range';


export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilters, setStatusFilters] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);

  const getStatusVariant = (status: TicketStatus) => {
    switch (status) {
      case 'Resuelto':
      case 'Cerrado':
        return 'default';
      case 'En progreso':
      case 'En análisis':
      case 'En pruebas':
        return 'secondary';
      case 'Descartado':
        return 'destructive';
      default:
        return 'outline';
    }
  };
  
  const getPriorityProps = (priority: TicketPriority): { variant: "destructive" | "secondary" | "outline", icon: React.ElementType } => {
    switch (priority) {
      case 'Urgente':
        return { variant: 'destructive', icon: ChevronsUp };
      case 'Alta':
        return { variant: 'destructive', icon: ChevronUp };
      case 'Media':
        return { variant: 'secondary', icon: Equal };
      case 'Baja':
        return { variant: 'outline', icon: ChevronDown };
      default:
        return { variant: 'outline', icon: Flag };
    }
  };


  const allStatuses = useMemo(() => Array.from(new Set(tickets.map(t => t.status))), []);

  const handleStatusChange = (status: string) => {
    setStatusFilters(prev => 
      prev.includes(status) 
        ? prev.filter(s => s !== status) 
        : [...prev, status]
    );
  };

  const clearFilters = () => {
    setSearchTerm('');
    setStatusFilters([]);
    setDateRange(undefined);
    // We need a way to clear the date picker from the outside.
    // For now, this just clears the state. A more robust solution might involve passing a reset function.
    // A simple way is to rely on dateRange being undefined. Let's modify DatePickerWithRange to accept a value.
  }
  
  const filteredTickets = useMemo(() => {
    return tickets.filter(ticket => {
      const searchLower = searchTerm.toLowerCase();
      const ticketDate = new Date(ticket.createdAt);

      const matchesSearch = 
        ticket.subject.toLowerCase().includes(searchLower) ||
        ticket.id.toLowerCase().includes(searchLower) ||
        ticket.creator.name.toLowerCase().includes(searchLower) ||
        ticket.assignee.name.toLowerCase().includes(searchLower);
      
      const matchesStatus = statusFilters.length === 0 || statusFilters.includes(ticket.status);

      const matchesDate = 
        !dateRange ||
        (!dateRange.from && !dateRange.to) ||
        (dateRange.from && !dateRange.to && ticketDate >= dateRange.from) ||
        (!dateRange.from && dateRange.to && ticketDate <= dateRange.to) ||
        (dateRange.from && dateRange.to && ticketDate >= dateRange.from && ticketDate <= dateRange.to);
        

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [searchTerm, statusFilters, dateRange]);
  
  const areFiltersActive = searchTerm || statusFilters.length > 0 || dateRange?.from || dateRange?.to;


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
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px] sm:min-w-[300px]">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar por asunto, ID o usuario..."
                className="w-full rounded-lg bg-background pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
             <DatePickerWithRange value={dateRange} onDateChange={setDateRange} />
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-9 gap-1">
                  <ListFilter className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Filtrar por Estado
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Filtrar por estado</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {allStatuses.map(status => (
                  <DropdownMenuCheckboxItem
                    key={status}
                    checked={statusFilters.includes(status)}
                    onCheckedChange={() => handleStatusChange(status)}
                  >
                    {status}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {areFiltersActive && (
                 <Button variant="ghost" size="sm" onClick={clearFilters} className="h-8 px-2 text-destructive hover:text-destructive">
                    <X className="h-4 w-4" />
                    <span className="text-xs">Limpiar</span>
                </Button>
            )}
          </div>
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
              {filteredTickets.map((ticket) => {
                const priorityProps = getPriorityProps(ticket.priority);
                const PriorityIcon = priorityProps.icon;
                return (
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
                      <Badge variant={priorityProps.variant} className="gap-1">
                        <PriorityIcon className="h-3 w-3" />
                        {ticket.priority}
                      </Badge>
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
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
