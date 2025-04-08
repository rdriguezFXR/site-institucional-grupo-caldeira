
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FormValues } from "./schema/formSchema";
import ProductDetailsSection from "./preview/ProductDetailsSection";
import ProductVisualization from "./preview/ProductVisualization";
import PriceEstimateSection from "./preview/PriceEstimateSection";
import ContactOptions from "./preview/ContactOptions";
import { ArrowRight, CheckCircle } from "lucide-react";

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
  const [step, setStep] = useState<'preview' | 'contact'>('preview');
  
  const handleDirectSubmit = async () => {
    await onSubmit();
    onOpenChange(false);
  };

  const handleNextStep = () => {
    setStep('contact');
    setShowContactOptions(true);
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md md:max-w-2xl lg:max-w-3xl bg-white text-black p-0 overflow-hidden">
        <DialogHeader className="p-6 border-b border-gray-100 bg-gradient-to-r from-gold-50 to-white">
          <DialogTitle className="text-xl font-bold text-gold-600 flex items-center">
            <CheckCircle className="mr-2 h-6 w-6 text-gold-500" />
            Prévia do seu Orçamento
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Confira os detalhes da sua solicitação antes de enviar.
          </DialogDescription>
        </DialogHeader>
        
        {step === 'preview' ? (
          <>
            <div className="space-y-6 p-6 max-h-[70vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <ProductDetailsSection formData={formData} />
                </div>
                <div className="flex flex-col gap-6">
                  <ProductVisualization formData={formData} />
                  <PriceEstimateSection formData={formData} />
                </div>
              </div>
            </div>
            
            <DialogFooter className="bg-gray-50 p-4 border-t border-gray-100">
              <Button 
                variant="outline" 
                onClick={() => onOpenChange(false)}
                className="w-full sm:w-auto border-gray-300"
              >
                Voltar e editar
              </Button>
              <Button 
                className="w-full sm:w-auto bg-gold-500 hover:bg-gold-600 text-black"
                onClick={handleNextStep}
                disabled={isSubmitting}
              >
                Avançar <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </DialogFooter>
          </>
        ) : (
          <div className="p-6">
            <ContactOptions 
              onDirectSubmit={handleDirectSubmit}
              isSubmitting={isSubmitting}
              onOpenChange={onOpenChange}
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default QuotePreviewDialog;
