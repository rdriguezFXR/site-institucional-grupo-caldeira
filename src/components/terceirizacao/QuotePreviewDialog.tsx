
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
          <ProductDetailsSection formData={formData} />
          <ProductVisualization formData={formData} />
          <PriceEstimateSection formData={formData} />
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
          <ContactOptions 
            onDirectSubmit={handleDirectSubmit}
            isSubmitting={isSubmitting}
            onOpenChange={onOpenChange}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default QuotePreviewDialog;
