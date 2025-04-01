
import { useState, useEffect } from 'react';
import { BarChart, LineChart, PieChart } from '@/components/ui/charts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarIcon, DollarSign, Package, ShoppingCart, Users } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  colorClass?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, description, icon, colorClass = "text-gold-500" }) => {
  return (
    <Card className="bg-caldeira-900 border-gold-500/10">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-gray-300">{title}</CardTitle>
        <div className={`${colorClass} p-2 rounded-full bg-caldeira-800`}>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-white">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      </CardContent>
    </Card>
  );
};

interface DashboardStatsProps {
  isAdmin?: boolean;
  totalOrders?: number;
  pendingOrders?: number;
  totalSpent?: number;
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ 
  isAdmin = false, 
  totalOrders, 
  pendingOrders, 
  totalSpent 
}) => {
  const [chartPeriod, setChartPeriod] = useState('month');
  
  // Mock data - in a real application this would come from an API
  const salesData = {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    datasets: [
      {
        label: 'Vendas',
        data: [65, 59, 80, 81, 56, 55, 40, 60, 70, 45, 90, 85],
        backgroundColor: 'rgba(209, 159, 51, 0.7)',
        borderColor: 'rgba(209, 159, 51, 1)',
      },
    ],
  };

  const productData = {
    labels: ['Shampoo', 'Condicionador', 'Perfume', 'Loção', 'Máscara'],
    datasets: [
      {
        label: 'Vendas por Produto',
        data: [30, 25, 15, 10, 20],
        backgroundColor: [
          'rgba(209, 159, 51, 0.7)',
          'rgba(149, 113, 36, 0.7)',
          'rgba(233, 196, 106, 0.7)',
          'rgba(180, 142, 45, 0.7)',
          'rgba(96, 72, 24, 0.7)',
        ],
        borderColor: [
          'rgba(209, 159, 51, 1)',
          'rgba(149, 113, 36, 1)',
          'rgba(233, 196, 106, 1)',
          'rgba(180, 142, 45, 1)',
          'rgba(96, 72, 24, 1)',
        ],
      },
    ],
  };

  // Format currency
  const formatCurrency = (value: number | undefined) => {
    if (value === undefined) return "R$ 0,00";
    return `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total de Vendas"
          value={formatCurrency(totalSpent)}
          description={isAdmin ? "Total acumulado do mês" : "Suas vendas do mês"}
          icon={<DollarSign className="h-5 w-5" />}
        />
        
        <StatCard
          title={isAdmin ? "Vendedores Ativos" : "Pedidos"}
          value={totalOrders?.toString() || "0"}
          description={isAdmin ? "Aumento de 15% no mês" : `${pendingOrders || 0} aguardando entrega`}
          icon={isAdmin ? <Users className="h-5 w-5" /> : <ShoppingCart className="h-5 w-5" />}
          colorClass="text-green-500"
        />
        
        <StatCard
          title={isAdmin ? "Produtos Ativos" : "Produtos Vendidos"}
          value={isAdmin ? "42" : "24"}
          description={isAdmin ? "8 novos este mês" : "Melhor produto: Shampoo"}
          icon={<Package className="h-5 w-5" />}
          colorClass="text-blue-500"
        />
        
        <StatCard
          title="Próxima Entrega"
          value={isAdmin ? "25 Jun" : "12 Jun"}
          description={isAdmin ? "15 pedidos programados" : "Pedido #1234"}
          icon={<CalendarIcon className="h-5 w-5" />}
          colorClass="text-purple-500"
        />
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-caldeira-900 border-gold-500/10">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Histórico de Vendas</CardTitle>
              <Tabs defaultValue="month" value={chartPeriod} onValueChange={setChartPeriod}>
                <TabsList className="bg-caldeira-800">
                  <TabsTrigger value="week">Semana</TabsTrigger>
                  <TabsTrigger value="month">Mês</TabsTrigger>
                  <TabsTrigger value="year">Ano</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <CardDescription>
              {chartPeriod === 'week' ? 'Últimos 7 dias' : chartPeriod === 'month' ? 'Últimos 30 dias' : 'Último ano'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <LineChart data={salesData} />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-caldeira-900 border-gold-500/10">
          <CardHeader>
            <CardTitle>Vendas por Produto</CardTitle>
            <CardDescription>
              Distribuição dos produtos mais vendidos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80 flex justify-center">
              <PieChart data={productData} />
            </div>
          </CardContent>
        </Card>
      </div>
      
      {isAdmin && (
        <Card className="bg-caldeira-900 border-gold-500/10">
          <CardHeader>
            <CardTitle>Desempenho por Categoria</CardTitle>
            <CardDescription>
              Comparação de vendas por categoria de produto
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <BarChart data={{
                labels: ['Capilar', 'Perfumaria', 'Dermocosmético', 'Corpo', 'Facial'],
                datasets: [
                  {
                    label: 'Vendas (R$)',
                    data: [12000, 8000, 5000, 4000, 2000],
                    backgroundColor: 'rgba(209, 159, 51, 0.7)',
                  },
                  {
                    label: 'Meta (R$)',
                    data: [15000, 10000, 6000, 5000, 3000],
                    backgroundColor: 'rgba(100, 100, 100, 0.3)',
                  },
                ],
              }} />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default DashboardStats;
