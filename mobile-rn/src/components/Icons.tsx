import React from 'react';
import Svg, { Circle, Line, Path, Polyline, Rect } from 'react-native-svg';

export interface IconProps {
  size?: number;
  color?: string;
  filled?: boolean;
}

export const HomeSvg: React.FC<IconProps> = ({ size = 20, color = '#1A1625' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M3 10.5L12 3l9 7.5V20a1.5 1.5 0 0 1-1.5 1.5h-4.5v-6h-6v6H4.5A1.5 1.5 0 0 1 3 20v-9.5Z"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const TicketSvg: React.FC<IconProps> = ({ size = 20, color = '#1A1625' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4V7Z"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Line x1="9" y1="8" x2="9" y2="16" stroke={color} strokeWidth={1.8} strokeDasharray="2 2" />
  </Svg>
);

export const RouteSvg: React.FC<IconProps> = ({ size = 20, color = '#1A1625' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="6" cy="18" r="2.5" stroke={color} strokeWidth={2} />
    <Circle cx="18" cy="6" r="2.5" stroke={color} strokeWidth={2} />
    <Path
      d="M8.5 18H13a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h4.5"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const UserSvg: React.FC<IconProps> = ({ size = 20, color = '#1A1625' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="8" r="4" stroke={color} strokeWidth={2} />
    <Path
      d="M4.5 20a7.5 7.5 0 0 1 15 0"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
    />
  </Svg>
);

export const BellSvg: React.FC<IconProps> = ({ size = 18, color = '#1A1625' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9Z"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path d="M10.3 21a2 2 0 0 0 3.4 0" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const MapPinSvg: React.FC<IconProps> = ({ size = 16, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Circle cx="12" cy="10" r="2.5" stroke={color} strokeWidth={2} />
  </Svg>
);

export const BusSvg: React.FC<IconProps> = ({ size = 16, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="4" y="4" width="16" height="14" rx="3" stroke={color} strokeWidth={2} />
    <Line x1="4" y1="11" x2="20" y2="11" stroke={color} strokeWidth={2} />
    <Circle cx="8" cy="14.5" r="1.2" fill={color} />
    <Circle cx="16" cy="14.5" r="1.2" fill={color} />
    <Line x1="7" y1="18" x2="7" y2="21" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Line x1="17" y1="18" x2="17" y2="21" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const NavigationSvg: React.FC<IconProps> = ({ size = 16, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M3 11l18-8-8 18-2.5-7.5L3 11Z"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const SwapSvg: React.FC<IconProps> = ({ size = 16, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M7 16V4m0 0L3.5 7.5M7 4l3.5 3.5M17 8v12m0 0l3.5-3.5M17 20l-3.5-3.5"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const CalendarSvg: React.FC<IconProps> = ({ size = 16, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="5" width="18" height="16" rx="2" stroke={color} strokeWidth={2} />
    <Line x1="3" y1="10" x2="21" y2="10" stroke={color} strokeWidth={2} />
    <Line x1="8" y1="3" x2="8" y2="7" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Line x1="16" y1="3" x2="16" y2="7" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const UsersSvg: React.FC<IconProps> = ({ size = 16, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="9" cy="8" r="3.5" stroke={color} strokeWidth={2} />
    <Path d="M3 19a6 6 0 0 1 12 0" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Path d="M16 5.5a3 3 0 0 1 0 5.5" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Path d="M17.5 14.5A5 5 0 0 1 21 19" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const SearchSvg: React.FC<IconProps> = ({ size = 16, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="11" cy="11" r="7" stroke={color} strokeWidth={2} />
    <Line x1="16.5" y1="16.5" x2="21" y2="21" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const SnowflakeSvg: React.FC<IconProps> = ({ size = 14, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Line x1="12" y1="2" x2="12" y2="22" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Line x1="3.5" y1="7" x2="20.5" y2="17" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Line x1="20.5" y1="7" x2="3.5" y2="17" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const ZapSvg: React.FC<IconProps> = ({ size = 14, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M13 2L4 14h7l-1 8 9-12h-7l1-8Z"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const ChevronLeftSvg: React.FC<IconProps> = ({ size = 18, color = '#1A1625' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Polyline
      points="15 18 9 12 15 6"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const ChevronRightSvg: React.FC<IconProps> = ({ size = 16, color = '#5C5868' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Polyline
      points="9 18 15 12 9 6"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const ChevronDownSvg: React.FC<IconProps> = ({ size = 16, color = '#5C5868' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Polyline
      points="6 9 12 15 18 9"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const CheckSvg: React.FC<IconProps> = ({ size = 14, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Polyline
      points="20 6 9 17 4 12"
      stroke={color}
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const ArrowRightSvg: React.FC<IconProps> = ({ size = 16, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Line x1="5" y1="12" x2="19" y2="12" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
    <Polyline
      points="13 6 19 12 13 18"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const MegaphoneSvg: React.FC<IconProps> = ({ size = 22, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M3 11v2a1 1 0 0 0 1 1h3l9 4V6L7 10H4a1 1 0 0 0-1 1Z"
      stroke={color}
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <Path d="M19 8.5a5 5 0 0 1 0 7" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const CreditCardSvg: React.FC<IconProps> = ({ size = 18, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="2" y="5" width="20" height="14" rx="2" stroke={color} strokeWidth={2} />
    <Line x1="2" y1="10" x2="22" y2="10" stroke={color} strokeWidth={2} />
  </Svg>
);

export const HelpCircleSvg: React.FC<IconProps> = ({ size = 18, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth={2} />
    <Path
      d="M9.5 9a2.5 2.5 0 0 1 5 .5c0 1.8-2.5 2.2-2.5 3.5"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
    />
    <Circle cx="12" cy="17" r="1" fill={color} />
  </Svg>
);

export const SirenSvg: React.FC<IconProps> = ({ size = 18, color = '#DC2626' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M7 18v-5a5 5 0 0 1 10 0v5" stroke={color} strokeWidth={2} />
    <Rect x="5" y="18" width="14" height="3" rx="1" stroke={color} strokeWidth={2} />
    <Line x1="12" y1="3" x2="12" y2="5" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Line x1="4.5" y1="7" x2="6" y2="8.5" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Line x1="19.5" y1="7" x2="18" y2="8.5" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const ShieldSvg: React.FC<IconProps> = ({ size = 18, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z"
      stroke={color}
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <Polyline
      points="9 12 11 14 15 10"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const HeartSvg: React.FC<IconProps> = ({
  size = 16,
  color = '#F03881',
  filled = false,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : 'none'}>
    <Path
      d="M12 20.5s-7.5-4.8-9.2-9C1.5 8.2 3.8 5 7 5c2 0 3.7 1 5 2.7C13.3 6 15 5 17 5c3.2 0 5.5 3.2 4.2 6.5-1.7 4.2-9.2 9-9.2 9Z"
      stroke={color}
      strokeWidth={2}
      strokeLinejoin="round"
    />
  </Svg>
);

export const StarSvg: React.FC<IconProps> = ({
  size = 14,
  color = '#FACC15',
  filled = true,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : 'none'}>
    <Path
      d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5Z"
      stroke={color}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  </Svg>
);

export const WalletSvg: React.FC<IconProps> = ({ size = 18, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="6" width="18" height="13" rx="2.5" stroke={color} strokeWidth={2} />
    <Path d="M16 12.5h5" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Circle cx="16.5" cy="12.5" r="1" fill={color} />
  </Svg>
);

export const AwardSvg: React.FC<IconProps> = ({ size = 16, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="9" r="5.5" stroke={color} strokeWidth={2} />
    <Path d="M9 14l-1.5 7 4.5-2.5L16.5 21 15 14" stroke={color} strokeWidth={2} strokeLinejoin="round" />
  </Svg>
);

export const TrashSvg: React.FC<IconProps> = ({ size = 18, color = '#1A1625' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M4 7h16M10 11v6M14 11v6" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Path d="M6 7l1 13a1.5 1.5 0 0 0 1.5 1.5h7A1.5 1.5 0 0 0 17 20l1-13" stroke={color} strokeWidth={2} />
    <Path d="M9 7V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V7" stroke={color} strokeWidth={2} />
  </Svg>
);

export const PhoneSvg: React.FC<IconProps> = ({ size = 16, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2C9.8 21 3 14.2 3 6a2 2 0 0 1 2-2Z"
      stroke={color}
      strokeWidth={2}
      strokeLinejoin="round"
    />
  </Svg>
);

export const LogOutSvg: React.FC<IconProps> = ({ size = 18, color = '#DC2626' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Polyline points="16 17 21 12 16 7" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Line x1="21" y1="12" x2="9" y2="12" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const SettingsSvg: React.FC<IconProps> = ({ size = 18, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="3" stroke={color} strokeWidth={2} />
    <Path
      d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
    />
  </Svg>
);

export const ClockSvg: React.FC<IconProps> = ({ size = 14, color = '#5C5868' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth={2} />
    <Polyline points="12 7 12 12 15.5 14" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const PencilSvg: React.FC<IconProps> = ({ size = 14, color = '#521C8E' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z" stroke={color} strokeWidth={2} strokeLinejoin="round" />
  </Svg>
);
