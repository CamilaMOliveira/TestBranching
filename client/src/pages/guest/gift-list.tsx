import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

export default function GiftList() {
  const [, setLocation] = useLocation();

  // Mock gift data
  const gifts = [
    {
      id: 1,
      name: "Body Manga Longa Rosa",
      description: "Conjunto com 3 bodies em algodão",
      price: 8990,
      imageUrl: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      isPurchased: false,
      category: "vestuario"
    },
    {
      id: 2,
      name: "Kit Higiene Completo",
      description: "Shampoo, sabonete e creme",
      price: 15650,
      imageUrl: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      isPurchased: false,
      category: "higiene"
    },
    {
      id: 3,
      name: "Berço Portátil",
      description: "Berço dobrável com mosquiteiro",
      price: 35000,
      imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      isPurchased: true,
      category: "berco"
    },
    {
      id: 4,
      name: "Kit Brinquedos Educativos",
      description: "Chocalhos e mordedores",
      price: 7890,
      imageUrl: "https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      isPurchased: false,
      category: "brinquedos"
    },
    {
      id: 5,
      name: "Manta Super Macia",
      description: "100% algodão orgânico",
      price: 12500,
      imageUrl: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      isPurchased: false,
      category: "vestuario"
    },
    {
      id: 6,
      name: "Kit Mamadeiras",
      description: "3 mamadeiras anti-cólica",
      price: 18990,
      imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      isPurchased: false,
      category: "alimentacao"
    }
  ];

  const totalRaised = gifts.filter(g => g.isPurchased).reduce((acc, g) => acc + g.price, 0);
  const targetAmount = 500000; // R$ 5,000.00

  const categories = [
    { key: 'todos', label: 'Todos' },
    { key: 'vestuario', label: 'Vestuário' },
    { key: 'higiene', label: 'Higiene' },
    { key: 'berco', label: 'Berço/Quarto' },
    { key: 'brinquedos', label: 'Brinquedos' }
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
          <h1 className="heading text-3xl font-bold text-gray-800 mb-2">Lista de Presentes</h1>
          <p className="text-gray-600">Escolha um presente virtual para a Maria Clara!</p>
          <Card className="inline-block mt-4 rounded-2xl">
            <CardContent className="p-4">
              <p className="text-sm text-gray-600">Arrecadado: <span className="font-bold text-primary">R$ {(totalRaised / 100).toFixed(2).replace('.', ',')}</span> de R$ {(targetAmount / 100).toFixed(2).replace('.', ',')}</p>
              <div className="w-64 bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all" 
                  style={{ width: `${(totalRaised / targetAmount) * 100}%` }}
                ></div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Gift Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <Button 
              key={category.key}
              variant={category.key === 'todos' ? "default" : "outline"}
              className={`px-6 py-2 rounded-full transition-colors ${
                category.key === 'todos' 
                  ? 'bg-primary text-white' 
                  : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
              }`}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Gift Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gifts.map((gift) => (
            <Card key={gift.id} className={`rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow ${gift.isPurchased ? 'opacity-60' : ''}`}>
              <img 
                src={gift.imageUrl} 
                alt={gift.name} 
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-800 mb-2">{gift.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{gift.description}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xl font-bold ${gift.isPurchased ? 'text-gray-400 line-through' : 'text-primary'}`}>
                    R$ {(gift.price / 100).toFixed(2).replace('.', ',')}
                  </span>
                  <Badge className={`${gift.isPurchased ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                    {gift.isPurchased ? 'Presenteado' : 'Disponível'}
                  </Badge>
                </div>
                <Button 
                  className={`w-full py-3 rounded-xl font-medium transition-all ${
                    gift.isPurchased 
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-primary to-accent text-white hover:shadow-md'
                  }`}
                  disabled={gift.isPurchased}
                  onClick={() => !gift.isPurchased && setLocation('/event/1/gifts/payment')}
                >
                  {gift.isPurchased ? 'Já foi presenteado' : 'Presentear'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
