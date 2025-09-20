'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState } from 'react';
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
import type { Ticket } from '@/lib/types';
import { Textarea } from './ui/textarea';


const azureFormSchema = z.object({
  title: z.string().min(1, 'Se requiere un título.'),
  description: z.string().optional(),
  discussion: z.string().optional(),
  acceptanceCriteria: z.string().optional(),
});

type AzureCreationDialogProps = {
  ticket: Ticket;
};

export function AzureCreationDialog({ ticket }: AzureCreationDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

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
      description: `Ticket Original: ${getTicketUrl()}`,
      discussion: '',
      acceptanceCriteria: '',
    },
  });

  function onSubmit(values: z.infer<typeof azureFormSchema>) {
    console.log('Creando item en Azure:', values);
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
            <Image src="https://placehold.co/14x14.png" alt="Azure DevOps logo" width={14} height={14} data-ai-hint="azure logo"/>
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Crear en Azure</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>Crear Elemento de Trabajo en Azure</DialogTitle>
              <DialogDescription>
                Configure las opciones para crear y vincular un elemento de trabajo en Azure DevOps para el ticket {ticket.id}.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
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
                  name="discussion"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Discusión</FormLabel>
                       <FormControl>
                          <Textarea placeholder="Añadir comentarios o contexto adicional..." className="min-h-[100px]" {...field} />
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
                          <Textarea placeholder="Definir los criterios que deben cumplirse para que este trabajo se considere completo..." className="min-h-[120px]" {...field} />
                       </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
              <Button type="submit">Crear en Azure</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
