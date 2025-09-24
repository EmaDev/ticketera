import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SegurarseLogo } from "@/components/segurarse-logo"

export default function RegisterPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
        <Card className="mx-auto max-w-sm">
        <CardHeader>
            <div className="flex justify-center mb-4">
                <SegurarseLogo className="h-12 w-auto text-primary" />
            </div>
            <CardTitle className="text-2xl text-center">Crear una Cuenta</CardTitle>
            <CardDescription className="text-center">
            Introduce tus datos a continuación para crear tu cuenta
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid gap-4">
            <div className="grid gap-2">
                <Label htmlFor="full-name">Nombre Completo</Label>
                <Input id="full-name" placeholder="Juan Pérez" required />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <Input
                id="email"
                type="email"
                placeholder="m@ejemplo.com"
                required
                />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="password">Contraseña</Label>
                <Input id="password" type="password" />
            </div>
            <Button type="submit" className="w-full">
                Crear Cuenta
            </Button>
            </div>
            <div className="mt-4 text-center text-sm">
            ¿Ya tienes una cuenta?{" "}
            <Link href="/login" className="underline">
                Iniciar Sesión
            </Link>
            </div>
        </CardContent>
        </Card>
    </div>
  )
}
