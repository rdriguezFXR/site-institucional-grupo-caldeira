
import { Check, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

interface ContactOptionsProps {
  onDirectSubmit: () => Promise<void>;
  isSubmitting: boolean;
  onOpenChange: (open: boolean) => void;
}

const ContactOptions = ({ onDirectSubmit, isSubmitting, onOpenChange }: ContactOptionsProps) => {
  const { user } = useAuth();
  const { toast } = useToast();

  const handleContactSales = () => {
    toast({
      title: "Solicitação enviada!",
      description: "Um de nossos vendedores entrará em contato com você em breve.",
    });
    onOpenChange(false);
  };

  return (
    <div className="space-y-4">
      <h4 className="font-medium text-center">Como você prefere prosseguir?</h4>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Button
          variant="outline"
          className="flex-col h-auto py-4 border-gold-300 hover:border-gold-500 hover:bg-gold-50"
          onClick={onDirectSubmit}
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
  );
};

export default ContactOptions;
