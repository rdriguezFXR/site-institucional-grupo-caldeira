
import { FormValues } from "../schema/formSchema";
import { ShoppingBag } from "lucide-react";

interface ProductDetailsSectionProps {
  formData: FormValues;
}

const ProductDetailsSection = ({ formData }: ProductDetailsSectionProps) => {
  return (
    <div className="bg-gold-50 border border-gold-200 rounded-md p-4">
      <h4 className="font-medium text-lg mb-2 flex items-center gap-2">
        <ShoppingBag className="w-5 h-5 text-gold-600" /> 
        Detalhes do Produto
      </h4>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <p className="text-gray-500">Tipo de Produto:</p>
          <p className="font-medium">{formData.productType}</p>
        </div>
        <div>
          <p className="text-gray-500">Embalagem:</p>
          <p className="font-medium">{formData.bottleType}</p>
        </div>
        <div>
          <p className="text-gray-500">Tamanho:</p>
          <p className="font-medium">{formData.bottleSize}</p>
        </div>
        <div>
          <p className="text-gray-500">Quantidade:</p>
          <p className="font-medium">{formData.quantity}</p>
        </div>
        {formData.fragrance && (
          <div className="col-span-2">
            <p className="text-gray-500">Fragrância:</p>
            <p className="font-medium">{formData.fragrance}</p>
          </div>
        )}
        <div className="col-span-2">
          <p className="text-gray-500">Rótulo Personalizado:</p>
          <p className="font-medium">{formData.customLabel ? "Sim" : "Não"}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsSection;
