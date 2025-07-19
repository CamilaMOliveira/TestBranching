import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";

export default function PaymentSuccess() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-md mx-auto text-center">
        <Card className="rounded-3xl shadow-xl">
          <CardContent className="p-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="text-green-600 text-3xl w-12 h-12" />
            </div>
            <h1 className="heading text-2xl font-bold text-gray-800 mb-4">Presente Enviado!</h1>
            <p className="text-gray-600 mb-6">Seu presente foi processado com sucesso. Os papais da Maria Clara ficarão muito felizes!</p>
            
            <Card className="bg-gray-50 rounded-2xl mb-6">
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Detalhes da Compra</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>Presente: Body Manga Longa Rosa</p>
                  <p>Valor: R$ 89,90</p>
                  <p>ID: #BSP2024001</p>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Button 
                onClick={() => setLocation('/event/1')}
                className="w-full bg-gradient-to-r from-primary to-accent text-white py-3 rounded-xl font-medium hover:shadow-md transition-all"
              >
                Voltar ao Evento
              </Button>
              <Button 
                onClick={() => setLocation('/event/1/gifts')}
                variant="outline"
                className="w-full border border-primary text-primary py-3 rounded-xl font-medium hover:bg-primary hover:text-white transition-all"
              >
                Escolher Outro Presente
              </Button>
            </div>

            <p className="text-xs text-gray-500 mt-6">
              Um email de confirmação foi enviado para você
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
