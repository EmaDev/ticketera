'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@/lib/store/auth';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { tickets } from '@/lib/data';
import * as React from 'react';

export default function ProfilePage() {
  const { user: currentUser } = useAuthStore();

  if (!currentUser) {
    // Ideally, a middleware/auth guard would handle this.
    // Showing a loading or redirecting might be an option.
    return <div>Cargando perfil...</div>;
  }
  
  const assignedTickets = tickets.filter(
    (ticket) => ticket.assignee.id === currentUser.id
  );

  // Mocked permissions for the logged-in user
  const permissions = {
    'dios': {
      'crear-ticket': true,
      'editar-ticket': true,
      'cambiar-estado': true,
      'importar-azure': true,
      'crear-azure': true,
    },
    'normal': {
      'crear-ticket': true,
      'editar-ticket': false,
      'cambiar-estado': false,
      'importar-azure': false,
      'crear-azure': false,
    }
  }
  
  const userType = currentUser.name === 'Dios' ? 'dios' : 'normal';
  const userPermissions = permissions[userType];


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
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1 flex flex-col gap-8">
        <Card>
          <CardHeader className="flex flex-col items-center gap-4 text-center">
            <Avatar className="h-24 w-24">
              <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} data-ai-hint="female avatar" />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-2xl">{currentUser.name}</CardTitle>
              <CardDescription>
                Ingeniero de Software en Azure Ticket Flow
              </CardDescription>
            </div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Permisos de Usuario</CardTitle>
            <CardDescription>Las acciones que puedes realizar en el sistema.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox id="perm-crear" checked={userPermissions['crear-ticket']} disabled />
              <Label htmlFor="perm-crear" className="text-sm font-normal">Crear ticket</Label>
            </div>
             <div className="flex items-center space-x-2">
              <Checkbox id="perm-editar" checked={userPermissions['editar-ticket']} disabled />
              <Label htmlFor="perm-editar" className="text-sm font-normal">Editar ticket</Label>
            </div>
             <div className="flex items-center space-x-2">
              <Checkbox id="perm-estado" checked={userPermissions['cambiar-estado']} disabled />
              <Label htmlFor="perm-estado" className="text-sm font-normal">Cambiar estado del ticket</Label>
            </div>
             <div className="flex items-center space-x-2">
              <Checkbox id="perm-importar" checked={userPermissions['importar-azure']} disabled />
              <Label htmlFor="perm-importar" className="text-sm font-normal">Importar información de Azure</Label>
            </div>
             <div className="flex items-center space-x-2">
              <Checkbox id="perm-crear-azure" checked={userPermissions['crear-azure']} disabled />
              <Label htmlFor="perm-crear-azure" className="text-sm font-normal">Crear item en Azure</Label>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Mis Tickets Asignados</CardTitle>
              <CardDescription>
                Una lista de los tickets asignados a ti.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Prioridad</TableHead>
                    <TableHead>Asunto</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {assignedTickets.length > 0 ? assignedTickets.map((ticket) => (
                    <TableRow key={ticket.id}>
                      <TableCell className="font-medium">
                        <Link
                          href={`/tickets/${ticket.id}`}
                          className="hover:underline text-primary"
                        >
                          {ticket.id}
                        </Link>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(ticket.status)}>
                          {ticket.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{ticket.priority}</Badge>
                      </TableCell>
                      <TableCell>{ticket.subject}</TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center text-muted-foreground">No tienes tickets asignados.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
      </div>
    </div>
  );
}
