
import React from 'react';
import { 
  Clock, 
  Package, 
  DollarSign, 
  Calendar, 
  Check 
} from 'lucide-react';

// Mock database for cost and time estimates
const mockDatabase = {
  productTypes: {
    shampoo: { basePrice: 15, productionTime: 7 },
    condicionador: { basePrice: 18, productionTime: 7 },
    mascara: { basePrice: 22, productionTime: 10 },
    perfume: { basePrice: 35, productionTime: 14 },
    hidratante: { basePrice: 20, productionTime: 5 },
    outro: { basePrice: 25, productionTime: 12 },
  },
  bottleTypes: {
    pet: { priceMultiplier: 1.0 },
    vidro: { priceMultiplier: 1.5 },
    plastico: { priceMultiplier: 1.2 },
    aluminio: { priceMultiplier: 1.8 },
  },
  bottleSizes: {
    '30ml': { sizeMultiplier: 0.7 },
    '50ml': { sizeMultiplier: 0.85 },
    '100ml': { sizeMultiplier: 1.0 },
    '250ml': { sizeMultiplier: 1.4 },
    '500ml': { sizeMultiplier: 1.8 },
  },
  quantities: {
    '1-100': { quantityMultiplier: 1.5, additionalTime: 0 },
    '101-500': { quantityMultiplier: 1.2, additionalTime: 3 },
    '501-1000': { quantityMultiplier: 1.0, additionalTime: 5 },
    '1001-5000': { quantityMultiplier: 0.8, additionalTime: 7 },
    '5001+': { quantityMultiplier: 0.7, additionalTime: 14 },
  },
  rotuloPersonalizado: {
    true: { additionalPrice: 5, additionalTime: 5 },
    false: { additionalPrice: 0, additionalTime: 0 },
  }
};

// Helper function to get an image URL based on the selected option
const getImageUrl = (type: string, id: string = '') => {
  switch (type) {
    case 'product':
      return `/images/products/${id === 'outro' ? 'other' : id}.jpg`;
    case 'bottle':
      return `/images/bottles/${id}.jpg`;
    case 'size':
      return `/images/sizes/${id}.jpg`;
    default:
      return '';
  }
};

// Interface for the component props - making fields optional to match what's coming from the form
interface CostEstimatePreviewProps {
  formData: {
    tipoProduto?: string;
    tipoFrasco?: string;
    tamanhoFrasco?: string;
    quantidade?: string;
    rotuloPersonalizado?: boolean;
    fragrancia?: string;
    [key: string]: any;
  };
}

