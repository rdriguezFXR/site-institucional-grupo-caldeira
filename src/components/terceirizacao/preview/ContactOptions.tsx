
import { Check, MessageCircle, Mail, Phone, ArrowLeft } from "lucide-react";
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
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-center text-caldeira-800">Como você prefere prosseguir?</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Button
          variant="outline"
          className="flex-col h-auto py-6 px-4 border-gold-300 hover:border-gold-500 hover:bg-gold-50 transition-all"
          onClick={onDirectSubmit}
          disabled={isSubmitting}
        >
          <div className="w-14 h-14 rounded-full bg-gold-100 flex items-center justify-center mb-3">
            <Mail className="h-8 w-8 text-gold-600" />
          </div>
          <span className="font-semibold text-lg mb-1">Enviar diretamente</span>
          <span className="text-sm text-gray-600 text-center">
            Receba uma proposta por email em até 24 horas
          </span>
        </Button>
        
        <Button
          variant="outline"
          className="flex-col h-auto py-6 px-4 border-caldeira-300 hover:border-caldeira-500 hover:bg-caldeira-50 transition-all"
          onClick={handleContactSales}
        >
          <div className="w-14 h-14 rounded-full bg-caldeira-100 flex items-center justify-center mb-3">
            <Phone className="h-8 w-8 text-caldeira-600" />
          </div>
          <span className="font-semibold text-lg mb-1">Falar com vendedor</span>
          <span className="text-sm text-gray-600 text-center">
            Receba uma ligação com consultoria personalizada
          </span>
        </Button>
      </div>
      
      {!user && (
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 mt-6">
          <h4 className="font-medium text-center mb-3 text-gray-800">
            Deseja acompanhar o status do seu pedido?
          </h4>
          <div className="flex justify-center">
            <Button
              variant="outline"
              className="border-gold-300 hover:bg-gold-50 text-gold-700"
              onClick={() => {
                window.location.href = '/login';
              }}
            >
              Cadastre-se ou faça login para rastrear seu pedido
            </Button>
          </div>
        </div>
      )}
      
      <div className="flex justify-center pt-3">
        <Button
          variant="link"
          className="text-gray-500 hover:text-gray-700"
          onClick={() => window.history.back()}
        >
          <ArrowLeft className="mr-1 h-4 w-4" /> Voltar ao formulário
        </Button>
      </div>
    </div>
  );
};

export default ContactOptions;
