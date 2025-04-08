
import { FormValues } from "../schema/formSchema";
import { calculateEstimatedPrice } from "../utils/priceCalculation";
import { DollarSign } from "lucide-react";

interface PriceEstimateSectionProps {
  formData: FormValues;
}

const PriceEstimateSection = ({ formData }: PriceEstimateSectionProps) => {
  const estimatedPrice = calculateEstimatedPrice(formData);
  
  return (
    <div className="bg-green-50 border border-green-200 rounded-md p-5 shadow-sm">
      <h4 className="font-medium text-lg mb-2 flex items-center gap-2 text-green-700">
        <DollarSign className="w-5 h-5" /> 
        Estimativa de Preço
      </h4>
      <p className="text-sm text-gray-600 mb-3">
        Este é um valor aproximado baseado nas suas seleções:
      </p>
      <div className="bg-white rounded-md p-3 border border-green-100">
        <p className="text-2xl font-bold text-green-700 flex items-center justify-center">
          R$ {estimatedPrice.minPrice} - R$ {estimatedPrice.maxPrice}
        </p>
        <p className="text-center text-sm text-gray-600">por unidade</p>
      </div>
      <p className="text-xs text-gray-500 mt-3 italic">
        *O valor final pode variar de acordo com detalhes específicos do projeto.
      </p>
    </div>
  );
};

export default PriceEstimateSection;
