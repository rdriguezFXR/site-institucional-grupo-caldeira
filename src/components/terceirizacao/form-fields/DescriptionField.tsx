
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { UseFormReturn } from 'react-hook-form';
import { FormValues } from '../schema/formSchema';

type DescriptionFieldProps = {
  form: UseFormReturn<FormValues>;
};

const DescriptionField = ({ form }: DescriptionFieldProps) => {
  return (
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
  );
};

export default DescriptionField;
