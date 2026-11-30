import React from 'react';

/**
 * @startingPoint section="Components" subtitle="Fixed marketing-site header" viewport="900x90"
 */
export interface NavHeaderProps {
  /** @default 'light' */
  theme?: 'light' | 'dark';
  /** Whether the page has scrolled past the hero (forces solid cream bg). @default false */
  scrolled?: boolean;
  logo?: string;
  items?: string[];
  onBookVisit?: () => void;
  style?: React.CSSProperties;
}

export function NavHeader(props: NavHeaderProps): JSX.Element;
