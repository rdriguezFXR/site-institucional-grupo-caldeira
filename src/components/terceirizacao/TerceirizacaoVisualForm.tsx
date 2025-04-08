
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import ProductImageSelector from './ProductImageSelector';
import { productTypes, bottleTypes, bottleSizes, quantityRanges } from './ProductSelectionData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';

const formSchema = z.object({
  productType: z.string().min(1, { message: 'Selecione o tipo de produto' }),
  bottleType: z.string().min(1, { message: 'Selecione o tipo de embalagem' }),
  bottleSize: z.string().min(1, { message: 'Selecione o tamanho da embalagem' }),
  quantity: z.string().min(1, { message: 'Informe a quantidade desejada' }),
  description: z.string().optional(),
  customLabel: z.boolean().default(false),
  fragrance: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const TerceirizacaoVisualForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productType: '',
      bottleType: '',
      bottleSize: '',
      quantity: '',
      description: '',
      customLabel: false,
      fragrance: '',
    },
  });

  const handleSubmitQuote = async (data: FormValues) => {
    try {
      if (!user) {
        setShowLoginDialog(true);
        return;
      }

      setIsSubmitting(true);

      const { error } = await supabase
        .from('quotes')
        .insert([{
          user_id: user.id,
          product_type: data.productType,
          bottle_type: data.bottleType,
          bottle_size: data.bottleSize,
          quantity: data.quantity,
          description: data.description,
          custom_label: data.customLabel,
          fragrance: data.fragrance,
          status: 'pending'
        }]);
      
      if (error) throw error;
      
      toast({
        title: "Orçamento enviado com sucesso!",
        description: "Entraremos em contato em breve.",
      });
      
      form.reset();
    } catch (error: any) {
      console.error('Error submitting quote:', error);
      toast({
        title: "Erro ao enviar orçamento",
        description: error.message || "Ocorreu um erro ao enviar seu orçamento. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Card className="bg-white/90 dark:bg-white/10 backdrop-blur-sm border border-gold-200 dark:border-gold-500/30 shadow-lg">
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmitQuote)} className="space-y-8">
              <div className="space-y-6">
                <FormField
                  control={form.control}
                  name="productType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xl font-semibold mb-2">Tipo de Produto</FormLabel>
                      <FormControl>
                        <ProductImageSelector 
                          options={productTypes}
                          value={field.value}
                          onChange={field.onChange}
                          label="Selecione o tipo de produto"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="bottleType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xl font-semibold mb-2">Tipo de Embalagem</FormLabel>
                      <FormControl>
                        <ProductImageSelector 
                          options={bottleTypes}
                          value={field.value}
                          onChange={field.onChange}
                          label="Selecione o tipo de embalagem"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="bottleSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xl font-semibold mb-2">Tamanho da Embalagem</FormLabel>
                      <FormControl>
                        <ProductImageSelector 
                          options={bottleSizes}
                          value={field.value}
                          onChange={field.onChange}
                          label="Selecione o tamanho da embalagem"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xl font-semibold mb-2">Quantidade</FormLabel>
                      <FormControl>
                        <ProductImageSelector 
                          options={quantityRanges}
                          value={field.value}
                          onChange={field.onChange}
                          label="Selecione a quantidade desejada"
                          isQuantitySelector={true}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="fragrance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xl font-semibold">Fragrância (opcional)</FormLabel>
                      <FormControl>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <SelectTrigger className="bg-white dark:bg-white/10">
                            <SelectValue placeholder="Selecione a fragrância" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="floral">Floral</SelectItem>
                            <SelectItem value="frutal">Frutal</SelectItem>
                            <SelectItem value="amadeirado">Amadeirado</SelectItem>
                            <SelectItem value="citrico">Cítrico</SelectItem>
                            <SelectItem value="oriental">Oriental</SelectItem>
                            <SelectItem value="aromatico">Aromático</SelectItem>
                            <SelectItem value="outro">Outro (especificar na descrição)</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xl font-semibold">Descrição Adicional (opcional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Forneça detalhes adicionais sobre o produto que você deseja terceirizar" 
                          className="min-h-[120px] bg-white dark:bg-white/10 resize-none" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="customLabel"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border border-gold-300 dark:border-gold-500/30 p-4 bg-gold-50/50 dark:bg-gold-900/10">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="data-[state=checked]:bg-gold-500"
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Rótulo Personalizado</FormLabel>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Desejo incluir um rótulo personalizado para o produto
                        </p>
                      </div>
                    </FormItem>
                  )}
                />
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

      <Dialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Login Necessário</DialogTitle>
            <DialogDescription>
              Para solicitar um orçamento, você precisa estar logado no sistema.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLoginDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={() => window.location.href = '/login'}>
              Ir para Login
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default TerceirizacaoVisualForm;
