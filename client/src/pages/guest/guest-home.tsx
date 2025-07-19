import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Baby, Check, Gift, MapPin, MessageSquare, ArrowLeft, Calendar, Play } from "lucide-react";

export default function GuestHome() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-blue-50">
      {/* Cover Photo Section */}
      <div className="h-96 bg-gradient-to-r from-pink-200 to-blue-200 relative flex items-center justify-center">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative text-center text-white z-10">
          <h1 className="heading text-4xl md:text-5xl font-bold mb-4">Chá de Bebê da Maria Clara</h1>
          <p className="text-lg md:text-xl mb-2">25 de Dezembro, 2024 às 15h</p>
          <p className="text-base opacity-90">Esperamos você na nossa celebração!</p>
        </div>
        {/* Music Player */}
        <div className="absolute bottom-4 right-4">
          <Button 
            className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors"
            size="sm"
          >
            <Play className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Baby Info Card */}
        <Card className="rounded-3xl shadow-xl mb-8 text-center">
          <CardContent className="p-8">
            {/* Baby Icon */}
            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-pink-100 to-blue-100 rounded-full flex items-center justify-center">
              <Baby className="text-4xl text-primary w-16 h-16" />
            </div>
            <h2 className="heading text-2xl font-bold text-gray-800 mb-2">Nossa Pequena Maria Clara</h2>
            <p className="text-gray-600 mb-4">Chegada prevista para Janeiro de 2025</p>
            <p className="text-gray-700 leading-relaxed">
              Estamos muito felizes em compartilhar este momento especial com vocês! 
              A Maria Clara já é muito amada e não vemos a hora de conhecê-la pessoalmente.
            </p>
          </CardContent>
        </Card>

        {/* Action Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Button
            onClick={() => setLocation('/event/1/rsvp')}
            className="bg-white rounded-2xl p-6 card-shadow hover:shadow-xl transition-all text-center group h-auto flex-col"
            variant="ghost"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Check className="text-white text-2xl w-8 h-8" />
            </div>
            <h3 className="heading font-semibold text-gray-800 mb-2">Confirmar Presença</h3>
            <p className="text-sm text-gray-600">Nos conte se você virá!</p>
          </Button>

          <Button
            onClick={() => setLocation('/event/1/gifts')}
            className="bg-white rounded-2xl p-6 card-shadow hover:shadow-xl transition-all text-center group h-auto flex-col"
            variant="ghost"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Gift className="text-white text-2xl w-8 h-8" />
            </div>
            <h3 className="heading font-semibold text-gray-800 mb-2">Lista de Presentes</h3>
            <p className="text-sm text-gray-600">Presentes virtuais especiais</p>
          </Button>

          <Button
            onClick={() => setLocation('/event/1/location')}
            className="bg-white rounded-2xl p-6 card-shadow hover:shadow-xl transition-all text-center group h-auto flex-col"
            variant="ghost"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <MapPin className="text-white text-2xl w-8 h-8" />
            </div>
            <h3 className="heading font-semibold text-gray-800 mb-2">Como Chegar</h3>
            <p className="text-sm text-gray-600">Localização do evento</p>
          </Button>

          <Button
            onClick={() => setLocation('/event/1/messages')}
            className="bg-white rounded-2xl p-6 card-shadow hover:shadow-xl transition-all text-center group h-auto flex-col"
            variant="ghost"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageSquare className="text-white text-2xl w-8 h-8" />
            </div>
            <h3 className="heading font-semibold text-gray-800 mb-2">Deixar Recado</h3>
            <p className="text-sm text-gray-600">Mensagem para os papais</p>
          </Button>
        </div>

        {/* Event Details */}
        <Card className="rounded-3xl shadow-xl mt-8">
          <CardContent className="p-8">
            <h3 className="heading text-xl font-bold text-gray-800 mb-6 text-center">Detalhes do Evento</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-center">
                <Calendar className="mx-auto text-primary text-2xl mb-4 w-8 h-8" />
                <h4 className="font-semibold text-gray-800 mb-2">Data e Horário</h4>
                <p className="text-gray-600">25 de Dezembro, 2024</p>
                <p className="text-gray-600">Domingo às 15h</p>
              </div>
              <div className="text-center">
                <MapPin className="mx-auto text-primary text-2xl mb-4 w-8 h-8" />
                <h4 className="font-semibold text-gray-800 mb-2">Local</h4>
                <p className="text-gray-600">Salão de Festas Villa Bella</p>
                <p className="text-gray-600">Rua das Flores, 123 - Centro</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Back to Admin Button */}
      <div className="fixed bottom-4 left-4">
        <Button 
          onClick={() => setLocation('/dashboard')}
          className="bg-white text-primary p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
          size="sm"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
