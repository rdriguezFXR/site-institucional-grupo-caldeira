
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { UseFormReturn } from 'react-hook-form';
import { FormValues } from '../schema/formSchema';
import ProductImageSelector from '../ProductImageSelector';
import { bottleTypes } from '../ProductSelectionData';

type BottleTypeSelectorProps = {
  form: UseFormReturn<FormValues>;
};

const BottleTypeSelector = ({ form }: BottleTypeSelectorProps) => {
  return (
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
  );
};

export default BottleTypeSelector;
