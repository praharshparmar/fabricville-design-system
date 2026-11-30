import React from 'react';

/**
 * @startingPoint section="Components" subtitle="48px gold hairline heading accent" viewport="700x100"
 */
export interface DividerProps {
  /** Center the divider horizontally (for centered copy blocks). @default false */
  center?: boolean;
  style?: React.CSSProperties;
}

export function Divider(props: DividerProps): JSX.Element;
