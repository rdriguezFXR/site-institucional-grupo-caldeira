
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
  const [showPreviewDialog, setShowPreviewDialog] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      company: '',
      productType: '',
      bottleType: '',
      bottleSize: '',
      quantity: '',
      description: '',
      customLabel: false,
      fragrance: '',
    },
  });

  const handleReviewQuote = (data: FormValues) => {
    // Abrir o modal de pré-visualização
    setShowPreviewDialog(true);
  };

  const handleSubmitQuote = async () => {
    try {
      if (!user) {
        setShowLoginDialog(true);
        return;
      }

      const data = form.getValues();
      setIsSubmitting(true);

      const { error } = await supabase
        .from('quotes')
        .insert([{
          user_id: user.id,
          name: data.name,
          phone: data.phone,
          email: data.email || null,
          company: data.company || null,
          product_type: data.productType,
          bottle_type: data.bottleType,
          bottle_size: data.bottleSize,
          quantity: data.quantity,
          description: data.description || null,
          custom_label: data.customLabel,
          fragrance: data.fragrance || null,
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
    showPreviewDialog,
    setShowPreviewDialog,
    handleReviewQuote,
    handleSubmitQuote
  };
};
