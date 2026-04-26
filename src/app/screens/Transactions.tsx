import { AppLayout } from '../components/orby/AppLayout';
import { Card } from '../components/orby/Card';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  ShoppingBag, 
  Utensils, 
  Car, 
  Heart,
  Smartphone,
  Home
} from 'lucide-react';
import { useState } from 'react';

type Transaction = {
  id: string;
  name: string;
  category: string;
  amount: number;
  date: string;
  time: string;
  type: 'income' | 'expense';
  icon: any;
};

export function Transactions() {
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');

  const transactions: Transaction[] = [
    { id: '1', name: 'Freela - Cliente XYZ', category: 'Renda', amount: 5500.00, date: '20 Abr', time: '09:00', type: 'income', icon: ArrowDownRight },
    { id: '2', name: 'Supermercado', category: 'Alimentação', amount: -234.50, date: '19 Abr', time: '18:45', type: 'expense', icon: ShoppingBag },
    { id: '3', name: 'Restaurante', category: 'Alimentação', amount: -89.90, date: '19 Abr', time: '13:30', type: 'expense', icon: Utensils },
    { id: '4', name: 'Uber', category: 'Transporte', amount: -25.50, date: '18 Abr', time: '08:15', type: 'expense', icon: Car },
    { id: '5', name: 'Projeto Freelance', category: 'Renda', amount: 1200.00, date: '17 Abr', time: '16:00', type: 'income', icon: ArrowDownRight },
    { id: '6', name: 'Netflix', category: 'Assinaturas', amount: -49.90, date: '17 Abr', time: '14:32', type: 'expense', icon: Smartphone },
    { id: '7', name: 'Farmácia', category: 'Saúde', amount: -156.80, date: '16 Abr', time: '10:20', type: 'expense', icon: Heart },
    { id: '8', name: 'Aluguel', category: 'Moradia', amount: -1500.00, date: '15 Abr', time: '09:00', type: 'expense', icon: Home },
  ];

  const filteredTransactions = transactions.filter(t => 
    filter === 'all' ? true : t.type === filter
  );

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = Math.abs(transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0));

  return (
    <AppLayout showNav={true}>
      <div className="py-6 space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground mb-1">Transações</h1>
          <p className="text-muted-foreground">Acompanhe suas movimentações</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card padding="md" className="bg-gradient-to-br from-[#00C48C] to-[#10B981] border-0 text-white">
            <p className="text-white/80 text-sm mb-1">Entradas</p>
            <p className="text-xl font-semibold">
              +R$ {totalIncome.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          </Card>
          <Card padding="md" className="bg-gradient-to-br from-[#EF4444] to-[#DC2626] border-0 text-white">
            <p className="text-white/80 text-sm mb-1">Saídas</p>
            <p className="text-xl font-semibold">
              -R$ {totalExpense.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          </Card>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 bg-white rounded-xl p-1 border border-[#E0E3EB]">
          <button
            onClick={() => setFilter('all')}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
              filter === 'all'
                ? 'bg-[#2D6CDF] text-white'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Todas
          </button>
          <button
            onClick={() => setFilter('income')}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
              filter === 'income'
                ? 'bg-[#00C48C] text-white'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Entradas
          </button>
          <button
            onClick={() => setFilter('expense')}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
              filter === 'expense'
                ? 'bg-[#EF4444] text-white'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Saídas
          </button>
        </div>

        {/* Transaction List */}
        <div className="space-y-3">
          {filteredTransactions.map((transaction) => (
            <TransactionItem key={transaction.id} transaction={transaction} />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}

function TransactionItem({ transaction }: { transaction: Transaction }) {
  const isPositive = transaction.type === 'income';
  const Icon = transaction.icon;
  
  return (
    <Card padding="md" className="hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
          isPositive ? 'bg-[#00C48C]/10' : 'bg-[#2D6CDF]/10'
        }`}>
          <Icon className={`w-6 h-6 ${isPositive ? 'text-[#00C48C]' : 'text-[#2D6CDF]'}`} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-foreground truncate">{transaction.name}</p>
          <p className="text-sm text-muted-foreground">{transaction.category}</p>
        </div>
        <div className="text-right">
          <p className={`font-semibold ${isPositive ? 'text-[#00C48C]' : 'text-foreground'}`}>
            {isPositive ? '+' : ''}R$ {Math.abs(transaction.amount).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs text-muted-foreground">{transaction.date}, {transaction.time}</p>
        </div>
      </div>
    </Card>
  );
}
