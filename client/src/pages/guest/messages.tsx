import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Heart, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Messages() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    toast({
      title: "Mensagem enviada!",
      description: "Os papais ficarão muito felizes com sua mensagem carinhosa.",
    });
    setName("");
    setMessage("");
  };

  // Mock messages data
  const messages = [
    {
      id: 1,
      name: "Ana Silva",
      message: "Queridos Marina e João, estou muito feliz por vocês! A Maria Clara já é muito amada e será uma princesinha linda. Mal posso esperar para conhecê-la! 💕👶",
      time: "Há 2 horas",
      likes: 12,
      initials: "AS",
      bgColor: "from-pink-400 to-pink-600"
    },
    {
      id: 2,
      name: "Pedro Santos",
      message: "Parabéns pelo momento tão especial! Tenho certeza de que vocês serão pais maravilhosos. A Maria Clara terá muito amor! 🌟",
      time: "Há 5 horas",
      likes: 8,
      initials: "PS",
      bgColor: "from-blue-400 to-blue-600"
    },
    {
      id: 3,
      name: "Maria Oliveira",
      message: "Que alegria saber da chegada da Maria Clara! Vocês merecem toda a felicidade do mundo. Já estou ansiosa para o chá de bebê! 🎉👶💖",
      time: "Ontem",
      likes: 15,
      initials: "MO",
      bgColor: "from-purple-400 to-purple-600"
    }
  ];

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
          <h1 className="heading text-3xl font-bold text-gray-800 mb-2">Mural de Recados</h1>
          <p className="text-gray-600">Deixe uma mensagem carinhosa para os papais da Maria Clara</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Message Form */}
          <div className="lg:col-span-1">
            <Card className="rounded-2xl card-shadow">
              <CardHeader>
                <CardTitle className="heading font-semibold text-gray-800">Deixar Recado</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
                  <div>
                    <Label className="text-sm font-medium text-gray-700">Seu nome</Label>
                    <Input 
                      className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                      placeholder="Seu nome"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700">Sua mensagem</Label>
                    <Textarea 
                      className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary h-32 resize-none"
                      placeholder="Escreva uma mensagem carinhosa para os papais..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary to-accent text-white py-3 rounded-xl font-medium hover:shadow-md transition-all"
                  >
                    Enviar Mensagem
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Messages List */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {messages.map((msg) => (
                <Card key={msg.id} className="rounded-2xl card-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${msg.bgColor} rounded-full flex items-center justify-center`}>
                        <span className="text-white font-medium">{msg.initials}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-800">{msg.name}</h4>
                          <span className="text-sm text-gray-500">{msg.time}</span>
                        </div>
                        <p className="text-gray-700 leading-relaxed mb-4">
                          {msg.message}
                        </p>
                        <div className="flex items-center space-x-4">
                          <Button 
                            variant="ghost"
                            className="text-red-500 hover:text-red-600 transition-colors p-1 h-auto"
                          >
                            <Heart className="mr-1 w-4 h-4" />
                            {msg.likes}
                          </Button>
                          <Button 
                            variant="ghost"
                            className="text-blue-500 hover:text-blue-600 transition-colors p-1 h-auto"
                          >
                            <MessageCircle className="mr-1 w-4 h-4" />
                            Responder
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Load More */}
              <div className="text-center">
                <Button 
                  variant="ghost"
                  className="text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  Carregar mais mensagens
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
