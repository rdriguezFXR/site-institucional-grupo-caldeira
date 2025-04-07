
/**
 * Formats a number as currency in Brazilian Real (BRL) format
 * @param value - The value to format
 * @returns Formatted currency string
 */
export const formatCurrency = (value: number) => {
  return `R$ ${value.toLocaleString('pt-BR', { 
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2 
  })}`;
};
