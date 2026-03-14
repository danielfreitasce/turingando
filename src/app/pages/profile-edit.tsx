import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { authService, User } from "../lib/auth";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";
import { ArrowLeft, Save } from "lucide-react";
import { toast } from "sonner";

export function ProfileEdit() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [currentStudy, setCurrentStudy] = useState("");
  const [showMetrics, setShowMetrics] = useState(false);
  const [showName, setShowName] = useState(true);
  const [showUsername, setShowUsername] = useState(false);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      navigate("/login");
      return;
    }
    setUser(currentUser);
    setCurrentStudy(currentUser.currentStudy || "");
    setShowMetrics(currentUser.showMetrics);
    setShowName(currentUser.showName);
    setShowUsername(currentUser.showUsername);
  }, [navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const updated = authService.updateUser({
      currentStudy: currentStudy.trim() || undefined,
      showMetrics,
      showName,
      showUsername,
    });

    if (updated) {
      toast.success("Perfil atualizado com sucesso!");
      setUser(updated);
      navigate("/profile");
    } else {
      toast.error("Erro ao atualizar perfil");
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <Button asChild variant="ghost" className="mb-6">
          <Link to="/profile" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Voltar ao perfil
          </Link>
        </Button>

        <h1 className="text-3xl md:text-4xl mb-2 text-[#032D60]">Editar Perfil Público</h1>
        <p className="text-[#555555] mb-8">
          Configure o que você deseja compartilhar no seu perfil público
        </p>

        <form onSubmit={handleSubmit}>
          <Card className="p-6 mb-6 border-[#D8D8D8]">
            <h2 className="text-xl mb-4 text-[#032D60]">Informações Públicas</h2>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="current-study">O que você está estudando atualmente?</Label>
                <Textarea
                  id="current-study"
                  value={currentStudy}
                  onChange={(e) => setCurrentStudy(e.target.value)}
                  placeholder="Ex: Algoritmos de Busca, Redes Neurais Profundas..."
                  rows={3}
                  className="bg-white border-[#D8D8D8]"
                />
                <p className="text-sm text-[#555555]">
                  Deixe em branco para não exibir
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 mb-6 border-[#D8D8D8]">
            <h2 className="text-xl mb-4 text-[#032D60]">Privacidade</h2>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex-1 mr-4">
                  <Label htmlFor="show-metrics">Exibir métricas de desempenho</Label>
                  <p className="text-sm text-[#555555] mt-1">
                    Mostra estatísticas de acertos em quizzes
                  </p>
                </div>
                <Switch
                  id="show-metrics"
                  checked={showMetrics}
                  onCheckedChange={setShowMetrics}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 mr-4">
                  <Label htmlFor="show-name">Exibir nome completo</Label>
                  <p className="text-sm text-[#555555] mt-1">
                    Mostra "{user.name}" no perfil público
                  </p>
                </div>
                <Switch
                  id="show-name"
                  checked={showName}
                  onCheckedChange={setShowName}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 mr-4">
                  <Label htmlFor="show-username">Exibir nome de usuário</Label>
                  <p className="text-sm text-[#555555] mt-1">
                    Mostra "@{user.username}" no perfil público
                  </p>
                </div>
                <Switch
                  id="show-username"
                  checked={showUsername}
                  onCheckedChange={setShowUsername}
                />
              </div>
            </div>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              type="submit"
              className="bg-[#0176D3] hover:bg-[#0B5CAB] flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Salvar Alterações
            </Button>
            <Button type="button" variant="outline" asChild>
              <Link to="/profile">Cancelar</Link>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
