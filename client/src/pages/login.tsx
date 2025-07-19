import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, Baby } from "lucide-react";

export default function Login() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Mock login - in real app would validate credentials
    setLocation('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="rounded-3xl shadow-xl">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="mx-auto w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-2xl flex items-center justify-center mb-4">
                <Baby className="text-white text-2xl w-8 h-8" />
              </div>
              <h2 className="heading text-2xl font-bold text-gray-800">Bem-vindo de volta!</h2>
              <p className="text-gray-600 mt-2">Entre na sua conta para continuar</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
              <div>
                <Label className="text-sm font-medium text-gray-700">Email</Label>
                <Input 
                  type="email" 
                  className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Senha</Label>
                <Input 
                  type="password" 
                  className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox id="remember" />
                  <Label htmlFor="remember" className="text-sm text-gray-600">Lembrar de mim</Label>
                </div>
                <a href="#" className="text-sm text-primary hover:text-primary/80">Esqueci a senha</a>
              </div>
              <Button 
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-accent text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-all"
              >
                Entrar
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600">Não tem uma conta? 
                <Button 
                  variant="link"
                  onClick={() => setLocation('/register')}
                  className="text-primary font-medium hover:text-primary/80 p-1"
                >
                  Cadastre-se
                </Button>
              </p>
            </div>

            <Button 
              variant="ghost"
              onClick={() => setLocation('/')}
              className="mt-4 w-full text-gray-500 hover:text-gray-700 transition-colors"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />Voltar ao início
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
