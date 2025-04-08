
import * as z from 'zod';

export const formSchema = z.object({
  // Campos pessoais (novos)
  name: z.string().min(1, { message: 'Informe seu nome completo' }),
  phone: z.string().min(10, { message: 'Informe um telefone válido' }),
  email: z.string().email({ message: 'Informe um email válido' }).optional().or(z.literal('')),
  company: z.string().optional(),
  
  // Campos do produto (existentes)
  productType: z.string().min(1, { message: 'Selecione o tipo de produto' }),
  bottleType: z.string().min(1, { message: 'Selecione o tipo de embalagem' }),
  bottleSize: z.string().min(1, { message: 'Selecione o tamanho da embalagem' }),
  quantity: z.string().min(1, { message: 'Informe a quantidade desejada' }),
  description: z.string().optional(),
  customLabel: z.boolean().default(false),
  fragrance: z.string().optional(),
});

export type FormValues = z.infer<typeof formSchema>;
