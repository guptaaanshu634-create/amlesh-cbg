import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import { Colors, Radii } from '../theme/tokens';
import { BellSvg, ChevronLeftSvg } from './Icons';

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

export function PurpleYellowCoachSvg({
  width = 110,
  height = 68,
  opacity = 1,
}: {
  width?: number;
  height?: number;
  opacity?: number;
}): React.JSX.Element {
  return (
    <Svg width={width} height={height} viewBox="0 0 220 120" fill="none" opacity={opacity}>
      <Ellipse cx="110" cy="108" rx="92" ry="8" fill="rgba(26,22,37,0.12)" />
      <Path
        d="M28 32C28 22 36 16 46 16H172C186 16 196 25 198 38L202 74C203 84 196 92 186 92H34C26 92 22 86 23 78L28 32Z"
        fill="#4D1A88"
      />
      <Path
        d="M24 62H199L202 76C203 85 196 92 186 92H34C26 92 22 86 23 78L24 62Z"
        fill="#FACC15"
      />
      <Path d="M138 24H180C187 24 191 29 193 36L196 58H138V24Z" fill="#DCE6F5" />
      <Path d="M143 28H177C182 28 185 32 187 37L189 54H143V28Z" fill="#2A3447" opacity={0.85} />
      <Rect x="38" y="26" width="22" height="24" rx="3" fill="#263145" />
      <Rect x="64" y="26" width="22" height="24" rx="3" fill="#263145" />
      <Rect x="90" y="26" width="22" height="24" rx="3" fill="#263145" />
      <Rect x="116" y="26" width="18" height="24" rx="3" fill="#263145" />
      <Rect x="148" y="20" width="32" height="6" rx="2" fill="#1E1B2E" />
      <Rect x="151" y="22" width="26" height="2" rx="1" fill="#FBBF24" />
      <Rect x="42" y="68" width="82" height="12" rx="2" fill="#4D1A88" />
      <SvgText x="83" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700">
        BSRTC BIHAR
      </SvgText>
      <Rect x="148" y="72" width="12" height="6" rx="2" fill="#FFFFFF" />
      <Rect x="184" y="72" width="10" height="6" rx="2" fill="#FFFFFF" />
      <Rect x="164" y="74" width="16" height="8" rx="1.5" fill="#1F2937" />
      <Circle cx="62" cy="92" r="13" fill="#1F2937" />
      <Circle cx="62" cy="92" r="6.5" fill="#D1D5DB" />
      <Circle cx="150" cy="92" r="13" fill="#1F2937" />
      <Circle cx="150" cy="92" r="6.5" fill="#D1D5DB" />
    </Svg>
  );
}

export function PinkCoachSvg({
  width = 110,
  height = 68,
}: {
  width?: number;
  height?: number;
}): React.JSX.Element {
  return (
    <Svg width={width} height={height} viewBox="0 0 220 120" fill="none">
      <Ellipse cx="110" cy="108" rx="92" ry="8" fill="rgba(236,72,153,0.16)" />
      <Path
        d="M28 30C28 20 36 15 46 15H172C186 15 196 24 198 37L202 74C203 84 196 92 186 92H34C26 92 22 86 23 78L28 30Z"
        fill="#F43F8E"
      />
      <Path
        d="M24 62H199L202 76C203 85 196 92 186 92H34C26 92 22 86 23 78L24 62Z"
        fill="#DB2777"
      />
      <Path d="M32 68C64 60 98 76 132 67V76C98 85 64 70 32 77V68Z" fill="#FCE7F3" opacity={0.85} />
      <Path d="M138 23H180C187 23 191 28 193 35L196 57H138V23Z" fill="#FDF2F8" />
      <Path d="M143 27H177C182 27 185 31 187 36L189 53H143V27Z" fill="#312E45" opacity={0.85} />
      <Rect x="38" y="25" width="22" height="23" rx="3" fill="#312E45" />
      <Rect x="64" y="25" width="22" height="23" rx="3" fill="#312E45" />
      <Rect x="90" y="25" width="22" height="23" rx="3" fill="#312E45" />
      <Rect x="116" y="25" width="18" height="23" rx="3" fill="#312E45" />
      <Rect x="148" y="19" width="32" height="6" rx="2" fill="#1E1B2E" />
      <SvgText x="82" y="83" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800">
        BSRTC PINK
      </SvgText>
      <Rect x="148" y="72" width="12" height="6" rx="2" fill="#FFFFFF" />
      <Rect x="184" y="72" width="10" height="6" rx="2" fill="#FFFFFF" />
      <Circle cx="62" cy="92" r="13" fill="#1F2937" />
      <Circle cx="62" cy="92" r="6.5" fill="#FCE7F3" />
      <Circle cx="150" cy="92" r="13" fill="#1F2937" />
      <Circle cx="150" cy="92" r="6.5" fill="#FCE7F3" />
    </Svg>
  );
}

