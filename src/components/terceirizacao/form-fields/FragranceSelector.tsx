
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UseFormReturn } from 'react-hook-form';
import { FormValues } from '../schema/formSchema';

type FragranceSelectorProps = {
  form: UseFormReturn<FormValues>;
};

const FragranceSelector = ({ form }: FragranceSelectorProps) => {
  return (
    <FormField
      control={form.control}
      name="fragrance"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-xl font-semibold">Fragrância (opcional)</FormLabel>
          <FormControl>
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger className="bg-white dark:bg-white/10">
                <SelectValue placeholder="Selecione a fragrância" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="floral">Floral</SelectItem>
                <SelectItem value="frutal">Frutal</SelectItem>
                <SelectItem value="amadeirado">Amadeirado</SelectItem>
                <SelectItem value="citrico">Cítrico</SelectItem>
                <SelectItem value="oriental">Oriental</SelectItem>
                <SelectItem value="aromatico">Aromático</SelectItem>
                <SelectItem value="outro">Outro (especificar na descrição)</SelectItem>
              </SelectContent>
            </Select>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FragranceSelector;
