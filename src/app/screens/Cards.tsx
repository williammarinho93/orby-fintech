import { AppLayout } from '../components/orby/AppLayout';
import { Card } from '../components/orby/Card';
import { Button } from '../components/orby/Button';
import { CreditCard, Eye, EyeOff, Lock, Plus } from 'lucide-react';
import { useState } from 'react';

export function Cards() {
  const [showNumbers, setShowNumbers] = useState<{ [key: string]: boolean }>({});

  const cards = [
    {
      id: '1',
      name: 'Orby Platinum',
      number: '4532 1234 5678 9012',
      holder: 'JOHN DOE',
      expiry: '12/26',
      cvv: '123',
      limit: 15000,
      used: 4532.50,
      brand: 'Mastercard',
      color: 'from-[#2D6CDF] to-[#6C63FF]'
    },
    {
      id: '2',
      name: 'Orby Black',
      number: '5425 2334 4445 5556',
      holder: 'JOHN DOE',
      expiry: '09/25',
      cvv: '456',
      limit: 25000,
      used: 8750.00,
      brand: 'Visa',
      color: 'from-[#1F2937] to-[#374151]'
    }
  ];

  const toggleCardVisibility = (cardId: string) => {
    setShowNumbers(prev => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  return (
    <AppLayout showNav={true}>
      <div className="py-6 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-foreground mb-1">Meus Cartões</h1>
            <p className="text-muted-foreground">Gerencie seus cartões de crédito</p>
          </div>
          <button className="p-3 bg-[#2D6CDF] text-white rounded-xl hover:bg-[#2557B8] transition-colors">
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Cards List */}
        <div className="space-y-4">
          {cards.map((card) => (
            <div key={card.id} className="space-y-4">
              {/* Card Visual */}
              <div className={`bg-gradient-to-br ${card.color} rounded-2xl p-6 text-white relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-12">
                    <div>
                      <p className="text-white/80 text-sm mb-1">{card.name}</p>
                      <p className="text-xs text-white/60">{card.brand}</p>
                    </div>
                    <button
                      onClick={() => toggleCardVisibility(card.id)}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      {showNumbers[card.id] ? (
                        <Eye className="w-5 h-5" />
                      ) : (
                        <EyeOff className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  <div className="space-y-4">
                    <p className="text-2xl font-mono tracking-wider">
                      {showNumbers[card.id] ? card.number : '•••• •••• •••• ' + card.number.slice(-4)}
                    </p>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-xs text-white/60 mb-1">Titular</p>
                        <p className="font-semibold text-sm">{card.holder}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-white/60 mb-1">Validade</p>
                        <p className="font-semibold text-sm">{card.expiry}</p>
                      </div>
                      {showNumbers[card.id] && (
                        <div className="text-right">
                          <p className="text-xs text-white/60 mb-1">CVV</p>
                          <p className="font-semibold text-sm">{card.cvv}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Details */}
              <Card>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Limite Disponível</span>
                    <span className="font-semibold text-foreground">
                      R$ {(card.limit - card.used).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#E8EAEF] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#2D6CDF] rounded-full transition-all"
                      style={{ width: `${(card.used / card.limit) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Usado: R$ {card.used.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                    <span>Total: R$ {card.limit.toLocaleString('pt-BR')}</span>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" className="flex-1 text-sm py-2">
                      <Lock className="w-4 h-4 mr-2" />
                      Bloquear
                    </Button>
                    <Button variant="outline" className="flex-1 text-sm py-2">
                      <CreditCard className="w-4 h-4 mr-2" />
                      Detalhes
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
