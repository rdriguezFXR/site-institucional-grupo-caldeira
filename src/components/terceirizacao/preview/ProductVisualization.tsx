
import { Package } from "lucide-react";
import { FormValues } from "../schema/formSchema";

interface ProductVisualizationProps {
  formData: FormValues;
}

const ProductVisualization = ({ formData }: ProductVisualizationProps) => {
  const getBottleColor = () => {
    if (formData.bottleType === 'vidro') {
      return 'bg-blue-100';
    } else if (formData.bottleType === 'plastico') {
      return 'bg-amber-100';
    } else {
      return 'bg-gray-100';
    }
  };

  const getBottleSize = () => {
    switch (formData.bottleSize) {
      case '50ml': return 'h-16';
      case '100ml': return 'h-20';
      case '250ml': return 'h-24';
      case '500ml': return 'h-28';
      case '1000ml': return 'h-32';
      default: return 'h-24';
    }
  };
  
  return (
    <div className="bg-caldeira-50 border border-caldeira-200 rounded-md p-5 shadow-sm">
      <h4 className="font-medium text-lg mb-3 flex items-center gap-2 text-caldeira-700">
        <Package className="w-5 h-5" /> 
        Prévia do Produto
      </h4>
      <div className="flex justify-center">
        <div className="bg-white rounded-lg shadow-md p-4 w-40 h-48 flex flex-col items-center justify-center border border-gray-200 relative">
          <div className={`w-20 ${getBottleSize()} rounded-md ${getBottleColor()} flex items-end justify-center transition-all`}>
            {formData.customLabel && (
              <div className="absolute w-16 h-10 bg-gold-100 border border-gold-200 rounded-sm flex items-center justify-center -rotate-6">
                <div className="w-12 h-2 bg-gray-400 rounded-sm mb-1"></div>
                <div className="w-10 h-1 bg-gray-300 rounded-sm"></div>
              </div>
            )}
          </div>
          <div className="mt-3 text-xs text-caldeira-600 font-medium text-center">
            {formData.productType.charAt(0).toUpperCase() + formData.productType.slice(1)} - {formData.bottleSize}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductVisualization;