export function SplashBackdropSvg(): React.JSX.Element {
  return (
    <Svg width="100%" height={200} viewBox="0 0 390 280" fill="none">
      <Path
        d="M72 64L105 42L144 48L178 24L224 28L276 20L322 36L342 66L318 106L328 142L292 162L244 156L205 170L154 166L106 178L68 148L54 104L72 64Z"
        fill="#EFEAF8"
        opacity={0.75}
      />
      <G opacity={0.25} fill="#9D8BBF">
        <Rect x="12" y="138" width="76" height="66" rx="2" />
        <Path d="M24 138C24 114 76 114 76 138H24Z" />
        <Rect x="47" y="106" width="6" height="12" />
      </G>
      <G opacity={0.25} fill="#9D8BBF">
        <Path d="M318 198L332 96H346L360 198H318Z" />
        <Rect x="336" y="84" width="6" height="12" />
      </G>
      <Path d="M0 218C120 198 260 202 390 232V280H0V218Z" fill="#E9E4F5" />
      <Path d="M0 242C120 226 260 228 390 256" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="14 10" />
    </Svg>
  );
}

export function PatnaInteractiveMap({
  lang = 'en',
  variant = 'home',
  onSelectBus,
  etaMins = 6,
  distanceKm = '1.4 Km',
  isPink = false,
}: {
  lang?: 'en' | 'hi';
  variant?: 'home' | 'tracking';
  onSelectBus?: (busId: string) => void;
  etaMins?: number;
  distanceKm?: string;
  isPink?: boolean;
}): React.JSX.Element {
  const isHi = lang === 'hi';
  return (
    <View style={mapStyles.wrap}>
      <Svg width="100%" height="100%" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
        <Rect x="0" y="0" width="400" height="240" fill="#F1F4EC" />
        <Rect x="172" y="76" width="44" height="32" rx="8" fill="#D5ECC8" />
        <Rect x="235" y="160" width="38" height="24" rx="6" fill="#D5ECC8" />
        <Rect x="42" y="132" width="32" height="22" rx="6" fill="#D5ECC8" />
        <Path d="M0 54Q140 62 280 34T400 48" stroke="#FDE68A" strokeWidth="7" fill="none" />
        <Path d="M0 112Q135 128 248 92T400 118" stroke="#FFFFFF" strokeWidth="6" fill="none" />
        <Path d="M62 0Q95 95 142 240" stroke="#FFFFFF" strokeWidth="5" fill="none" />
        <Path d="M188 0Q184 115 215 240" stroke="#FDE68A" strokeWidth="6" fill="none" />
        <Path d="M292 0Q268 120 318 240" stroke="#FFFFFF" strokeWidth="5" fill="none" />
        <Path d="M0 176Q175 162 400 188" stroke="#FFFFFF" strokeWidth="5" fill="none" />
        <Path d="M20 82H380M20 144H380M115 20V220M252 20V220" stroke="#E5E8DC" strokeWidth="2.5" fill="none" />

        {variant === 'home' ? (
          <>
            <Path
              d="M68 38C105 68 148 84 162 118C188 122 252 94 316 92"
              stroke="#7C3AED"
              strokeWidth="3"
              strokeDasharray="5 4"
              fill="none"
            />
            <Path d="M158 142C194 128 225 104 268 92" stroke="#EC4899" strokeWidth="3" fill="none" />
          </>
        ) : (
          <>
            <Path
              d="M118 205C142 162 162 146 184 122C206 98 228 76 244 36"
              stroke={isPink ? '#F03881' : '#521C8E'}
              strokeWidth="3.5"
              strokeDasharray="6 4"
              fill="none"
            />
            <Circle cx="118" cy="205" r="6" fill="#521C8E" />
            <Circle cx="118" cy="205" r="2.5" fill="#FFFFFF" />
            <Circle cx="244" cy="36" r="7" fill="#EF4444" />
            <Circle cx="244" cy="36" r="2.8" fill="#FFFFFF" />
            <Circle cx="218" cy="196" r="14" fill="#3B82F6" opacity={0.2} />
            <Circle cx="218" cy="196" r="6" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
          </>
        )}

        <SvgText x="218" y="64" fontSize="14" fontWeight="700" fill="#374151">
          {isHi ? 'पटना' : 'Patna'}
        </SvgText>
        <SvgText x="194" y="102" fontSize="8.5" fontWeight="600" fill="#15803D" textAnchor="middle">
          {isHi ? 'गांधी मैदान' : 'Gandhi Maidan'}
        </SvgText>
        <SvgText x="148" y="88" fontSize="8" fontWeight="600" fill="#4B5563" textAnchor="end">
          {isHi ? 'पटना जंक्शन' : 'Patna Junction'}
        </SvgText>
      </Svg>

      {variant === 'home' ? (
        <>
          <View style={mapStyles.topRightStack}>
            <TouchableOpacity style={mapStyles.pillWhite} onPress={() => onSelectBus?.('local-1')}>
              <Text style={mapStyles.pillWhiteText}>
                {isHi ? '2 बसें पास में' : '2 Buses nearby'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={mapStyles.pillPink} onPress={() => onSelectBus?.('local-2')}>
              <Text style={mapStyles.pillPinkText}>
                {isHi ? '1 पिंक बस पास में' : '1 Pink Buses Nearby'}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[mapStyles.busMarkerWrap, { top: 18, left: 28 }]}
            onPress={() => onSelectBus?.('local-1')}
          >
            <View style={mapStyles.etaBadge}>
              <Text style={mapStyles.etaText}>{isHi ? '5 मिनट' : '5 min'}</Text>
            </View>
            <View style={mapStyles.busPin}>
              <Text style={mapStyles.busPinText}>BUS</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[mapStyles.busMarkerWrap, { top: '48%', left: '36%' }]}
            onPress={() => onSelectBus?.('local-2')}
          >
            <View style={[mapStyles.busPin, { backgroundColor: Colors.pink, borderColor: '#FFFFFF' }]}>
              <Text style={mapStyles.busPinText}>PINK</Text>
            </View>
            <View style={mapStyles.etaBadge}>
              <Text style={[mapStyles.etaText, { color: Colors.pinkDark }]}>
                {isHi ? '3 मिनट' : '3 min'}
              </Text>
            </View>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <View style={mapStyles.etaCard}>
            <Text style={mapStyles.etaCardSub}>Arriving in</Text>
            <Text style={mapStyles.etaCardMain}>{etaMins} mins</Text>
            <Text style={mapStyles.etaCardDist}>({distanceKm} away)</Text>
          </View>
          <View style={mapStyles.movingBusWrap}>
            <View
              style={[
                mapStyles.movingDistBadge,
                { backgroundColor: isPink ? Colors.pink : Colors.primary },
              ]}
            >
              <Text style={mapStyles.busPinText}>{distanceKm} away</Text>
            </View>
            <View
              style={[
                mapStyles.movingBusDot,
                { backgroundColor: isPink ? Colors.pink : '#4D1A88' },
              ]}
            >
              <Text style={mapStyles.busPinText}>BUS</Text>
            </View>
          </View>
        </>
      )}
    </View>
  );
}

