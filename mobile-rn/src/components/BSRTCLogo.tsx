import React from 'react';
import Svg, { Circle, Rect } from 'react-native-svg';

export function BSRTCLogo({ size = 84 }: { size?: number }): React.JSX.Element {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <Circle cx="32" cy="32" r="30" fill="#521C8E" />
      <Circle cx="32" cy="32" r="24" fill="#FFFFFF" />
      <Rect x="20" y="17" width="24" height="25" rx="5" fill="#521C8E" />
      <Rect x="23" y="21" width="18" height="10" rx="2" fill="#FFFFFF" />
      <Circle cx="25" cy="36.5" r="2" fill="#FFFFFF" />
      <Circle cx="39" cy="36.5" r="2" fill="#FFFFFF" />
      <Rect x="29" y="35.5" width="6" height="2" rx="1" fill="#FFFFFF" />
      <Rect x="23" y="42" width="4" height="4" rx="1.5" fill="#521C8E" />
      <Rect x="37" y="42" width="4" height="4" rx="1.5" fill="#521C8E" />
      <Rect x="17" y="23" width="2.5" height="6" rx="1.25" fill="#521C8E" />
      <Rect x="44.5" y="23" width="2.5" height="6" rx="1.25" fill="#521C8E" />
    </Svg>
  );
}
