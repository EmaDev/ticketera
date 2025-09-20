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
import type { Ticket } from '@/lib/types';
import { cn } from '@/lib/utils';
import Image from 'next/image';


const formSchema = z.object({
  subject: z.string().min(2, 'El asunto debe tener al menos 2 caracteres.').max(100),
  product: z.string().optional(),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres.'),
  assigneeId: z.string({ required_error: "Por favor seleccione un asignado."}),
  azureAssigneeId: z.string({ required_error: "Por favor seleccione un asignado de Azure."}),
  priority: z.enum(['Baja', 'Media', 'Alta', 'Urgente']),
  status: z.enum(['Por Hacer', 'En Progreso', 'Hecho', 'Bloqueado']),
  azureProject: z.string().min(1, 'El proyecto de Azure es requerido.'),
  azureWorkItemType: z.enum(['Tarea', 'Elemento de trabajo del product backlog', 'Spike', 'Bug']),
  azureTags: z.array(z.string()).optional(),
});

type TicketFormProps = {
  ticket?: Ticket;
};

const azureProjects = ['Proyecto Fénix', 'Proyecto Titán', 'Proyecto Quimera'];
const productos = [
  'web Segurarse - PO: Emliano Caserta',
  'BOTMAKER - PO: Tomas Pichieri',
];

export function TicketForm({ ticket }: TicketFormProps) {
  const { toast } = useToast();
  const router = useRouter();
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [tagInput, setTagInput] = useState('');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subject: ticket?.subject ?? '',
      product: ticket?.product ?? '',
      description: ticket?.description ?? '',
      assigneeId: ticket?.assignee.id ?? '',
      azureAssigneeId: ticket?.assignee.id ?? '',
      priority: ticket?.priority ?? 'Media',
      status: ticket?.status ?? 'Por Hacer',
      azureProject: ticket?.azureProject ?? '',
      azureWorkItemType: ticket?.azureWorkItemType ?? 'Tarea',
      azureTags: ticket?.azureTags ?? [],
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

  const handleAddTag = () => {
    if (tagInput.trim() !== '') {
      const currentTags = form.getValues('azureTags') || [];
      form.setValue('azureTags', [...currentTags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    const currentTags = form.getValues('azureTags') || [];
    form.setValue('azureTags', currentTags.filter(tag => tag !== tagToRemove));
  };


  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: ticket ? "¡Ticket Actualizado!" : "¡Ticket Creado!",
      description: `Asunto: ${values.subject}`,
    });
    // In a real app, you'd navigate to the new/updated ticket page.
    router.push('/');
  }

  function onCreateInAzure(values: z.infer<typeof formSchema>) {
    toast({
      title: "Creando en Azure...",
      description: "Esto activaría una llamada a la API de Azure DevOps.",
    });
    console.log("Creando en Azure:", values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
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
                            <SelectValue placeholder="Seleccione un producto" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {productos.map(producto => (
                            <SelectItem key={producto} value={producto}>{producto}</SelectItem>
                          ))}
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
             <Card>
              <CardHeader>
                <CardTitle>Azure DevOps</CardTitle>
                 <CardDescription>Configure las opciones de integración de Azure DevOps.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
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
                          {azureProjects.map(project => (
                            <SelectItem key={project} value={project}>{project}</SelectItem>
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
                            <SelectValue placeholder="Seleccione un tipo de elemento de trabajo" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Tarea">Tarea</SelectItem>
                          <SelectItem value="Elemento de trabajo del product backlog">Elemento de trabajo del product backlog</SelectItem>
                          <SelectItem value="Spike">Spike</SelectItem>
                           <SelectItem value="Bug">Bug</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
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
                                      form.setValue("azureAssigneeId", user.id)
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
                  name="azureTags"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Etiquetas de Azure</FormLabel>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Ej: UI, Frontend"
                          value={tagInput}
                          onChange={(e) => setTagInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddTag();
                            }
                          }}
                        />
                        <Button type="button" variant="outline" onClick={handleAddTag}>
                          <Plus className="h-4 w-4 mr-2" /> Añadir
                        </Button>
                      </div>
                      <FormDescription>
                        Añada etiquetas relevantes para este elemento de trabajo en Azure.
                      </FormDescription>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {field.value?.map((tag) => (
                          <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                            {tag}
                            <button
                              type="button"
                              className="rounded-full hover:bg-muted-foreground/20"
                              onClick={() => handleRemoveTag(tag)}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </div>
          <div className="space-y-8">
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
                            <SelectItem value="Por Hacer">Por Hacer</SelectItem>
                            <SelectItem value="En Progreso">En Progreso</SelectItem>
                            <SelectItem value="Hecho">Hecho</SelectItem>
                            <SelectItem value="Bloqueado">Bloqueado</SelectItem>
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
           <Button
            type="button"
            onClick={() => onCreateInAzure(form.getValues())}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Crear en Azure
          </Button>
          <Button type="submit">{ticket ? 'Guardar Cambios' : 'Crear Ticket'}</Button>
        </div>
      </form>
    </Form>
  );
}

    

    

    