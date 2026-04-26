import { AppLayout } from "../components/orby/AppLayout";
import { Card } from "../components/orby/Card";
import { Button } from "../components/orby/Button";
import {
  Sparkles,
  AlertTriangle,
  TrendingUp,
  Lightbulb,
  CheckCircle,
  Info,
  X,
  ThumbsUp,
  ThumbsDown,
  ExternalLink,
  RefreshCw,
  Zap,
  Target,
  PiggyBank,
} from "lucide-react";
import { useState, useEffect } from "react";

interface Insight {
  id: string;
  type: "tip" | "alert" | "achievement" | "suggestion";
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  priority: number; // 1 (crítico) a 5 (baixa)
  read: boolean;
  useful?: boolean;
  createdAt: Date;
}

interface UserData {
  averageIncome: number;
  monthlyExpenses: number;
  emergencyMonths: number;
  currentEmergencyFund: number;
  totalFixed: number;
  totalVariable: number;
  totalInvestment: number;
  expenses: any[];
  monthlySavings: number;
}

export function Insights() {
  const [insights, setInsights] = useState<Insight[]>([]);
  const [userData, setUserData] = useState<UserData | null>(
    null,
  );
  const [lastAnalysis, setLastAnalysis] = useState<Date | null>(
    null,
  );
  const [showReadOnly, setShowReadOnly] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Carregar dados do usuário de todas as fontes
  const loadUserData = (): UserData => {
    // Dados do onboarding
    const onboardingData = JSON.parse(
      localStorage.getItem("orby_onboarding") ||
        '{"averageIncome": 8000, "monthlyExpenses": 4000, "emergencyMonths": 6}',
    );

    // Dados de despesas
    const savedExpenses = localStorage.getItem("orby_expenses");
    const expenses = savedExpenses
      ? JSON.parse(savedExpenses)
      : [];

    const totalFixed = expenses
      .filter((e: any) => e.category === "fixed")
      .reduce((sum: number, e: any) => sum + e.amount, 0);

    const totalVariable = expenses
      .filter((e: any) => e.category === "variable")
      .reduce((sum: number, e: any) => sum + e.amount, 0);

    const totalInvestment = expenses
      .filter((e: any) => e.category === "investment")
      .reduce((sum: number, e: any) => sum + e.amount, 0);

    // Reserva atual (simulada ou vinda do dashboard)
    const currentEmergencyFund = 15750; // Ideal: vir do dashboard

    // Aporte mensal salvo
    const monthlySavings = Number(
      localStorage.getItem("orby_monthly_savings") || "1000",
    );

    return {
      averageIncome:
        Number(onboardingData.averageIncome) || 8000,
      monthlyExpenses:
        Number(onboardingData.monthlyExpenses) || 4000,
      emergencyMonths:
        Number(onboardingData.emergencyMonths) || 6,
      currentEmergencyFund,
      totalFixed,
      totalVariable,
      totalInvestment,
      expenses,
      monthlySavings,
    };
  };

  // Gerar insights dinâmicos baseados nos dados reais
  const generateInsights = (data: UserData): Insight[] => {
    const newInsights: Insight[] = [];
    const emergencyFundGoal =
      data.monthlyExpenses * data.emergencyMonths;
    const remaining =
      emergencyFundGoal - data.currentEmergencyFund;
    const progressPercent =
      (data.currentEmergencyFund / emergencyFundGoal) * 100;
    const totalExpenses = data.totalFixed + data.totalVariable;
    const monthlySurplus = data.averageIncome - totalExpenses;
    const savingsRate =
      (data.monthlySavings / data.averageIncome) * 100;
    const fixedPercent =
      (data.totalFixed / data.averageIncome) * 100;
    const variablePercent =
      (data.totalVariable / data.averageIncome) * 100;
    const investmentPercent =
      (data.totalInvestment / data.averageIncome) * 100;

    // 1. Alerta: Gastos fixos muito altos
    if (fixedPercent > 50) {
      newInsights.push({
        id: "fixed-high",
        type: "alert",
        priority: 1,
        read: false,
        createdAt: new Date(),
        title: "⚠️ Gastos fixos elevados",
        description: `Seus gastos fixos representam ${fixedPercent.toFixed(1)}% da sua renda. O ideal é até 50%. Reveja aluguel, financiamentos e contas fixas.`,
        action: {
          label: "Revisar Gastos Fixos",
          onClick: () => (window.location.href = "/planning"),
        },
      });
    }

    // 2. Alerta: Sem margem no orçamento
    if (
      monthlySurplus < data.averageIncome * 0.1 &&
      monthlySurplus > 0
    ) {
      newInsights.push({
        id: "low-margin",
        type: "alert",
        priority: 2,
        read: false,
        createdAt: new Date(),
        title: "📉 Margem apertada",
        description: `Sobra apenas R$ ${monthlySurplus.toLocaleString("pt-BR")} (${((monthlySurplus / data.averageIncome) * 100).toFixed(1)}% da renda). Busque cortar gastos variáveis para ter mais fôlego.`,
        action: {
          label: "Ver Gastos Variáveis",
          onClick: () => (window.location.href = "/planning"),
        },
      });
    }

    // 3. Alerta: Déficit no orçamento
    if (monthlySurplus < 0) {
      newInsights.push({
        id: "deficit",
        type: "alert",
        priority: 1,
        read: false,
        createdAt: new Date(),
        title: "🚨 DÉFICIT ORÇAMENTÁRIO",
        description: `Seus gastos superam sua renda em R$ ${Math.abs(monthlySurplus).toLocaleString("pt-BR")}. Urgente: reduza despesas ou aumente receita!`,
        action: {
          label: "Ajustar Urgente",
          onClick: () => (window.location.href = "/planning"),
        },
      });
    }

    // 4. Conquista: Progresso da reserva
    if (progressPercent >= 100) {
      newInsights.push({
        id: "goal-achieved",
        type: "achievement",
        priority: 1,
        read: false,
        createdAt: new Date(),
        title: "🎉 META ATINGIDA!",
        description: `Parabéns! Você atingiu sua reserva de emergência de ${data.emergencyMonths} meses. Agora foque em investimentos.`,
        action: {
          label: "Ver Próximos Passos",
          onClick: () => (window.location.href = "/simulator"),
        },
      });
    } else if (progressPercent >= 75) {
      newInsights.push({
        id: "goal-close",
        type: "achievement",
        priority: 2,
        read: false,
        createdAt: new Date(),
        title: "🎯 Quase lá!",
        description: `Você já atingiu ${progressPercent.toFixed(0)}% da sua meta de reserva. Faltam R$ ${remaining.toLocaleString("pt-BR")}. Continue firme!`,
        action: {
          label: "Ver Simulador",
          onClick: () => (window.location.href = "/simulator"),
        },
      });
    } else if (progressPercent >= 25 && progressPercent < 75) {
      newInsights.push({
        id: "goal-progress",
        type: "achievement",
        priority: 3,
        read: false,
        createdAt: new Date(),
        title: "📊 Bom progresso",
        description: `Você já construiu ${progressPercent.toFixed(0)}% da sua reserva. Mantenha o ritmo com aportes mensais de R$ ${data.monthlySavings.toLocaleString("pt-BR")}.`,
        action: {
          label: "Ajustar Aporte",
          onClick: () => (window.location.href = "/simulator"),
        },
      });
    }

    // 5. Dica: Taxa de investimento
    if (investmentPercent < 20 && progressPercent >= 100) {
      newInsights.push({
        id: "invest-low",
        type: "tip",
        priority: 2,
        read: false,
        createdAt: new Date(),
        title: "💎 Aumente seus investimentos",
        description: `Você investe apenas ${investmentPercent.toFixed(0)}% da renda. Com a reserva pronta, foque em atingir 20-30% em investimentos.`,
        action: {
          label: "Planejar Investimentos",
          onClick: () => (window.location.href = "/planning"),
        },
      });
    } else if (
      investmentPercent >= 20 &&
      progressPercent >= 100
    ) {
      newInsights.push({
        id: "invest-good",
        type: "achievement",
        priority: 3,
        read: false,
        createdAt: new Date(),
        title: "🚀 Investidor consistente",
        description: `Excelente! Você investe ${investmentPercent.toFixed(0)}% da renda. Considere diversificar entre renda fixa e variável.`,
        action: {
          label: "Dicas de Diversificação",
          onClick: () =>
            alert(
              "Consulte um especialista para diversificar entre CDB, Tesouro e Fundos Imobiliários.",
            ),
        },
      });
    }

    // 6. Sugestão: Otimizar gastos variáveis
    if (variablePercent > 30) {
      const potentialSave = data.totalVariable * 0.2;
      newInsights.push({
        id: "variable-high",
        type: "suggestion",
        priority: 2,
        read: false,
        createdAt: new Date(),
        title: "💰 Oportunidade de economia",
        description: `Gastos variáveis estão em ${variablePercent.toFixed(0)}% da renda. Reduzindo 20% (R$ ${potentialSave.toLocaleString("pt-BR")}/mês), você acelera sua reserva em meses.`,
        action: {
          label: "Identificar Cortes",
          onClick: () => (window.location.href = "/planning"),
        },
      });
    }

    // 7. Dica: Automatização
    if (
      data.monthlySavings > 0 &&
      data.monthlySavings < data.averageIncome * 0.5
    ) {
      newInsights.push({
        id: "automation-tip",
        type: "tip",
        priority: 4,
        read: false,
        createdAt: new Date(),
        title: "🤖 Automatize seus aportes",
        description:
          "Configure transferência automática no dia do seu pagamento. Assim você garante consistência sem depender de disciplina.",
        action: {
          label: "Como Automatizar",
          onClick: () =>
            alert(
              "Configure no seu banco: débito automático ou TED programada para sua conta de investimentos.",
            ),
        },
      });
    }

    // 8. Sugestão: Assinaturas (se tiver dados)
    const subscriptions = data.expenses.filter(
      (e: any) =>
        e.name.toLowerCase().includes("netflix") ||
        e.name.toLowerCase().includes("spotify") ||
        e.name.toLowerCase().includes("amazon"),
    );

    if (subscriptions.length >= 3) {
      newInsights.push({
        id: "subscriptions",
        type: "suggestion",
        priority: 3,
        read: false,
        createdAt: new Date(),
        title: "📺 Muitas assinaturas?",
        description: `Você tem ${subscriptions.length} assinaturas ativas. Considere compartilhar planos familiares ou cancelar as menos usadas.`,
        action: {
          label: "Revisar Assinaturas",
          onClick: () => (window.location.href = "/planning"),
        },
      });
    }

    // 9. Conquista: Consistência
    const lastVisit = localStorage.getItem("orby_last_visit");
    const today = new Date().toDateString();

    if (
      lastVisit &&
      new Date(lastVisit).toDateString() !== today
    ) {
      newInsights.push({
        id: "consistency",
        type: "achievement",
        priority: 4,
        read: false,
        createdAt: new Date(),
        title: "⭐ Check-in diário",
        description:
          "Você está acompanhando suas finanças regularmente. Isso é fundamental para o sucesso financeiro!",
        action: undefined,
      });
    }

    // 10. Insight baseado em sazonalidade
    const currentMonth = new Date().getMonth();
    if (currentMonth === 11 || currentMonth === 0) {
      // Dezembro ou Janeiro
      newInsights.push({
        id: "holiday-tip",
        type: "tip",
        priority: 3,
        read: false,
        createdAt: new Date(),
        title: "🎄 Planejamento de fim de ano",
        description:
          "Comece a separar um valor mensal para as despesas de fim de ano. R$ 200/mês desde já garantem R$ 2.400 em dezembro.",
        action: {
          label: "Criar Meta",
          onClick: () => (window.location.href = "/simulator"),
        },
      });
    }

    // Ordenar por prioridade (1 = mais importante)
    return newInsights.sort((a, b) => a.priority - b.priority);
  };

  // Carregar insights salvos ou gerar novos
  const refreshInsights = () => {
    setIsRefreshing(true);

    const data = loadUserData();
    setUserData(data);

    const savedInsights = localStorage.getItem("orby_insights");
    const lastRefresh = localStorage.getItem(
      "orby_insights_last_refresh",
    );

    // Gerar novos insights se passou mais de 1 dia ou não tem salvos
    const shouldRefresh =
      !savedInsights ||
      !lastRefresh ||
      new Date().getTime() - new Date(lastRefresh).getTime() >
        24 * 60 * 60 * 1000;

    if (shouldRefresh) {
      const newInsights = generateInsights(data);
      setInsights(newInsights);
      localStorage.setItem(
        "orby_insights",
        JSON.stringify(newInsights),
      );
      localStorage.setItem(
        "orby_insights_last_refresh",
        new Date().toISOString(),
      );
    } else {
      setInsights(JSON.parse(savedInsights));
    }

    setLastAnalysis(new Date());
    localStorage.setItem(
      "orby_last_visit",
      new Date().toISOString(),
    );

    setTimeout(() => setIsRefreshing(false), 500);
  };

  // Inicializar
  useEffect(() => {
    refreshInsights();
  }, []);

  const markAsRead = (id: string) => {
    const updated = insights.map((i) =>
      i.id === id ? { ...i, read: true } : i,
    );
    setInsights(updated);
    localStorage.setItem(
      "orby_insights",
      JSON.stringify(updated),
    );
  };

  const markUseful = (id: string, useful: boolean) => {
    const updated = insights.map((i) =>
      i.id === id ? { ...i, useful } : i,
    );
    setInsights(updated);
    localStorage.setItem(
      "orby_insights",
      JSON.stringify(updated),
    );

    // Feedback visual
    alert(
      useful
        ? "Obrigado! Isso nos ajuda a melhorar."
        : "Obrigado pelo feedback! Vamos melhorar.",
    );
  };

  const getInsightsByType = (type: string) => {
    return insights.filter(
      (i) => i.type === type && (!showReadOnly || i.read),
    );
  };

  const unreadCount = insights.filter((i) => !i.read).length;
  const currentMonth = new Date().toLocaleString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  // Componente para cada insight
  const InsightCard = ({ insight }: { insight: Insight }) => {
    const Icon =
      insight.type === "alert"
        ? AlertTriangle
        : insight.type === "achievement"
          ? CheckCircle
          : insight.type === "suggestion"
            ? Sparkles
            : Lightbulb;

    const colors = {
      alert: {
        text: "text-[#FF6B6B]",
        bg: "bg-[#FF6B6B]/10",
        border: "border-[#FF6B6B]/20",
      },
      achievement: {
        text: "text-[#00C48C]",
        bg: "bg-[#00C48C]/10",
        border: "border-[#00C48C]/20",
      },
      suggestion: {
        text: "text-[#2D6CDF]",
        bg: "bg-[#2D6CDF]/10",
        border: "border-[#2D6CDF]/20",
      },
      tip: {
        text: "text-[#6C63FF]",
        bg: "bg-[#6C63FF]/10",
        border: "border-[#6C63FF]/20",
      },
    };

    const colorSet = colors[insight.type];

    return (
      <Card
        className={`hover:shadow-md transition-all ${!insight.read ? "border-l-4 " + colorSet.border : ""}`}
      >
        <div className="flex gap-3">
          <div
            className={`w-10 h-10 ${colorSet.bg} rounded-xl flex items-center justify-center flex-shrink-0`}
          >
            <Icon className={`w-5 h-5 ${colorSet.text}`} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="font-semibold text-foreground mb-1">
                  {insight.title}
                </h4>
                {!insight.read && (
                  <span className="inline-block w-2 h-2 bg-blue-500 rounded-full animate-pulse mr-2" />
                )}
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => markUseful(insight.id, true)}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                  title="Útil"
                >
                  <ThumbsUp className="w-4 h-4 text-gray-400 hover:text-[#00C48C]" />
                </button>
                <button
                  onClick={() => markUseful(insight.id, false)}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                  title="Não útil"
                >
                  <ThumbsDown className="w-4 h-4 text-gray-400 hover:text-[#FF6B6B]" />
                </button>
                <button
                  onClick={() => markAsRead(insight.id)}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                  title="Marcar como lido"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              {insight.description}
            </p>
            {insight.action && (
              <Button
                size="sm"
                variant="outline"
                onClick={insight.action.onClick}
                className="text-xs"
              >
                {insight.action.label}
                <ExternalLink className="w-3 h-3 ml-1" />
              </Button>
            )}
          </div>
        </div>
      </Card>
    );
  };

  return (
    <AppLayout showNav={true}>
      <div className="py-6 space-y-6">
        {/* Header com refresh e contador */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-semibold text-foreground mb-1">
              Insights com IA 🤖
            </h1>
            <p className="text-muted-foreground">
              Análises personalizadas baseadas nos seus dados
              reais
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {unreadCount > 0 && (
              <span className="bg-[#2D6CDF] text-white text-xs px-2 py-1 rounded-full">
                {unreadCount} novo{unreadCount !== 1 ? "s" : ""}
              </span>
            )}
            <button
              onClick={refreshInsights}
              disabled={isRefreshing}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
            >
              <RefreshCw
                className={`w-5 h-5 ${isRefreshing ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Summary Card com análise mensal */}
        <Card className="bg-gradient-to-br from-[#2D6CDF] to-[#6C63FF] border-0 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <p className="text-white/80 text-sm">
                Análise do Mês
              </p>
              <h2 className="text-xl font-semibold capitalize">
                {currentMonth}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <p className="text-2xl font-semibold">
                {getInsightsByType("achievement").length}
              </p>
              <p className="text-white/70 text-xs">
                Conquistas
              </p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold">
                {getInsightsByType("tip").length +
                  getInsightsByType("suggestion").length}
              </p>
              <p className="text-white/70 text-xs">Dicas</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold">
                {getInsightsByType("alert").length}
              </p>
              <p className="text-white/70 text-xs">Alertas</p>
            </div>
          </div>

          {userData && (
            <div className="mt-4 pt-4 border-t border-white/20">
              <div className="flex justify-between text-sm">
                <span>
                  Reserva:{" "}
                  {(
                    (userData.currentEmergencyFund /
                      (userData.monthlyExpenses *
                        userData.emergencyMonths)) *
                    100
                  ).toFixed(0)}
                  %
                </span>
                <span>
                  Investimento:{" "}
                  {(
                    (userData.totalInvestment /
                      userData.averageIncome) *
                    100
                  ).toFixed(0)}
                  %
                </span>
                <span>
                  Gastos:{" "}
                  {(
                    ((userData.totalFixed +
                      userData.totalVariable) /
                      userData.averageIncome) *
                    100
                  ).toFixed(0)}
                  %
                </span>
              </div>
            </div>
          )}
        </Card>

        {/* Filtro de leitura */}
        <div className="flex justify-end">
          <button
            onClick={() => setShowReadOnly(!showReadOnly)}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {showReadOnly
              ? "📖 Mostrar não lidos"
              : "✓ Mostrar todos"}
          </button>
        </div>

        {/* Alertas (prioridade máxima) */}
        {getInsightsByType("alert").length > 0 && (
          <div>
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#FF6B6B]" />
              Alertas Importantes
            </h3>
            <div className="space-y-3">
              {getInsightsByType("alert").map((insight) => (
                <InsightCard
                  key={insight.id}
                  insight={insight}
                />
              ))}
            </div>
          </div>
        )}

        {/* Conquistas */}
        {getInsightsByType("achievement").length > 0 && (
          <div>
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#00C48C]" />
              Conquistas
            </h3>
            <div className="space-y-3">
              {getInsightsByType("achievement").map(
                (insight) => (
                  <InsightCard
                    key={insight.id}
                    insight={insight}
                  />
                ),
              )}
            </div>
          </div>
        )}

        {/* Sugestões */}
        {getInsightsByType("suggestion").length > 0 && (
          <div>
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#2D6CDF]" />
              Sugestões Personalizadas
            </h3>
            <div className="space-y-3">
              {getInsightsByType("suggestion").map(
                (insight) => (
                  <InsightCard
                    key={insight.id}
                    insight={insight}
                  />
                ),
              )}
            </div>
          </div>
        )}

        {/* Dicas */}
        {getInsightsByType("tip").length > 0 && (
          <div>
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-[#6C63FF]" />
              Dicas Financeiras
            </h3>
            <div className="space-y-3">
              {getInsightsByType("tip").map((insight) => (
                <InsightCard
                  key={insight.id}
                  insight={insight}
                />
              ))}
            </div>
          </div>
        )}

        {/* Mensagem quando não há insights */}
        {insights.length === 0 && (
          <Card className="text-center py-12">
            <PiggyBank className="w-12 h-12 mx-auto text-gray-300 mb-3" />
            <p className="text-muted-foreground">
              Nenhum insight gerado ainda. Adicione mais dados
              financeiros para receber recomendações!
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() =>
                (window.location.href = "/planning")
              }
            >
              Adicionar Gastos
            </Button>
          </Card>
        )}

        {/* Última análise */}
        {lastAnalysis && (
          <p className="text-center text-xs text-muted-foreground">
            Última análise:{" "}
            {lastAnalysis.toLocaleString("pt-BR")}
          </p>
        )}
      </div>
    </AppLayout>
  );
}