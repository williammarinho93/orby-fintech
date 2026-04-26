import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AppLayout } from '../components/orby/AppLayout';
import { Input } from '../components/orby/Input';
import { Button } from '../components/orby/Button';
import { Mail, Lock } from 'lucide-react';

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Check if user has completed onboarding
    const hasOnboarded = localStorage.getItem('orby_onboarding');
    navigate(hasOnboarded ? '/dashboard' : '/onboarding');
  };

  return (
    <AppLayout showNav={false}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-foreground mb-2">Bem-vindo de volta</h1>
          <p className="text-muted-foreground">Gerencie suas finanças com inteligência</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative">
            <Mail className="absolute left-4 top-[46px] w-5 h-5 text-muted-foreground" />
            <Input
              label="Email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-12"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-[46px] w-5 h-5 text-muted-foreground" />
            <Input
              label="Senha"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-12"
              required
            />
          </div>

          <div className="text-right">
            <Link to="/password-recovery" className="text-sm text-[#2D6CDF] font-medium hover:underline">
              Esqueceu a senha?
            </Link>
          </div>

          <Button type="submit" variant="primary" fullWidth>
            Entrar
          </Button>

          <div className="text-center pt-4">
            <span className="text-muted-foreground">Não tem uma conta? </span>
            <Link to="/signup" className="text-[#2D6CDF] font-semibold hover:underline">
              Cadastre-se
            </Link>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
