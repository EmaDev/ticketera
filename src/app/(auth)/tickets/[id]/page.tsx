'use client';

import { tickets, users } from '@/lib/data';
import type { Ticket, User, TicketStatus, TicketPriority } from '@/lib/types';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { 
  Paperclip, 
  MessageSquare,
  User as UserIcon, 
  Calendar,
  Tag,
  Flag,
  ChevronsRight,
  Pencil,
  AtSign,
  File as FileIcon,
  X,
  ExternalLink,
} from 'lucide-react';
import Image from 'next/image';
import React, { useRef, useState, useEffect } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { useAuthStore } from '@/lib/store/auth';
import { AzureCreationDialog } from '@/components/azure-creation-dialog';


const getTicket = (id: string): Ticket | undefined => {
  // In a real app, this would be a deep copy to prevent mutation.
  return tickets.find((ticket) => ticket.id === id);
};

export default function TicketDetailsPage({ params }: { params: { id:string } }) {
  const [ticket, setTicket] = useState<Ticket | undefined>(undefined);
  
  useEffect(() => {
    // We use a state to hold the ticket data so we can update it client-side
    const initialTicket = getTicket(params.id);
    if (initialTicket) {
      setTicket(JSON.parse(JSON.stringify(initialTicket)));
    }
  }, [params.id]);
  
  const { user: currentUser } = useAuthStore();
  const [newComment, setNewComment] = useState('');
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mentionPopoverOpen, setMentionPopoverOpen] = useState(false);

  if (!ticket) {
    return <div>Cargando ticket...</div>;
  }

  const canAccessAzure = currentUser?.permissions.includes('crear-azure');

  const getStatusVariant = (status: TicketStatus) => {
    switch (status) {
      case 'Resuelto':
      case 'Cerrado':
        return 'default';
      case 'En progreso':
      case 'En análisis':
      case 'En pruebas':
      case 'Falta información':
      case 'Cargado en backlog':
      case 'Escalado':
      case 'Pendiente publicación':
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
  
  const onAzureCreation = (azureData: { project: string; workItemType: 'Task' | 'PBI' | 'Defect' | 'Epic' | 'Spike'; tags: string[] }) => {
    if (ticket) {
      setTicket({
        ...ticket,
        hasAzureWI: true,
        azureProject: azureData.project,
        azureWorkItemType: azureData.workItemType,
        azureTags: azureData.tags,
      });
    }
  };

  const handleFileAttach = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setAttachedFile(event.target.files[0]);
    }
  };

  const handleMentionSelect = (user: User) => {
    setNewComment((prev) => `${prev}@${user.name} `);
    setMentionPopoverOpen(false);
  };

  return (
    <div className="flex flex-col">
       <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold md:text-2xl truncate">{ticket.subject}</h1>
        <div className="ml-auto flex items-center gap-2">
          {canAccessAzure && ticket && !ticket.hasAzureWI && <AzureCreationDialog ticket={ticket} onAzureCreate={onAzureCreation} />}
          <Button asChild size="sm" className="h-8 gap-1">
            <Link href={`/tickets/${ticket.id}/edit`}>
              <Pencil className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Editar Ticket
              </span>
            </Link>
          </Button>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mt-1">Ticket ID: {ticket.id}</p>
      
      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Descripción</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">{ticket.description}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              <CardTitle>Discusión</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {ticket.comments.map((comment) => (
                <div key={comment.id} className="flex gap-4">
                   <Avatar>
                    <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} data-ai-hint="male avatar" />
                    <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">{comment.author.name}</p>
                      <p className="text-xs text-muted-foreground">{new Date(comment.createdAt).toLocaleString()}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{comment.content}</p>
                  </div>
                </div>
              ))}
               <Separator />
               <div className="flex gap-4">
                  <Avatar>
                    <AvatarImage src={users[0].avatarUrl} alt={users[0].name} data-ai-hint="female avatar" />
                    <AvatarFallback>{users[0].name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-2">
                    <Textarea 
                      placeholder="Añadir un comentario..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                    />
                    {attachedFile && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground border rounded-md p-2">
                        <FileIcon className="w-4 h-4" />
                        <span>{attachedFile.name}</span>
                        <Button variant="ghost" size="icon" className="h-6 w-6 ml-auto" onClick={() => setAttachedFile(null)}>
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                           <Popover open={mentionPopoverOpen} onOpenChange={setMentionPopoverOpen}>
                            <PopoverTrigger asChild>
                               <Button variant="outline" size="icon" className="h-8 w-8">
                                  <AtSign className="h-4 w-4" />
                                  <span className="sr-only">Mencionar usuario</span>
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-[200px] p-0">
                               <Command>
                                <CommandInput placeholder="Mencionar usuario..." />
                                <CommandList>
                                  <CommandEmpty>No se encontraron usuarios.</CommandEmpty>
                                  <CommandGroup>
                                    {users.map((user) => (
                                      <CommandItem
                                        key={user.id}
                                        onSelect={() => handleMentionSelect(user)}
                                      >
                                        <Avatar className="mr-2 h-6 w-6">
                                          <AvatarImage src={user.avatarUrl} />
                                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        {user.name}
                                      </CommandItem>
                                    ))}
                                  </CommandGroup>
                                </CommandList>
                              </Command>
                            </PopoverContent>
                          </Popover>

                             <Button variant="outline" size="icon" className="h-8 w-8" onClick={handleFileAttach}>
                                <Paperclip className="h-4 w-4" />
                                <span className="sr-only">Adjuntar archivo</span>
                            </Button>
                            <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
                        </div>
                        <Button size="sm">Publicar Comentario</Button>
                    </div>
                  </div>
               </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Propiedades</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 text-sm">
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><Tag className="w-4 h-4"/> Estado</span>
                    <Badge variant={getStatusVariant(ticket.status)}>{ticket.status}</Badge>
                </div>
                 <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><Flag className="w-4 h-4"/> Prioridad</span>
                     <Badge variant={getPriorityVariant(ticket.priority)}>
                        {ticket.priority}
                      </Badge>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><UserIcon className="w-4 h-4"/> Creador</span>
                    <span>{ticket.creator.name}</span>
                </div>
                 <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><UserIcon className="w-4 h-4"/> Asignado</span>
                    <span>{ticket.assignee.name}</span>
                </div>
                 <Separator />
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><Calendar className="w-4 h-4"/> Creado</span>
                    <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
                </div>
                 <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><Calendar className="w-4 h-4"/> Actualizado</span>
                    <span>{new Date(ticket.updatedAt).toLocaleDateString()}</span>
                </div>
            </CardContent>
          </Card>

          {canAccessAzure && ticket.hasAzureWI && (
            <Card>
              <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                      Azure DevOps - {ticket.azureWorkItemType}
                  </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 text-sm">
                  <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Proyecto</span>
                      <span>{ticket.azureProject}</span>
                  </div>
                  <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Elemento de Trabajo</span>
                       <a href="#" className="flex items-center gap-1 text-primary hover:underline">
                        <span>{ticket.azureWorkItemType}</span>
                        <ChevronsRight className="w-4 h-4" />
                      </a>
                  </div>
                  {ticket.azureTags && ticket.azureTags.length > 0 && (
                      <div>
                          <span className="text-muted-foreground">Etiquetas</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                              {ticket.azureTags.map(tag => <Badge key={tag} variant="outline">{tag}</Badge>)}
                          </div>
                      </div>
                  )}
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader className="flex flex-row items-center gap-2">
                <Paperclip className="w-5 h-5"/>
                <CardTitle>Adjuntos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {ticket.attachments.map(att => (
                 <div key={att.id} className="flex items-center justify-between p-2 rounded-md hover:bg-muted">
                   <div className="flex items-center gap-2">
                      <ChevronsRight className="w-4 h-4 text-muted-foreground"/>
                      <span className="font-medium text-sm">{att.fileName}</span>
                   </div>
                    <span className="text-xs text-muted-foreground">{att.size}</span>
                 </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
