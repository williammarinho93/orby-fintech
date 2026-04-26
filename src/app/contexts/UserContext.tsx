import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export interface UserFinancialData {
  // Dados Pessoais
  profile: {
    name: string;
    email: string;
  };

  // Dados Financeiros
  averageIncome: number;
  monthlyExpenses: number;
  emergencyMonths: number;
  currentEmergencyFund: number;

  // Gastos
  expenses: Array<{
    id: string;
    name: string;
    amount: number;
    category: "fixed" | "variable" | "investment";
  }>;

  // Configurações
  monthlySavings: number;

  // Metadados
  lastUpdated: string;
}

interface UserContextType {
  userData: UserFinancialData;
  updateProfile: (
    profile: Partial<UserFinancialData["profile"]>,
  ) => void;
  updateFinancialSettings: (
    settings: Partial<
      Pick<
        UserFinancialData,
        "averageIncome" | "monthlyExpenses" | "emergencyMonths"
      >
    >,
  ) => void;
  updateExpenses: (
    expenses: UserFinancialData["expenses"],
  ) => void;
  updateMonthlySavings: (savings: number) => void;
  updateEmergencyFund: (fund: number) => void;
  refreshData: () => void;
  isLoading: boolean; // 👈 Certifique-se que isso está aqui
}

const UserContext = createContext<UserContextType | undefined>(
  undefined,
);

export function UserProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [userData, setUserData] =
    useState<UserFinancialData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Carregar dados de todas as fontes
  const loadAllData = (): UserFinancialData => {
    // 1. Carregar perfil do usuário
    const savedProfile = localStorage.getItem(
      "orby_user_profile",
    );
    const profile = savedProfile
      ? JSON.parse(savedProfile)
      : { name: "John Doe", email: "john.doe@email.com" };

    // 2. Carregar onboarding
    const onboardingData = localStorage.getItem(
      "orby_onboarding",
    );
    const onboarding = onboardingData
      ? JSON.parse(onboardingData)
      : {
          averageIncome: 8000,
          monthlyExpenses: 4000,
          emergencyMonths: 6,
        };

    // 3. Carregar despesas
    const savedExpenses = localStorage.getItem("orby_expenses");
    let expenses = savedExpenses
      ? JSON.parse(savedExpenses)
      : [];

    // Se não houver despesas, criar dados padrão
    if (expenses.length === 0) {
      expenses = [
        {
          id: "1",
          name: "Aluguel",
          amount: 1500,
          category: "fixed",
        },
        {
          id: "2",
          name: "Internet",
          amount: 100,
          category: "fixed",
        },
        {
          id: "3",
          name: "Energia",
          amount: 150,
          category: "fixed",
        },
        {
          id: "4",
          name: "Água",
          amount: 80,
          category: "fixed",
        },
        {
          id: "5",
          name: "Alimentação",
          amount: 800,
          category: "variable",
        },
        {
          id: "6",
          name: "Transporte",
          amount: 300,
          category: "variable",
        },
        {
          id: "7",
          name: "Lazer",
          amount: 400,
          category: "variable",
        },
        {
          id: "8",
          name: "Assinaturas",
          amount: 150,
          category: "variable",
        },
        {
          id: "9",
          name: "Investimentos",
          amount: 1000,
          category: "investment",
        },
      ];
    }

    // 4. Carregar aporte mensal
    const monthlySavings = Number(
      localStorage.getItem("orby_monthly_savings") || "1000",
    );

    // 5. Carregar fundo de emergência atual (do dashboard)
    const currentEmergencyFund = Number(
      localStorage.getItem("orby_emergency_fund") || "15750",
    );

    return {
      profile,
      averageIncome: onboarding.averageIncome,
      monthlyExpenses: onboarding.monthlyExpenses,
      emergencyMonths: onboarding.emergencyMonths,
      currentEmergencyFund,
      expenses,
      monthlySavings,
      lastUpdated: new Date().toISOString(),
    };
  };

  // Função centralizada para salvar todos os dados
  const persistData = (data: UserFinancialData) => {
    // Salvar perfil
    localStorage.setItem(
      "orby_user_profile",
      JSON.stringify(data.profile),
    );

    // Salvar onboarding
    localStorage.setItem(
      "orby_onboarding",
      JSON.stringify({
        averageIncome: data.averageIncome,
        monthlyExpenses: data.monthlyExpenses,
        emergencyMonths: data.emergencyMonths,
      }),
    );

    // Salvar despesas
    localStorage.setItem(
      "orby_expenses",
      JSON.stringify(data.expenses),
    );

    // Salvar aporte mensal
    localStorage.setItem(
      "orby_monthly_savings",
      data.monthlySavings.toString(),
    );

    // Salvar fundo de emergência
    localStorage.setItem(
      "orby_emergency_fund",
      data.currentEmergencyFund.toString(),
    );

    // Atualizar timestamp
    data.lastUpdated = new Date().toISOString();
  };

  // Atualizar todos os componentes que escutam storage
  const notifyComponents = () => {
    window.dispatchEvent(new Event("storage"));
  };

  const refreshData = () => {
    setIsLoading(true);
    const freshData = loadAllData();
    setUserData(freshData);
    setIsLoading(false);
  };

  // Atualizar perfil
  const updateProfile = (
    profile: Partial<UserFinancialData["profile"]>,
  ) => {
    if (!userData) return;

    const updatedData = {
      ...userData,
      profile: { ...userData.profile, ...profile },
      lastUpdated: new Date().toISOString(),
    };

    setUserData(updatedData);
    persistData(updatedData);
    notifyComponents();
  };

  // Atualizar configurações financeiras
  const updateFinancialSettings = (
    settings: Partial<
      Pick<
        UserFinancialData,
        "averageIncome" | "monthlyExpenses" | "emergencyMonths"
      >
    >,
  ) => {
    if (!userData) return;

    const updatedData = {
      ...userData,
      ...settings,
      lastUpdated: new Date().toISOString(),
    };

    setUserData(updatedData);
    persistData(updatedData);
    notifyComponents();
  };

  // Atualizar despesas
  const updateExpenses = (
    expenses: UserFinancialData["expenses"],
  ) => {
    if (!userData) return;

    const updatedData = {
      ...userData,
      expenses,
      lastUpdated: new Date().toISOString(),
    };

    setUserData(updatedData);
    persistData(updatedData);
    notifyComponents();
  };

  // Atualizar aporte mensal
  const updateMonthlySavings = (savings: number) => {
    if (!userData) return;

    const updatedData = {
      ...userData,
      monthlySavings: savings,
      lastUpdated: new Date().toISOString(),
    };

    setUserData(updatedData);
    persistData(updatedData);
    notifyComponents();
  };

  // Atualizar fundo de emergência
  const updateEmergencyFund = (fund: number) => {
    if (!userData) return;

    const updatedData = {
      ...userData,
      currentEmergencyFund: fund,
      lastUpdated: new Date().toISOString(),
    };

    setUserData(updatedData);
    persistData(updatedData);
    notifyComponents();
  };

  // Carregar dados iniciais
  useEffect(() => {
    refreshData();

    // Escutar mudanças em outros componentes
    const handleStorageChange = () => {
      refreshData();
    };

    window.addEventListener("storage", handleStorageChange);
    return () =>
      window.removeEventListener(
        "storage",
        handleStorageChange,
      );
  }, []);

  return (
    <UserContext.Provider
      value={{
        userData,
        updateProfile,
        updateFinancialSettings,
        updateExpenses,
        updateMonthlySavings,
        updateEmergencyFund,
        refreshData,
        isLoading,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within UserProvider");
  }
  return context;
}