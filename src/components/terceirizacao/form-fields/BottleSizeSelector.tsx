
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { UseFormReturn } from 'react-hook-form';
import { FormValues } from '../schema/formSchema';
import ProductImageSelector from '../ProductImageSelector';
import { bottleSizes } from '../ProductSelectionData';

type BottleSizeSelectorProps = {
  form: UseFormReturn<FormValues>;
};

const BottleSizeSelector = ({ form }: BottleSizeSelectorProps) => {
  return (
    <FormField
      control={form.control}
      name="bottleSize"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-xl font-semibold mb-2">Tamanho da Embalagem</FormLabel>
          <FormControl>
            <ProductImageSelector 
              options={bottleSizes}
              value={field.value}
              onChange={field.onChange}
              label="Selecione o tamanho da embalagem"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default BottleSizeSelector;
