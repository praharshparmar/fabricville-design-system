import React from 'react';

/**
 * @startingPoint section="Components" subtitle="Uppercase gold kicker label" viewport="700x90"
 */
export interface EyebrowProps {
  children?: React.ReactNode;
  /** @default 'var(--color-accent-hover)' */
  color?: string;
  /** @default false */
  center?: boolean;
  style?: React.CSSProperties;
}

export function Eyebrow(props: EyebrowProps): JSX.Element;
