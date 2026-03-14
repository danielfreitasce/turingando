import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { authService, User } from "../lib/auth";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { ArrowLeft, Save } from "lucide-react";
import { toast } from "sonner";

export function ProfileAccount() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      navigate("/login");
      return;
    }
    setUser(currentUser);
    setName(currentUser.name);
    setUsername(currentUser.username);
  }, [navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate password change if fields are filled
    if (newPassword || confirmPassword) {
      if (!currentPassword) {
        toast.error("Digite sua senha atual para alterar a senha");
        return;
      }
      if (newPassword !== confirmPassword) {
        toast.error("As senhas não coincidem");
        return;
      }
      if (newPassword.length < 6) {
        toast.error("A nova senha deve ter pelo menos 6 caracteres");
        return;
      }
    }

    // Update user info
    const updated = authService.updateUser({
      name: name.trim(),
      username: username.trim(),
    });

    if (updated) {
      toast.success("Dados da conta atualizados com sucesso!");
      setUser(updated);
      // Clear password fields
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } else {
      toast.error("Erro ao atualizar dados da conta");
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

        <h1 className="text-3xl md:text-4xl mb-2 text-[#032D60]">Dados da Conta</h1>
        <p className="text-[#555555] mb-8">
          Gerencie suas informações de login e segurança
        </p>

        <form onSubmit={handleSubmit}>
          <Card className="p-6 mb-6 border-[#D8D8D8]">
            <h2 className="text-xl mb-4 text-[#032D60]">Informações Básicas</h2>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome Completo *</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="bg-white border-[#D8D8D8]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="username">Nome de Usuário *</Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="bg-white border-[#D8D8D8]"
                />
                <p className="text-sm text-[#555555]">
                  Este é o nome que você usa para fazer login
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 mb-6 border-[#D8D8D8]">
            <h2 className="text-xl mb-4 text-[#032D60]">Alterar Senha</h2>
            <p className="text-sm text-[#555555] mb-4">
              Deixe os campos em branco se não quiser alterar sua senha
            </p>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Senha Atual</Label>
                <Input
                  id="current-password"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="bg-white border-[#D8D8D8]"
                  autoComplete="current-password"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-password">Nova Senha</Label>
                <Input
                  id="new-password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="bg-white border-[#D8D8D8]"
                  autoComplete="new-password"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirmar Nova Senha</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="bg-white border-[#D8D8D8]"
                  autoComplete="new-password"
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