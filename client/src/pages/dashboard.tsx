import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Baby, Gift, Users, MessageSquare, ExternalLink, MapPin, LogOut, Settings, User, Music } from "lucide-react";

export default function Dashboard() {
  const [, setLocation] = useLocation();

  // Mock data
  const stats = {
    giftsRaised: 2450,
    confirmedGuests: 28,
    messages: 15
  };

  const recentActivity = [
    { type: 'gift', name: 'Ana Silva comprou "Berço Portátil"', time: 'Há 2 horas', amount: 'R$ 350,00' },
    { type: 'rsvp', name: 'Pedro Santos confirmou presença', time: 'Há 4 horas', amount: '3 pessoas' },
    { type: 'message', name: 'Maria deixou uma mensagem', time: 'Há 6 horas', amount: '' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Baby className="text-primary text-2xl w-8 h-8" />
              <div>
                <h1 className="heading text-xl font-bold text-gray-900">Chá da Maria Clara</h1>
                <p className="text-sm text-gray-500">25 de Dezembro, 2024</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                onClick={() => setLocation('/event/1')}
                className="text-primary hover:text-primary/80 transition-colors"
              >
                <ExternalLink className="mr-2 w-4 h-4" />Ver site público
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="w-8 h-8 rounded-full p-0">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">M</span>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    <span>Meu Perfil</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Configurações</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setLocation('/')}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sair</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="rounded-2xl card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 rounded-xl bg-green-100">
                  <Gift className="text-green-600 text-xl w-6 h-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Presentes Arrecadados</p>
                  <p className="text-2xl font-bold text-gray-900">R$ {stats.giftsRaised.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-2xl card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 rounded-xl bg-blue-100">
                  <Users className="text-blue-600 text-xl w-6 h-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Convidados Confirmados</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.confirmedGuests}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-2xl card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 rounded-xl bg-purple-100">
                  <MessageSquare className="text-purple-600 text-xl w-6 h-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Mensagens Recebidas</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.messages}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <Card className="rounded-2xl card-shadow">
            <CardHeader>
              <CardTitle className="heading text-lg font-semibold text-gray-900">Atividades Recentes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.type === 'gift' ? 'bg-green-100' :
                      activity.type === 'rsvp' ? 'bg-blue-100' : 'bg-purple-100'
                    }`}>
                      {activity.type === 'gift' && <Gift className="text-green-600 w-5 h-5" />}
                      {activity.type === 'rsvp' && <Users className="text-blue-600 w-5 h-5" />}
                      {activity.type === 'message' && <MessageSquare className="text-purple-600 w-5 h-5" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.name}</p>
                      <p className="text-xs text-gray-500">{activity.time}{activity.amount && ` - ${activity.amount}`}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Management Options */}
          <Card className="rounded-2xl card-shadow">
            <CardHeader>
              <CardTitle className="heading text-lg font-semibold text-gray-900">Gerenciar Evento</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  variant="outline"
                  onClick={() => setLocation('/admin/gifts')}
                  className="p-4 h-auto flex-col border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  <Gift className="text-primary text-2xl mb-2 w-8 h-8" />
                  <span className="text-sm font-medium text-gray-900">Lista de Presentes</span>
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setLocation('/admin/guests')}
                  className="p-4 h-auto flex-col border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  <Users className="text-primary text-2xl mb-2 w-8 h-8" />
                  <span className="text-sm font-medium text-gray-900">Convidados</span>
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setLocation('/admin/location')}
                  className="p-4 h-auto flex-col border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  <MapPin className="text-primary text-2xl mb-2 w-8 h-8" />
                  <span className="text-sm font-medium text-gray-900">Local</span>
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setLocation('/admin/music')}
                  className="p-4 h-auto flex-col border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  <Music className="text-primary text-2xl mb-2 w-8 h-8" />
                  <span className="text-sm font-medium text-gray-900">Música</span>
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setLocation('/admin/messages')}
                  className="p-4 h-auto flex-col border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  <MessageSquare className="text-primary text-2xl mb-2 w-8 h-8" />
                  <span className="text-sm font-medium text-gray-900">Mensagens</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