export const CostEstimatePreview = ({ formData }: CostEstimatePreviewProps) => {
  // Calculate cost estimate
  const calculateCost = () => {
    const tipoProduto = formData.tipoProduto || 'outro';
    const tipoFrasco = formData.tipoFrasco || 'plastico';
    const tamanhoFrasco = formData.tamanhoFrasco || '100ml';
    const quantidade = formData.quantidade || '1-100';
    const rotuloPersonalizado = !!formData.rotuloPersonalizado;

    const product = mockDatabase.productTypes[tipoProduto as keyof typeof mockDatabase.productTypes] || mockDatabase.productTypes.outro;
    const bottle = mockDatabase.bottleTypes[tipoFrasco as keyof typeof mockDatabase.bottleTypes] || mockDatabase.bottleTypes.plastico;
    const size = mockDatabase.bottleSizes[tamanhoFrasco as keyof typeof mockDatabase.bottleSizes] || mockDatabase.bottleSizes['100ml'];
    const quantity = mockDatabase.quantities[quantidade as keyof typeof mockDatabase.quantities] || mockDatabase.quantities['1-100'];
    const rotulo = mockDatabase.rotuloPersonalizado[String(rotuloPersonalizado) as keyof typeof mockDatabase.rotuloPersonalizado];

    const basePrice = product.basePrice;
    const bottleMultiplier = bottle.priceMultiplier;
    const sizeMultiplier = size.sizeMultiplier;
    const quantityMultiplier = quantity.quantityMultiplier;
    const rotuloPrice = rotulo.additionalPrice;

    const unitPrice = basePrice * bottleMultiplier * sizeMultiplier;
    const totalPrice = unitPrice * quantityMultiplier + rotuloPrice;
    
    return {
      unitPrice: parseFloat(unitPrice.toFixed(2)),
      totalPrice: parseFloat(totalPrice.toFixed(2)),
      estimatedTime: product.productionTime + quantity.additionalTime + rotulo.additionalTime,
    };
  };

  const costEstimate = calculateCost();

  // Create a delivery date estimate
  const getEstimatedDeliveryDate = () => {
    const today = new Date();
    const deliveryDate = new Date(today);
    deliveryDate.setDate(today.getDate() + costEstimate.estimatedTime);
    
    return deliveryDate.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  // Get product type name
  const getProductTypeName = (id: string = '') => {
    const productType = [
      { id: 'shampoo', name: 'Shampoo' },
      { id: 'condicionador', name: 'Condicionador' },
      { id: 'mascara', name: 'Máscara' },
      { id: 'perfume', name: 'Perfume' },
      { id: 'hidratante', name: 'Hidratante' },
      { id: 'outro', name: 'Outro' },
    ].find(item => item.id === id);
    
    return productType ? productType.name : id || 'Outro';
  };

  // Get bottle type name
  const getBottleTypeName = (id: string = '') => {
    const bottleType = [
      { id: 'pet', name: 'PET' },
      { id: 'vidro', name: 'Vidro' },
      { id: 'plastico', name: 'Plástico' },
      { id: 'aluminio', name: 'Alumínio' },
    ].find(item => item.id === id);
    
    return bottleType ? bottleType.name : id || 'Plástico';
  };

  return (
    <div className="py-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-lg font-medium border-b border-gold-500/20 pb-2">
            Detalhes do Produto
          </h3>
          
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden">
              <img 
                src={getImageUrl('product', formData.tipoProduto)} 
                alt={getProductTypeName(formData.tipoProduto)}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-lg font-medium">{getProductTypeName(formData.tipoProduto)}</p>
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <Package className="w-4 h-4 mr-1" />
                <span>Frasco: {getBottleTypeName(formData.tipoFrasco)}, {formData.tamanhoFrasco || '100ml'}</span>
              </div>
              <div className="flex items-center text-sm text-gray-500 mt-1">
                {formData.rotuloPersonalizado && (
                  <>
                    <Check className="w-4 h-4 mr-1 text-green-500" />
                    <span>Rótulo personalizado</span>
                  </>
                )}
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-medium">Pedido</h4>
            <div className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-md">
              <span className="text-gray-600">Quantidade:</span>
              <span className="font-medium">{formData.quantidade || '1-100'}</span>
            </div>
            {formData.fragrancia && (
              <div className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-md">
                <span className="text-gray-600">Fragrância:</span>
                <span className="font-medium">{formData.fragrancia}</span>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-lg font-medium border-b border-gold-500/20 pb-2">
            Informações do Orçamento
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-lg">
              <DollarSign className="w-5 h-5 text-gold-500" />
              <div>
                <p className="font-medium">Valor estimado por unidade:</p>
                <p className="text-2xl font-bold">R$ {costEstimate.unitPrice.toFixed(2).replace('.', ',')}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-lg">
              <DollarSign className="w-5 h-5 text-gold-500" />
              <div>
                <p className="font-medium">Valor total estimado:</p>
                <p className="text-2xl font-bold">R$ {costEstimate.totalPrice.toFixed(2).replace('.', ',')}</p>
                <p className="text-sm text-gray-500">*Valor sujeito a alterações após análise detalhada</p>
              </div>
            </div>

            <div className="flex items-center space-x-2 mt-4">
              <Clock className="w-5 h-5 text-gold-500" />
              <div>
                <p className="font-medium">Tempo de produção estimado:</p>
                <p className="text-xl">{costEstimate.estimatedTime} dias</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-gold-500" />
              <div>
                <p className="font-medium">Data estimada de entrega:</p>
                <p className="text-xl">{getEstimatedDeliveryDate()}</p>
              </div>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-gold-500/10 rounded-lg border border-gold-500/30">
            <p className="text-sm">
              Este é apenas um orçamento preliminar. Para um orçamento detalhado e preciso, 
              clique em "Solicitar orçamento final" para que nossa equipe entre em contato.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
