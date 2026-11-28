import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { CommonActions } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useAuth } from '../context/AuthContext';
import { Colors, Radii, Spacing } from '../theme/tokens';

export function PassengerDetailsScreen({
  route,
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'PassengerDetails'>): React.JSX.Element {
  const { user } = useAuth();
  const { busName, busNumber, fare, mode, seats, from, to } = route.params;
  const [fullName, setFullName] = useState(user.name);
  const [mobile, setMobile] = useState(user.phone.replace(/\D/g, '').slice(-10));
  const [gender, setGender] = useState<'Male' | 'Female'>(user.gender);

  const count = seats && seats.length > 0 ? seats.length : 1;
  const totalFare = fare * count;

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Passenger Details</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{busName}</Text>
          <Text style={styles.subText}>
            {from} → {to} · {seats?.length ? `Seats: ${seats.join(', ')}` : busNumber}
          </Text>
          <Text style={styles.fareBig}>Total Base Fare: ₹{totalFare}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput style={styles.input} value={fullName} onChangeText={setFullName} />
          <Text style={styles.label}>Mobile Number</Text>
          <TextInput
            style={styles.input}
            value={mobile}
            onChangeText={setMobile}
            keyboardType="phone-pad"
            maxLength={10}
          />
          <Text style={styles.label}>Gender</Text>
          <View style={styles.rowGap}>
            {(['Male', 'Female'] as const).map((g) => (
              <TouchableOpacity
                key={g}
                style={[styles.chipBtn, gender === g && styles.chipBtnActive]}
                onPress={() => setGender(g)}
              >
                <Text style={[styles.chipText, gender === g && styles.chipTextActive]}>{g}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={styles.btn}
          onPress={() =>
            navigation.navigate('Payment', {
              busName,
              busNumber,
              fare: totalFare,
              mode,
              seats,
              from,
              to,
              passengerName: fullName.trim() || user.name,
            })
          }
        >
          <Text style={styles.btnText}>Proceed To Pay ₹{totalFare}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

export function PaymentScreen({
  route,
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'Payment'>): React.JSX.Element {
  const { user, deductWallet, topUpWallet } = useAuth();
  const { busName, busNumber, fare, mode, seats, from, to, passengerName } = route.params;
  const [method, setMethod] = useState<'upi' | 'wallet' | 'card'>('upi');
  const [couponApplied, setCouponApplied] = useState(mode === 'interstate');
  const [walletError, setWalletError] = useState<string | null>(null);

  const discount = couponApplied ? Math.min(50, fare) : 0;
  const finalAmount = Math.max(0, fare - discount);

  const handlePay = () => {
    if (method === 'wallet') {
      const ok = deductWallet(finalAmount);
      if (!ok) {
        setWalletError(`Low wallet balance (₹${user.walletBalance.toFixed(2)}). Top up below.`);
        return;
      }
    }
    setWalletError(null);
    navigation.navigate('ProcessingGateway', {
      busName,
      busNumber,
      fare: finalAmount,
      mode,
      seats,
      from,
      to,
      passengerName,
    });
  };

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{busName}</Text>
          <Text style={styles.subText}>
            {from} → {to} · Passenger: {passengerName}
          </Text>
          <Text style={styles.subText}>Base Fare: ₹{fare}</Text>
          {discount > 0 ? (
            <Text style={styles.greenText}>Discount (SAVE50): -₹{discount}</Text>
          ) : null}
          <Text style={styles.fareBig}>Payable: ₹{finalAmount}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Choose Payment Method</Text>
          <View style={[styles.rowGap, { marginTop: 10 }]}>
            {(
              [
                { id: 'upi', label: 'UPI (GPay)' },
                { id: 'wallet', label: `Wallet (₹${user.walletBalance.toFixed(0)})` },
                { id: 'card', label: 'Card / NB' },
              ] as const
            ).map((pm) => (
              <TouchableOpacity
                key={pm.id}
                style={[styles.chipBtn, method === pm.id && styles.chipBtnActive]}
                onPress={() => {
                  setMethod(pm.id);
                  setWalletError(null);
                }}
              >
                <Text style={[styles.chipText, method === pm.id && styles.chipTextActive]}>
                  {pm.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.outlineBtn, { marginTop: 12 }]}
            onPress={() => setCouponApplied(true)}
          >
            <Text style={styles.outlineBtnText}>
              {couponApplied ? 'SAVE50 Applied ✓' : 'Apply SAVE50 (₹50 Off)'}
            </Text>
          </TouchableOpacity>

          {walletError ? (
            <View style={{ marginTop: 10 }}>
              <Text style={styles.errorText}>{walletError}</Text>
              <TouchableOpacity
                style={styles.outlineBtn}
                onPress={() => {
                  topUpWallet(500);
                  setWalletError(null);
                }}
              >
                <Text style={styles.outlineBtnText}>+ Add ₹500 to BSRTC Wallet</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>

        <TouchableOpacity style={styles.btn} onPress={handlePay}>
          <Text style={styles.btnText}>Pay Securely ₹{finalAmount}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

export function ProcessingGatewayScreen({
  route,
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'ProcessingGateway'>): React.JSX.Element {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(2), 550);
    const t2 = setTimeout(() => setStep(3), 1100);
    const t3 = setTimeout(() => setStep(4), 1650);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const steps = [
    'Waiting for payment',
    'Sending request to BSRTC',
    'Waiting for confirmation',
    step >= 4 ? 'Ticket generation in progress' : 'Waiting for confirmation',
  ];

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Processing Ticket Purchase</Text>
        <View style={styles.card}>
          {steps.map((label, idx) => (
            <View key={`${idx}-${label}`} style={styles.stepRow}>
              <View style={[styles.stepDot, step >= idx + 1 && styles.stepDotActive]}>
                <Text style={styles.stepDotText}>{step >= idx + 1 ? '✓' : idx + 1}</Text>
              </View>
              <Text style={styles.cardTitle}>{label}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          disabled={step < 4}
          style={[styles.btn, step < 4 && { opacity: 0.5 }]}
          onPress={() => navigation.replace('ProcessingPurchase', route.params)}
        >
          <Text style={styles.btnText}>
            {step < 4 ? 'Connecting to BSRTC...' : 'Generate QR Ticket'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

export function ProcessingPurchaseScreen({
  route,
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'ProcessingPurchase'>): React.JSX.Element {
  const { addTicket } = useAuth();
  const { busName, busNumber, fare, mode, seats, from, to, passengerName } = route.params;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const handleFinish = () => {
    const ticketId = mode === 'local' ? 'BSRTC25052409141' : `TK${Date.now().toString().slice(-7)}`;
    addTicket({
      id: `tkt-${Date.now()}`,
      ticketId,
      busName,
      busNumber,
      from,
      to,
      fare,
      seats,
      passengerName,
      mode,
      date: '12 June 2026',
      time: '2:15 PM',
    });
    navigation.replace('QrTicket', { busName, fare, seats, ticketId });
  };

  return (
    <SafeAreaView style={styles.root}>
      <View style={[styles.scroll, { alignItems: 'center', marginTop: 40 }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={[styles.headerTitle, { marginTop: 16 }]}>
          {ready ? 'Ticket Generation Completed!' : 'Generating BSRTC QR Ticket...'}
        </Text>
        <TouchableOpacity
          disabled={!ready}
          style={[styles.btn, { width: '100%' }, !ready && { opacity: 0.5 }]}
          onPress={handleFinish}
        >
          <Text style={styles.btnText}>View QR Ticket</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export function NearbyStopsScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'NearbyStops'>): React.JSX.Element {
  const stops = [
    { name: 'Patna Junction', dist: '0.4 Km', eta: '3 mins', buses: '3 buses nearby' },
    { name: 'Mithapur Bus Stand', dist: '1.2 Km', eta: '6 mins', buses: '5 buses nearby' },
    { name: 'Dakbungalow Chauraha', dist: '1.8 Km', eta: '9 mins', buses: '4 buses nearby' },
    { name: 'Gandhi Maidan', dist: '2.5 Km', eta: '12 mins', buses: '6 buses nearby' },
  ];

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Nearby Bus Stops</Text>
        {stops.map((s) => (
          <View key={s.name} style={styles.card}>
            <Text style={styles.cardTitle}>{s.name}</Text>
            <Text style={styles.subText}>
              {s.dist} away · {s.buses} · Next ETA: {s.eta}
            </Text>
            <TouchableOpacity
              style={styles.btn}
              onPress={() => navigation.navigate('BusList', { mode: 'local' })}
            >
              <Text style={styles.btnText}>Find Buses From Here</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

export function AnnouncementsScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'Announcements'>): React.JSX.Element {
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>BSRTC Announcements</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Heavy Traffic near Gandhi Maidan</Text>
          <Text style={styles.subText}>
            Buses via Dakbungalow may be delayed by 5–10 mins between 1 PM and 6 PM.
          </Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>New AC Pink Bus Departures</Text>
          <Text style={styles.subText}>
            6 extra Women-Only Pink Bus trips added on Bailey Road &amp; Patna Junction routes.
          </Text>
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: Colors.pink }]}
            onPress={() => navigation.navigate('BusList', { mode: 'local', filter: 'pink' })}
          >
            <Text style={styles.btnText}>Explore Pink Bus</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function TrackBusEntryScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'TrackBusEntry'>): React.JSX.Element {
  const { activeTickets } = useAuth();
  const [ticketId, setTicketId] = useState(activeTickets[0]?.ticketId || 'TK8912354');

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Track Bus by Ticket ID</Text>
        <View style={styles.card}>
          <Text style={styles.label}>Enter Bus Ticket ID</Text>
          <TextInput style={styles.input} value={ticketId} onChangeText={setTicketId} />
          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.navigate('LiveTracking')}
          >
            <Text style={styles.btnText}>Track Live Bus</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function EPassApplyScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'EPassApply'>): React.JSX.Element {
  const { user, addPass } = useAuth();
  const [college, setCollege] = useState(user.college);
  const [studentId, setStudentId] = useState(user.studentId);

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Apply Student e-Pass</Text>
        <View style={styles.card}>
          <Text style={styles.label}>Applicant Name</Text>
          <TextInput style={styles.input} value={user.name} editable={false} />
          <Text style={styles.label}>College / Institution</Text>
          <TextInput style={styles.input} value={college} onChangeText={setCollege} />
          <Text style={styles.label}>Student ID</Text>
          <TextInput style={styles.input} value={studentId} onChangeText={setStudentId} />
          <TouchableOpacity
            style={styles.btn}
            onPress={() => {
              const newPass = {
                id: `pass-${Date.now()}`,
                title: 'Student Pass',
                validTill: '30 June 2026',
                holderName: user.name,
                passNumber: `BSRTC-${studentId}`,
              };
              addPass(newPass);
              navigation.replace('EPassDetail', newPass);
            }}
          >
            <Text style={styles.btnText}>Activate Digital e-Pass</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function EPassDetailScreen({
  route,
}: NativeStackScreenProps<RootStackParamList, 'EPassDetail'>): React.JSX.Element {
  const pass = route.params;
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>{pass.title} · Active</Text>
        <View style={[styles.card, { alignItems: 'center' }]}>
          <QRCode value={pass.passNumber} size={160} color="#16142A" />
          <Text style={[styles.cardTitle, { marginTop: 14 }]}>{pass.passNumber}</Text>
          <Text style={styles.subText}>Holder: {pass.holderName}</Text>
          <Text style={styles.greenText}>Valid Till: {pass.validTill}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function CancelSummaryScreen({
  route,
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'CancelSummary'>): React.JSX.Element {
  const { cancelTicket } = useAuth();
  const { ticketId, busName, fare } = route.params;
  const refund = fare > 100 ? fare - 79 : fare;

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Cancel Ticket</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{busName}</Text>
          <Text style={styles.subText}>Ticket ID: {ticketId}</Text>
          <Text style={styles.subText}>Original Fare: ₹{fare}</Text>
          <Text style={styles.greenText}>Refund Amount: ₹{refund}</Text>
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: '#DC2626' }]}
            onPress={() => {
              cancelTicket(ticketId);
              navigation.replace('CancelSuccess', { refund });
            }}
          >
            <Text style={styles.btnText}>Confirm Cancellation &amp; Refund</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function CancelSuccessScreen({
  route,
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'CancelSuccess'>): React.JSX.Element {
  return (
    <SafeAreaView style={styles.root}>
      <View style={[styles.scroll, { alignItems: 'center', marginTop: 40 }]}>
        <Text style={styles.greenText}>✓ Ticket Cancelled · Refund Initiated</Text>
        <Text style={styles.fareBig}>₹{route.params.refund}</Text>
        <TouchableOpacity
          style={[styles.btn, { width: '100%' }]}
          onPress={() => navigation.navigate('MainTabs')}
        >
          <Text style={styles.btnText}>Go Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export function ProfilePersonalScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'ProfilePersonal'>): React.JSX.Element {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [location, setLocation] = useState(user.location);

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Personal Information</Text>
        <View style={styles.card}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} />
          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} value={email} onChangeText={setEmail} />
          <Text style={styles.label}>City / Zone</Text>
          <TextInput style={styles.input} value={location} onChangeText={setLocation} />
          <TouchableOpacity
            style={styles.btn}
            onPress={() => {
              updateProfile({ name, email, location });
              navigation.goBack();
            }}
          >
            <Text style={styles.btnText}>Save Personal Details</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function ProfilePaymentScreen(): React.JSX.Element {
  const { user, savedPayments, topUpWallet, addPaymentMethod } = useAuth();
  const [newUpi, setNewUpi] = useState('');

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Payment &amp; Wallet</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>BSRTC Wallet</Text>
          <Text style={styles.fareBig}>₹{user.walletBalance.toFixed(2)}</Text>
          <View style={styles.rowGap}>
            {[100, 200, 500].map((amt) => (
              <TouchableOpacity
                key={amt}
                style={styles.chipBtn}
                onPress={() => topUpWallet(amt)}
              >
                <Text style={styles.chipText}>+ ₹{amt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Saved Methods</Text>
          {savedPayments.map((pm) => (
            <Text key={pm.id} style={styles.subText}>
              • {pm.title} ({pm.subtitle})
            </Text>
          ))}
          <TextInput
            style={[styles.input, { marginTop: 12 }]}
            value={newUpi}
            onChangeText={setNewUpi}
            placeholder="Add new UPI ID (e.g. name@ybl)"
          />
          <TouchableOpacity
            style={styles.btn}
            onPress={() => {
              if (newUpi.trim()) {
                addPaymentMethod(newUpi.trim(), 'upi');
                setNewUpi('');
              }
            }}
          >
            <Text style={styles.btnText}>Save UPI ID</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function ProfileSecurityScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'ProfileSecurity'>): React.JSX.Element {
  const { biometricEnabled, setBiometricEnabled, pinEnabled, setPinEnabled, logout } = useAuth();
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Security &amp; Privacy</Text>
        <View style={styles.card}>
          <View style={styles.switchRow}>
            <Text style={styles.cardTitle}>Biometric Lock</Text>
            <Switch value={biometricEnabled} onValueChange={setBiometricEnabled} />
          </View>
          <View style={styles.switchRow}>
            <Text style={styles.cardTitle}>4-Digit App PIN</Text>
            <Switch value={pinEnabled} onValueChange={setPinEnabled} />
          </View>
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: '#DC2626' }]}
            onPress={() => {
              logout();
              navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'Login' }] }));
            }}
          >
            <Text style={styles.btnText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function ProfileSettingsScreen(): React.JSX.Element {
  const { lang, toggleLang, whatsappAlerts, setWhatsappAlerts, busArrivalAlerts, setBusArrivalAlerts } =
    useAuth();
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>App Settings &amp; Alerts</Text>
        <View style={styles.card}>
          <View style={styles.switchRow}>
            <Text style={styles.cardTitle}>Bus Arrival Alerts</Text>
            <Switch value={busArrivalAlerts} onValueChange={setBusArrivalAlerts} />
          </View>
          <View style={styles.switchRow}>
            <Text style={styles.cardTitle}>WhatsApp Updates</Text>
            <Switch value={whatsappAlerts} onValueChange={setWhatsappAlerts} />
          </View>
          <TouchableOpacity style={styles.btn} onPress={toggleLang}>
            <Text style={styles.btnText}>
              Language: {lang === 'en' ? 'English (Switch to हिन्दी)' : 'हिन्दी (Switch to EN)'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function HelpSupportScreen(): React.JSX.Element {
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Help &amp; Support</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>BSRTC 24x7 Toll-Free Helpline</Text>
          <Text style={styles.subText}>Call: 1800-345-6191 · Email: Support@busbihar.in</Text>
          <Text style={styles.subText}>WhatsApp Support: +91 9123500256</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgCanvas },
  scroll: { padding: Spacing.lg, paddingBottom: 40 },
  headerTitle: { fontSize: 20, fontWeight: '800', color: Colors.primary, marginBottom: 14 },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 14,
  },
  cardTitle: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary },
  subText: { fontSize: 12, color: Colors.textSecondary, marginTop: 4 },
  fareBig: { fontSize: 18, fontWeight: '800', color: Colors.primary, marginTop: 8 },
  greenText: { fontSize: 13, fontWeight: '700', color: '#16A34A', marginTop: 6 },
  errorText: { fontSize: 12, fontWeight: '600', color: '#DC2626', marginBottom: 6 },
  label: { fontSize: 12, fontWeight: '600', color: Colors.textSecondary, marginTop: 10, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radii.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: Colors.textPrimary,
    backgroundColor: '#FAF8FE',
  },
  rowGap: { flexDirection: 'row', gap: 8, marginTop: 8 },
  chipBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  chipBtnActive: { backgroundColor: Colors.primaryLight, borderColor: Colors.primary },
  chipText: { fontSize: 12, fontWeight: '700', color: Colors.textSecondary },
  chipTextActive: { color: Colors.primary },
  btn: {
    marginTop: 12,
    backgroundColor: Colors.primary,
    borderRadius: Radii.pill,
    paddingVertical: 13,
    alignItems: 'center',
  },
  btnText: { color: Colors.surface, fontWeight: '700', fontSize: 13 },
  outlineBtn: {
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: Radii.pill,
    paddingVertical: 10,
    alignItems: 'center',
  },
  outlineBtnText: { color: Colors.primary, fontWeight: '700', fontSize: 12 },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  stepDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotActive: { backgroundColor: '#166534' },
  stepDotText: { color: '#FFF', fontSize: 12, fontWeight: '800' },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
});
