
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Card, CardContent } from '@/components/ui/card';
import { useQuoteForm } from './hooks/useQuoteForm';
import ProductTypeSelector from './form-fields/ProductTypeSelector';
import BottleTypeSelector from './form-fields/BottleTypeSelector';
import BottleSizeSelector from './form-fields/BottleSizeSelector';
import QuantitySelector from './form-fields/QuantitySelector';
import FragranceSelector from './form-fields/FragranceSelector';
import DescriptionField from './form-fields/DescriptionField';
import CustomLabelCheckbox from './form-fields/CustomLabelCheckbox';
import LoginRequiredDialog from './LoginRequiredDialog';
import QuotePreviewDialog from './QuotePreviewDialog';
import PersonalInfoFields from './form-fields/PersonalInfoFields';

const TerceirizacaoVisualForm = () => {
  const { 
    form, 
    isSubmitting, 
    showLoginDialog, 
    setShowLoginDialog, 
    showPreviewDialog,
    setShowPreviewDialog,
    handleReviewQuote,
    handleSubmitQuote
  } = useQuoteForm();

  return (
    <>
      <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border border-gray-200 dark:border-gold-500/30 shadow-lg">
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleReviewQuote)} className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-caldeira-800 dark:text-white">Suas Informações</h3>
                <PersonalInfoFields form={form} />
                
                <div className="border-t border-gray-200 dark:border-gray-700 my-6"></div>
                
                <h3 className="text-lg font-medium text-caldeira-800 dark:text-white">Informações do Produto</h3>
                <ProductTypeSelector form={form} />
                <BottleTypeSelector form={form} />
                <BottleSizeSelector form={form} />
                <QuantitySelector form={form} />
                <FragranceSelector form={form} />
                <DescriptionField form={form} />
                <CustomLabelCheckbox form={form} />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gold-500 text-black hover:bg-gold-600 font-semibold text-lg py-6" 
                disabled={isSubmitting}
              >
                {isSubmitting ? "Enviando..." : "Ver Prévia e Solicitar Orçamento"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <LoginRequiredDialog 
        open={showLoginDialog} 
        onOpenChange={setShowLoginDialog} 
      />
      
      <QuotePreviewDialog
        open={showPreviewDialog}
        onOpenChange={setShowPreviewDialog}
        formData={form.getValues()}
        onSubmit={handleSubmitQuote}
        isSubmitting={isSubmitting}
      />
    </>
  );
};

export default TerceirizacaoVisualForm;
