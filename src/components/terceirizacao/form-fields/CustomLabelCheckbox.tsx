
import { Checkbox } from '@/components/ui/checkbox';
import { FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { UseFormReturn } from 'react-hook-form';
import { FormValues } from '../schema/formSchema';

type CustomLabelCheckboxProps = {
  form: UseFormReturn<FormValues>;
};

const CustomLabelCheckbox = ({ form }: CustomLabelCheckboxProps) => {
  return (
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
  );
};

export default CustomLabelCheckbox;
