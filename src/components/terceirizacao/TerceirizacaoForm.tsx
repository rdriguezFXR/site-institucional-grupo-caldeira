import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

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

const TerceirizacaoForm = () => {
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
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmitQuote)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="productType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de Produto</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo de produto" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="shampoo">Shampoo</SelectItem>
                      <SelectItem value="condicionador">Condicionador</SelectItem>
                      <SelectItem value="hidratante">Creme Hidratante</SelectItem>
                      <SelectItem value="perfume">Perfume</SelectItem>
                      <SelectItem value="sabonete">Sabonete Líquido</SelectItem>
                      <SelectItem value="outro">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="bottleType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de Embalagem</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo de embalagem" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="plastico">Plástico</SelectItem>
                      <SelectItem value="vidro">Vidro</SelectItem>
                      <SelectItem value="aluminio">Alumínio</SelectItem>
                      <SelectItem value="outro">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="bottleSize"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tamanho da Embalagem</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tamanho" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="50ml">50ml</SelectItem>
                      <SelectItem value="100ml">100ml</SelectItem>
                      <SelectItem value="250ml">250ml</SelectItem>
                      <SelectItem value="500ml">500ml</SelectItem>
                      <SelectItem value="1000ml">1000ml</SelectItem>
                      <SelectItem value="outro">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="quantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Quantidade</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a quantidade" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="100-500">100-500 unidades</SelectItem>
                      <SelectItem value="500-1000">500-1000 unidades</SelectItem>
                      <SelectItem value="1000-5000">1000-5000 unidades</SelectItem>
                      <SelectItem value="5000+">Mais de 5000 unidades</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="fragrance"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fragrância (opcional)</FormLabel>
                <FormControl>
                  <Input placeholder="Descreva a fragrância desejada" {...field} />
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
                <FormLabel>Descrição Adicional (opcional)</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Forneça detalhes adicionais sobre o produto que você deseja terceirizar" 
                    className="min-h-[120px]" 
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
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel>Rótulo Personalizado</FormLabel>
                  <p className="text-sm text-muted-foreground">
                    Desejo incluir um rótulo personalizado para o produto
                  </p>
                </div>
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full bg-gold-500 text-black hover:bg-gold-600" 
            disabled={isSubmitting}
          >
            {isSubmitting ? "Enviando..." : "Solicitar Orçamento"}
          </Button>
        </form>
      </Form>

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

export default TerceirizacaoForm;

export const handleSubmitQuote = async (data: any, userId: string) => {
  try {
    const { error } = await supabase
      .from('quotes')
      .insert([{
        user_id: userId,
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
    
    return { success: true };
  } catch (error) {
    console.error('Error submitting quote:', error);
    return { success: false, error };
  }
};
