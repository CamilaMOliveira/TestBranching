import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Music, Plus, Play, Pause, Volume2, Trash2, Upload, LogOut } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function MusicManagement() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [showAddForm, setShowAddForm] = useState(false);
  const [isPlaying, setIsPlaying] = useState<number | null>(null);

  // Mock data for music tracks
  const [musicTracks, setMusicTracks] = useState([
    {
      id: 1,
      title: "Canção de Ninar",
      artist: "Artista Baby",
      category: "Ninar",
      duration: "3:24",
      file: "cancao-ninar.mp3",
      isDefault: true
    },
    {
      id: 2,
      title: "Música Alegre para Bebê",
      artist: "Baby Music",
      category: "Alegre",
      duration: "2:45",
      file: "musica-alegre.mp3",
      isDefault: false
    },
    {
      id: 3,
      title: "Sons da Natureza",
      artist: "Nature Sounds",
      category: "Relaxante",
      duration: "5:12",
      file: "natureza.mp3",
      isDefault: false
    }
  ]);

  const [newTrack, setNewTrack] = useState({
    title: "",
    artist: "",
    category: "Ninar",
    file: null as File | null
  });

  const handleAddTrack = () => {
    if (!newTrack.title || !newTrack.artist) {
      toast({
        title: "Erro",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }

    const track = {
      id: musicTracks.length + 1,
      title: newTrack.title,
      artist: newTrack.artist,
      category: newTrack.category,
      duration: "0:00", // Would be calculated from actual file
      file: newTrack.file?.name || "unknown.mp3",
      isDefault: false
    };

    setMusicTracks([...musicTracks, track]);
    setNewTrack({ title: "", artist: "", category: "Ninar", file: null });
    setShowAddForm(false);

    toast({
      title: "Sucesso",
      description: "Música adicionada com sucesso!",
    });
  };

  const handleDeleteTrack = (id: number) => {
    setMusicTracks(musicTracks.filter(track => track.id !== id));
    toast({
      title: "Música removida",
      description: "A música foi removida da playlist.",
    });
  };

  const handleSetDefault = (id: number) => {
    setMusicTracks(musicTracks.map(track => ({
      ...track,
      isDefault: track.id === id
    })));
    toast({
      title: "Música padrão definida",
      description: "Esta música será reproduzida automaticamente na festa.",
    });
  };

  const togglePlay = (id: number) => {
    setIsPlaying(isPlaying === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                onClick={() => setLocation('/dashboard')}
                className="text-gray-600 hover:text-gray-800"
              >
                <ArrowLeft className="mr-2 w-4 h-4" />Voltar ao Dashboard
              </Button>
              <h1 className="heading text-xl font-bold text-gray-900">Gerenciar Playlist</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                onClick={() => setShowAddForm(true)}
                className="bg-primary text-white hover:bg-primary/90"
              >
                <Plus className="mr-2 w-4 h-4" />Adicionar Música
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Playlist */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Music className="w-5 h-5" />
                  <span>Playlist do Evento</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {musicTracks.map((track) => (
                    <div key={track.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center space-x-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => togglePlay(track.id)}
                          className="text-primary"
                        >
                          {isPlaying === track.id ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </Button>
                        <div>
                          <h3 className="font-medium">{track.title}</h3>
                          <p className="text-sm text-gray-600">{track.artist} • {track.duration}</p>
                        </div>
                        <Badge variant={track.isDefault ? "default" : "secondary"}>
                          {track.category}
                        </Badge>
                        {track.isDefault && (
                          <Badge className="bg-green-100 text-green-800">Padrão</Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        {!track.isDefault && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleSetDefault(track.id)}
                          >
                            Definir como Padrão
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteTrack(track.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Controls */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Volume2 className="w-5 h-5" />
                  <span>Configurações de Áudio</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Volume da Festa</Label>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    defaultValue="70"
                    className="w-full mt-2"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>0%</span>
                    <span>70%</span>
                    <span>100%</span>
                  </div>
                </div>
                <div>
                  <Label>Reprodução Automática</Label>
                  <Select defaultValue="inicio">
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="inicio">No início da festa</SelectItem>
                      <SelectItem value="rsvp">Quando convidados chegarem</SelectItem>
                      <SelectItem value="manual">Controle manual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Repetir Playlist</Label>
                  <Select defaultValue="sim">
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sim">Sim, repetir</SelectItem>
                      <SelectItem value="nao">Não repetir</SelectItem>
                      <SelectItem value="aleatoria">Ordem aleatória</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Estatísticas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total de músicas:</span>
                  <span className="font-medium">{musicTracks.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duração total:</span>
                  <span className="font-medium">11:21</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Música atual:</span>
                  <span className="font-medium">
                    {musicTracks.find(t => t.isDefault)?.title || "Nenhuma"}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Add Music Form */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Adicionar Nova Música</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title">Título da Música *</Label>
                  <Input
                    id="title"
                    value={newTrack.title}
                    onChange={(e) => setNewTrack({...newTrack, title: e.target.value})}
                    placeholder="Ex: Canção de Ninar"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="artist">Artista *</Label>
                  <Input
                    id="artist"
                    value={newTrack.artist}
                    onChange={(e) => setNewTrack({...newTrack, artist: e.target.value})}
                    placeholder="Ex: Baby Music"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="category">Categoria</Label>
                  <Select 
                    value={newTrack.category} 
                    onValueChange={(value) => setNewTrack({...newTrack, category: value})}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ninar">Ninar</SelectItem>
                      <SelectItem value="Alegre">Alegre</SelectItem>
                      <SelectItem value="Relaxante">Relaxante</SelectItem>
                      <SelectItem value="Clássica">Clássica</SelectItem>
                      <SelectItem value="Instrumental">Instrumental</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="file">Arquivo de Áudio</Label>
                  <div className="mt-1">
                    <input
                      type="file"
                      id="file"
                      accept="audio/*"
                      onChange={(e) => setNewTrack({...newTrack, file: e.target.files?.[0] || null})}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Formatos aceitos: MP3, WAV, OGG</p>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button onClick={handleAddTrack} className="flex-1">
                    <Upload className="mr-2 w-4 h-4" />
                    Adicionar
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddForm(false)} className="flex-1">
                    Cancelar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}