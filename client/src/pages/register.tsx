import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Baby } from "lucide-react";

export default function Register() {
  const [, setLocation] = useLocation();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = () => {
    // Mock registration - in real app would create account
    setLocation('/event-setup');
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
              <h2 className="heading text-2xl font-bold text-gray-800">Crie sua conta</h2>
              <p className="text-gray-600 mt-2">Vamos começar a planejar seu chá de bebê!</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleRegister(); }}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700">Nome</Label>
                  <Input 
                    type="text" 
                    className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary"
                    placeholder="Seu nome"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Sobrenome</Label>
                  <Input 
                    type="text" 
                    className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary"
                    placeholder="Sobrenome"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
              </div>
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
              <div>
                <Label className="text-sm font-medium text-gray-700">Confirmar Senha</Label>
                <Input 
                  type="password" 
                  className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              <Button 
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-accent text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-all"
              >
                Criar Conta
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600">Já tem uma conta? 
                <Button 
                  variant="link"
                  onClick={() => setLocation('/login')}
                  className="text-primary font-medium hover:text-primary/80 p-1"
                >
                  Entre aqui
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
