import { AppLayout } from "../components/orby/AppLayout";
import { Card } from "../components/orby/Card";
import { Button } from "../components/orby/Button";
import { ProgressBar } from "../components/orby/ProgressBar";
import {
  Eye,
  EyeOff,
  Target,
  Lightbulb,
  Trophy,
  TrendingUp,
  Wallet,
  Calendar,
  PiggyBank,
  Loader2,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { useUser } from "../contexts/UserContext";

export function Dashboard() {
  const { userData, updateEmergencyFund, isLoading } =
    useUser();
  const [showBalance, setShowBalance] = useState(true);

  // Mostrar loading enquanto os dados não estão prontos
  if (isLoading || !userData) {
    return (
      <AppLayout showNav={true}>
        <div className="py-4">
          <Card className="flex items-center justify-center py-12">
            <div className="text-center">
              <Loader2 className="w-10 h-10 animate-spin text-[#2D6CDF] mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">
                Carregando...
              </p>
            </div>
          </Card>
        </div>
      </AppLayout>
    );
  }

  const emergencyFundGoal =
    userData.monthlyExpenses * userData.emergencyMonths;
  const remaining = Math.max(
    0,
    emergencyFundGoal - userData.currentEmergencyFund,
  );
  const progressPercent =
    (userData.currentEmergencyFund / emergencyFundGoal) * 100;
  const isCompleted =
    userData.currentEmergencyFund >= emergencyFundGoal;

  // Calcular sugestão de aporte baseado nos gastos atuais
  const totalExpenses = userData.expenses.reduce(
    (sum, e) => sum + e.amount,
    0,
  );
  const suggestedMonthlySavings = Math.max(
    0,
    userData.averageIncome - totalExpenses,
  );

  const mesesRestantes = isCompleted
    ? 0
    : Math.ceil(remaining / suggestedMonthlySavings);

  return (
    <AppLayout showNav={true}>
      <div className="py-4 space-y-4">
        {/* Header simplificado */}
        <div className="px-1">
          <h1 className="text-xl font-semibold text-foreground">
            Olá, {userData.profile.name.split(" ")[0]}! 👋
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Construa consistência financeira
          </p>
        </div>

        {/* Card Principal da Reserva - Versão Mobile */}
        <Card
          className={`border-0 text-white ${
            isCompleted
              ? "bg-gradient-to-br from-[#00C48C] to-[#00a86b]"
              : "bg-gradient-to-br from-[#2D6CDF] to-[#6C63FF]"
          }`}
        >
          {/* Header compacto */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <p className="text-white/80 text-[11px]">
                  Reserva de Emergência
                </p>
                <p className="text-white/70 text-[10px]">
                  Meta: {userData.emergencyMonths} meses
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
            >
              {showBalance ? (
                <Eye className="w-4 h-4" />
              ) : (
                <EyeOff className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Valor principal */}
          <div className="mb-3">
            <h2 className="text-2xl font-bold">
              {showBalance
                ? `R$ ${userData.currentEmergencyFund.toLocaleString("pt-BR")}`
                : "••••••"}
            </h2>
            <p className="text-white/70 text-[11px]">
              de R$ {emergencyFundGoal.toLocaleString("pt-BR")}
            </p>
          </div>

          {/* Progresso compacto */}
          <div className="mb-3">
            <ProgressBar
              value={userData.currentEmergencyFund}
              max={emergencyFundGoal}
              color="accent"
              showPercentage
              className="mb-2"
            />
            <div className="flex justify-between text-[11px]">
              <span className="text-white/80">
                {isCompleted
                  ? "Meta alcançada! 🎉"
                  : `Faltam R$ ${remaining.toLocaleString("pt-BR")}`}
              </span>
              <span className="text-white/80 font-medium">
                {isCompleted
                  ? "Concluído"
                  : `${mesesRestantes} meses`}
              </span>
            </div>
          </div>

          {/* Métricas rápidas - versão mobile */}
          <div className="flex gap-2 pt-3 border-t border-white/20">
            <div className="flex-1 bg-white/10 rounded-lg p-2">
              <p className="text-white/70 text-[10px] mb-0.5">
                Progresso
              </p>
              <p className="text-base font-semibold">
                {Math.round(progressPercent)}%
              </p>
            </div>
            <div className="flex-1 bg-white/10 rounded-lg p-2">
              <p className="text-white/70 text-[10px] mb-0.5">
                Disponível/mês
              </p>
              <p className="text-base font-semibold">
                R${" "}
                {suggestedMonthlySavings.toLocaleString(
                  "pt-BR",
                )}
              </p>
            </div>
          </div>
        </Card>

        {/* Sugestão Rápida - Versão Mobile */}
        <Card
          className={`${
            isCompleted
              ? "bg-yellow-50 border-yellow-200"
              : "bg-[#00C48C]/10 border-[#00C48C]/20"
          }`}
        >
          <div className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                isCompleted
                  ? "bg-yellow-200"
                  : "bg-[#00C48C]/20"
              }`}
            >
              {isCompleted ? (
                <Trophy className="w-4 h-4 text-yellow-600" />
              ) : (
                <Lightbulb className="w-4 h-4 text-[#00C48C]" />
              )}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm">
                {isCompleted
                  ? "Meta alcançada!"
                  : "Sugestão do mês"}
              </p>
              {isCompleted ? (
                <p className="text-xs text-muted-foreground">
                  Invista R${" "}
                  {(
                    suggestedMonthlySavings * 0.7
                  ).toLocaleString("pt-BR")}
                  /mês
                </p>
              ) : (
                <p className="text-xs text-muted-foreground">
                  Aporte R${" "}
                  {suggestedMonthlySavings.toLocaleString(
                    "pt-BR",
                  )}
                  /mês por {mesesRestantes} meses
                </p>
              )}
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </div>
        </Card>

        {/* Ações Rápidas - Grid 2 colunas mobile */}
        <div className="grid grid-cols-2 gap-3">
          {/* Atualizar Reserva */}
          <Card className="p-3 hover:shadow-md transition-shadow">
            <div className="text-center">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <PiggyBank className="w-4 h-4 text-blue-600" />
              </div>
              <h3 className="font-semibold text-sm mb-1">
                Atualizar
              </h3>
              <p className="text-[11px] text-muted-foreground mb-2">
                Reserva
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const newValue = prompt(
                    "Novo valor da reserva:",
                    userData.currentEmergencyFund.toString(),
                  );
                  if (newValue && !isNaN(Number(newValue))) {
                    updateEmergencyFund(Number(newValue));
                  }
                }}
                className="w-full text-xs h-8"
              >
                Atualizar
              </Button>
            </div>
          </Card>

          {/* Planejamento */}
          <Card className="p-3 hover:shadow-md transition-shadow">
            <div className="text-center">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <TrendingUp className="w-4 h-4 text-purple-600" />
              </div>
              <h3 className="font-semibold text-sm mb-1">
                Planejar
              </h3>
              <p className="text-[11px] text-muted-foreground mb-2">
                Gastos
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  (window.location.href = "/planning")
                }
                className="w-full text-xs h-8"
              >
                Acessar
              </Button>
            </div>
          </Card>
        </div>

        {/* Dica rápida do Dia */}
        <Card className="bg-gradient-to-r from-[#6C63FF]/5 to-[#2D6CDF]/5">
          <div className="flex items-start gap-2">
            <Lightbulb className="w-4 h-4 text-[#6C63FF] flex-shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isCompleted
                ? "Reserva pronta! Agora foque em investimentos de longo prazo."
                : `${mesesRestantes} meses para a meta. Continue firme!`}
            </p>
          </div>
        </Card>

        {/* Última atualização - rodapé */}
        {userData.lastUpdated && (
          <div className="flex items-center justify-center gap-1 pt-2">
            <Calendar className="w-3 h-3 text-muted-foreground" />
            <p className="text-[10px] text-muted-foreground">
              {new Date(
                userData.lastUpdated,
              ).toLocaleDateString("pt-BR")}
            </p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}