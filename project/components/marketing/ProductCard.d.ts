import React from 'react';

/**
 * @startingPoint section="Components" subtitle="Product/collection tile with hover zoom" viewport="700x360"
 */
export interface ProductCardProps {
  image: string;
  caption: string;
  label: string;
  description: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export function ProductCard(props: ProductCardProps): JSX.Element;
