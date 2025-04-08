
import { FormValues } from "../schema/formSchema";

/**
 * Calculates an estimated price range based on form data
 * @param formData - The form data containing product selections
 * @returns Object with minimum and maximum price estimates
 */
export const calculateEstimatedPrice = (formData: FormValues) => {
  // Base prices by product type
  const basePrice: Record<string, number> = {
    shampoo: 15,
    condicionador: 18,
    hidratante: 20,
    perfume: 35,
    sabonete: 12,
  };
  
  // Multipliers by bottle size
  const sizeMultiplier: Record<string, number> = {
    "50ml": 0.5,
    "100ml": 0.8,
    "250ml": 1,
    "500ml": 1.8,
    "1000ml": 3,
  };
  
  // Multipliers by quantity
  const quantityMultiplier: Record<string, number> = {
    "100-500": 1,
    "500-1000": 0.9,
    "1000-5000": 0.8,
    "5000+": 0.7,
  };
  
  const baseValue = basePrice[formData.productType] || 20;
  const sizeValue = sizeMultiplier[formData.bottleSize] || 1;
  const quantityValue = quantityMultiplier[formData.quantity] || 1;
  const customLabelValue = formData.customLabel ? 1.2 : 1;
  
  const estimatedCost = baseValue * sizeValue * quantityValue * customLabelValue;
  
  // Calculate price range (variation of 20%)
  const minPrice = (estimatedCost * 0.9).toFixed(2);
  const maxPrice = (estimatedCost * 1.1).toFixed(2);
  
  return { minPrice, maxPrice };
};
