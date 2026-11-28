import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { BSRTCLogo } from '../components/BSRTCLogo';
import { useAuth } from '../context/AuthContext';
import { Colors, Radii, Spacing } from '../theme/tokens';

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
const DEMO_OTP = '917099';

export function SplashScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'Splash'>): React.JSX.Element {
  const { isAuthenticated } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.centerHero}>
        <View style={styles.logoRing}>
          <BSRTCLogo size={96} />
        </View>
        <Text style={styles.brandTitle}>Where Is My Bus</Text>
        <Text style={styles.brandSub}>Track Before You Travel</Text>
      </View>

      <View style={styles.bottomPad}>
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.pillCta}
          onPress={() => navigation.replace(isAuthenticated ? 'MainTabs' : 'Login')}
        >
          <View style={styles.ctaCircle}>
            <Text style={styles.ctaArrow}>→</Text>
          </View>
          <Text style={styles.ctaText}>Continue</Text>
          <Text style={styles.ctaChevrons}>›››</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export function LoginScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'Login'>): React.JSX.Element {
  const { loginMobile, setLoginMobile, whatsappAlerts, setWhatsappAlerts } = useAuth();
  const [mobile, setMobile] = useState(loginMobile || '9354730602');
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const handleSendOtp = () => {
    const cleaned = mobile.replace(/\D/g, '').slice(-10);
    if (!INDIAN_MOBILE_REGEX.test(cleaned)) {
      setError('Enter a valid 10-digit Indian mobile number starting with 6–9');
      return;
    }
    setError(null);
    setLoginMobile(cleaned);
    setSending(true);
    setTimeout(() => {
      setSending(false);
      navigation.navigate('Otp', { mobile: `+91 ${cleaned}` });
    }, 650);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.centerHero}>
        <View style={styles.logoRingSmall}>
          <BSRTCLogo size={68} />
        </View>
        <Text style={styles.brandTitleSmall}>Where Is My Bus</Text>
        <Text style={styles.brandSub}>Track Before You Travel</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Welcome Back!</Text>
        <Text style={styles.cardSub}>Login to continue your journey</Text>

        <View style={styles.phoneRow}>
          <Text style={styles.prefix}>+91</Text>
          <TextInput
            style={styles.phoneInput}
            value={mobile}
            onChangeText={(val) => {
              setMobile(val.replace(/\D/g, '').slice(0, 10));
              if (error) setError(null);
            }}
            maxLength={10}
            keyboardType="phone-pad"
            placeholder="Enter 10-digit Mobile Number"
          />
        </View>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>WhatsApp Updates</Text>
          <Switch
            value={whatsappAlerts}
            onValueChange={setWhatsappAlerts}
            trackColor={{ false: '#D1D5DB', true: Colors.primary }}
          />
        </View>

        <TouchableOpacity
          activeOpacity={0.9}
          disabled={sending}
          style={styles.pillCta}
          onPress={handleSendOtp}
        >
          <View style={styles.ctaCircle}>
            {sending ? (
              <ActivityIndicator size="small" color={Colors.primary} />
            ) : (
              <Text style={styles.ctaArrow}>→</Text>
            )}
          </View>
          <Text style={styles.ctaText}>{sending ? 'Sending OTP...' : 'Send OTP'}</Text>
          <Text style={styles.ctaChevrons}>›››</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export function OtpScreen({
  route,
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'Otp'>): React.JSX.Element {
  const { completeLogin } = useAuth();
  const [otp, setOtp] = useState('');
  const [status, setStatus] = useState<'waiting' | 'autofilling' | 'verifying'>('waiting');

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setStatus('autofilling'), 850));

    DEMO_OTP.split('').forEach((_, idx) => {
      timers.push(
        setTimeout(() => {
          setOtp(DEMO_OTP.slice(0, idx + 1));
        }, 1000 + idx * 120),
      );
    });

    timers.push(setTimeout(() => setStatus('verifying'), 1850));
    timers.push(
      setTimeout(() => {
        completeLogin(route.params.mobile);
        navigation.replace('MainTabs');
      }, 2650),
    );

    return () => timers.forEach(clearTimeout);
  }, [completeLogin, navigation, route.params.mobile]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Verification Code</Text>
        <Text style={styles.cardSub}>We&apos;ve sent it via SMS to {route.params.mobile}</Text>

        <Text style={styles.statusPill}>
          {status === 'waiting'
            ? 'Waiting for SMS OTP...'
            : status === 'autofilling'
            ? 'SMS Received · Auto-filling 917099...'
            : 'Verifying OTP 917099...'}
        </Text>

        <TextInput
          style={styles.otpInput}
          value={otp}
          onChangeText={setOtp}
          maxLength={6}
          keyboardType="number-pad"
        />

        <TouchableOpacity
          activeOpacity={0.9}
          disabled={otp.length < 6}
          style={styles.pillCta}
          onPress={() => {
            if (otp === DEMO_OTP) {
              completeLogin(route.params.mobile);
              navigation.replace('MainTabs');
            }
          }}
        >
          <View style={styles.ctaCircle}>
            {status === 'verifying' ? (
              <ActivityIndicator size="small" color={Colors.primary} />
            ) : (
              <Text style={styles.ctaArrow}>→</Text>
            )}
          </View>
          <Text style={styles.ctaText}>
            {status === 'verifying' ? 'Verifying OTP...' : 'Continue'}
          </Text>
          <Text style={styles.ctaChevrons}>›››</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surface, justifyContent: 'space-between', padding: Spacing.xl },
  centerHero: { alignItems: 'center', marginTop: 40 },
  logoRing: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    elevation: 6,
  },
  logoRingSmall: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    elevation: 4,
  },
  brandTitle: { fontSize: 28, fontWeight: '800', color: Colors.primary },
  brandTitleSmall: { fontSize: 22, fontWeight: '800', color: Colors.primary },
  brandSub: { fontSize: 13, color: Colors.textPrimary, marginTop: 4 },
  bottomPad: { marginBottom: 16 },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    elevation: 4,
  },
  cardTitle: { fontSize: 22, fontWeight: '800', color: Colors.textPrimary },
  cardSub: { fontSize: 13, color: Colors.textMuted, marginTop: 4, marginBottom: 16 },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radii.sm,
    overflow: 'hidden',
    marginBottom: 8,
  },
  prefix: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: Colors.primaryLight,
    color: Colors.primary,
    fontWeight: '800',
    fontSize: 14,
  },
  phoneInput: { flex: 1, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15, fontWeight: '600' },
  errorText: { fontSize: 11, color: '#DC2626', fontWeight: '600', marginBottom: 10 },
  statusPill: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radii.sm,
    marginBottom: 12,
  },
  otpInput: {
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: Radii.sm,
    padding: 14,
    fontSize: 22,
    letterSpacing: 12,
    textAlign: 'center',
    fontWeight: '700',
    marginBottom: 20,
  },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  switchLabel: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary },
  pillCta: {
    backgroundColor: Colors.primary,
    borderRadius: Radii.pill,
    paddingVertical: 8,
    paddingLeft: 8,
    paddingRight: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ctaCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaArrow: { color: Colors.primary, fontSize: 18, fontWeight: '800' },
  ctaText: { color: Colors.surface, fontSize: 15, fontWeight: '700' },
  ctaChevrons: { color: Colors.surface, fontSize: 16, opacity: 0.85 },
});
