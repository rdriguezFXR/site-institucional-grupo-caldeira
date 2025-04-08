
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { UseFormReturn } from 'react-hook-form';
import { FormValues } from '../schema/formSchema';
import ProductImageSelector from '../ProductImageSelector';
import { quantityRanges } from '../ProductSelectionData';

type QuantitySelectorProps = {
  form: UseFormReturn<FormValues>;
};

const QuantitySelector = ({ form }: QuantitySelectorProps) => {
  return (
    <FormField
      control={form.control}
      name="quantity"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-xl font-semibold mb-2">Quantidade</FormLabel>
          <FormControl>
            <ProductImageSelector 
              options={quantityRanges}
              value={field.value}
              onChange={field.onChange}
              label="Selecione a quantidade desejada"
              isQuantitySelector={true}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default QuantitySelector;
