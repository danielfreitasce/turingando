import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { authService } from "../lib/auth";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { UserPlus } from "lucide-react";
import { toast } from "sonner";

export function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (password !== confirmPassword) {
      toast.error("As senhas não coincidem");
      return;
    }

    if (password.length < 6) {
      toast.error("A senha deve ter pelo menos 6 caracteres");
      return;
    }

    if (username.length < 3) {
      toast.error("O nome de usuário deve ter pelo menos 3 caracteres");
      return;
    }

    const user = authService.signup(name, username, password);
    if (user) {
      toast.success("Conta criada com sucesso!");
      navigate("/");
    } else {
      toast.error("Este nome de usuário já está em uso");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-gradient-to-br from-[#0176D3]/10 to-[#32AE88]/10">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0176D3] to-[#0D9DDA] flex items-center justify-center">
            <span className="text-white text-2xl font-bold">S</span>
          </div>
          <span className="text-2xl font-semibold text-[#032D60]">StudAI</span>
        </Link>

        <Card className="p-8 border-[#D8D8D8]">
          <h1 className="text-2xl md:text-3xl mb-2 text-[#032D60] text-center">Criar Conta</h1>
          <p className="text-[#555555] mb-6 text-center">
            Comece sua jornada de aprendizado em IA
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nome Completo</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="João Silva"
                required
                className="bg-white border-[#D8D8D8]"
                autoComplete="name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="username">Nome de Usuário</Label>
              <Input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="joaosilva"
                required
                className="bg-white border-[#D8D8D8]"
                autoComplete="username"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="bg-white border-[#D8D8D8]"
                autoComplete="new-password"
              />
              <p className="text-xs text-[#555555]">Mínimo de 6 caracteres</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirmar Senha</Label>
              <Input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="bg-white border-[#D8D8D8]"
                autoComplete="new-password"
              />
            </div>

            {/* TODO: Add ALTCHA captcha here */}
            <div className="p-4 bg-[#F9FFFA] border border-[#0D9DDA]/20 rounded-lg">
              <p className="text-sm text-[#555555]">
                🔒 TODO: Implementar captcha ALTCHA
              </p>
            </div>

            <Button
              type="submit"
              className="w-full bg-[#0176D3] hover:bg-[#0B5CAB] flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              Criar Conta
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-[#555555]">
              Já tem uma conta?{" "}
              <Link to="/login" className="text-[#0176D3] hover:underline">
                Fazer login
              </Link>
            </p>
          </div>
        </Card>

        <div className="mt-6 text-center">
          <Link to="/" className="text-sm text-[#555555] hover:text-[#0176D3]">
            ← Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}