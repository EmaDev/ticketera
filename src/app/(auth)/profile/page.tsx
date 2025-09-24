'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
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
import React, { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { User, TicketStatus, TicketPriority } from '@/lib/types';
import { ChevronsUp, ChevronUp, Equal, ChevronDown, Flag } from 'lucide-react';


type Permissions = {
  'crear-ticket': boolean;
  'editar-ticket': boolean;
  'cambiar-estado': boolean;
  'importar-azure': boolean;
  'crear-azure': boolean;
};

const allPermissions: (keyof Permissions)[] = [
  'crear-ticket',
  'editar-ticket',
  'cambiar-estado',
  'importar-azure',
  'crear-azure',
];


// This function converts the user's permission array to the Permissions object
const buildPermissionsObject = (user: User | null): Permissions => {
  const perms: Permissions = {
    'crear-ticket': false,
    'editar-ticket': false,
    'cambiar-estado': false,
    'importar-azure': false,
    'crear-azure': false,
  };
  if (user && user.permissions) {
    user.permissions.forEach((p) => {
      if (p in perms) {
        perms[p as keyof Permissions] = true;
      }
    });
  }
  return perms;
};

export default function ProfilePage() {
  const { user: currentUser } = useAuthStore();
  const { toast } = useToast();
  const [userPermissions, setUserPermissions] = useState<Permissions>(buildPermissionsObject(currentUser));
  const [hasChanges, setHasChanges] = useState(false);

  const isAdmin = currentUser?.role === 'Admin';

  useEffect(() => {
    setUserPermissions(buildPermissionsObject(currentUser));
  }, [currentUser]);


  if (!currentUser || !userPermissions) {
    return <div>Cargando perfil...</div>;
  }
  
  const assignedTickets = tickets.filter(
    (ticket) => ticket.assignee.id === currentUser.id
  );

  const handlePermissionChange = (permission: keyof Permissions) => {
    if (isAdmin && userPermissions) {
      setUserPermissions({
        ...userPermissions,
        [permission]: !userPermissions[permission],
      });
      setHasChanges(true);
    }
  };

  const handleSaveChanges = () => {
    // Here you would typically make an API call to save the permissions
    // And update the user in the auth store
    console.log('Guardando permisos:', userPermissions);
    toast({
      title: 'Permisos guardados',
      description: 'Los permisos del usuario han sido actualizados.',
    });
    setHasChanges(false);
  };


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
                {currentUser.email}
              </CardDescription>
              <Badge variant="secondary" className="mt-2">{currentUser.role}</Badge>
            </div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Permisos de Usuario</CardTitle>
            <CardDescription>Las acciones que puedes realizar en el sistema.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {allPermissions.map((key) => {
              const permKey = key as keyof Permissions;
              return (
                <div key={permKey} className="flex items-center space-x-2">
                  <Checkbox
                    id={`perm-${permKey}`}
                    checked={userPermissions[permKey]}
                    disabled={!isAdmin}
                    onCheckedChange={() => handlePermissionChange(permKey)}
                  />
                  <Label
                    htmlFor={`perm-${permKey}`}
                    className="text-sm font-normal capitalize"
                  >
                    {permKey.replace(/-/g, ' ')}
                  </Label>
                </div>
              );
            })}
          </CardContent>
          {isAdmin && hasChanges && (
            <CardFooter>
              <Button className="w-full" onClick={handleSaveChanges}>Guardar Cambios</Button>
            </CardFooter>
          )}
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
                  {assignedTickets.length > 0 ? assignedTickets.map((ticket) => {
                    const priorityProps = getPriorityProps(ticket.priority);
                    const PriorityIcon = priorityProps.icon;
                    return (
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
                           <Badge variant={priorityProps.variant} className="gap-1">
                            <PriorityIcon className="h-3 w-3" />
                            {ticket.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>{ticket.subject}</TableCell>
                      </TableRow>
                    )
                  }) : (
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
