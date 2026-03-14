import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { authService } from "../lib/auth";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { LogIn } from "lucide-react";
import { toast } from "sonner";

export function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const user = authService.login(username, password);
    if (user) {
      toast.success(`Bem-vindo de volta, ${user.name}!`);
      navigate("/");
    } else {
      toast.error("Nome de usuário ou senha incorretos");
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
          <h1 className="text-2xl md:text-3xl mb-2 text-[#032D60] text-center">Entrar</h1>
          <p className="text-[#555555] mb-6 text-center">
            Acesse sua conta para continuar seus estudos
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Nome de Usuário</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="seu_usuario"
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
                autoComplete="current-password"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-[#0176D3] hover:bg-[#0B5CAB] flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              Entrar
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-[#555555]">
              Ainda não tem uma conta?{" "}
              <Link to="/signup" className="text-[#0176D3] hover:underline">
                Cadastre-se
              </Link>
            </p>
          </div>

          {/* Demo credentials hint */}
          <div className="mt-6 p-4 bg-[#F9FFFA] border border-[#0D9DDA]/20 rounded-lg">
            <p className="text-sm text-[#555555] mb-2">
              💡 <strong>Usuário demo:</strong>
            </p>
            <p className="text-xs text-[#555555]">
              Nome de usuário: estudante_demo<br />
              Senha: qualquer senha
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