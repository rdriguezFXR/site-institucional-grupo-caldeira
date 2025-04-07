import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import ProductImageSelector from './ProductImageSelector';
import BottleSizeComparison from './BottleSizeComparison';
import { productTypes, bottleTypes, bottleSizes, quantityRanges } from './ProductSelectionData';
import { CostEstimatePreview } from './CostEstimatePreview';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const formSchema = z.object({
  tipoProduto: z.string().min(1, {
    message: 'Selecione um tipo de produto'
  }),
  tipoFrasco: z.string().min(1, {
    message: 'Selecione um tipo de frasco'
  }),
  tamanhoFrasco: z.string().min(1, {
    message: 'Selecione um tamanho de frasco'
  }),
  quantidade: z.string().min(1, {
    message: 'Informe a quantidade desejada'
  }),
  descricao: z.string().min(10, {
    message: 'Descreva com mais detalhes o seu pedido'
  }),
  rotuloPersonalizado: z.boolean().default(false),
  fragrancia: z.string().optional(),
  aceiteTermos: z.boolean().refine(val => val === true, {
    message: 'Você precisa aceitar os termos para continuar'
  })
});

type FormData = z.infer<typeof formSchema>;

const TerceirizacaoForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCostPreview, setShowCostPreview] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [formData, setFormData] = useState<FormData | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      tipoProduto: '',
      tipoFrasco: '',
      tamanhoFrasco: '',
      quantidade: '',
      descricao: '',
      rotuloPersonalizado: false,
      fragrancia: '',
      aceiteTermos: false
    }
  });

  const onSubmit = async (data: FormData) => {
    // Check if user is logged in
    if (!user) {
      setFormData(data);
      setShowLoginPrompt(true);
      return;
    }
    
    setIsSubmitting(true);

    try {
      // Save quote to Supabase
      const { error } = await supabase
        .from('quotes')
        .insert([
          { 
            user_id: user.id,
            product_type: data.tipoProduto,
            bottle_type: data.tipoFrasco,
            bottle_size: data.tamanhoFrasco,
            quantity: data.quantidade,
            description: data.descricao,
            custom_label: data.rotuloPersonalizado,
            fragrance: data.fragrancia || null
          }
        ]);
      
      if (error) throw error;

      toast({
        title: "Solicitação enviada!",
        description: "Recebemos seu pedido e entraremos em contato em breve."
      });
      
      // Redirect to the user's dashboard
      navigate('/dashboard/orcamentos');
    } catch (error: any) {
      console.error('Error submitting quote:', error);
      toast({
        title: "Erro ao enviar solicitação",
        description: error.message || "Ocorreu um erro ao enviar sua solicitação.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCostPreview = () => {
    const currentData = form.getValues();
    
    form.trigger().then(isValid => {
      if (isValid) {
        // Check if user is logged in
        if (!user) {
          setFormData(currentData);
          setShowLoginPrompt(true);
          return;
        }
        
        setFormData(currentData);
        setShowCostPreview(true);
      } else {
        toast({
          title: "Formulário incompleto",
          description: "Por favor, preencha todos os campos obrigatórios para gerar um orçamento prévio.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <div className="p-6 rounded-lg border border-gold-500/20 bg-slate-50">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gold-500 border-b border-gold-500/20 pb-2">
              Detalhes do Produto
            </h3>
            
            <FormField control={form.control} name="tipoProduto" render={({
            field
          }) => <FormItem>
                  <FormControl>
                    <ProductImageSelector options={productTypes} value={field.value} onChange={field.onChange} label="Selecione o Tipo de Produto" />
                  </FormControl>
                  <FormMessage />
                </FormItem>} />
            
            <FormField control={form.control} name="tipoFrasco" render={({
            field
          }) => <FormItem>
                  <FormControl>
                    <ProductImageSelector options={bottleTypes} value={field.value} onChange={field.onChange} label="Selecione o Tipo de Frasco" />
                  </FormControl>
                  <FormMessage />
                </FormItem>} />
            
            <FormField control={form.control} name="tamanhoFrasco" render={({
            field
          }) => <FormItem>
                  <FormControl>
                    <ProductImageSelector options={bottleSizes} value={field.value} onChange={field.onChange} label="Selecione o Tamanho do Frasco" />
                  </FormControl>
                  <FormMessage />
                </FormItem>} />
            
            <BottleSizeComparison />
            
            <FormField control={form.control} name="quantidade" render={({
            field
          }) => <FormItem>
                  <FormControl>
                    <ProductImageSelector 
                      options={quantityRanges} 
                      value={field.value} 
                      onChange={field.onChange} 
                      label="Selecione a Quantidade"
                      isQuantitySelector={true}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>} />
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gold-500 border-b border-gold-500/20 pb-2">
              Detalhes Adicionais
            </h3>
            
            <FormField control={form.control} name="fragrancia" render={({
            field
          }) => <FormItem>
                  <FormLabel>Fragrância (opcional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Descreva a fragrância desejada" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>} />
            
            <FormField control={form.control} name="rotuloPersonalizado" render={({
            field
          }) => <FormItem className="flex flex-row items-start space-x-3 space-y-0 py-2">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Preciso de rótulo personalizado</FormLabel>
                  </div>
                </FormItem>} />
            
            <FormField control={form.control} name="descricao" render={({
            field
          }) => <FormItem>
                  <FormLabel>Descrição do Pedido</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Descreva detalhes adicionais sobre o produto desejado, incluindo necessidades específicas, finalidade do produto, etc." className="h-32" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>} />
            
            <FormField control={form.control} name="aceiteTermos" render={({
            field
          }) => <FormItem className="flex flex-row items-start space-x-3 space-y-0 py-2">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>
                      Concordo com os termos de serviço e política de privacidade
                    </FormLabel>
                  </div>
                </FormItem>} />
          </div>
          
          <div className="flex flex-col md:flex-row gap-4">
            <Button 
              type="submit" 
              className="flex-1 bg-gold-500 text-black hover:bg-gold-600" 
              disabled={isSubmitting}
            >
              {isSubmitting ? "Enviando..." : "Solicitar orçamento"}
            </Button>
            
            <Button 
              type="button" 
              variant="outline" 
              className="flex-1 border-gold-500 text-gold-500 hover:bg-gold-500/10"
              onClick={handleCostPreview}
            >
              Ver prévia do orçamento
            </Button>
          </div>
        </form>
      </Form>

      {/* Cost Preview Dialog */}
      <Dialog open={showCostPreview} onOpenChange={setShowCostPreview}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Prévia do Orçamento</DialogTitle>
            <DialogDescription>
              Com base nas informações fornecidas, geramos uma prévia do seu orçamento.
            </DialogDescription>
          </DialogHeader>
          
          {formData && <CostEstimatePreview formData={formData} />}
          
          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowCostPreview(false)}
              className="sm:flex-1"
            >
              Voltar e editar
            </Button>
            <Button 
              className="bg-gold-500 text-black hover:bg-gold-600 sm:flex-1"
              onClick={async () => {
                if (!user) {
                  setShowCostPreview(false);
                  setShowLoginPrompt(true);
                  return;
                }

                setShowCostPreview(false);
                if (formData) {
                  await onSubmit(formData);
                }
              }}
            >
              Solicitar orçamento final
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Login Prompt Dialog */}
      <Dialog open={showLoginPrompt} onOpenChange={setShowLoginPrompt}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Login Necessário</DialogTitle>
            <DialogDescription>
              Para continuar com sua solicitação de orçamento, é necessário fazer login ou criar uma conta.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            <p className="mb-4">Ao criar uma conta você poderá:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Acompanhar o status do seu orçamento</li>
              <li>Ver histórico de pedidos</li>
              <li>Solicitar novos orçamentos facilmente</li>
              <li>Receber notificações sobre o andamento</li>
            </ul>
          </div>
          
          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setShowLoginPrompt(false)} className="sm:flex-1">
              Cancelar
            </Button>
            <Button onClick={() => navigate('/login')} className="sm:flex-1">
              Fazer Login
            </Button>
            <Button 
              className="bg-gold-500 text-black hover:bg-gold-600 sm:flex-1"
              onClick={() => navigate('/register')}
            >
              Criar Conta
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TerceirizacaoForm;
