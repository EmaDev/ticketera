'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import React, { useState } from 'react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import type { Ticket, User } from '@/lib/types';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { cn } from '@/lib/utils';
import { Check, ChevronsUpDown, Plus, Tag, X } from 'lucide-react';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './ui/command';
import { users } from '@/lib/data';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';

const azureProjects = ['Proyecto Fénix', 'Proyecto Titán', 'Proyecto Quimera'];
const workItemTypes = [
  'Tarea',
  'Elemento de trabajo del product backlog',
  'Spike',
  'Bug',
];

const azureFormSchema = z.object({
  title: z.string().min(1, 'Se requiere un título.'),
  description: z.string().optional(),
  acceptanceCriteria: z.string().optional(),
  azureProject: z.string({ required_error: 'Por favor seleccione un proyecto.' }),
  azureWorkItemType: z.enum(
    ['Tarea', 'Elemento de trabajo del product backlog', 'Spike', 'Bug'],
    { required_error: 'Por favor seleccione un tipo de elemento.' }
  ),
  azureAssigneeId: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

type AzureCreationDialogProps = {
  ticket: Ticket;
};

export function AzureCreationDialog({ ticket }: AzureCreationDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(ticket.azureTags || []);


  const getTicketUrl = () => {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}/tickets/${ticket.id}`;
    }
    return '';
  };

  const form = useForm<z.infer<typeof azureFormSchema>>({
    resolver: zodResolver(azureFormSchema),
    defaultValues: {
      title: ticket.subject,
      description: `${ticket.description}\n\nTicket Original: ${getTicketUrl()}`,
      acceptanceCriteria: '',
      azureProject: ticket.azureProject || '',
      azureWorkItemType: ticket.azureWorkItemType || 'Tarea',
      tags: ticket.azureTags || [],
    },
  });

  const handleAddTag = () => {
    if (tagInput && !tags.includes(tagInput)) {
      const newTags = [...tags, tagInput];
      setTags(newTags);
      form.setValue('tags', newTags);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
     const newTags = tags.filter((tag) => tag !== tagToRemove);
     setTags(newTags);
     form.setValue('tags', newTags);
  };

  function onSubmit(values: z.infer<typeof azureFormSchema>) {
    console.log('Creando item en Azure:', {...values, tags});
    toast({
      title: 'Item de Azure Creado',
      description: `El ticket ${ticket.id} ha sido vinculado a Azure DevOps.`,
    });
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 gap-1">
          <Image
            src="https://placehold.co/14x14.png"
            alt="Azure DevOps logo"
            width={14}
            height={14}
            data-ai-hint="azure logo"
          />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            Crear en Azure
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-3xl max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Crear Elemento de Trabajo en Azure</DialogTitle>
          <DialogDescription>
            Configure las opciones para crear y vincular un elemento de
            trabajo en Azure DevOps para el ticket {ticket.id}.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="flex-grow pr-6 -mr-6">
          <Form {...form}>
            <form id="azure-creation-form" className="space-y-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Título</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="azureProject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Proyecto de Azure</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccione un proyecto" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {azureProjects.map((project) => (
                            <SelectItem key={project} value={project}>
                              {project}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="azureWorkItemType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo de Elemento de Trabajo</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccione un tipo" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {workItemTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="azureAssigneeId"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Asignado de Azure</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            role="combobox"
                            className={cn(
                              'w-full justify-between',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value
                              ? users.find((user) => user.id === field.value)?.name
                              : 'Seleccione un asignado'}
                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                        <Command>
                          <CommandInput placeholder="Buscar asignado..." />
                          <CommandList>
                            <CommandEmpty>No se encontraron usuarios.</CommandEmpty>
                            <CommandGroup>
                              {users.map((user) => (
                                <CommandItem
                                  value={user.name}
                                  key={user.id}
                                  onSelect={() => {
                                    form.setValue('azureAssigneeId', user.id);
                                  }}
                                >
                                  <Check
                                    className={cn(
                                      'mr-2 h-4 w-4',
                                      user.id === field.value
                                        ? 'opacity-100'
                                        : 'opacity-0'
                                    )}
                                  />
                                  {user.name}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descripción</FormLabel>
                    <FormControl>
                      <Textarea className="min-h-[100px]" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="acceptanceCriteria"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Criterios de Aceptación</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Definir los criterios que deben cumplirse para que este trabajo se considere completo..."
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormItem>
                <FormLabel>Etiquetas de Azure</FormLabel>
                <div className="flex items-center gap-2">
                  <Input
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddTag();
                      }
                    }}
                    placeholder="Añadir etiqueta y presionar Enter"
                  />
                  <Button type="button" onClick={handleAddTag}>
                    <Plus className="h-4 w-4 mr-2" /> Añadir
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                      <button
                        type="button"
                        className="ml-2"
                        onClick={() => handleRemoveTag(tag)}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </FormItem>
            </form>
          </Form>
        </ScrollArea>
        <DialogFooter className="pt-4">
          <Button
            type="button"
            variant="ghost"
            onClick={() => setOpen(false)}
          >
            Cancelar
          </Button>
          <Button type="submit" form="azure-creation-form" onClick={form.handleSubmit(onSubmit)}>Crear en Azure</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

    