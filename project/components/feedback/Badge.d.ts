import React from 'react';

/**
 * @startingPoint section="Components" subtitle="Flat text tag with gold underline" viewport="700x80"
 */
export interface BadgeProps {
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export function Badge(props: BadgeProps): JSX.Element;