export function CitySkylineSvg(): React.JSX.Element {
  return (
    <Svg width="100%" height={110} viewBox="0 0 390 120" fill="none" opacity={0.35}>
      <Path
        d="M12 118V42H54V118M62 118V22H108V118M116 118V56H152V118M164 118V72H214V118M228 118V44H284V118M296 118V28H352V118M358 118V60H386V118"
        stroke="#9CA3AF"
        strokeWidth="1.5"
      />
      <Path d="M0 118H390" stroke="#9CA3AF" strokeWidth="1.5" />
    </Svg>
  );
}

export function EPassAvatarSvg({
  type,
}: {
  type: 'student' | 'women' | 'senior' | 'divyang';
}): React.JSX.Element {
  if (type === 'women') {
    return (
      <Svg width={68} height={74} viewBox="0 0 90 96">
        <Rect width="90" height="96" rx="14" fill="#FCE7F3" />
        <Path d="M24 44C24 20 66 20 66 44V66H24V44Z" fill="#1E293B" />
        <Circle cx="45" cy="38" r="15" fill="#FDBA74" />
        <Path d="M22 96C22 68 68 68 68 96H22Z" fill="#F43F8E" />
      </Svg>
    );
  }
  if (type === 'senior') {
    return (
      <Svg width={68} height={74} viewBox="0 0 90 96">
        <Rect width="90" height="96" rx="14" fill="#FFEDD5" />
        <Circle cx="45" cy="38" r="16" fill="#FED7AA" />
        <Path d="M29 34C30 22 60 22 61 34Z" fill="#E2E8F0" />
        <Path d="M22 96C22 68 68 68 68 96H22Z" fill="#475569" />
      </Svg>
    );
  }
  if (type === 'divyang') {
    return (
      <Svg width={68} height={74} viewBox="0 0 90 96">
        <Rect width="90" height="96" rx="14" fill="#DCFCE7" />
        <Circle cx="45" cy="32" r="13" fill="#FDBA74" />
        <Path d="M28 74C28 54 62 54 62 74H28Z" fill="#1D4ED8" />
        <Circle cx="45" cy="76" r="14" stroke="#1E293B" strokeWidth="3.5" fill="none" />
      </Svg>
    );
  }
  return (
    <Svg width={68} height={74} viewBox="0 0 90 96">
      <Rect width="90" height="96" rx="14" fill="#EDE9FE" />
      <Circle cx="45" cy="36" r="16" fill="#FDBA74" />
      <Path d="M29 33C29 21 61 21 61 33C56 27 34 27 29 33Z" fill="#1E293B" />
      <Path d="M22 96C22 68 68 68 68 96H22Z" fill="#1D4ED8" />
    </Svg>
  );
}

