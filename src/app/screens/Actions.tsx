import { AppLayout } from '../components/orby/AppLayout';
import { Card } from '../components/orby/Card';
import { ArrowLeft, Smartphone, ArrowUpRight, FileText, CreditCard, Zap, Globe } from 'lucide-react';
import { Link } from 'react-router';

export function Actions() {
  const actions = [
    { icon: Smartphone, label: 'PIX', description: 'Transferência instantânea', color: 'bg-[#00C48C]' },
    { icon: ArrowUpRight, label: 'Transferência', description: 'TED ou DOC', color: 'bg-[#2D6CDF]' },
    { icon: FileText, label: 'Pagar Conta', description: 'Boleto ou QR Code', color: 'bg-[#6C63FF]' },
    { icon: CreditCard, label: 'Cartão', description: 'Fatura do cartão', color: 'bg-[#F59E0B]' },
    { icon: Zap, label: 'Recarga', description: 'Celular pré-pago', color: 'bg-[#10B981]' },
    { icon: Globe, label: 'Internacional', description: 'Enviar ao exterior', color: 'bg-[#8B5CF6]' }
  ];

  return (
    <AppLayout showNav={true}>
      <div className="py-6">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-[#2D6CDF] font-medium mb-6 hover:underline">
          <ArrowLeft className="w-5 h-5" />
          Voltar
        </Link>

        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-foreground mb-2">Transferências e Pagamentos</h1>
          <p className="text-muted-foreground">Escolha uma ação abaixo</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {actions.map((action) => (
            <Card key={action.label} padding="md" className="hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex flex-col items-center text-center gap-3">
                <div className={`w-14 h-14 ${action.color} rounded-2xl flex items-center justify-center`}>
                  <action.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-0.5">{action.label}</p>
                  <p className="text-xs text-muted-foreground">{action.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Recent Contacts */}
        <div className="mt-8">
          <h3 className="font-semibold text-foreground mb-4">Contatos Recentes</h3>
          <div className="space-y-3">
            <ContactItem name="Maria Silva" phone="+55 11 98765-4321" />
            <ContactItem name="João Santos" phone="+55 21 99876-5432" />
            <ContactItem name="Ana Costa" phone="+55 11 97654-3210" />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function ContactItem({ name, phone }: { name: string; phone: string }) {
  return (
    <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-[#E0E3EB] hover:border-[#2D6CDF] transition-colors cursor-pointer">
      <div className="w-10 h-10 bg-gradient-to-br from-[#2D6CDF] to-[#6C63FF] rounded-full flex items-center justify-center text-white font-semibold">
        {name.charAt(0)}
      </div>
      <div className="flex-1">
        <p className="font-semibold text-foreground">{name}</p>
        <p className="text-sm text-muted-foreground">{phone}</p>
      </div>
      <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
    </div>
  );
}
