
import { cn } from '@/lib/utils';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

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
  isQuantitySelector?: boolean;
}

const ProductImageSelector = ({
  options,
  value,
  onChange,
  label,
  isQuantitySelector = false
}: ProductImageSelectorProps) => {
  return (
    <div className="space-y-3">
      <h3 className="font-medium">{label}</h3>
      <Carousel className="w-full">
        <CarouselContent>
          {options.map(option => (
            <CarouselItem key={option.id} className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4 pl-4">
              <div 
                className={cn(
                  "cursor-pointer rounded-lg border-2 p-2 transition-all h-full hover:shadow-md", 
                  value === option.id 
                    ? "border-gold-500 bg-gold-50 dark:bg-gold-500/10" 
                    : "border-gray-200 dark:border-gray-700 hover:border-gold-300 dark:hover:border-gold-700"
                )} 
                onClick={() => onChange(option.id)}
              >
                {isQuantitySelector ? (
                  <div className="flex items-center justify-center h-full p-3 bg-white dark:bg-white/5 rounded-md">
                    <p className="font-medium text-gray-800 dark:text-gray-200 text-base text-center">
                      {option.name}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="aspect-square relative overflow-hidden rounded-md mb-2">
                      <img src={option.image} alt={option.alt} className="object-cover w-full h-full" />
                    </div>
                    <p className="text-sm text-center font-medium">
                      {option.name}
                    </p>
                  </>
                )}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="bg-gold-500 text-black hover:bg-gold-600 -left-4 md:-left-6" />
        <CarouselNext className="bg-gold-500 text-black hover:bg-gold-600 -right-4 md:-right-6" />
      </Carousel>
    </div>
  );
};

export default ProductImageSelector;
