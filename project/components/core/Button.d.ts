import React from 'react';

/**
 * @startingPoint section="Components" subtitle="Solid, ghost & outline CTA button" viewport="700x120"
 */
export interface ButtonProps {
  /** Visual treatment. `primary` = solid brand-brown fill; `ghost` = hairline underline for dark/hero sections; `outline` = 1px border for secondary actions on light backgrounds. */
  variant?: 'primary' | 'ghost' | 'outline';
  /** @default 'md' */
  size?: 'md' | 'sm';
  children?: React.ReactNode;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export function Button(props: ButtonProps): JSX.Element;
