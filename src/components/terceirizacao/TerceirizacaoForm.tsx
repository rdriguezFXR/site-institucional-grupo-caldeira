
import { useState } from 'react';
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
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  nome: z.string().min(2, { message: 'O nome precisa ter pelo menos 2 caracteres' }),
  email: z.string().email({ message: 'Email inválido' }),
  telefone: z.string().min(10, { message: 'Telefone inválido' }),
  empresa: z.string().optional(),
  tipoProduto: z.string().min(1, { message: 'Selecione um tipo de produto' }),
  tipoFrasco: z.string().min(1, { message: 'Selecione um tipo de frasco' }),
  tamanhoFrasco: z.string().min(1, { message: 'Selecione um tamanho de frasco' }),
  quantidade: z.string().min(1, { message: 'Informe a quantidade desejada' }),
  descricao: z.string().min(10, { message: 'Descreva com mais detalhes o seu pedido' }),
  rotuloPersonalizado: z.boolean().default(false),
  fragrancia: z.string().optional(),
  aceiteTermos: z.boolean().refine(val => val === true, {
    message: 'Você precisa aceitar os termos para continuar',
  }),
});

type FormData = z.infer<typeof formSchema>;

const TerceirizacaoForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nome: '',
      email: '',
      telefone: '',
      empresa: '',
      tipoProduto: '',
      tipoFrasco: '',
      tamanhoFrasco: '',
      quantidade: '',
      descricao: '',
      rotuloPersonalizado: false,
      fragrancia: '',
      aceiteTermos: false,
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    // Simulating API call with timeout
    setTimeout(() => {
      console.log('Form data submitted:', data);
      
      toast({
        title: "Solicitação enviada!",
        description: "Recebemos seu pedido e entraremos em contato em breve.",
      });
      
      form.reset();
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="bg-caldeira-900 p-6 rounded-lg border border-gold-500/20">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Informações de Contato */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gold-500 border-b border-gold-500/20 pb-2">
                Informações de Contato
              </h3>
              
              <FormField
                control={form.control}
                name="nome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome Completo</FormLabel>
                    <FormControl>
                      <Input placeholder="Seu nome" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="seu-email@exemplo.com" type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="telefone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telefone</FormLabel>
                    <FormControl>
                      <Input placeholder="(00) 00000-0000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="empresa"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Empresa (opcional)</FormLabel>
                    <FormControl>
                      <Input placeholder="Nome da sua empresa" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            {/* Detalhes do Produto */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gold-500 border-b border-gold-500/20 pb-2">
                Detalhes do Produto
              </h3>
              
              <FormField
                control={form.control}
                name="tipoProduto"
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
                        <SelectItem value="mascara">Máscara</SelectItem>
                        <SelectItem value="leave-in">Leave-in</SelectItem>
                        <SelectItem value="oleo">Óleo Capilar</SelectItem>
                        <SelectItem value="perfume">Perfume</SelectItem>
                        <SelectItem value="hidratante">Hidratante Corporal</SelectItem>
                        <SelectItem value="outro">Outro (especificar na descrição)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="tipoFrasco"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de Frasco</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o tipo de frasco" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="pet">PET</SelectItem>
                        <SelectItem value="vidro">Vidro</SelectItem>
                        <SelectItem value="plastico">Plástico</SelectItem>
                        <SelectItem value="aluminio">Alumínio</SelectItem>
                        <SelectItem value="outro">Outro (especificar na descrição)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="tamanhoFrasco"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tamanho do Frasco</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o tamanho" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="30ml">30ml</SelectItem>
                        <SelectItem value="50ml">50ml</SelectItem>
                        <SelectItem value="100ml">100ml</SelectItem>
                        <SelectItem value="250ml">250ml</SelectItem>
                        <SelectItem value="300ml">300ml</SelectItem>
                        <SelectItem value="500ml">500ml</SelectItem>
                        <SelectItem value="1000ml">1000ml</SelectItem>
                        <SelectItem value="outro">Outro (especificar na descrição)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="quantidade"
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
                        <SelectItem value="1-100">1-100 unidades</SelectItem>
                        <SelectItem value="101-500">101-500 unidades</SelectItem>
                        <SelectItem value="501-1000">501-1000 unidades</SelectItem>
                        <SelectItem value="1001-5000">1001-5000 unidades</SelectItem>
                        <SelectItem value="5001+">Mais de 5000 unidades</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
          
          {/* Detalhes adicionais */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gold-500 border-b border-gold-500/20 pb-2">
              Detalhes Adicionais
            </h3>
            
            <FormField
              control={form.control}
              name="fragrancia"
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
              name="rotuloPersonalizado"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 py-2">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Preciso de rótulo personalizado</FormLabel>
                  </div>
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="descricao"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descrição do Pedido</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Descreva detalhes adicionais sobre o produto desejado, incluindo necessidades específicas, finalidade do produto, etc."
                      className="h-32"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="aceiteTermos"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 py-2">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>
                      Concordo com os termos de serviço e política de privacidade
                    </FormLabel>
                  </div>
                </FormItem>
              )}
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-gold-500 text-black hover:bg-gold-600" 
            disabled={isSubmitting}
          >
            {isSubmitting ? "Enviando..." : "Enviar Solicitação"}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default TerceirizacaoForm;
