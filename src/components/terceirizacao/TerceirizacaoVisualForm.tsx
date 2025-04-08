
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

const TerceirizacaoVisualForm = () => {
  const { form, isSubmitting, showLoginDialog, setShowLoginDialog, handleSubmitQuote } = useQuoteForm();

  return (
    <>
      <Card className="bg-white/90 dark:bg-white/10 backdrop-blur-sm border border-gold-200 dark:border-gold-500/30 shadow-lg">
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmitQuote)} className="space-y-8">
              <div className="space-y-6">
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
                {isSubmitting ? "Enviando..." : "Solicitar Orçamento"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <LoginRequiredDialog 
        open={showLoginDialog} 
        onOpenChange={setShowLoginDialog} 
      />
    </>
  );
};

export default TerceirizacaoVisualForm;
