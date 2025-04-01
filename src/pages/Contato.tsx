
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Chatbot from '../components/chatbot/Chatbot';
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
import { useToast } from '@/hooks/use-toast';
import { Mail, Phone, MapPin } from 'lucide-react';

const formSchema = z.object({
  nome: z.string().min(2, { message: 'O nome precisa ter pelo menos 2 caracteres' }),
  email: z.string().email({ message: 'Email inválido' }),
  telefone: z.string().min(10, { message: 'Telefone inválido' }),
  assunto: z.string().min(1, { message: 'Selecione um assunto' }),
  mensagem: z.string().min(10, { message: 'A mensagem precisa ter pelo menos 10 caracteres' }),
});

type FormData = z.infer<typeof formSchema>;

const Contato = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nome: '',
      email: '',
      telefone: '',
      assunto: '',
      mensagem: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    // Simulating API call with timeout
    setTimeout(() => {
      console.log('Form data submitted:', data);
      
      toast({
        title: "Mensagem enviada!",
        description: "Agradecemos seu contato. Retornaremos em breve.",
      });
      
      form.reset();
      setIsSubmitting(false);
    }, 1500);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Contato - Grupo Caldeira';
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 bg-caldeira-950">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-80"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold text-white mb-4">
                <span className="text-gold-500">Contato</span>
              </h1>
              <p className="text-xl text-gray-300">
                Estamos à disposição para atender suas necessidades e responder suas dúvidas.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info and Form Section */}
        <section className="py-16 bg-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">
                  Informações de <span className="text-gold-500">Contato</span>
                </h2>
                
                <div className="space-y-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-gold-500" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Endereço</h3>
                      <p className="text-gray-400">
                        Rua Industrial, 1000<br />
                        Bairro Industrial<br />
                        São Paulo - SP, 00000-000<br />
                        Brasil
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-gold-500" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Telefone</h3>
                      <p className="text-gray-400">
                        +55 (11) 9999-9999<br />
                        Segunda a Sexta: 8h às 18h
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-gold-500" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
                      <p className="text-gray-400">
                        contato@grupocaldeira.com.br<br />
                        atendimento@grupocaldeira.com.br
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-10">
                  <h3 className="text-lg font-semibold text-white mb-4">Horário de Atendimento</h3>
                  <div className="bg-caldeira-900 rounded-lg p-6 border border-gold-500/10">
                    <ul className="space-y-2">
                      <li className="flex justify-between">
                        <span className="text-gray-400">Segunda a Sexta:</span>
                        <span className="text-white">8h às 18h</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-400">Sábado:</span>
                        <span className="text-white">9h às 13h</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-400">Domingo e Feriados:</span>
                        <span className="text-white">Fechado</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* Contact Form */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">
                  Envie uma <span className="text-gold-500">Mensagem</span>
                </h2>
                
                <div className="bg-caldeira-900 p-6 rounded-lg border border-gold-500/20">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="assunto"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Assunto</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Selecione o assunto" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="terceirizacao">Terceirização</SelectItem>
                                <SelectItem value="revendedor">Programa de Revendedor</SelectItem>
                                <SelectItem value="suporte">Suporte ao Cliente</SelectItem>
                                <SelectItem value="comercial">Departamento Comercial</SelectItem>
                                <SelectItem value="outro">Outro</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="mensagem"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Mensagem</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Digite sua mensagem aqui..."
                                className="h-32"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <Button 
                        type="submit" 
                        className="w-full bg-gold-500 text-black hover:bg-gold-600" 
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                      </Button>
                    </form>
                  </Form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Contato;
