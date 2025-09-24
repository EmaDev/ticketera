'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SegurarseLogo } from '@/components/segurarse-logo';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { useAuthStore } from '@/lib/store/auth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const { toast } = useToast();
  const { login, isLoggedIn } = useAuthStore();

  useEffect(() => {
    if (isLoggedIn) {
      router.push('/');
    }
  }, [isLoggedIn, router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'admin@segurarse.com' && password === 'dios123') {
      login(email);
    } else {
      toast({
        title: 'Credenciales Inválidas',
        description: 'El correo electrónico o la contraseña son incorrectos.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="w-full h-screen lg:grid lg:grid-cols-2">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[380px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold">Iniciar Sesión</h1>
            <p className="text-balance text-muted-foreground">
              Accede a tu cuenta para gestionar tus tickets.
            </p>
          </div>
          <Tabs defaultValue="normal" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="normal">Usuario Normal</TabsTrigger>
              <TabsTrigger value="azure">Usuario de Azure</TabsTrigger>
            </TabsList>
            <TabsContent value="normal">
              <Card>
                <form onSubmit={handleLogin}>
                  <CardHeader>
                    <CardTitle>Acceso Normal</CardTitle>
                    <CardDescription>
                      Utiliza tu correo electrónico y contraseña.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-2">
                      <Label htmlFor="email">Correo Electrónico</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="m@ejemplo.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="grid gap-2">
                      <div className="flex items-center">
                        <Label htmlFor="password">Contraseña</Label>
                        <Link
                          href="#"
                          className="ml-auto inline-block text-sm underline"
                        >
                          ¿Olvidaste tu contraseña?
                        </Link>
                      </div>
                      <Input
                        id="password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      Iniciar Sesión
                    </Button>
                  </CardContent>
                </form>
              </Card>
            </TabsContent>
            <TabsContent value="azure">
              <Card>
                <CardHeader>
                  <CardTitle>Acceso de Azure</CardTitle>
                  <CardDescription>
                    Inicia sesión con tu cuenta de Azure para obtener privilegios de administrador.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <Button variant="outline" className="w-full">
                    <Image src="https://placehold.co/20x20.png" alt="Azure logo" width={20} height={20} className="mr-2" data-ai-hint="azure logo"/>
                    Iniciar Sesión con Azure
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
          <div className="mt-4 text-center text-sm">
            ¿No tienes una cuenta?{' '}
            <Link href="/register" className="underline">
              Regístrate
            </Link>
          </div>
        </div>
      </div>
      <div className="hidden bg-login-splash lg:flex lg:flex-col lg:items-center lg:justify-center p-12 text-center text-white">
        <SegurarseLogo className="h-16 w-auto text-white mb-4" />
        <h2 className="text-3xl font-bold">Ticketera 2.0</h2>
        <p className="opacity-80 mt-2">
            La solución definitiva para la gestión de tickets integrada con Azure DevOps.
        </p>
      </div>
    </div>
  );
}
