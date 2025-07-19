import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, MessageSquare, Heart, Flag, Trash2, Eye, Filter, LogOut } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function MessagesManagement() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedMessages, setSelectedMessages] = useState<number[]>([]);

  // Mock messages data
  const [messages, setMessages] = useState([
    {
      id: 1,
      name: "Ana Silva",
      message: "Queridos Marina e João, estou muito feliz por vocês! A Maria Clara já é muito amada e será uma princesinha linda. Mal posso esperar para conhecê-la! 💕👶",
      email: "ana.silva@email.com",
      createdAt: "2024-12-20T14:30:00Z",
      likes: 12,
      status: "approved" as const,
      isPublic: true
    },
    {
      id: 2,
      name: "Pedro Santos",
      message: "Parabéns pelo momento tão especial! Tenho certeza de que vocês serão pais maravilhosos. A Maria Clara terá muito amor! 🌟",
      email: "pedro@email.com",
      createdAt: "2024-12-20T10:15:00Z",
      likes: 8,
      status: "approved" as const,
      isPublic: true
    },
    {
      id: 3,
      name: "Maria Oliveira",
      message: "Que alegria saber da chegada da Maria Clara! Vocês merecem toda a felicidade do mundo. Já estou ansiosa para o chá de bebê! 🎉👶💖",
      email: "maria.oliveira@email.com",
      createdAt: "2024-12-19T16:45:00Z",
      likes: 15,
      status: "approved" as const,
      isPublic: true
    },
    {
      id: 4,
      name: "João Carlos",
      message: "Esta mensagem contém conteúdo inapropriado que precisa ser moderado pelos administradores do evento.",
      email: "joao@email.com",
      createdAt: "2024-12-19T12:20:00Z",
      likes: 0,
      status: "pending" as const,
      isPublic: false
    },
    {
      id: 5,
      name: "Carla Lima",
      message: "Desejo muito amor e felicidade para a família! A Maria Clara será muito abençoada!",
      email: "carla@email.com",
      createdAt: "2024-12-18T09:30:00Z",
      likes: 6,
      status: "pending" as const,
      isPublic: false
    }
  ]);

  const getFilteredMessages = () => {
    switch (filterStatus) {
      case "approved":
        return messages.filter(m => m.status === "approved");
      case "pending":
        return messages.filter(m => m.status === "pending");
      case "rejected":
        return messages.filter(m => m.status === "rejected");
      default:
        return messages;
    }
  };

  const approveMessage = (messageId: number) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { ...msg, status: "approved" as const, isPublic: true }
        : msg
    ));
    toast({
      title: "Mensagem aprovada!",
      description: "A mensagem agora está visível para todos os convidados.",
    });
  };

  const rejectMessage = (messageId: number) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { ...msg, status: "rejected" as const, isPublic: false }
        : msg
    ));
    toast({
      title: "Mensagem rejeitada",
      description: "A mensagem foi rejeitada e não será exibida publicamente.",
    });
  };

  const deleteMessage = (messageId: number) => {
    setMessages(prev => prev.filter(msg => msg.id !== messageId));
    toast({
      title: "Mensagem excluída",
      description: "A mensagem foi permanentemente removida.",
    });
  };

  const toggleMessageSelection = (messageId: number) => {
    setSelectedMessages(prev => 
      prev.includes(messageId)
        ? prev.filter(id => id !== messageId)
        : [...prev, messageId]
    );
  };

  const bulkApprove = () => {
    setMessages(prev => prev.map(msg => 
      selectedMessages.includes(msg.id)
        ? { ...msg, status: "approved" as const, isPublic: true }
        : msg
    ));
    setSelectedMessages([]);
    toast({
      title: `${selectedMessages.length} mensagens aprovadas!`,
      description: "As mensagens selecionadas agora estão visíveis para todos.",
    });
  };

  const bulkReject = () => {
    setMessages(prev => prev.map(msg => 
      selectedMessages.includes(msg.id)
        ? { ...msg, status: "rejected" as const, isPublic: false }
        : msg
    ));
    setSelectedMessages([]);
    toast({
      title: `${selectedMessages.length} mensagens rejeitadas`,
      description: "As mensagens selecionadas foram rejeitadas.",
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredMessages = getFilteredMessages();
  const pendingCount = messages.filter(m => m.status === "pending").length;
  const approvedCount = messages.filter(m => m.status === "approved").length;
  const totalLikes = messages.filter(m => m.status === "approved").reduce((acc, m) => acc + m.likes, 0);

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
              <h1 className="heading text-xl font-bold text-gray-900">Gerenciar Mensagens</h1>
            </div>
            <div className="flex items-center space-x-4">
              {selectedMessages.length > 0 && (
                <>
                  <Button 
                    onClick={bulkApprove}
                    className="bg-green-600 text-white hover:bg-green-700"
                    size="sm"
                  >
                    Aprovar Selecionadas ({selectedMessages.length})
                  </Button>
                  <Button 
                    onClick={bulkReject}
                    variant="outline"
                    className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                    size="sm"
                  >
                    Rejeitar Selecionadas
                  </Button>
                </>
              )}
              <Button 
                variant="ghost"
                onClick={() => setLocation('/')}
                className="text-gray-600 hover:text-gray-800"
                size="sm"
              >
                <LogOut className="mr-2 w-4 h-4" />Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="rounded-2xl card-shadow">
            <CardContent className="p-6 text-center">
              <MessageSquare className="mx-auto text-blue-600 text-3xl mb-2 w-12 h-12" />
              <p className="text-2xl font-bold text-gray-900">{messages.length}</p>
              <p className="text-sm text-gray-600">Total de Mensagens</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl card-shadow">
            <CardContent className="p-6 text-center">
              <Eye className="mx-auto text-green-600 text-3xl mb-2 w-12 h-12" />
              <p className="text-2xl font-bold text-gray-900">{approvedCount}</p>
              <p className="text-sm text-gray-600">Aprovadas</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl card-shadow">
            <CardContent className="p-6 text-center">
              <Flag className="mx-auto text-orange-600 text-3xl mb-2 w-12 h-12" />
              <p className="text-2xl font-bold text-gray-900">{pendingCount}</p>
              <p className="text-sm text-gray-600">Pendentes</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl card-shadow">
            <CardContent className="p-6 text-center">
              <Heart className="mx-auto text-red-600 text-3xl mb-2 w-12 h-12" />
              <p className="text-2xl font-bold text-gray-900">{totalLikes}</p>
              <p className="text-sm text-gray-600">Total de Curtidas</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="rounded-2xl card-shadow mb-8">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Filter className="text-gray-600 w-5 h-5" />
              <Label className="text-sm font-medium text-gray-700">Filtrar por status:</Label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Selecione um status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as mensagens</SelectItem>
                  <SelectItem value="approved">Aprovadas</SelectItem>
                  <SelectItem value="pending">Pendentes</SelectItem>
                  <SelectItem value="rejected">Rejeitadas</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Messages List */}
        <Card className="rounded-2xl card-shadow">
          <CardHeader>
            <CardTitle className="heading font-semibold text-gray-900">
              {filterStatus === "all" ? "Todas as Mensagens" :
               filterStatus === "approved" ? "Mensagens Aprovadas" :
               filterStatus === "pending" ? "Mensagens Pendentes" :
               "Mensagens Rejeitadas"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredMessages.length === 0 ? (
                <div className="text-center py-8">
                  <MessageSquare className="mx-auto text-gray-400 w-16 h-16 mb-4" />
                  <p className="text-gray-600">Nenhuma mensagem encontrada nesta categoria.</p>
                </div>
              ) : (
                filteredMessages.map((message) => (
                  <div key={message.id} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-xl hover:border-primary/30 transition-colors">
                    <input
                      type="checkbox"
                      checked={selectedMessages.includes(message.id)}
                      onChange={() => toggleMessageSelection(message.id)}
                      className="mt-2 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-medium text-gray-900">{message.name}</h3>
                          <p className="text-sm text-gray-500">{message.email}</p>
                          <p className="text-xs text-gray-400">
                            {formatDate(message.createdAt)}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={`${
                            message.status === "approved" ? "bg-green-100 text-green-800" :
                            message.status === "pending" ? "bg-yellow-100 text-yellow-800" :
                            "bg-red-100 text-red-800"
                          }`}>
                            {message.status === "approved" ? "Aprovada" :
                             message.status === "pending" ? "Pendente" :
                             "Rejeitada"}
                          </Badge>
                          {message.isPublic && (
                            <Badge className="bg-blue-100 text-blue-800">Pública</Badge>
                          )}
                        </div>
                      </div>
                      <p className="text-gray-700 mb-3 leading-relaxed">{message.message}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Heart className="w-4 h-4 text-red-500" />
                          <span className="text-sm text-gray-600">{message.likes} curtidas</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          {message.status === "pending" && (
                            <>
                              <Button 
                                onClick={() => approveMessage(message.id)}
                                size="sm"
                                className="bg-green-600 text-white hover:bg-green-700"
                              >
                                Aprovar
                              </Button>
                              <Button 
                                onClick={() => rejectMessage(message.id)}
                                size="sm"
                                variant="outline"
                                className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                              >
                                Rejeitar
                              </Button>
                            </>
                          )}
                          {message.status === "rejected" && (
                            <Button 
                              onClick={() => approveMessage(message.id)}
                              size="sm"
                              className="bg-green-600 text-white hover:bg-green-700"
                            >
                              Aprovar
                            </Button>
                          )}
                          <Button 
                            onClick={() => deleteMessage(message.id)}
                            size="sm"
                            variant="ghost"
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
