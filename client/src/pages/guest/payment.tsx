import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, CreditCard, Smartphone, FileText } from "lucide-react";

export default function Payment() {
  const [, setLocation] = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("credit");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [message, setMessage] = useState("");

  const handlePayment = () => {
    // Mock payment processing
    setLocation('/event/1/gifts/success');
  };

  // Mock gift data
  const selectedGift = {
    name: "Body Manga Longa Rosa",
    price: 8990,
    imageUrl: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-blue-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Button 
            variant="ghost" 
            onClick={() => setLocation('/event/1/gifts')}
            className="text-primary hover:text-primary/80 transition-colors mb-4"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />Voltar aos presentes
          </Button>
          <h1 className="heading text-3xl font-bold text-gray-800 mb-2">Finalizar Presente</h1>
          <p className="text-gray-600">Complete sua compra para presentear a Maria Clara</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="rounded-2xl card-shadow">
              <CardHeader>
                <CardTitle className="heading font-semibold text-gray-800">Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <img 
                      src={selectedGift.imageUrl} 
                      alt={selectedGift.name} 
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <h4 className="font-medium text-gray-800">{selectedGift.name}</h4>
                      <p className="text-sm text-gray-600">Quantidade: 1</p>
                    </div>
                  </div>
                  <div className="border-t pt-4">
                    <div className="flex justify-between text-lg font-bold text-gray-800">
                      <span>Total:</span>
                      <span className="text-primary">R$ {(selectedGift.price / 100).toFixed(2).replace('.', ',')}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Form */}
          <div className="lg:col-span-2">
            <Card className="rounded-2xl card-shadow">
              <CardHeader>
                <CardTitle className="heading font-semibold text-gray-800">Dados do Pagamento</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handlePayment(); }}>
                  <div>
                    <Label className="text-sm font-medium text-gray-700">Nome do Presenteador</Label>
                    <Input 
                      className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                      placeholder="Seu nome completo"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700">Email</Label>
                    <Input 
                      type="email" 
                      className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                      placeholder="seu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">Forma de Pagamento</Label>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="grid grid-cols-3 gap-4">
                      <div>
                        <RadioGroupItem value="credit" id="credit" className="peer sr-only" />
                        <Label htmlFor="credit" className="flex flex-col items-center p-4 border border-gray-300 rounded-xl cursor-pointer hover:border-primary transition-colors peer-checked:border-primary peer-checked:bg-primary/5">
                          <CreditCard className="text-2xl text-primary mb-2 w-8 h-8" />
                          <span className="text-sm">Cartão</span>
                        </Label>
                      </div>
                      <div>
                        <RadioGroupItem value="pix" id="pix" className="peer sr-only" />
                        <Label htmlFor="pix" className="flex flex-col items-center p-4 border border-gray-300 rounded-xl cursor-pointer hover:border-primary transition-colors peer-checked:border-primary peer-checked:bg-primary/5">
                          <Smartphone className="text-2xl text-primary mb-2 w-8 h-8" />
                          <span className="text-sm">PIX</span>
                        </Label>
                      </div>
                      <div>
                        <RadioGroupItem value="boleto" id="boleto" className="peer sr-only" />
                        <Label htmlFor="boleto" className="flex flex-col items-center p-4 border border-gray-300 rounded-xl cursor-pointer hover:border-primary transition-colors peer-checked:border-primary peer-checked:bg-primary/5">
                          <FileText className="text-2xl text-primary mb-2 w-8 h-8" />
                          <span className="text-sm">Boleto</span>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Credit Card Fields */}
                  {paymentMethod === "credit" && (
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Número do Cartão</Label>
                        <Input 
                          className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                          placeholder="1234 5678 9012 3456"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium text-gray-700">Validade</Label>
                          <Input 
                            className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                            placeholder="MM/AA"
                            value={expiryDate}
                            onChange={(e) => setExpiryDate(e.target.value)}
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-700">CVV</Label>
                          <Input 
                            className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                            placeholder="123"
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value)}
                          />
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Nome no Cartão</Label>
                        <Input 
                          className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                          placeholder="Nome como está no cartão"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <Label className="text-sm font-medium text-gray-700">Mensagem para os Papais (opcional)</Label>
                    <Textarea 
                      className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary h-24 resize-none"
                      placeholder="Deixe uma mensagem carinhosa..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-400 to-green-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all"
                  >
                    Finalizar Presente - R$ {(selectedGift.price / 100).toFixed(2).replace('.', ',')}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
