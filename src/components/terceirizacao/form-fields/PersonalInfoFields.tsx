
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "../schema/formSchema";

interface PersonalInfoFieldsProps {
  form: UseFormReturn<FormValues>;
}

const PersonalInfoFields = ({ form }: PersonalInfoFieldsProps) => {
  return (
    <div className="space-y-4">
      <FormField
        control={form.control}
        name="name"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-caldeira-700 dark:text-gray-200">Nome Completo *</FormLabel>
            <FormControl>
              <Input placeholder="Seu nome completo" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="phone"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-caldeira-700 dark:text-gray-200">Telefone *</FormLabel>
            <FormControl>
              <Input 
                placeholder="(00) 00000-0000" 
                {...field}
                onChange={(e) => {
                  // Máscara básica para telefone
                  let value = e.target.value.replace(/\D/g, '');
                  if (value.length > 11) value = value.slice(0, 11);
                  
                  if (value.length > 2) {
                    value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
                  }
                  if (value.length > 10) {
                    value = `${value.slice(0, 10)}-${value.slice(10)}`;
                  }
                  
                  field.onChange(value);
                }}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-caldeira-700 dark:text-gray-200">Email (opcional)</FormLabel>
            <FormControl>
              <Input placeholder="seu-email@exemplo.com" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="company"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-caldeira-700 dark:text-gray-200">Empresa (opcional)</FormLabel>
            <FormControl>
              <Input placeholder="Nome da sua empresa" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};

export default PersonalInfoFields;
