import { AppLayout } from "../components/orby/AppLayout";
import { Card } from "../components/orby/Card";
import { Button } from "../components/orby/Button";
import { ProgressBar } from "../components/orby/ProgressBar";
import {
  Home,
  Zap,
  TrendingUp,
  Plus,
  Edit2,
  Trash2,
  X,
  Save,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import { useUser } from "../contexts/UserContext";

export function Planning() {
  const {
    userData,
    updateExpenses,
    updateFinancialSettings,
    isLoading,
  } = useUser();
  const [modal, setModal] = useState({
    isOpen: false,
    editingId: null as string | null,
    name: "",
    amount: 0,
    category: "fixed" as "fixed" | "variable" | "investment",
  });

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

  const totalFixed = userData.expenses
    .filter((e) => e.category === "fixed")
    .reduce((sum, e) => sum + e.amount, 0);

  const totalVariable = userData.expenses
    .filter((e) => e.category === "variable")
    .reduce((sum, e) => sum + e.amount, 0);

  const totalInvestment = userData.expenses
    .filter((e) => e.category === "investment")
    .reduce((sum, e) => sum + e.amount, 0);

  const total = totalFixed + totalVariable + totalInvestment;
  const remaining = userData.averageIncome - total;
  const percentUsed = (total / userData.averageIncome) * 100;

  const handleAddExpense = () => {
    if (!modal.name.trim() || modal.amount <= 0) return;

    let newExpenses;
    if (modal.editingId) {
      newExpenses = userData.expenses.map((exp) =>
        exp.id === modal.editingId
          ? {
              ...exp,
              name: modal.name,
              amount: modal.amount,
              category: modal.category,
            }
          : exp,
      );
    } else {
      const newExpense = {
        id: Date.now().toString(),
        name: modal.name,
        amount: modal.amount,
        category: modal.category,
      };
      newExpenses = [...userData.expenses, newExpense];
    }

    updateExpenses(newExpenses);
    closeModal();
  };

  const handleDeleteExpense = (id: string) => {
    if (confirm("Tem certeza que deseja excluir este item?")) {
      updateExpenses(
        userData.expenses.filter((exp) => exp.id !== id),
      );
    }
  };

  const handleEditExpense = (expense: any) => {
    setModal({
      isOpen: true,
      editingId: expense.id,
      name: expense.name,
      amount: expense.amount,
      category: expense.category,
    });
  };

  const closeModal = () => {
    setModal({
      isOpen: false,
      editingId: null,
      name: "",
      amount: 0,
      category: "fixed",
    });
  };

  return (
    <AppLayout showNav={true}>
      <div className="py-6 space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground mb-1">
            Planejamento Financeiro
          </h1>
          <p className="text-muted-foreground">
            Renda mensal: R${" "}
            {userData.averageIncome.toLocaleString("pt-BR")}
          </p>
        </div>

        {/* Alerta de orçamento */}
        {percentUsed >= 100 && (
          <Card className="bg-red-50 border-red-200 text-red-700">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5" />
              <div>
                <p className="font-semibold">
                  ⚠️ Orçamento estourado!
                </p>
                <p className="text-sm">
                  Déficit de R${" "}
                  {Math.abs(remaining).toLocaleString("pt-BR")}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Overview Card */}
        <Card className="bg-gradient-to-br from-[#2D6CDF] to-[#6C63FF] border-0 text-white">
          <div className="mb-4">
            <p className="text-white/80 text-sm">
              Orçamento utilizado
            </p>
            <ProgressBar
              value={total}
              max={userData.averageIncome}
              showPercentage
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/10 rounded-lg p-3">
              <p className="text-white/70 text-xs">Fixos</p>
              <p className="font-semibold">
                R$ {totalFixed.toLocaleString("pt-BR")}
              </p>
              <p className="text-white/60 text-xs">
                {(
                  (totalFixed / userData.averageIncome) *
                  100
                ).toFixed(0)}
                %
              </p>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <p className="text-white/70 text-xs">Variáveis</p>
              <p className="font-semibold">
                R$ {totalVariable.toLocaleString("pt-BR")}
              </p>
              <p className="text-white/60 text-xs">
                {(
                  (totalVariable / userData.averageIncome) *
                  100
                ).toFixed(0)}
                %
              </p>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <p className="text-white/70 text-xs">
                Investimentos
              </p>
              <p className="font-semibold">
                R$ {totalInvestment.toLocaleString("pt-BR")}
              </p>
              <p className="text-white/60 text-xs">
                {(
                  (totalInvestment / userData.averageIncome) *
                  100
                ).toFixed(0)}
                %
              </p>
            </div>
          </div>

          <div
            className={`mt-4 p-3 rounded-lg ${remaining >= 0 ? "bg-[#00C48C]/20" : "bg-red-500/20"}`}
          >
            <p className="text-white/80 text-sm">
              {remaining >= 0 ? "Disponível" : "Déficit"}
            </p>
            <p className="text-xl font-semibold">
              {remaining >= 0
                ? `+R$ ${remaining.toLocaleString("pt-BR")}`
                : `-R$ ${Math.abs(remaining).toLocaleString("pt-BR")}`}
            </p>
          </div>
        </Card>

        {/* Seções de despesas */}
        <ExpenseSection
          title="Gastos Fixos"
          icon={<Home className="w-5 h-5 text-[#2D6CDF]" />}
          expenses={userData.expenses.filter(
            (e) => e.category === "fixed",
          )}
          total={totalFixed}
          onAdd={() =>
            setModal({
              isOpen: true,
              editingId: null,
              name: "",
              amount: 0,
              category: "fixed",
            })
          }
          onEdit={handleEditExpense}
          onDelete={handleDeleteExpense}
        />

        <ExpenseSection
          title="Gastos Variáveis"
          icon={<Zap className="w-5 h-5 text-[#6C63FF]" />}
          expenses={userData.expenses.filter(
            (e) => e.category === "variable",
          )}
          total={totalVariable}
          onAdd={() =>
            setModal({
              isOpen: true,
              editingId: null,
              name: "",
              amount: 0,
              category: "variable",
            })
          }
          onEdit={handleEditExpense}
          onDelete={handleDeleteExpense}
        />

        <ExpenseSection
          title="Investimentos"
          icon={
            <TrendingUp className="w-5 h-5 text-[#00C48C]" />
          }
          expenses={userData.expenses.filter(
            (e) => e.category === "investment",
          )}
          total={totalInvestment}
          onAdd={() =>
            setModal({
              isOpen: true,
              editingId: null,
              name: "",
              amount: 0,
              category: "investment",
            })
          }
          onEdit={handleEditExpense}
          onDelete={handleDeleteExpense}
        />

        {/* Modal de Adicionar/Editar */}
        {modal.isOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="max-w-md w-full">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">
                  {modal.editingId ? "Editar" : "Adicionar"}{" "}
                  Item
                </h3>
                <button
                  onClick={closeModal}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  value={modal.name}
                  onChange={(e) =>
                    setModal({ ...modal, name: e.target.value })
                  }
                  placeholder="Nome"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2D6CDF]"
                />
                <input
                  type="number"
                  value={modal.amount}
                  onChange={(e) =>
                    setModal({
                      ...modal,
                      amount: Number(e.target.value),
                    })
                  }
                  placeholder="Valor"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2D6CDF]"
                />
                <select
                  value={modal.category}
                  onChange={(e) =>
                    setModal({
                      ...modal,
                      category: e.target.value as any,
                    })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2D6CDF]"
                  disabled={!!modal.editingId}
                >
                  <option value="fixed">Gasto Fixo</option>
                  <option value="variable">
                    Gasto Variável
                  </option>
                  <option value="investment">
                    Investimento
                  </option>
                </select>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={closeModal}
                    className="flex-1"
                  >
                    Cancelar
                  </Button>
                  <Button
                    onClick={handleAddExpense}
                    className="flex-1"
                  >
                    Salvar
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </AppLayout>
  );
}

function ExpenseSection({
  title,
  icon,
  expenses,
  total,
  onAdd,
  onEdit,
  onDelete,
}: any) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="font-semibold text-foreground">
            {title}
          </h3>
        </div>
        <span className="text-sm text-muted-foreground">
          R$ {total.toLocaleString("pt-BR")}
        </span>
      </div>
      <div className="space-y-2">
        {expenses.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground border-2 border-dashed rounded-xl">
            Nenhum item cadastrado
          </div>
        ) : (
          expenses.map((expense: any) => (
            <div
              key={expense.id}
              className="flex items-center justify-between p-3 bg-white rounded-xl border hover:border-[#2D6CDF] transition-colors"
            >
              <span className="text-foreground">
                {expense.name}
              </span>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">
                  R$ {expense.amount.toLocaleString("pt-BR")}
                </span>
                <button
                  onClick={() => onEdit(expense)}
                  className="p-1 text-gray-400 hover:text-[#2D6CDF] transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDelete(expense.id)}
                  className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      <Button
        variant="outline"
        fullWidth
        className="mt-3"
        onClick={onAdd}
      >
        <Plus className="w-4 h-4 mr-2" />
        Adicionar {title.slice(0, -1)}
      </Button>
    </div>
  );
}