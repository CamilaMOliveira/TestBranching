import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plus, Edit, Trash2, LogOut } from "lucide-react";

export default function GiftManagement() {
  const [, setLocation] = useLocation();
  const [showAddForm, setShowAddForm] = useState(false);
  const [giftName, setGiftName] = useState("");
  const [giftPrice, setGiftPrice] = useState("");
  const [giftCategory, setGiftCategory] = useState("");
  const [giftDescription, setGiftDescription] = useState("");

  // Mock gifts data
  const gifts = [
    {
      id: 1,
      name: "Body Manga Longa Rosa",
      description: "Conjunto com 3 bodies em algodão",
      price: 8990,
      category: "vestuario",
      isPurchased: false,
      purchasedBy: null
    },
    {
      id: 2,
      name: "Kit Higiene Completo",
      description: "Shampoo, sabonete e creme",
      price: 15650,
      category: "higiene",
      isPurchased: false,
      purchasedBy: null
    },
    {
      id: 3,
      name: "Berço Portátil",
      description: "Berço dobrável com mosquiteiro",
      price: 35000,
      category: "berco",
      isPurchased: true,
      purchasedBy: "Ana Silva"
    }
  ];

  const handleAddGift = () => {
    // Mock add gift functionality
    setShowAddForm(false);
    setGiftName("");
    setGiftPrice("");
    setGiftCategory("");
    setGiftDescription("");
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
              <h1 className="heading text-xl font-bold text-gray-900">Gerenciar Lista de Presentes</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                onClick={() => setShowAddForm(true)}
                className="bg-primary text-white hover:bg-primary/90"
              >
                <Plus className="mr-2 w-4 h-4" />Adicionar Presente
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Add Gift Form */}
        {showAddForm && (
          <Card className="rounded-2xl card-shadow mb-8">
            <CardHeader>
              <CardTitle className="heading font-semibold text-gray-900">Adicionar Novo Presente</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => { e.preventDefault(); handleAddGift(); }}>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Nome do Presente</Label>
                  <Input 
                    className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                    placeholder="Ex: Body Manga Longa"
                    value={giftName}
                    onChange={(e) => setGiftName(e.target.value)}
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Preço (R$)</Label>
                  <Input 
                    type="number" 
                    className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                    placeholder="89.90"
                    value={giftPrice}
                    onChange={(e) => setGiftPrice(e.target.value)}
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Categoria</Label>
                  <Select value={giftCategory} onValueChange={setGiftCategory}>
                    <SelectTrigger className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary">
                      <SelectValue placeholder="Selecione a categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vestuario">Vestuário</SelectItem>
                      <SelectItem value="higiene">Higiene</SelectItem>
                      <SelectItem value="berco">Berço/Quarto</SelectItem>
                      <SelectItem value="brinquedos">Brinquedos</SelectItem>
                      <SelectItem value="alimentacao">Alimentação</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Descrição</Label>
                  <Input 
                    className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                    placeholder="Breve descrição do presente"
                    value={giftDescription}
                    onChange={(e) => setGiftDescription(e.target.value)}
                  />
                </div>
                <div className="md:col-span-2 flex space-x-4">
                  <Button type="submit" className="bg-primary text-white hover:bg-primary/90">
                    Adicionar Presente
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowAddForm(false)}
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Gifts List */}
        <Card className="rounded-2xl card-shadow">
          <CardHeader>
            <CardTitle className="heading font-semibold text-gray-900">Lista Atual de Presentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {gifts.map((gift) => (
                <div key={gift.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-primary/30 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4">
                      <div>
                        <h3 className="font-medium text-gray-900">{gift.name}</h3>
                        <p className="text-sm text-gray-600">{gift.description}</p>
                        <p className="text-lg font-semibold text-primary">R$ {(gift.price / 100).toFixed(2).replace('.', ',')}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Badge className={`${
                      gift.isPurchased 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {gift.isPurchased ? 'Presenteado' : 'Disponível'}
                    </Badge>
                    {gift.isPurchased && (
                      <span className="text-sm text-gray-600">por {gift.purchasedBy}</span>
                    )}
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-800">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
