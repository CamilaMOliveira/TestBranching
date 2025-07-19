import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, Check, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function RSVP() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [attendance, setAttendance] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    toast({
      title: "Presença confirmada!",
      description: "Os papais ficarão muito felizes em saber que você virá!",
    });
    setTimeout(() => setLocation('/event/1'), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-blue-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Button 
            variant="ghost" 
            onClick={() => setLocation('/event/1')}
            className="text-primary hover:text-primary/80 transition-colors mb-4"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />Voltar
          </Button>
          <h1 className="heading text-3xl font-bold text-gray-800 mb-2">Confirmar Presença</h1>
          <p className="text-gray-600">Nos ajude a organizar melhor o evento!</p>
        </div>

        {/* RSVP Form */}
        <Card className="rounded-3xl shadow-xl">
          <CardContent className="p-8">
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
              <div>
                <Label className="text-sm font-medium text-gray-700">Seu nome completo</Label>
                <Input 
                  className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary"
                  placeholder="Ex: Ana Silva Santos"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">Email</Label>
                <Input 
                  type="email" 
                  className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary"
                  placeholder="ana@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">Telefone (opcional)</Label>
                <Input 
                  type="tel" 
                  className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary"
                  placeholder="(11) 99999-9999"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 mb-4 block">Você irá ao evento?</Label>
                <RadioGroup value={attendance} onValueChange={setAttendance} className="grid grid-cols-2 gap-4">
                  <div>
                    <RadioGroupItem value="yes" id="yes" className="peer sr-only" />
                    <Label htmlFor="yes" className="flex items-center p-4 border border-gray-300 rounded-2xl cursor-pointer hover:border-primary transition-colors peer-checked:border-primary peer-checked:bg-primary/5">
                      <Check className="text-green-600 mr-2 w-5 h-5" />
                      Sim, estarei presente!
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="no" id="no" className="peer sr-only" />
                    <Label htmlFor="no" className="flex items-center p-4 border border-gray-300 rounded-2xl cursor-pointer hover:border-primary transition-colors peer-checked:border-primary peer-checked:bg-primary/5">
                      <X className="text-red-600 mr-2 w-5 h-5" />
                      Não posso comparecer
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {attendance === "yes" && (
                <div>
                  <Label className="text-sm font-medium text-gray-700">Quantas pessoas virão com você?</Label>
                  <Select value={guestCount} onValueChange={setGuestCount}>
                    <SelectTrigger className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Só eu</SelectItem>
                      <SelectItem value="2">Eu + 1 pessoa</SelectItem>
                      <SelectItem value="3">Eu + 2 pessoas</SelectItem>
                      <SelectItem value="4">Eu + 3 pessoas</SelectItem>
                      <SelectItem value="5">Eu + 4 ou mais pessoas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div>
                <Label className="text-sm font-medium text-gray-700">Alguma observação? (opcional)</Label>
                <Textarea 
                  className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary h-24 resize-none"
                  placeholder="Ex: Tenho alguma restrição alimentar, vou levar meu filho pequeno, etc."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <Button 
                type="submit"
                className="w-full bg-gradient-to-r from-green-400 to-green-600 text-white py-4 rounded-2xl font-semibold text-lg hover:shadow-lg transition-all"
              >
                Confirmar Presença
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
