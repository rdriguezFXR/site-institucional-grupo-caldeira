
import { FormValues } from "../schema/formSchema";
import { calculateEstimatedPrice } from "../utils/priceCalculation";

interface PriceEstimateSectionProps {
  formData: FormValues;
}

const PriceEstimateSection = ({ formData }: PriceEstimateSectionProps) => {
  const estimatedPrice = calculateEstimatedPrice(formData);
  
  return (
    <div className="bg-green-50 border border-green-200 rounded-md p-4">
      <h4 className="font-medium text-lg mb-2">Estimativa de Preço</h4>
      <p className="text-sm text-gray-600 mb-2">
        Este é um valor aproximado baseado nas suas seleções:
      </p>
      <p className="text-xl font-bold text-green-700">
        R$ {estimatedPrice.minPrice} - R$ {estimatedPrice.maxPrice} <span className="text-sm font-normal">por unidade</span>
      </p>
      <p className="text-xs text-gray-500 mt-1">
        *O valor final pode variar de acordo com detalhes específicos do projeto.
      </p>
    </div>
  );
};

export default PriceEstimateSection;
