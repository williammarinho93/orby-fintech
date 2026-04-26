import { AppLayout } from "../components/orby/AppLayout";
import { Card } from "../components/orby/Card";
import { Button } from "../components/orby/Button";
import {
  Calculator,
  TrendingUp,
  Calendar,
  DollarSign,
  Target,
  AlertCircle,
  PiggyBank,
  Clock,
  Zap,
  Save,
  Share2,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import { useUser } from "../contexts/UserContext";

export function Simulator() {
  const { userData, updateMonthlySavings, isLoading } =
    useUser();
  const [monthlySavings, setMonthlySavings] = useState(() => {
    // Inicializar com o valor salvo ou padrão
    const saved = localStorage.getItem("orby_monthly_savings");
    return saved ? Number(saved) : 1000;
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [includeInterest, setIncludeInterest] = useState(false);
  const [interestRate, setInterestRate] = useState(0.5);

  // Mostrar loading enquanto os dados não estão prontos
  if (isLoading || !userData) {
    return (
      <AppLayout showNav={true}>
        <div className="py-6 space-y-6">
          <Card className="flex items-center justify-center py-12">
            <div className="text-center">
              <Loader2 className="w-12 h-12 animate-spin text-[#2D6CDF] mx-auto mb-4" />
              <p className="text-muted-foreground">
                Carregando seus dados...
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
  const isGoalAchieved =
    userData.currentEmergencyFund >= emergencyFundGoal;

  // Cálculo com ou sem juros compostos
  const calculateMonthsToGoal = () => {
    if (isGoalAchieved) return 0;
    if (monthlySavings <= 0) return Infinity;

    if (includeInterest && interestRate > 0) {
      const i = interestRate / 100;
      let months = 0;
      let balance = userData.currentEmergencyFund;
      const target = emergencyFundGoal;

      while (balance < target && months < 600) {
        balance = balance * (1 + i) + monthlySavings;
        months++;
      }
      return months;
    }

    return Math.ceil(remaining / monthlySavings);
  };

  const monthsToGoal = calculateMonthsToGoal();
  const percentageOfIncome = (
    (monthlySavings / userData.averageIncome) *
    100
  ).toFixed(1);
  const progressPercent = Math.min(
    100,
    (userData.currentEmergencyFund / emergencyFundGoal) * 100,
  );

  // Verificar viabilidade do aporte
  const remainingIncome =
    userData.averageIncome - monthlySavings;
  const isFeasible = remainingIncome >= 0;
  const isAggressive =
    monthlySavings > userData.averageIncome * 0.3;

  // Cenários baseados na renda
  const conservativeMonthly = Math.ceil(
    userData.averageIncome * 0.1,
  );
  const moderateMonthly = Math.ceil(
    userData.averageIncome * 0.2,
  );
  const aggressiveMonthly = Math.ceil(
    userData.averageIncome * 0.3,
  );

  // Cenário otimizado baseado nos gastos variáveis
  const optimizeFromExpenses = () => {
    const variableTotal = userData.expenses
      .filter((e: any) => e.category === "variable")
      .reduce((sum: number, e: any) => sum + e.amount, 0);

    const potentialSaving = Math.ceil(variableTotal * 0.2);
    return Math.min(
      potentialSaving,
      userData.averageIncome * 0.3,
    );
  };

  const scenarios = [
    {
      name: "Conservador",
      percentage: "10%",
      monthly: conservativeMonthly,
      months: isGoalAchieved
        ? 0
        : Math.ceil(remaining / conservativeMonthly),
      color: "bg-[#6C63FF]",
      icon: "🛡️",
      description: "Mantenha seu estilo de vida",
    },
    {
      name: "Moderado",
      percentage: "20%",
      monthly: moderateMonthly,
      months: isGoalAchieved
        ? 0
        : Math.ceil(remaining / moderateMonthly),
      color: "bg-[#2D6CDF]",
      icon: "⚖️",
      description: "Equilíbrio ideal",
    },
    {
      name: "Agressivo",
      percentage: "30%",
      monthly: aggressiveMonthly,
      months: isGoalAchieved
        ? 0
        : Math.ceil(remaining / aggressiveMonthly),
      color: "bg-[#00C48C]",
      icon: "🚀",
      description: "Meta rápida, mais esforço",
    },
    {
      name: "Otimizado",
      percentage: "Baseado em gastos",
      monthly: optimizeFromExpenses(),
      months: isGoalAchieved
        ? 0
        : Math.ceil(remaining / optimizeFromExpenses()),
      color: "bg-[#FF6B6B]",
      icon: "✨",
      description: "Corte 20% dos gastos variáveis",
    },
  ];

  const handleScenarioClick = (monthlyValue: number) => {
    setMonthlySavings(
      Math.min(monthlyValue, userData.averageIncome),
    );
  };

  const handleSliderChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = Number(e.target.value);
    setMonthlySavings(Math.min(value, userData.averageIncome));
  };

  const applyPlan = () => {
    updateMonthlySavings(monthlySavings);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const shareSimulation = () => {
    const text = `💰 Simulação Financeira:\nAportando R$ ${monthlySavings.toLocaleString("pt-BR")}/mês, atingirei minha meta de R$ ${emergencyFundGoal.toLocaleString("pt-BR")} em ${monthsToGoal} meses!`;
    if (navigator.share) {
      navigator.share({
        title: "Minha Simulação Financeira",
        text,
      });
    } else {
      navigator.clipboard.writeText(text);
      alert("Simulação copiada para a área de transferência!");
    }
  };

  const quickSimulations = [
    { label: "+20%", multiplier: 1.2, color: "#00C48C" },
    { label: "+10%", multiplier: 1.1, color: "#2D6CDF" },
    { label: "-10%", multiplier: 0.9, color: "#FF6B6B" },
    { label: "-20%", multiplier: 0.8, color: "#FF4444" },
  ];

  return (
    <AppLayout showNav={true}>
      <div className="py-6 space-y-6">
        {/* Toast de sucesso */}
        {showSuccess && (
          <div className="fixed top-20 right-4 z-50 animate-bounce-in">
            <Card className="bg-[#00C48C] text-white shadow-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>Plano aplicado com sucesso!</span>
              </div>
            </Card>
          </div>
        )}

        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground mb-1">
            Simulador de Meta 🎯
          </h1>
          <p className="text-muted-foreground">
            Ajuste o valor mensal e visualize cenários para sua
            reserva de emergência
          </p>
        </div>

        {/* Meta já atingida */}
        {isGoalAchieved && (
          <Card className="bg-gradient-to-br from-[#00C48C] to-[#00a86b] border-0 text-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold">
                  🎉 Meta Atingida!
                </h3>
                <p className="text-white/90 text-sm">
                  Parabéns! Você já atingiu sua reserva de
                  emergência.
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-2 bg-white/20 hover:bg-white/30 text-white"
                  onClick={() => {
                    const newGoal = emergencyFundGoal * 1.5;
                    alert(
                      `Sugestão: Aumente sua meta para R$ ${newGoal.toLocaleString("pt-BR")} (9 meses de reserva)`,
                    );
                  }}
                >
                  Aumentar Meta →
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Current Goal Card */}
        <Card className="bg-gradient-to-br from-[#2D6CDF] to-[#6C63FF] border-0 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <p className="text-white/80 text-sm">
                Sua Meta de Reserva
              </p>
              <h2 className="text-2xl font-semibold">
                R$ {emergencyFundGoal.toLocaleString("pt-BR")}
              </h2>
              <p className="text-white/70 text-xs">
                {userData.emergencyMonths} meses de despesas
              </p>
            </div>
          </div>

          {/* Progresso Circular Visual */}
          <div className="relative w-32 h-32 mx-auto mb-4">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="12"
                fill="none"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="white"
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - progressPercent / 100)}`}
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold">
                  {Math.round(progressPercent)}%
                </div>
                <div className="text-xs text-white/80">
                  concluído
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 rounded-lg p-3">
              <p className="text-white/70 text-xs mb-1">
                Já economizado
              </p>
              <p className="font-semibold">
                R${" "}
                {userData.currentEmergencyFund.toLocaleString(
                  "pt-BR",
                )}
              </p>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <p className="text-white/70 text-xs mb-1">
                Ainda falta
              </p>
              <p className="font-semibold">
                R$ {remaining.toLocaleString("pt-BR")}
              </p>
            </div>
          </div>
        </Card>

        {/* Simulator Principal */}
        <Card>
          <h3 className="font-semibold text-foreground mb-4">
            Quanto você pode economizar por mês?
          </h3>

          {/* Aviso de inviabilidade */}
          {!isFeasible && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              <AlertCircle className="w-4 h-4 inline mr-2" />
              Aporte maior que sua renda! Ajuste para um valor
              menor.
            </div>
          )}

          {isAggressive && isFeasible && (
            <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-700 text-sm">
              <Zap className="w-4 h-4 inline mr-2" />
              Plano agressivo! Você vai comprometer{" "}
              {percentageOfIncome}% da sua renda.
            </div>
          )}

          <div className="space-y-4">
            {/* Slider */}
            <div>
              <div className="flex justify-between items-end mb-2">
                <div>
                  <span className="text-3xl font-bold text-[#2D6CDF]">
                    R$ {monthlySavings.toLocaleString("pt-BR")}
                  </span>
                  <p className="text-sm text-muted-foreground">
                    {percentageOfIncome}% da renda
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">
                    Limite máximo
                  </p>
                  <p className="text-sm font-semibold">
                    R${" "}
                    {(
                      userData.averageIncome * 0.5
                    ).toLocaleString("pt-BR")}
                  </p>
                </div>
              </div>

              <input
                type="range"
                min="100"
                max={userData.averageIncome * 0.5}
                step="50"
                value={monthlySavings}
                onChange={handleSliderChange}
                disabled={isGoalAchieved}
                className="w-full h-2 bg-[#E0E3EB] rounded-lg appearance-none cursor-pointer accent-[#2D6CDF] disabled:opacity-50 disabled:cursor-not-allowed"
              />

              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>R$ 100</span>
                <span>
                  R${" "}
                  {(
                    userData.averageIncome * 0.5
                  ).toLocaleString("pt-BR")}
                </span>
              </div>
            </div>

            {/* Quick Adjust Buttons */}
            {!isGoalAchieved && (
              <div className="flex gap-2">
                {quickSimulations.map((qs) => (
                  <button
                    key={qs.label}
                    onClick={() =>
                      setMonthlySavings(
                        Math.min(
                          monthlySavings * qs.multiplier,
                          userData.averageIncome * 0.5,
                        ),
                      )
                    }
                    className="flex-1 py-2 text-sm font-semibold rounded-lg transition-all hover:scale-105"
                    style={{
                      backgroundColor: `${qs.color}20`,
                      color: qs.color,
                    }}
                  >
                    {qs.label}
                  </button>
                ))}
              </div>
            )}

            {/* Results */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              <div className="bg-[#2D6CDF]/10 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-[#2D6CDF]" />
                  <p className="text-xs text-muted-foreground">
                    Tempo até a meta
                  </p>
                </div>
                <p className="text-2xl font-semibold text-foreground">
                  {isGoalAchieved
                    ? "0"
                    : monthsToGoal === Infinity
                      ? "∞"
                      : monthsToGoal}
                </p>
                <p className="text-xs text-muted-foreground">
                  {isGoalAchieved
                    ? "meta concluída"
                    : monthsToGoal === Infinity
                      ? "inviável"
                      : "meses"}
                </p>
              </div>
              <div className="bg-[#00C48C]/10 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-[#00C48C]" />
                  <p className="text-xs text-muted-foreground">
                    Total economizado
                  </p>
                </div>
                <p className="text-2xl font-semibold text-foreground">
                  {Math.round(progressPercent)}%
                </p>
                <p className="text-xs text-muted-foreground">
                  da meta
                </p>
              </div>
            </div>

            {/* Juros Compostos Toggle */}
            <div className="flex items-center justify-between p-3 bg-[#F5F7FB] rounded-lg">
              <div className="flex items-center gap-2">
                <PiggyBank className="w-4 h-4 text-[#6C63FF]" />
                <span className="text-sm font-medium">
                  Incluir juros compostos
                </span>
              </div>
              <div className="flex items-center gap-2">
                {includeInterest && (
                  <input
                    type="number"
                    value={interestRate}
                    onChange={(e) =>
                      setInterestRate(Number(e.target.value))
                    }
                    step="0.1"
                    className="w-20 px-2 py-1 text-sm border rounded"
                  />
                )}
                <button
                  onClick={() =>
                    setIncludeInterest(!includeInterest)
                  }
                  className={`px-3 py-1 rounded-lg text-sm font-semibold transition-colors ${
                    includeInterest
                      ? "bg-[#00C48C] text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {includeInterest ? "Ativo" : "Inativo"}
                </button>
              </div>
            </div>

            {/* Previsão Detalhada */}
            <div className="bg-gradient-to-r from-[#2D6CDF]/10 to-[#6C63FF]/10 rounded-xl p-4 mt-4">
              <div className="flex items-start gap-2">
                <Clock className="w-5 h-5 text-[#2D6CDF] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-foreground">
                    <strong>Previsão:</strong> Economizando R${" "}
                    {monthlySavings.toLocaleString("pt-BR")} por
                    mês
                    {includeInterest &&
                      ` com rendimento de ${interestRate}% ao mês`}
                    , você atingirá sua meta em{" "}
                    <strong className="text-[#2D6CDF]">
                      {monthsToGoal === Infinity
                        ? "tempo indeterminado"
                        : `${monthsToGoal} meses`}
                    </strong>
                    {monthsToGoal <= 12 &&
                      monthsToGoal > 0 &&
                      " (menos de 1 ano! 🎉)"}
                    {monthsToGoal > 12 &&
                      monthsToGoal !== Infinity &&
                      ` (${Math.ceil(monthsToGoal / 12)} ano${Math.ceil(monthsToGoal / 12) === 1 ? "" : "s"})`}
                  </p>
                  {includeInterest &&
                    remaining > 0 &&
                    monthsToGoal !== Infinity && (
                      <p className="text-xs text-muted-foreground mt-2">
                        💡 Com juros compostos, você economizará
                        ~R${" "}
                        {(
                          monthlySavings *
                          monthsToGoal *
                          1.1
                        ).toLocaleString("pt-BR")}{" "}
                        no total
                      </p>
                    )}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Cenários Alternativos */}
        <div>
          <h3 className="font-semibold text-foreground mb-4">
            📊 Cenários Alternativos
          </h3>
          <div className="space-y-3">
            {scenarios.map((scenario) => (
              <button
                key={scenario.name}
                onClick={() =>
                  handleScenarioClick(scenario.monthly)
                }
                className="w-full text-left"
                disabled={isGoalAchieved}
              >
                <Card className="hover:shadow-md transition-all hover:scale-105 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 ${scenario.color}/10 rounded-xl flex items-center justify-center text-xl`}
                      >
                        {scenario.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">
                          {scenario.name}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {scenario.description}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {scenario.percentage} · R${" "}
                          {scenario.monthly.toLocaleString(
                            "pt-BR",
                          )}
                          /mês
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">
                        {scenario.months === Infinity
                          ? "∞"
                          : scenario.months}{" "}
                        meses
                      </p>
                      <p className="text-xs text-muted-foreground">
                        até a meta
                      </p>
                    </div>
                  </div>
                </Card>
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            fullWidth
            onClick={applyPlan}
            disabled={!isFeasible || isGoalAchieved}
          >
            <Save className="w-4 h-4 mr-2" />
            Aplicar Este Plano
          </Button>
          <Button variant="outline" onClick={shareSimulation}>
            <Share2 className="w-4 h-4" />
          </Button>
        </div>

        {/* Dica Bônus */}
        <Card className="bg-[#F5F7FB]">
          <div className="flex items-start gap-3">
            <LightbulbIcon className="w-5 h-5 text-[#00C48C] flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-sm mb-1">
                💡 Dica Inteligente
              </h4>
              <p className="text-xs text-muted-foreground">
                {remaining > 0
                  ? `Se você reduzir seus gastos variáveis em 15%, pode aportar R$ ${Math.ceil(remaining * 0.15).toLocaleString("pt-BR")} a mais por mês e reduzir o tempo da meta em ${Math.ceil(monthsToGoal * 0.2)} meses!`
                  : "Agora que você atingiu sua meta, considere diversificar investimentos ou aumentar a meta para 9-12 meses de despesas."}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <style>{`
        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-bounce-in {
          animation: bounce-in 0.5s ease-out;
        }
      `}</style>
    </AppLayout>
  );
}

// Componente auxiliar para ícone de lâmpada
function LightbulbIcon(props: any) {
  return (
    <svg
      {...props}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
      />
    </svg>
  );
}