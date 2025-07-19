import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, MapPin, Clock, Car, Bus, Navigation, Share } from "lucide-react";

export default function Location() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Button 
            variant="ghost" 
            onClick={() => setLocation('/event/1')}
            className="text-primary hover:text-primary/80 transition-colors mb-4"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />Voltar
          </Button>
          <h1 className="heading text-3xl font-bold text-gray-800 mb-2">Como Chegar</h1>
          <p className="text-gray-600">Todas as informações sobre o local do evento</p>
        </div>

        {/* Location Info Card */}
        <Card className="rounded-3xl shadow-xl overflow-hidden mb-8">
          {/* Mock Google Maps */}
          <div className="h-64 bg-gray-200 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="mx-auto text-4xl text-primary mb-4 w-16 h-16" />
              <p className="text-gray-600">Mapa do Google Maps</p>
              <p className="text-sm text-gray-500">Clique para abrir no aplicativo</p>
            </div>
          </div>
          
          <CardContent className="p-8">
            <h3 className="heading text-xl font-bold text-gray-800 mb-6">Salão de Festas Villa Bella</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                  <MapPin className="text-primary mr-2 w-5 h-5" />
                  Endereço
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Rua das Flores, 123<br />
                  Bairro Centro<br />
                  São Paulo - SP<br />
                  CEP: 01234-567
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                  <Clock className="text-primary mr-2 w-5 h-5" />
                  Horário
                </h4>
                <p className="text-gray-600">
                  Domingo, 25 de Dezembro<br />
                  Das 15h às 18h
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button className="flex items-center justify-center px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors">
                <Navigation className="mr-2 w-4 h-4" />
                Abrir no Google Maps
              </Button>
              <Button 
                variant="outline"
                className="flex items-center justify-center px-6 py-3 border border-primary text-primary rounded-xl font-medium hover:bg-primary hover:text-white transition-colors"
              >
                <Share className="mr-2 w-4 h-4" />
                Compartilhar Localização
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="rounded-2xl card-shadow">
            <CardContent className="p-6">
              <h4 className="heading font-semibold text-gray-800 mb-4 flex items-center">
                <Car className="text-primary mr-2 w-5 h-5" />
                Estacionamento
              </h4>
              <p className="text-gray-600 leading-relaxed">
                O local possui estacionamento gratuito para 50 carros. 
                Entrada pela Rua das Acácias, 45.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl card-shadow">
            <CardContent className="p-6">
              <h4 className="heading font-semibold text-gray-800 mb-4 flex items-center">
                <Bus className="text-primary mr-2 w-5 h-5" />
                Transporte Público
              </h4>
              <p className="text-gray-600 leading-relaxed">
                Estação de metrô Sé (linha azul e vermelha) - 5 minutos caminhando.
                Pontos de ônibus na Rua das Flores.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Contact Info */}
        <Card className="rounded-2xl card-shadow mt-6">
          <CardContent className="p-6">
            <h4 className="heading font-semibold text-gray-800 mb-4 flex items-center">
              <svg className="w-5 h-5 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Dúvidas sobre o Local?
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600">
                  <strong>Salão Villa Bella:</strong><br />
                  (11) 9999-8888
                </p>
              </div>
              <div>
                <p className="text-gray-600">
                  <strong>Organizadores:</strong><br />
                  Marina: (11) 9999-7777<br />
                  João: (11) 9999-6666
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
