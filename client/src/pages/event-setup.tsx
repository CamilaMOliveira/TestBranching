import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Baby, CloudUpload } from "lucide-react";

export default function EventSetup() {
  const [, setLocation] = useLocation();
  const [babyName, setBabyName] = useState("");
  const [babyGender, setBabyGender] = useState("");
  const [expectedDate, setExpectedDate] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [location, setLocationValue] = useState("");

  const handleCreateEvent = () => {
    // Mock event creation
    setLocation('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-secondary/10 p-4">
      <div className="max-w-2xl mx-auto">
        <Card className="rounded-3xl shadow-xl">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="mx-auto w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-2xl flex items-center justify-center mb-4">
                <Baby className="text-white text-2xl w-8 h-8" />
              </div>
              <h2 className="heading text-3xl font-bold text-gray-800">Vamos criar seu chá de bebê!</h2>
              <p className="text-gray-600 mt-2">Conte-nos um pouco sobre o seu evento especial</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleCreateEvent(); }}>
              <div>
                <Label className="text-sm font-medium text-gray-700">Nome do bebê</Label>
                <Input 
                  type="text" 
                  className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary"
                  placeholder="Ex: Maria Clara"
                  value={babyName}
                  onChange={(e) => setBabyName(e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700">Sexo do bebê</Label>
                  <Select value={babyGender} onValueChange={setBabyGender}>
                    <SelectTrigger className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="menina">Menina</SelectItem>
                      <SelectItem value="menino">Menino</SelectItem>
                      <SelectItem value="surpresa">Surpresa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Data prevista</Label>
                  <Input 
                    type="date" 
                    className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary"
                    value={expectedDate}
                    onChange={(e) => setExpectedDate(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">Data do chá de bebê</Label>
                <Input 
                  type="date" 
                  className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">Horário</Label>
                <Input 
                  type="time" 
                  className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary"
                  value={eventTime}
                  onChange={(e) => setEventTime(e.target.value)}
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">Local do evento</Label>
                <Input 
                  type="text" 
                  className="mt-2 px-4 py-3 rounded-2xl focus:ring-2 focus:ring-primary"
                  placeholder="Endereço completo"
                  value={location}
                  onChange={(e) => setLocationValue(e.target.value)}
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">Foto de capa</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-primary transition-colors cursor-pointer mt-2">
                  <CloudUpload className="mx-auto text-4xl text-gray-400 mb-4 w-16 h-16" />
                  <p className="text-gray-600">Clique para fazer upload ou arraste a imagem aqui</p>
                  <p className="text-sm text-gray-400 mt-2">PNG, JPG até 5MB</p>
                </div>
              </div>

              <Button 
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-accent text-white py-4 rounded-2xl font-semibold text-lg hover:shadow-lg transition-all"
              >
                Criar Meu Chá de Bebê
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
