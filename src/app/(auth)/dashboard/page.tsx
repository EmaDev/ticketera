'use client';

import Link from 'next/link';
import { PlusCircle, MoreHorizontal, ListFilter, Search, X, ExternalLink } from 'lucide-react';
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
import { useAuthStore } from '@/lib/store/auth';
import Image from 'next/image';


export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilters, setStatusFilters] = useState<string[]>([]);
  const [priorityFilters, setPriorityFilters] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const { user: currentUser } = useAuthStore();

  const canAccessAzure = currentUser?.permissions.includes('crear-azure');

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
  
  const getPriorityVariant = (priority: TicketPriority): "destructive" | "secondary" | "outline" | "default" => {
    switch (priority) {
      case 'Urgente':
        return 'destructive';
      case 'Alta':
        return 'destructive';
      case 'Media':
        return 'secondary';
      case 'Baja':
        return 'outline';
      default:
        return 'default';
    }
  };


  const allStatuses = useMemo(() => Array.from(new Set(tickets.map(t => t.status))), []);
  const allPriorities = useMemo(() => Array.from(new Set(tickets.map(t => t.priority))), []);

  const handleStatusChange = (status: string) => {
    setStatusFilters(prev => 
      prev.includes(status) 
        ? prev.filter(s => s !== status) 
        : [...prev, status]
    );
  };
  
  const handlePriorityChange = (priority: string) => {
    setPriorityFilters(prev => 
      prev.includes(priority) 
        ? prev.filter(p => p !== priority) 
        : [...prev, priority]
    );
  };

  const clearFilters = () => {
    setSearchTerm('');
    setStatusFilters([]);
    setPriorityFilters([]);
    setDateRange(undefined);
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
      const matchesPriority = priorityFilters.length === 0 || priorityFilters.includes(ticket.priority);

      const matchesDate = 
        !dateRange ||
        (!dateRange.from && !dateRange.to) ||
        (dateRange.from && !dateRange.to && ticketDate >= dateRange.from) ||
        (!dateRange.from && dateRange.to && ticketDate <= dateRange.to) ||
        (dateRange.from && dateRange.to && ticketDate >= dateRange.from && ticketDate <= dateRange.to);
        

      return matchesSearch && matchesStatus && matchesPriority && matchesDate;
    });
  }, [searchTerm, statusFilters, priorityFilters, dateRange]);
  
  const areFiltersActive = searchTerm || statusFilters.length > 0 || priorityFilters.length > 0 || dateRange?.from || dateRange?.to;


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

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-9 gap-1">
                  <ListFilter className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Filtrar por Prioridad
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Filtrar por prioridad</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {allPriorities.map(priority => (
                  <DropdownMenuCheckboxItem
                    key={priority}
                    checked={priorityFilters.includes(priority)}
                    onCheckedChange={() => handlePriorityChange(priority)}
                  >
                    {priority}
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
                {canAccessAzure && <TableHead className="hidden lg:table-cell">Azure WI</TableHead>}
                <TableHead>
                  <span className="sr-only">Acciones</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTickets.map((ticket) => {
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
                      <Badge variant={getPriorityVariant(ticket.priority)}>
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
                    {canAccessAzure && (
                      <TableCell className="hidden lg:table-cell">
                        {ticket.hasAzureWI ? (
                          <a href="#" className="flex items-center gap-1 text-primary hover:underline">
                            <Image src="https://placehold.co/16x16.png" alt="Azure DevOps logo" width={16} height={16} data-ai-hint="azure logo"/>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <span>-</span>
                        )}
                      </TableCell>
                    )}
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
