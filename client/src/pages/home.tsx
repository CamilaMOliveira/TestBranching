import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Baby, Gift, Users, MapPin } from "lucide-react";

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-neutral-bg">
      {/* Hero Section */}
      <div className="gradient-bg min-h-screen flex flex-col">
        {/* Navigation */}
        <nav className="p-4 lg:p-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Baby className="text-white text-2xl" />
              <span className="text-white heading font-bold text-xl">BabyShower+</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-white/90 hover:text-white transition-colors font-medium">Como Funciona</a>
              <a href="#" className="text-white/90 hover:text-white transition-colors font-medium">Exemplos</a>
              <Button 
                onClick={() => setLocation('/login')}
                className="bg-white text-primary hover:bg-gray-100 transition-colors font-semibold px-6"
              >
                Entrar
              </Button>
            </div>
            <button className="md:hidden text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="heading text-white text-4xl md:text-6xl font-bold mb-6 drop-shadow-xl">
              Crie o Chá de Bebê dos seus sonhos
            </h1>
            <p className="text-white/95 text-lg md:text-xl mb-8 max-w-2xl mx-auto drop-shadow-lg font-medium">
              Uma plataforma completa para organizar seu chá de bebê com lista de presentes virtuais, confirmação de presença e muito mais.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => setLocation('/register')}
                className="bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                size="lg"
              >
                Criar Meu Chá de Bebê
              </Button>
              <Button 
                onClick={() => setLocation('/event/1')}
                variant="outline"
                className="border-3 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-primary transition-all shadow-lg"
                size="lg"
              >
                Sou Convidado(a)
              </Button>
            </div>
          </div>
        </div>

        {/* Features Preview */}
        <div className="p-6 lg:p-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white/30 backdrop-blur-lg border-white/30 border text-white text-center hover:bg-white/35 transition-all shadow-xl">
              <CardContent className="p-8">
                <Gift className="mx-auto text-3xl mb-4 w-14 h-14 drop-shadow-md" />
                <h3 className="heading font-bold text-lg mb-3">Lista de Presentes Virtual</h3>
                <p className="text-white text-sm font-medium leading-relaxed">Presentes convertidos em crédito para os pais</p>
              </CardContent>
            </Card>
            <Card className="bg-white/30 backdrop-blur-lg border-white/30 border text-white text-center hover:bg-white/35 transition-all shadow-xl">
              <CardContent className="p-8">
                <Users className="mx-auto text-3xl mb-4 w-14 h-14 drop-shadow-md" />
                <h3 className="heading font-bold text-lg mb-3">Confirmação de Presença</h3>
                <p className="text-white text-sm font-medium leading-relaxed">Controle fácil de quantos convidados virão</p>
              </CardContent>
            </Card>
            <Card className="bg-white/30 backdrop-blur-lg border-white/30 border text-white text-center hover:bg-white/35 transition-all shadow-xl">
              <CardContent className="p-8">
                <MapPin className="mx-auto text-3xl mb-4 w-14 h-14 drop-shadow-md" />
                <h3 className="heading font-bold text-lg mb-3">Local do Evento</h3>
                <p className="text-white text-sm font-medium leading-relaxed">Localização com integração ao Google Maps</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
