
import { useState } from 'react';
import { cn } from '@/lib/utils';

type ImageOption = {
  id: string;
  name: string;
  image: string;
  alt: string;
};

interface ProductImageSelectorProps {
  options: ImageOption[];
  value: string;
  onChange: (value: string) => void;
  label: string;
}

const ProductImageSelector = ({
  options,
  value,
  onChange,
  label,
}: ProductImageSelectorProps) => {
  return (
    <div className="space-y-3">
      <h3 className="font-medium text-white">{label}</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {options.map((option) => (
          <div
            key={option.id}
            className={cn(
              "cursor-pointer rounded-lg border-2 p-2 transition-all",
              value === option.id
                ? "border-gold-500 bg-gold-500/10"
                : "border-gray-700 hover:border-gray-500"
            )}
            onClick={() => onChange(option.id)}
          >
            <div className="aspect-square relative overflow-hidden rounded-md mb-2">
              <img
                src={option.image}
                alt={option.alt}
                className="object-cover w-full h-full"
              />
            </div>
            <p className="text-sm text-center font-medium text-white">
              {option.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductImageSelector;
