
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { formSchema, FormValues } from '../schema/formSchema';

export const useQuoteForm = () => {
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

  return {
    form,
    isSubmitting,
    showLoginDialog,
    setShowLoginDialog,
    handleSubmitQuote
  };
};
