
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Clock, Package, Truck } from "lucide-react";
import { OrderStatus } from '@/types/database';

interface OrderStepProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  isActive: boolean;
  isCompleted: boolean;
}

const OrderStep: React.FC<OrderStepProps> = ({ 
  title, 
  description, 
  icon, 
  isActive, 
  isCompleted 
}) => {
  return (
    <div className={`flex items-start space-x-3 ${isActive ? 'opacity-100' : 'opacity-60'}`}>
      <div className={`p-2 rounded-full ${isCompleted ? 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400' : isActive ? 'bg-gold-100 text-gold-600 dark:bg-gold-900/20 dark:text-gold-400' : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'}`}>
        {icon}
      </div>
      <div>
        <h4 className="font-medium">{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
};

interface UserOrderProcessProps {
  status: OrderStatus;
  orderDate: string;
  shippingDate?: string;
  deliveryDate?: string;
}

const UserOrderProcess: React.FC<UserOrderProcessProps> = ({ 
  status, 
  orderDate, 
  shippingDate, 
  deliveryDate 
}) => {
  const isProcessing = ['pendente', 'processando', 'enviado', 'entregue'].includes(status);
  const isShipped = ['enviado', 'entregue'].includes(status);
  const isDelivered = status === 'entregue';
  const isCancelled = status === 'cancelado';

  if (isCancelled) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Status do Pedido</CardTitle>
          <CardDescription>Este pedido foi cancelado</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-3 text-destructive">
            <Clock size={20} />
            <p>Pedido cancelado</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Status do Pedido</CardTitle>
        <CardDescription>Acompanhe o progresso do seu pedido</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <OrderStep
            title="Pedido Processado"
            description={`Em ${orderDate}`}
            icon={<CheckCircle size={20} />}
            isActive={true}
            isCompleted={true}
          />
          
          <OrderStep
            title="Preparando Envio"
            description={isProcessing ? "Seu pedido está sendo preparado" : "Aguardando processamento"}
            icon={<Package size={20} />}
            isActive={isProcessing}
            isCompleted={isShipped || isDelivered}
          />
          
          <OrderStep
            title="Enviado"
            description={isShipped ? `Enviado em ${shippingDate || 'em breve'}` : "Aguardando envio"}
            icon={<Truck size={20} />}
            isActive={isShipped}
            isCompleted={isDelivered}
          />
          
          <OrderStep
            title="Entregue"
            description={isDelivered ? `Entregue em ${deliveryDate || 'em breve'}` : "Pendente"}
            icon={<CheckCircle size={20} />}
            isActive={isDelivered}
            isCompleted={isDelivered}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default UserOrderProcess;
