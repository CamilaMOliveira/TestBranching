import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plus, Mail, Phone, Users, LogOut } from "lucide-react";

export default function GuestManagement() {
  const [, setLocation] = useLocation();
  const [showAddForm, setShowAddForm] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");

  // Mock guests data
  const guests = [
    {
      id: 1,
      name: "Ana Silva Santos",
      email: "ana.silva@email.com",
      phone: "(11) 99999-1111",
      isAttending: true,
      guestCount: 2,
      rsvpDate: "2024-12-20",
      message: "Muito feliz em participar!"
    },
    {
      id: 2,
      name: "Pedro Santos",
      email: "pedro@email.com",
      phone: "(11) 99999-2222",
      isAttending: true,
      guestCount: 3,
      rsvpDate: "2024-12-18",
      message: null
    },
    {
      id: 3,
      name: "Maria Oliveira",
      email: "maria.oliveira@email.com",
      phone: null,
      isAttending: false,
      guestCount: 0,
      rsvpDate: "2024-12-15",
      message: "Infelizmente não poderei comparecer"
    },
    {
      id: 4,
      name: "João Carlos",
      email: "joao@email.com",
      phone: "(11) 99999-4444",
      isAttending: null,
      guestCount: 0,
      rsvpDate: null,
      message: null
    }
  ];

  const confirmedGuests = guests.filter(g => g.isAttending === true);
  const totalAttendees = confirmedGuests.reduce((acc, g) => acc + g.guestCount, 0);
  const pendingRSVPs = guests.filter(g => g.isAttending === null);

  const handleAddGuest = () => {
    // Mock add guest functionality
    setShowAddForm(false);
    setGuestName("");
    setGuestEmail("");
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
              <h1 className="heading text-xl font-bold text-gray-900">Gerenciar Convidados</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                onClick={() => setShowAddForm(true)}
                className="bg-primary text-white hover:bg-primary/90"
              >
                <Plus className="mr-2 w-4 h-4" />Adicionar Convidado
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
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="rounded-2xl card-shadow">
            <CardContent className="p-6 text-center">
              <Users className="mx-auto text-green-600 text-3xl mb-2 w-12 h-12" />
              <p className="text-2xl font-bold text-gray-900">{confirmedGuests.length}</p>
              <p className="text-sm text-gray-600">Confirmados</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl card-shadow">
            <CardContent className="p-6 text-center">
              <Users className="mx-auto text-blue-600 text-3xl mb-2 w-12 h-12" />
              <p className="text-2xl font-bold text-gray-900">{totalAttendees}</p>
              <p className="text-sm text-gray-600">Total de Pessoas</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl card-shadow">
            <CardContent className="p-6 text-center">
              <Users className="mx-auto text-orange-600 text-3xl mb-2 w-12 h-12" />
              <p className="text-2xl font-bold text-gray-900">{pendingRSVPs.length}</p>
              <p className="text-sm text-gray-600">Pendentes</p>
            </CardContent>
          </Card>
        </div>

        {/* Add Guest Form */}
        {showAddForm && (
          <Card className="rounded-2xl card-shadow mb-8">
            <CardHeader>
              <CardTitle className="heading font-semibold text-gray-900">Adicionar Novo Convidado</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => { e.preventDefault(); handleAddGuest(); }}>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Nome Completo</Label>
                  <Input 
                    className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                    placeholder="Ex: Ana Silva Santos"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Email</Label>
                  <Input 
                    type="email" 
                    className="mt-2 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary"
                    placeholder="ana@email.com"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                  />
                </div>
                <div className="md:col-span-2 flex space-x-4">
                  <Button type="submit" className="bg-primary text-white hover:bg-primary/90">
                    Adicionar Convidado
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

        {/* Guests List */}
        <Card className="rounded-2xl card-shadow">
          <CardHeader>
            <CardTitle className="heading font-semibold text-gray-900">Lista de Convidados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {guests.map((guest) => (
                <div key={guest.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-primary/30 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{guest.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                      <span className="flex items-center">
                        <Mail className="w-4 h-4 mr-1" />
                        {guest.email}
                      </span>
                      {guest.phone && (
                        <span className="flex items-center">
                          <Phone className="w-4 h-4 mr-1" />
                          {guest.phone}
                        </span>
                      )}
                    </div>
                    {guest.message && (
                      <p className="text-sm text-gray-500 mt-1 italic">"{guest.message}"</p>
                    )}
                  </div>
                  <div className="flex items-center space-x-4">
                    {guest.isAttending === true && (
                      <>
                        <Badge className="bg-green-100 text-green-800">
                          Confirmado - {guest.guestCount} {guest.guestCount === 1 ? 'pessoa' : 'pessoas'}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          RSVP: {new Date(guest.rsvpDate!).toLocaleDateString('pt-BR')}
                        </span>
                      </>
                    )}
                    {guest.isAttending === false && (
                      <>
                        <Badge className="bg-red-100 text-red-800">Não Comparecerá</Badge>
                        <span className="text-xs text-gray-500">
                          RSVP: {new Date(guest.rsvpDate!).toLocaleDateString('pt-BR')}
                        </span>
                      </>
                    )}
                    {guest.isAttending === null && (
                      <Badge className="bg-yellow-100 text-yellow-800">Pendente</Badge>
                    )}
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
