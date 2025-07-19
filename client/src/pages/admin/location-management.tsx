import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, MapPin, Clock, Car, Bus, Save, LogOut } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function LocationManagement() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  // Mock event location data
  const [eventLocation, setEventLocation] = useState({
    venueName: "Salão de Festas Villa Bella",
    address: "Rua das Flores, 123",
    neighborhood: "Centro",
    city: "São Paulo",
    state: "SP",
    zipCode: "01234-567",
    date: "2024-12-25",
    startTime: "15:00",
    endTime: "18:00",
    parkingInfo: "O local possui estacionamento gratuito para 50 carros. Entrada pela Rua das Acácias, 45.",
    publicTransportInfo: "Estação de metrô Sé (linha azul e vermelha) - 5 minutos caminhando. Pontos de ônibus na Rua das Flores.",
    additionalInfo: "Salão climatizado com capacidade para 80 pessoas. Possui sistema de som e decoração inclusa.",
    contactPhone: "(11) 9999-8888",
    organizerPhone1: "(11) 9999-7777",
    organizerPhone2: "(11) 9999-6666"
  });

  const handleSave = () => {
    // Mock save functionality
    toast({
      title: "Localização atualizada!",
      description: "As informações do local foram salvas com sucesso.",
    });
  };

  const handleGenerateMap = () => {
    // Mock generate map link functionality
    const address = `${eventLocation.address}, ${eventLocation.neighborhood}, ${eventLocation.city} - ${eventLocation.state}`;
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    window.open(mapsUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                onClick={() => setLocation('/dashboard')}
                className="text-primary hover:text-primary/80"
              >
                <ArrowLeft className="mr-2 w-4 h-4" />Voltar ao Dashboard
              </Button>
              <h1 className="heading text-xl font-bold text-gray-900">Gerenciar Local do Evento</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                onClick={handleSave}
                className="bg-primary text-white hover:bg-primary/90"
              >
                <Save className="mr-2 w-4 h-4" />Salvar Alterações
              </Button>
              <Button 
                variant="ghost"
                onClick={() => setLocation('/')}
                className="text-gray-600 hover:text-gray-800"
              >
                <LogOut className="mr-2 w-4 h-4" />Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Venue Information */}
          <Card className="rounded-2xl card-shadow">
            <CardHeader>
              <CardTitle className="heading font-semibold text-gray-900 flex items-center">
                <MapPin className="mr-2 w-5 h-5 text-primary" />
                Informações do Local
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700">Nome do Local</Label>
                <Input 
                  className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                  value={eventLocation.venueName}
                  onChange={(e) => setEventLocation(prev => ({ ...prev, venueName: e.target.value }))}
                  placeholder="Ex: Salão de Festas Villa Bella"
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">Endereço</Label>
                <Input 
                  className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                  value={eventLocation.address}
                  onChange={(e) => setEventLocation(prev => ({ ...prev, address: e.target.value }))}
                  placeholder="Ex: Rua das Flores, 123"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700">Bairro</Label>
                  <Input 
                    className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                    value={eventLocation.neighborhood}
                    onChange={(e) => setEventLocation(prev => ({ ...prev, neighborhood: e.target.value }))}
                    placeholder="Centro"
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">CEP</Label>
                  <Input 
                    className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                    value={eventLocation.zipCode}
                    onChange={(e) => setEventLocation(prev => ({ ...prev, zipCode: e.target.value }))}
                    placeholder="01234-567"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700">Cidade</Label>
                  <Input 
                    className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                    value={eventLocation.city}
                    onChange={(e) => setEventLocation(prev => ({ ...prev, city: e.target.value }))}
                    placeholder="São Paulo"
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Estado</Label>
                  <Input 
                    className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                    value={eventLocation.state}
                    onChange={(e) => setEventLocation(prev => ({ ...prev, state: e.target.value }))}
                    placeholder="SP"
                  />
                </div>
              </div>

              <Button 
                onClick={handleGenerateMap}
                variant="outline"
                className="w-full border border-primary text-primary hover:bg-primary hover:text-white transition-colors"
              >
                <MapPin className="mr-2 w-4 h-4" />
                Abrir no Google Maps
              </Button>
            </CardContent>
          </Card>

          {/* Event Schedule */}
          <Card className="rounded-2xl card-shadow">
            <CardHeader>
              <CardTitle className="heading font-semibold text-gray-900 flex items-center">
                <Clock className="mr-2 w-5 h-5 text-primary" />
                Horário do Evento
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700">Data do Evento</Label>
                <Input 
                  type="date"
                  className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                  value={eventLocation.date}
                  onChange={(e) => setEventLocation(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700">Horário de Início</Label>
                  <Input 
                    type="time"
                    className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                    value={eventLocation.startTime}
                    onChange={(e) => setEventLocation(prev => ({ ...prev, startTime: e.target.value }))}
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Horário de Término</Label>
                  <Input 
                    type="time"
                    className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                    value={eventLocation.endTime}
                    onChange={(e) => setEventLocation(prev => ({ ...prev, endTime: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">Informações Adicionais</Label>
                <Textarea 
                  className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary h-24 resize-none"
                  value={eventLocation.additionalInfo}
                  onChange={(e) => setEventLocation(prev => ({ ...prev, additionalInfo: e.target.value }))}
                  placeholder="Ex: Salão climatizado com capacidade para 80 pessoas..."
                />
              </div>
            </CardContent>
          </Card>

          {/* Transportation Info */}
          <Card className="rounded-2xl card-shadow">
            <CardHeader>
              <CardTitle className="heading font-semibold text-gray-900 flex items-center">
                <Car className="mr-2 w-5 h-5 text-primary" />
                Informações de Transporte
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700">Estacionamento</Label>
                <Textarea 
                  className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary h-20 resize-none"
                  value={eventLocation.parkingInfo}
                  onChange={(e) => setEventLocation(prev => ({ ...prev, parkingInfo: e.target.value }))}
                  placeholder="Informações sobre estacionamento disponível..."
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 flex items-center">
                  <Bus className="mr-1 w-4 h-4" />
                  Transporte Público
                </Label>
                <Textarea 
                  className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary h-20 resize-none"
                  value={eventLocation.publicTransportInfo}
                  onChange={(e) => setEventLocation(prev => ({ ...prev, publicTransportInfo: e.target.value }))}
                  placeholder="Informações sobre transporte público próximo..."
                />
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="rounded-2xl card-shadow">
            <CardHeader>
              <CardTitle className="heading font-semibold text-gray-900 flex items-center">
                <svg className="w-5 h-5 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Contatos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700">Telefone do Local</Label>
                <Input 
                  type="tel"
                  className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                  value={eventLocation.contactPhone}
                  onChange={(e) => setEventLocation(prev => ({ ...prev, contactPhone: e.target.value }))}
                  placeholder="(11) 9999-8888"
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">Telefone dos Organizadores</Label>
                <div className="space-y-3 mt-2">
                  <Input 
                    type="tel"
                    className="px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                    value={eventLocation.organizerPhone1}
                    onChange={(e) => setEventLocation(prev => ({ ...prev, organizerPhone1: e.target.value }))}
                    placeholder="Organizador 1: (11) 9999-7777"
                  />
                  <Input 
                    type="tel"
                    className="px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                    value={eventLocation.organizerPhone2}
                    onChange={(e) => setEventLocation(prev => ({ ...prev, organizerPhone2: e.target.value }))}
                    placeholder="Organizador 2: (11) 9999-6666"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Preview Card */}
        <Card className="rounded-2xl card-shadow mt-8">
          <CardHeader>
            <CardTitle className="heading font-semibold text-gray-900">Prévia para os Convidados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-br from-pink-50 to-blue-50 rounded-xl p-6">
              <h3 className="heading text-xl font-bold text-gray-800 mb-4">{eventLocation.venueName}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                    <MapPin className="text-primary mr-2 w-4 h-4" />
                    Endereço
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {eventLocation.address}<br />
                    {eventLocation.neighborhood}<br />
                    {eventLocation.city} - {eventLocation.state}<br />
                    CEP: {eventLocation.zipCode}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                    <Clock className="text-primary mr-2 w-4 h-4" />
                    Horário
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {new Date(eventLocation.date).toLocaleDateString('pt-BR', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}<br />
                    Das {eventLocation.startTime} às {eventLocation.endTime}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
