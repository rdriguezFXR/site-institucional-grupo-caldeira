
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FormValues } from "./schema/formSchema";
import { useState } from "react";
import { Check, MessageCircle, Package, ShoppingBag } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

interface QuotePreviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  formData: FormValues;
  onSubmit: () => Promise<void>;
  isSubmitting: boolean;
}

const QuotePreviewDialog = ({
  open,
  onOpenChange,
  formData,
  onSubmit,
  isSubmitting,
}: QuotePreviewDialogProps) => {
  const [showContactOptions, setShowContactOptions] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();
  
  // Calcula um preço estimado com base nos dados do formulário (apenas para visualização)
  const calculateEstimatedPrice = () => {
    // Valores base por tipo
    const basePrice: Record<string, number> = {
      shampoo: 15,
      condicionador: 18,
      hidratante: 20,
      perfume: 35,
      sabonete: 12,
    };
    
    // Multiplicadores por tamanho
    const sizeMultiplier: Record<string, number> = {
      "50ml": 0.5,
      "100ml": 0.8,
      "250ml": 1,
      "500ml": 1.8,
      "1000ml": 3,
    };
    
    // Multiplicadores por quantidade
    const quantityMultiplier: Record<string, number> = {
      "100-500": 1,
      "500-1000": 0.9,
      "1000-5000": 0.8,
      "5000+": 0.7,
    };
    
    const baseValue = basePrice[formData.productType] || 20;
    const sizeValue = sizeMultiplier[formData.bottleSize] || 1;
    const quantityValue = quantityMultiplier[formData.quantity] || 1;
    const customLabelValue = formData.customLabel ? 1.2 : 1;
    
    const estimatedCost = baseValue * sizeValue * quantityValue * customLabelValue;
    
    // Calcula faixa de preço (variação de 20%)
    const minPrice = (estimatedCost * 0.9).toFixed(2);
    const maxPrice = (estimatedCost * 1.1).toFixed(2);
    
    return { minPrice, maxPrice };
  };
  
  const estimatedPrice = calculateEstimatedPrice();
  
  const handleContactSales = () => {
    toast({
      title: "Solicitação enviada!",
      description: "Um de nossos vendedores entrará em contato com você em breve.",
    });
    onOpenChange(false);
  };
  
  const handleDirectSubmit = async () => {
    await onSubmit();
    onOpenChange(false);
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md md:max-w-lg bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gold-600">Prévia do seu Orçamento</DialogTitle>
          <DialogDescription>
            Confira os detalhes da sua solicitação antes de enviar.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="bg-gold-50 border border-gold-200 rounded-md p-4">
            <h4 className="font-medium text-lg mb-2 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-gold-600" /> 
              Detalhes do Produto
            </h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-500">Tipo de Produto:</p>
                <p className="font-medium">{formData.productType}</p>
              </div>
              <div>
                <p className="text-gray-500">Embalagem:</p>
                <p className="font-medium">{formData.bottleType}</p>
              </div>
              <div>
                <p className="text-gray-500">Tamanho:</p>
                <p className="font-medium">{formData.bottleSize}</p>
              </div>
              <div>
                <p className="text-gray-500">Quantidade:</p>
                <p className="font-medium">{formData.quantity}</p>
              </div>
              {formData.fragrance && (
                <div className="col-span-2">
                  <p className="text-gray-500">Fragrância:</p>
                  <p className="font-medium">{formData.fragrance}</p>
                </div>
              )}
              <div className="col-span-2">
                <p className="text-gray-500">Rótulo Personalizado:</p>
                <p className="font-medium">{formData.customLabel ? "Sim" : "Não"}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-caldeira-50 border border-caldeira-200 rounded-md p-4">
            <h4 className="font-medium text-lg mb-2 flex items-center gap-2">
              <Package className="w-5 h-5 text-caldeira-600" /> 
              Prévia do Produto
            </h4>
            <div className="flex justify-center">
              <div className="bg-white rounded-lg shadow-md p-2 w-32 h-40 flex flex-col items-center justify-center border border-gray-200">
                <div className={`w-16 h-24 rounded-md ${formData.bottleType === 'vidro' ? 'bg-blue-100' : 'bg-amber-100'}`}></div>
                <div className="mt-2 w-14 h-3 bg-gray-300 rounded-sm"></div>
                <div className="mt-1 w-10 h-2 bg-gray-200 rounded-sm"></div>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-md p-4">
            <h4 className="font-medium text-lg mb-2">Estimativa de Preço</h4>
            <p className="text-sm text-gray-600 mb-2">
              Este é um valor aproximado baseado nas suas seleções:
            </p>
            <p className="text-xl font-bold text-green-700">
              R$ {estimatedPrice.minPrice} - R$ {estimatedPrice.maxPrice} <span className="text-sm font-normal">por unidade</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">
              *O valor final pode variar de acordo com detalhes específicos do projeto.
            </p>
          </div>
        </div>
        
        {!showContactOptions ? (
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button 
              variant="outline" 
              className="w-full sm:w-auto"
              onClick={() => setShowContactOptions(true)}
            >
              Ver opções de contato
            </Button>
            <Button 
              className="w-full sm:w-auto bg-gold-500 hover:bg-gold-600 text-black"
              onClick={handleDirectSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Enviando..." : "Enviar orçamento diretamente"}
            </Button>
          </DialogFooter>
        ) : (
          <div className="space-y-4">
            <h4 className="font-medium text-center">Como você prefere prosseguir?</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="flex-col h-auto py-4 border-gold-300 hover:border-gold-500 hover:bg-gold-50"
                onClick={handleDirectSubmit}
                disabled={isSubmitting}
              >
                <Check className="h-8 w-8 mb-2 text-gold-500" />
                <span className="font-medium">Enviar diretamente</span>
                <span className="text-xs text-gray-500 mt-1">
                  Receba uma proposta por email
                </span>
              </Button>
              
              <Button
                variant="outline"
                className="flex-col h-auto py-4 border-caldeira-300 hover:border-caldeira-500 hover:bg-caldeira-50"
                onClick={handleContactSales}
              >
                <MessageCircle className="h-8 w-8 mb-2 text-caldeira-500" />
                <span className="font-medium">Falar com vendedor</span>
                <span className="text-xs text-gray-500 mt-1">
                  Receba orientação personalizada
                </span>
              </Button>
            </div>
            
            {!user && (
              <div className="text-center mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-2">
                  Deseja acompanhar o status do seu pedido?
                </p>
                <Button
                  variant="link"
                  className="text-gold-600 hover:text-gold-700"
                  onClick={() => {
                    window.location.href = '/login';
                  }}
                >
                  Cadastre-se ou faça login para rastrear seu pedido
                </Button>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default QuotePreviewDialog;
