import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { AppLayout } from "../components/orby/AppLayout";
import { Card } from "../components/orby/Card";
import { Input } from "../components/orby/Input";
import { Button } from "../components/orby/Button";
import { useUser } from "../contexts/UserContext";
import {
  User,
  Mail,
  Edit2,
  LogOut,
  Check,
  X,
  Save,
  TrendingUp,
  Target,
  Shield,
  AlertCircle,
  CheckCircle,
  Download,
  Trash2,
  Loader2,
} from "lucide-react";

export function Profile() {
  const navigate = useNavigate();
  const {
    userData,
    updateProfile,
    updateFinancialSettings,
    refreshData,
    isLoading,
  } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showFinancialModal, setShowFinancialModal] =
    useState(false);
  const [editingFinancial, setEditingFinancial] = useState<
    string | null
  >(null);
  const [tempFinancialValue, setTempFinancialValue] =
    useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  // Atualizar formData quando userData estiver disponível
  useEffect(() => {
    if (userData) {
      setFormData({
        name: userData.profile.name,
        email: userData.profile.email,
      });
    }
  }, [userData]);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSave = async () => {
    setErrorMessage("");

    if (!formData.name.trim()) {
      setErrorMessage("Nome é obrigatório");
      return;
    }

    if (!validateEmail(formData.email)) {
      setErrorMessage("E-mail inválido");
      return;
    }

    setIsSaving(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      updateProfile(formData);
      setIsEditing(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      setErrorMessage("Erro ao salvar. Tente novamente.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleUpdateFinancial = () => {
    if (editingFinancial && tempFinancialValue) {
      const value = Number(tempFinancialValue);
      if (value > 0) {
        if (editingFinancial === "averageIncome") {
          updateFinancialSettings({ averageIncome: value });
        } else if (editingFinancial === "monthlyExpenses") {
          updateFinancialSettings({ monthlyExpenses: value });
        } else if (editingFinancial === "emergencyMonths") {
          updateFinancialSettings({ emergencyMonths: value });
        }

        setShowFinancialModal(false);
        setEditingFinancial(null);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      }
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const exportData = () => {
    if (!userData) return;

    const data = {
      ...userData,
      exportDate: new Date().toISOString(),
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," +
      encodeURIComponent(dataStr);
    const exportFileDefaultName = `orby_backup_${new Date().toISOString().split("T")[0]}.json`;

    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };

  const getInitials = () => {
    if (!userData) return "?";
    return userData.profile.name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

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

  return (
    <AppLayout showNav={true}>
      <div className="py-6 space-y-6">
        {/* Toast de sucesso */}
        {showSuccess && (
          <div className="fixed top-20 right-4 z-50 animate-bounce-in">
            <Card className="bg-[#00C48C] text-white shadow-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>Dados atualizados com sucesso!</span>
              </div>
            </Card>
          </div>
        )}

        {/* Profile Header */}
        <Card className="bg-gradient-to-br from-[#2D6CDF] to-[#6C63FF] border-0 text-white">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold">
              {getInitials()}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold mb-1">
                {userData.profile.name}
              </h2>
              <p className="text-white/80 text-sm">
                {userData.profile.email}
              </p>
              <p className="text-white/60 text-xs mt-1">
                Última atualização:{" "}
                {new Date(userData.lastUpdated).toLocaleString(
                  "pt-BR",
                )}
              </p>
            </div>
          </div>
        </Card>

        {/* Informações da Conta */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-foreground">
              Informações da Conta
            </h3>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 text-[#2D6CDF] hover:underline transition-colors"
              >
                <Edit2 className="w-4 h-4" />
                Editar
              </button>
            ) : (
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2 text-[#00C48C] hover:underline transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {isSaving ? "Salvando..." : "Salvar"}
              </button>
            )}
          </div>

          <Card>
            {errorMessage && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {errorMessage}
              </div>
            )}

            <div className="space-y-5">
              <Input
                label="Nome Completo"
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                disabled={!isEditing}
                icon={<User className="w-5 h-5" />}
              />
              <Input
                label="E-mail"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                disabled={!isEditing}
                icon={<Mail className="w-5 h-5" />}
              />
            </div>
          </Card>
        </div>

        {/* Configurações Financeiras */}
        <Card>
          <h3 className="font-semibold text-foreground mb-3">
            Configurações Financeiras
          </h3>
          <div className="space-y-3">
            <button
              onClick={() => {
                setEditingFinancial("averageIncome");
                setTempFinancialValue(
                  userData.averageIncome.toString(),
                );
                setShowFinancialModal(true);
              }}
              className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-[#2D6CDF]" />
                <span>Renda Média Mensal</span>
              </div>
              <span className="text-muted-foreground">
                R${" "}
                {userData.averageIncome.toLocaleString("pt-BR")}
              </span>
            </button>

            <button
              onClick={() => {
                setEditingFinancial("monthlyExpenses");
                setTempFinancialValue(
                  userData.monthlyExpenses.toString(),
                );
                setShowFinancialModal(true);
              }}
              className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-[#6C63FF]" />
                <span>Gastos Mensais Base</span>
              </div>
              <span className="text-muted-foreground">
                R${" "}
                {userData.monthlyExpenses.toLocaleString(
                  "pt-BR",
                )}
              </span>
            </button>

            <button
              onClick={() => {
                setEditingFinancial("emergencyMonths");
                setTempFinancialValue(
                  userData.emergencyMonths.toString(),
                );
                setShowFinancialModal(true);
              }}
              className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-[#00C48C]" />
                <span>Meses de Reserva</span>
              </div>
              <span className="text-muted-foreground">
                {userData.emergencyMonths} meses
              </span>
            </button>
          </div>
        </Card>

        {/* Ações */}
        <Card>
          <h3 className="font-semibold text-foreground mb-3">
            Ações
          </h3>
          <div className="space-y-3">
            <button
              onClick={exportData}
              className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <Download className="w-5 h-5 text-[#2D6CDF]" />
                <span>Exportar Meus Dados</span>
              </div>
            </button>
            <button
              onClick={refreshData}
              className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <RefreshCw className="w-5 h-5 text-[#6C63FF]" />
                <span>Sincronizar Dados</span>
              </div>
            </button>
          </div>
        </Card>

        {/* Seção de Perigo - Limpar Dados */}
        <Card className="border-red-200 bg-red-50/30">
          <h3 className="font-semibold text-red-600 mb-3">
            ⚠️ Zona de Perigo
          </h3>
          <div className="space-y-3">
            <button
              onClick={() => {
                if (
                  confirm(
                    "Tem certeza que deseja limpar todos os dados? Esta ação não pode ser desfeita.",
                  )
                ) {
                  localStorage.clear();
                  navigate("/");
                }
              }}
              className="w-full flex items-center justify-between p-3 hover:bg-red-100 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <Trash2 className="w-5 h-5 text-red-600" />
                <span className="text-red-600">
                  Limpar Todos os Dados
                </span>
              </div>
            </button>
          </div>
        </Card>

        {/* Logout */}
        <Button
          variant="outline"
          fullWidth
          onClick={() => setShowLogoutModal(true)}
          className="border-destructive text-destructive hover:bg-destructive hover:text-white transition-colors"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Sair da Conta
        </Button>

        {/* Modal de Logout */}
        {showLogoutModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="max-w-md w-full">
              <h3 className="text-xl font-semibold mb-2">
                Sair da Conta
              </h3>
              <p className="text-muted-foreground mb-4">
                Tem certeza que deseja sair?
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowLogoutModal(false)}
                  className="flex-1"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleLogout}
                  className="flex-1 bg-destructive hover:bg-destructive/90"
                >
                  Sair
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Modal Financeiro */}
        {showFinancialModal && editingFinancial && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="max-w-md w-full">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">
                  Editar{" "}
                  {editingFinancial === "averageIncome"
                    ? "Renda"
                    : editingFinancial === "monthlyExpenses"
                      ? "Gastos"
                      : "Meses de Reserva"}
                </h3>
                <button
                  onClick={() => setShowFinancialModal(false)}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <Input
                type="number"
                value={tempFinancialValue}
                onChange={(e) =>
                  setTempFinancialValue(e.target.value)
                }
                placeholder="Digite o novo valor"
              />

              <div className="flex gap-2 mt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowFinancialModal(false)}
                  className="flex-1"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleUpdateFinancial}
                  className="flex-1"
                >
                  Salvar
                </Button>
              </div>
            </Card>
          </div>
        )}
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

// Componente auxiliar para RefreshCw
function RefreshCw(props: any) {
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
        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
      />
    </svg>
  );
}