
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { UseFormReturn } from 'react-hook-form';
import { FormValues } from '../schema/formSchema';
import ProductImageSelector from '../ProductImageSelector';
import { productTypes } from '../ProductSelectionData';

type ProductTypeSelectorProps = {
  form: UseFormReturn<FormValues>;
};

const ProductTypeSelector = ({ form }: ProductTypeSelectorProps) => {
  return (
    <FormField
      control={form.control}
      name="productType"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-xl font-semibold mb-2">Tipo de Produto</FormLabel>
          <FormControl>
            <ProductImageSelector 
              options={productTypes}
              value={field.value}
              onChange={field.onChange}
              label="Selecione o tipo de produto"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default ProductTypeSelector;
