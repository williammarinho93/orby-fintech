import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/orby/Button';
import { Input } from '../components/orby/Input';
import { Card } from '../components/orby/Card';
import { TrendingUp, DollarSign, Target, ArrowRight } from 'lucide-react';

export function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    averageIncome: '',
    monthlyExpenses: '',
    emergencyMonths: '6'
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Save to localStorage or state management
      localStorage.setItem('orby_onboarding', JSON.stringify(formData));
      navigate('/dashboard');
    }
  };

  const canProceed = () => {
    if (step === 1) return formData.averageIncome !== '';
    if (step === 2) return formData.monthlyExpenses !== '';
    if (step === 3) return formData.emergencyMonths !== '';
    return false;
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] flex flex-col">
      {/* Progress Bar */}
      <div className="bg-white border-b border-[#E0E3EB]">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full ${
                  i <= step ? 'bg-[#2D6CDF]' : 'bg-[#E0E3EB]'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-2">Passo {step} de 3</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {step === 1 && (
            <>
              <div className="mb-6 text-center">
                <h1 className="text-2xl font-semibold text-foreground mb-2">Bem-vindo ao Orby! 🚀</h1>
                <p className="text-muted-foreground text-sm">
                  Vamos configurar seu perfil financeiro em 3 passos
                </p>
              </div>

              <Card className="text-center">
                <div className="w-16 h-16 bg-[#2D6CDF]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-[#2D6CDF]" />
                </div>
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Qual sua renda média mensal?
                </h2>
                <p className="text-muted-foreground mb-6 text-sm">
                  Freelas, projetos e salários variam. Informe uma média dos últimos 3 meses.
                </p>
                <Input
                  type="number"
                  placeholder="R$ 0,00"
                  value={formData.averageIncome}
                  onChange={(e) => handleInputChange('averageIncome', e.target.value)}
                  className="text-center text-xl mb-4"
                />
                <div className="bg-[#F5F7FB] rounded-lg p-3 mt-4">
                  <p className="text-xs text-muted-foreground text-left">
                    💡 <strong>Dica:</strong> Use o menor valor dos últimos meses como base. Assim você planeja com segurança.
                  </p>
                </div>
              </Card>
            </>
          )}

          {step === 2 && (
            <Card className="text-center">
              <div className="w-16 h-16 bg-[#6C63FF]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-[#6C63FF]" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Quanto você gasta por mês?
              </h2>
              <p className="text-muted-foreground mb-6 text-sm">
                Inclua fixos (aluguel, contas), variáveis (alimentação, transporte) e ferramentas de trabalho.
              </p>
              <Input
                type="number"
                placeholder="R$ 0,00"
                value={formData.monthlyExpenses}
                onChange={(e) => handleInputChange('monthlyExpenses', e.target.value)}
                className="text-center text-xl mb-4"
              />
              <div className="bg-[#F5F7FB] rounded-lg p-3 mt-4">
                <p className="text-xs text-muted-foreground text-left">
                  💡 <strong>Dica:</strong> Não precisa ser exato. Uma estimativa já ajuda a criar seu plano inicial.
                </p>
              </div>
            </Card>
          )}

          {step === 3 && (
            <Card className="text-center">
              <div className="w-16 h-16 bg-[#00C48C]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-[#00C48C]" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Sua meta de reserva
              </h2>
              <p className="text-muted-foreground mb-6 text-sm">
                Recomendamos de 3 a 6 meses. Com renda variável, 6 meses oferece mais segurança.
              </p>
              <div className="space-y-3 mb-6">
                {['3', '4', '5', '6'].map((months) => (
                  <button
                    key={months}
                    onClick={() => handleInputChange('emergencyMonths', months)}
                    className={`w-full p-4 rounded-xl border-2 transition-all ${
                      formData.emergencyMonths === months
                        ? 'border-[#2D6CDF] bg-[#2D6CDF]/5'
                        : 'border-[#E0E3EB] hover:border-[#2D6CDF]/30'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-foreground">{months} meses</span>
                      <span className="text-muted-foreground">
                        R$ {(Number(formData.monthlyExpenses || 0) * Number(months)).toLocaleString('pt-BR')}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
              <div className="bg-[#F5F7FB] rounded-lg p-3 mt-4">
                <p className="text-xs text-muted-foreground text-left">
                  💡 <strong>Por quê 6 meses?</strong> Com renda variável, ter um colchão maior reduz estresse em meses baixos.
                </p>
              </div>
            </Card>
          )}

          <Button
            fullWidth
            onClick={handleNext}
            disabled={!canProceed()}
            className="mt-4"
          >
            {step === 3 ? 'Começar' : 'Continuar'}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>

          {step > 1 && (
            <Button
              variant="outline"
              fullWidth
              onClick={() => setStep(step - 1)}
              className="mt-3"
            >
              Voltar
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
