'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import Link from 'next/link';
import React, { useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Check, ChevronsUpDown, Paperclip, File as FileIcon, X, Bold, Italic, List, Plus, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

import { tickets, users } from '@/lib/data';
import type { Ticket, TicketStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const ticketStatuses: TicketStatus[] = [
  "Abierto",
  "En análisis",
  "Falta información",
  "Cargado en backlog",
  "En progreso",
  "Escalado",
  "En pruebas",
  "Descartado",
  "Pendiente publicación",
  "Resuelto",
  "Cerrado"
];

const formSchema = z.object({
  subject: z.string().min(2, 'El asunto debe tener al menos 2 caracteres.').max(100),
  product: z.string().optional(),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres.'),
  assigneeId: z.string({ required_error: "Por favor seleccione un asignado."}),
  priority: z.enum(['Baja', 'Media', 'Alta', 'Urgente']),
  status: z.enum(ticketStatuses as [TicketStatus, ...TicketStatus[]]),
});

type TicketFormProps = {
  ticket?: Ticket;
};

const productos = [
  { producto: "WEB Segurarse", po: "Emiliano Caserta" },
  { producto: "App Mi Segurarse", po: "Camila Maggioncalda" },
  { producto: "Multicotizador", po: "Emiliano Caserta" },
  { producto: "CRM Argentina/Uruguay", po: "Camila Maggioncalda" },
  { producto: "BOTMAKER", po: "Tomas Pichierri" },
  { producto: "SeguNEXT", po: "Tomas Pichierri" },
  { producto: "SeguWAY (API-GW)", po: "Emanuel Juarez" },
  { producto: "Salesforce-Segurase", po: "Camila Maggioncalda" },
  { producto: "NOW", po: "Emanuel Juarez" },
  { producto: "Novedades", po: "Emanuel Juarez" },
  { producto: "CENCO", po: "Emiliano Caserta" },
  { producto: "YPF-RUTA", po: "Camila Maggioncalda" },
  { producto: "WEB-GAREX-ASSIST", po: "Tomas Pichierri" }
];

export function TicketForm({ ticket }: TicketFormProps) {
  const { toast } = useToast();
  const router = useRouter();
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subject: ticket?.subject ?? '',
      product: ticket?.product ?? '',
      description: ticket?.description ?? '',
      assigneeId: ticket?.assignee.id ?? '',
      priority: ticket?.priority ?? 'Media',
      status: ticket?.status ?? 'Abierto',
    },
  });

  const handleFileAttach = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      setAttachedFile(file);
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviewUrl(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        setPreviewUrl(null);
      }
    }
  };
  
  const removeAttachment = () => {
    setAttachedFile(null);
    setPreviewUrl(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: ticket ? "¡Ticket Actualizado!" : "¡Ticket Creado!",
      description: `Asunto: ${values.subject}`,
    });
    // In a real app, you'd navigate to the new/updated ticket page.
    router.push('/');
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 gap-8">
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Detalles del Ticket</CardTitle>
                <CardDescription>Complete los detalles esenciales del ticket.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Asunto</FormLabel>
                      <FormControl>
                        <Input placeholder="Ej: Arreglar bug de UI en la página de inicio de sesión" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="product"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Referido al siguiente producto</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecciona un producto" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {productos.map(({ producto, po }) => {
                            const value = `${producto} - PO: ${po}`;
                            return (<SelectItem key={value} value={value}>{value}</SelectItem>);
                          })}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="assigneeId"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Asignado (Sistema)</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="outline"
                              role="combobox"
                              className={cn(
                                "w-full justify-between",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value
                                ? users.find(
                                    (user) => user.id === field.value
                                  )?.name
                                : "Seleccione un asignado"}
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
                                      form.setValue("assigneeId", user.id)
                                    }}
                                  >
                                    <Check
                                      className={cn(
                                        "mr-2 h-4 w-4",
                                        user.id === field.value
                                          ? "opacity-100"
                                          : "opacity-0"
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
                        <div className="rounded-md border border-input">
                           <div className="p-2 border-b flex items-center gap-2">
                                <Button type="button" variant="outline" size="icon" className="h-7 w-7"><Bold className="h-4 w-4"/></Button>
                                <Button type="button" variant="outline" size="icon" className="h-7 w-7"><Italic className="h-4 w-4"/></Button>
                                <Button type="button" variant="outline" size="icon" className="h-7 w-7"><List className="h-4 w-4"/></Button>
                                <Separator orientation="vertical" className="h-6 mx-1" />
                                <Button type="button" variant="outline" size="icon" className="h-7 w-7" onClick={handleFileAttach}>
                                    <Paperclip className="h-4 w-4" />
                                    <span className="sr-only">Adjuntar archivo</span>
                                </Button>
                                <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
                           </div>
                           <Textarea
                            placeholder="Proporcione una descripción detallada del problema o tarea, puede formatear el texto y adjuntar archivos."
                            className="min-h-[200px] border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                            {...field}
                          />
                           {attachedFile && (
                            <div className="p-2 border-t">
                                {previewUrl ? (
                                    <div className="relative group">
                                        <Image src={previewUrl} alt="Preview" width={128} height={128} className="rounded-md object-cover h-32 w-32" />
                                        <button onClick={removeAttachment} className="absolute top-1 right-1 bg-background rounded-full p-1 opacity-50 group-hover:opacity-100 transition-opacity">
                                            <X className="w-4 h-4"/>
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground border rounded-md p-2">
                                        <FileIcon className="w-4 h-4" />
                                        <span>{attachedFile.name}</span>
                                        <Button variant="ghost" size="icon" className="h-6 w-6 ml-auto" onClick={removeAttachment}>
                                        <X className="w-4 h-4" />
                                        </Button>
                                    </div>
                                )}
                            </div>
                           )}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
            
            {ticket && (
              <Card>
                <CardHeader>
                  <CardTitle>Propiedades</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Estado</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Seleccione un estado" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                             {ticketStatuses.map(status => (
                              <SelectItem key={status} value={status}>{status}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="priority"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Prioridad</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Seleccione un nivel de prioridad" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Baja">Baja</SelectItem>
                            <SelectItem value="Media">Media</SelectItem>
                            <SelectItem value="Alta">Alta</SelectItem>
                            <SelectItem value="Urgente">Urgente</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            )}
          </div>
        </div>
        <div className="flex justify-end gap-2">
           <Button variant="outline" asChild>
              <Link href="/">Cancelar</Link>
           </Button>
          <Button type="submit">{ticket ? 'Guardar Cambios' : 'Crear Ticket'}</Button>
        </div>
      </form>
    </Form>
  );
}