export function StatusHeader({
  title,
  subtitle,
  onBack,
  onNotifications,
}: {
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  onNotifications?: () => void;
}): React.JSX.Element {
  return (
    <View style={headerStyles.row}>
      {onBack ? (
        <TouchableOpacity style={headerStyles.iconBtn} onPress={onBack}>
          <ChevronLeftSvg size={18} color={Colors.textPrimary} />
        </TouchableOpacity>
      ) : (
        <View style={headerStyles.spacer} />
      )}
      <View style={headerStyles.center}>
        {title ? <Text style={headerStyles.title}>{title}</Text> : null}
        {subtitle ? <Text style={headerStyles.sub}>{subtitle}</Text> : null}
      </View>
      {onNotifications ? (
        <TouchableOpacity style={headerStyles.bellBtn} onPress={onNotifications}>
          <BellSvg size={17} color={Colors.textPrimary} />
          <View style={headerStyles.dot} />
        </TouchableOpacity>
      ) : (
        <View style={headerStyles.spacer} />
      )}
    </View>
  );
}

const headerStyles = StyleSheet.create({
  row: {
    backgroundColor: Colors.surface,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F1F8',
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    position: 'absolute',
    top: 7,
    right: 8,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  spacer: { width: 38 },
  center: { flex: 1, alignItems: 'center', paddingHorizontal: 8 },
  title: { fontSize: 16, fontWeight: '800', color: Colors.primary },
  sub: { fontSize: 11, color: Colors.textMuted, marginTop: 1 },
});

const mapStyles = StyleSheet.create({
  wrap: { width: '100%', height: '100%', overflow: 'hidden', backgroundColor: '#F1F4EC' },
  topRightStack: { position: 'absolute', top: 10, right: 10, alignItems: 'flex-end', gap: 6 },
  pillWhite: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: '#E5DFF3',
    elevation: 3,
  },
  pillWhiteText: { fontSize: 11, fontWeight: '700', color: Colors.textPrimary },
  pillPink: {
    backgroundColor: '#F43F8E',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    elevation: 3,
  },
  pillPinkText: { fontSize: 11, fontWeight: '700', color: '#FFFFFF' },
  busMarkerWrap: { position: 'absolute', alignItems: 'center' },
  etaBadge: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    elevation: 2,
    marginVertical: 2,
  },
  etaText: { fontSize: 10, fontWeight: '800', color: Colors.primary },
  busPin: {
    backgroundColor: '#4D1A88',
    borderWidth: 2,
    borderColor: '#FACC15',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    elevation: 4,
  },
  busPinText: { color: '#FFFFFF', fontSize: 9, fontWeight: '800' },
  etaCard: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5DFF3',
    elevation: 3,
  },
  etaCardSub: { fontSize: 10, color: Colors.textSecondary },
  etaCardMain: { fontSize: 14, fontWeight: '800', color: Colors.primary },
  etaCardDist: { fontSize: 10, color: Colors.textMuted },
  movingBusWrap: { position: 'absolute', top: '44%', left: '36%', alignItems: 'center' },
  movingDistBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.pill,
    marginBottom: 4,
  },
  movingBusDot: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#FACC15',
    elevation: 5,
  },
});
