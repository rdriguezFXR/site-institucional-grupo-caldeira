
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BadgeCheck, Calendar, CreditCard, AlertCircle } from "lucide-react";

interface UserPaymentInfoProps {
  status: 'pendente' | 'processando' | 'aprovado' | 'recusado';
  method: string;
  date?: string;
  nextPaymentDate?: string;
  amount: number;
}

const UserPaymentInfo: React.FC<UserPaymentInfoProps> = ({
  status,
  method,
  date,
  nextPaymentDate,
  amount
}) => {
  const statusConfig = {
    pendente: {
      icon: <Calendar className="text-amber-500" size={20} />,
      text: 'Pagamento Pendente',
      description: 'Aguardando confirmação de pagamento'
    },
    processando: {
      icon: <CreditCard className="text-blue-500" size={20} />,
      text: 'Processando Pagamento',
      description: 'Seu pagamento está sendo processado'
    },
    aprovado: {
      icon: <BadgeCheck className="text-green-500" size={20} />,
      text: 'Pagamento Aprovado',
      description: date ? `Aprovado em ${date}` : 'Pagamento confirmado'
    },
    recusado: {
      icon: <AlertCircle className="text-red-500" size={20} />,
      text: 'Pagamento Recusado',
      description: 'Entre em contato com seu banco ou método de pagamento'
    }
  };

  const { icon, text, description } = statusConfig[status];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Informações de Pagamento</CardTitle>
        <CardDescription>Detalhes sobre seu pagamento</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {icon}
              <span className="font-medium">{text}</span>
            </div>
            <span className="font-semibold">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(amount)}
            </span>
          </div>
          
          <div className="text-sm text-muted-foreground">
            <p>{description}</p>
            <p className="mt-1">Método: {method}</p>
            {nextPaymentDate && (
              <div className="mt-4 p-3 bg-muted rounded-md">
                <div className="flex items-center space-x-2">
                  <Calendar size={16} />
                  <span>Próxima cobrança: {nextPaymentDate}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserPaymentInfo;
