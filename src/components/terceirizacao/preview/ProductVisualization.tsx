
import { Package } from "lucide-react";
import { FormValues } from "../schema/formSchema";

interface ProductVisualizationProps {
  formData: FormValues;
}

const ProductVisualization = ({ formData }: ProductVisualizationProps) => {
  return (
    <div className="bg-caldeira-50 border border-caldeira-200 rounded-md p-4">
      <h4 className="font-medium text-lg mb-2 flex items-center gap-2">
        <Package className="w-5 h-5 text-caldeira-600" /> 
        Prévia do Produto
      </h4>
      <div className="flex justify-center">
        <div className="bg-white rounded-lg shadow-md p-2 w-32 h-40 flex flex-col items-center justify-center border border-gray-200">
          <div className={`w-16 h-24 rounded-md ${formData.bottleType === 'vidro' ? 'bg-blue-100' : 'bg-amber-100'}`}></div>
          <div className="mt-2 w-14 h-3 bg-gray-300 rounded-sm"></div>
          <div className="mt-1 w-10 h-2 bg-gray-200 rounded-sm"></div>
        </div>
      </div>
    </div>
  );
};

export default ProductVisualization;
