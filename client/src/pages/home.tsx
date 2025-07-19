import { useLocation } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Baby, Gift, Users, MapPin, Menu, X, Heart, Star, Clock } from "lucide-react";

export default function Home() {
  const [, setLocation] = useLocation();
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [showExamples, setShowExamples] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
              <button 
                onClick={() => setShowHowItWorks(true)}
                className="text-white/90 hover:text-white transition-colors font-medium"
              >
                Como Funciona
              </button>
              <button 
                onClick={() => setShowExamples(true)}
                className="text-white/90 hover:text-white transition-colors font-medium"
              >
                Exemplos
              </button>
              <Button 
                onClick={() => setLocation('/login')}
                className="bg-white text-primary hover:bg-gray-100 transition-colors font-semibold px-6"
              >
                Entrar
              </Button>
            </div>
            <div className="md:hidden">
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-white">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-72">
                  <SheetHeader>
                    <SheetTitle className="text-left">Menu</SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col space-y-4 mt-6">
                    <button 
                      onClick={() => {
                        setShowHowItWorks(true);
                        setMobileMenuOpen(false);
                      }}
                      className="text-left p-3 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      Como Funciona
                    </button>
                    <button 
                      onClick={() => {
                        setShowExamples(true);
                        setMobileMenuOpen(false);
                      }}
                      className="text-left p-3 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      Exemplos
                    </button>
                    <Button 
                      onClick={() => {
                        setLocation('/login');
                        setMobileMenuOpen(false);
                      }}
                      className="bg-primary text-white hover:bg-primary/90 w-full justify-start"
                    >
                      Entrar
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
            <button className="md:hidden text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="flex-1 flex items-center justify-center px-4 py-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="heading text-white text-3xl sm:text-4xl md:text-6xl font-bold mb-4 md:mb-6 drop-shadow-xl">
              Crie o Chá de Bebê dos seus sonhos
            </h1>
            <p className="text-white text-base sm:text-lg md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto drop-shadow-lg font-medium px-4">
              Uma plataforma completa para organizar seu chá de bebê com lista de presentes virtuais, confirmação de presença e muito mais.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-4">
              <Button 
                onClick={() => setLocation('/register')}
                className="bg-white text-primary px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                size="lg"
              >
                Criar Meu Chá de Bebê
              </Button>
              <Button 
                onClick={() => setLocation('/event/1')}
                className="bg-white/40 border-2 border-white text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-white hover:text-primary transition-all shadow-lg backdrop-blur-md"
                size="lg"
              >
                Sou Convidado(a)
              </Button>
            </div>
          </div>
        </div>

        {/* Features Preview */}
        <div className="p-4 md:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <Card className="bg-white/40 backdrop-blur-lg border-white/40 border text-white text-center hover:bg-white/45 transition-all shadow-xl">
              <CardContent className="p-6 md:p-8">
                <Gift className="mx-auto text-3xl mb-4 w-12 h-12 md:w-14 md:h-14 drop-shadow-lg" />
                <h3 className="heading font-bold text-base md:text-lg mb-2 md:mb-3">Lista de Presentes Virtual</h3>
                <p className="text-white text-xs md:text-sm font-medium leading-relaxed">Presentes convertidos em crédito para os pais</p>
              </CardContent>
            </Card>
            <Card className="bg-white/40 backdrop-blur-lg border-white/40 border text-white text-center hover:bg-white/45 transition-all shadow-xl">
              <CardContent className="p-6 md:p-8">
                <Users className="mx-auto text-3xl mb-4 w-12 h-12 md:w-14 md:h-14 drop-shadow-lg" />
                <h3 className="heading font-bold text-base md:text-lg mb-2 md:mb-3">Confirmação de Presença</h3>
                <p className="text-white text-xs md:text-sm font-medium leading-relaxed">Controle fácil de quantos convidados virão</p>
              </CardContent>
            </Card>
            <Card className="bg-white/40 backdrop-blur-lg border-white/40 border text-white text-center hover:bg-white/45 transition-all shadow-xl">
              <CardContent className="p-6 md:p-8">
                <MapPin className="mx-auto text-3xl mb-4 w-12 h-12 md:w-14 md:h-14 drop-shadow-lg" />
                <h3 className="heading font-bold text-base md:text-lg mb-2 md:mb-3">Local do Evento</h3>
                <p className="text-white text-xs md:text-sm font-medium leading-relaxed">Localização com integração ao Google Maps</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Como Funciona Dialog */}
      <Dialog open={showHowItWorks} onOpenChange={setShowHowItWorks}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-primary mb-4">Como Funciona</DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">1</div>
              <div>
                <h3 className="font-bold text-lg mb-2">Criar sua Conta</h3>
                <p className="text-gray-600">Registre-se gratuitamente e comece a criar seu evento especial em minutos.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">2</div>
              <div>
                <h3 className="font-bold text-lg mb-2">Configurar o Evento</h3>
                <p className="text-gray-600">Adicione detalhes do bebê, data, local e personalize com tema e cores.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">3</div>
              <div>
                <h3 className="font-bold text-lg mb-2">Lista de Presentes</h3>
                <p className="text-gray-600">Crie uma lista personalizada com presentes que serão convertidos em crédito.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">4</div>
              <div>
                <h3 className="font-bold text-lg mb-2">Convidar Pessoas</h3>
                <p className="text-gray-600">Compartilhe o link do evento para que os convidados confirmem presença e escolham presentes.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">5</div>
              <div>
                <h3 className="font-bold text-lg mb-2">Gerenciar Tudo</h3>
                <p className="text-gray-600">Acompanhe confirmações, presentes escolhidos e mensagens em tempo real.</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Exemplos Dialog */}
      <Dialog open={showExamples} onOpenChange={setShowExamples}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-primary mb-4">Exemplos de Eventos</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Heart className="w-6 h-6 text-pink-500" />
                  <h3 className="font-bold text-lg">Chá da Sofia</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">Tema: Princesas</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Convidados confirmados:</span>
                    <span className="font-medium">45/50</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Presentes escolhidos:</span>
                    <span className="font-medium">32/40</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Valor arrecadado:</span>
                    <span className="font-medium">R$ 3.200</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Star className="w-6 h-6 text-blue-500" />
                  <h3 className="font-bold text-lg">Chá do Miguel</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">Tema: Aviões</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Convidados confirmados:</span>
                    <span className="font-medium">38/40</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Presentes escolhidos:</span>
                    <span className="font-medium">35/38</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Valor arrecadado:</span>
                    <span className="font-medium">R$ 2.800</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Clock className="w-6 h-6 text-green-500" />
                  <h3 className="font-bold text-lg">Chá da Luna</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">Tema: Lua e Estrelas</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Convidados confirmados:</span>
                    <span className="font-medium">62/70</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Presentes escolhidos:</span>
                    <span className="font-medium">58/65</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Valor arrecadado:</span>
                    <span className="font-medium">R$ 4.100</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Baby className="w-6 h-6 text-purple-500" />
                  <h3 className="font-bold text-lg">Chá da Helena</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">Tema: Jardim Encantado</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Convidados confirmados:</span>
                    <span className="font-medium">29/35</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Presentes escolhidos:</span>
                    <span className="font-medium">26/30</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Valor arrecadado:</span>
                    <span className="font-medium">R$ 2.400</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
