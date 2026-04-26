import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AppLayout } from '../components/orby/AppLayout';
import { Input } from '../components/orby/Input';
import { Button } from '../components/orby/Button';
import { User, Mail, Lock, Phone } from 'lucide-react';

export function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    // New users should go through onboarding
    navigate('/onboarding');
  };

  return (
    <AppLayout showNav={false}>
      <div className="py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-foreground mb-2">Crie sua conta</h1>
          <p className="text-muted-foreground">Organize suas finanças, mesmo com renda variável</p>
        </div>

        {/* Value Proposition */}
        <div className="mb-8 p-4 bg-gradient-to-br from-[#2D6CDF]/10 to-[#6C63FF]/10 rounded-xl border border-[#2D6CDF]/20">
          <div className="flex items-start gap-3">
            <div className="text-2xl">💰</div>
            <div>
              <p className="text-sm text-foreground leading-relaxed">
                <strong>Feito para devs freelancers:</strong> crie consistência financeira e atinja sua reserva de emergência com planejamento inteligente.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSignUp} className="space-y-5">
          <div className="relative">
            <User className="absolute left-4 top-[46px] w-5 h-5 text-muted-foreground" />
            <Input
              label="Nome Completo"
              type="text"
              placeholder="João Silva"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="pl-12"
              required
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-4 top-[46px] w-5 h-5 text-muted-foreground" />
            <Input
              label="Email"
              type="email"
              placeholder="seu@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="pl-12"
              required
            />
          </div>

          <div className="relative">
            <Phone className="absolute left-4 top-[46px] w-5 h-5 text-muted-foreground" />
            <Input
              label="Telefone"
              type="tel"
              placeholder="+55 (11) 99999-9999"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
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
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="pl-12"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-[46px] w-5 h-5 text-muted-foreground" />
            <Input
              label="Confirmar Senha"
              type="password"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="pl-12"
              required
            />
          </div>

          <Button type="submit" variant="primary" fullWidth className="mt-8">
            Criar Conta
          </Button>

          <div className="text-center pt-4">
            <span className="text-muted-foreground">Já tem uma conta? </span>
            <Link to="/" className="text-[#2D6CDF] font-semibold hover:underline">
              Entrar
            </Link>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
