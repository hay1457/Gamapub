
import React from 'react';

interface PriceProps {
  priceMAD?: number;
  className?: string;
}

const Price: React.FC<PriceProps> = ({ priceMAD, className }) => {
  if (priceMAD === undefined || priceMAD === null) {
    return <span className={`font-semibold text-gray-700 ${className}`}>Prix sur devis</span>;
  }

  const formattedPrice = (priceMAD / 100).toLocaleString('fr-MA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <span className={`font-bold text-lg text-gamapub-800 ${className}`}>
      {formattedPrice} dh
    </span>
  );
};

export default Price;
