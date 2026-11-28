import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { RN_INTERSTATE_BUSES, RN_LOCAL_BUSES } from '../data/busData';
import { useAuth } from '../context/AuthContext';
import { Colors, Radii, Spacing } from '../theme/tokens';

export function BusListScreen({
  route,
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'BusList'>): React.JSX.Element {
  const isLocal = route.params.mode === 'local';
  const rawItems = isLocal ? RN_LOCAL_BUSES : RN_INTERSTATE_BUSES;
  const items =
    route.params.filter === 'pink' ? rawItems.filter((b) => b.isPink) : rawItems;
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(timer);
  }, [route.params.mode, route.params.filter]);

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>
          {isLocal ? 'Select Bus · Local' : 'Interstate Buses'}
        </Text>
        {loading ? (
          <View style={styles.loaderBox}>
            <ActivityIndicator size="large" color={Colors.primary} />
            <Text style={styles.subText}>Fetching live BSRTC schedules...</Text>
          </View>
        ) : (
          items.map((bus) => {
            const handlePress = () => {
              if (isLocal) {
                const lb = bus as (typeof RN_LOCAL_BUSES)[0];
                navigation.navigate('PassengerDetails', {
                  busName: lb.name,
                  busNumber: lb.busNumber,
                  fare: lb.fare,
                  mode: 'local',
                  from: lb.currentStop,
                  to: lb.nextStop,
                });
              } else {
                navigation.navigate('SelectSeats', { busId: bus.id });
              }
            };
            return (
              <TouchableOpacity
                key={bus.id}
                activeOpacity={0.9}
                style={styles.card}
                onPress={handlePress}
              >
                <View style={styles.rowBetween}>
                  <Text style={styles.busTitle}>{bus.name}</Text>
                  <Text style={styles.fare}>₹{bus.fare}</Text>
                </View>
                <Text style={styles.subText}>
                  {isLocal
                    ? `${(bus as (typeof RN_LOCAL_BUSES)[0]).currentStop} → ${(bus as (typeof RN_LOCAL_BUSES)[0]).nextStop}`
                    : `${(bus as (typeof RN_INTERSTATE_BUSES)[0]).departure} → ${(bus as (typeof RN_INTERSTATE_BUSES)[0]).arrival}`}
                </Text>
                <TouchableOpacity
                  style={[styles.btn, bus.isPink && { backgroundColor: Colors.pink }]}
                  onPress={handlePress}
                >
                  <Text style={styles.btnText}>{isLocal ? 'Book Ticket' : 'View Seat'}</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

export function SeatSelectionScreen({
  route,
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'SelectSeats'>): React.JSX.Element {
  const bus =
    RN_INTERSTATE_BUSES.find((b) => b.id === route.params.busId) || RN_INTERSTATE_BUSES[0];
  const [selectedSeats, setSelectedSeats] = useState<string[]>(['B1']);
  const seats = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'D1', 'D2', 'E1', 'E2', 'F1', 'F2'];

  const toggleSeat = (seat: string) => {
    setSelectedSeats((prev) => {
      if (prev.includes(seat)) return prev.filter((s) => s !== seat);
      if (prev.length >= 6) return prev;
      return [...prev, seat];
    });
  };

  const totalFare = bus.fare * selectedSeats.length;

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.scroll}>
        <Text style={styles.headerTitle}>Select Seats · {bus.name}</Text>
        <Text style={styles.subText}>Tap seats to select multiple (up to 6 seats)</Text>
        <View style={styles.seatGrid}>
          {seats.map((seat) => {
            const isSelected = selectedSeats.includes(seat);
            return (
              <TouchableOpacity
                key={seat}
                style={[styles.seatBox, isSelected && styles.seatSelected]}
                onPress={() => toggleSeat(seat)}
              >
                <Text style={[styles.seatText, isSelected && { color: '#FFF' }]}>{seat}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <TouchableOpacity
          style={[styles.btn, selectedSeats.length === 0 && { opacity: 0.45 }]}
          disabled={selectedSeats.length === 0}
          onPress={() =>
            navigation.navigate('PassengerDetails', {
              busName: bus.name,
              busNumber: 'BR01P1254',
              fare: bus.fare,
              mode: 'interstate',
              seats: selectedSeats,
              from: bus.from,
              to: bus.to,
            })
          }
        >
          <Text style={styles.btnText}>
            {selectedSeats.length > 0
              ? `Continue (${selectedSeats.join(', ')}) · ₹${totalFare}`
              : 'Select at least 1 seat'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export function QrTicketScreen({
  route,
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'QrTicket'>): React.JSX.Element {
  const ticketId = route.params.ticketId || 'BSRTC25052409141';
  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.scroll}>
        <Text style={styles.headerTitle}>Your QR Ticket</Text>
        <View style={[styles.card, { alignItems: 'center' }]}>
          <Text style={styles.busTitle}>{route.params.busName}</Text>
          <Text style={styles.subText}>Ticket ID: {ticketId}</Text>
          {route.params.seats && route.params.seats.length > 0 && (
            <Text style={styles.subText}>Seats: {route.params.seats.join(', ')}</Text>
          )}
          <View style={{ marginVertical: 20 }}>
            <QRCode value={ticketId} size={160} color="#16142A" />
          </View>
          <Text style={styles.fare}>Total Fare: ₹{route.params.fare}</Text>
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: '#DC2626', width: '100%' }]}
            onPress={() =>
              navigation.navigate('CancelSummary', {
                ticketId,
                busName: route.params.busName,
                fare: route.params.fare,
              })
            }
          >
            <Text style={styles.btnText}>Cancel Ticket</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

export function LiveTrackingScreen(): React.JSX.Element {
  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.scroll}>
        <Text style={styles.headerTitle}>Live Bus Tracking</Text>
        <View style={styles.card}>
          <Text style={styles.busTitle}>BSRTC Express · BR01PA4587</Text>
          <Text style={styles.subText}>Arriving in 6 mins (1.4 Km away) · Running On Time</Text>
          <Text style={styles.subText}>Patna Junction → Mithapur Bus Stand → Gandhi Maidan</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

export function MyTicketsScreen(): React.JSX.Element {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { activeTickets } = useAuth();

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>My Tickets</Text>
        {activeTickets.map((t) => (
          <View key={t.id} style={styles.card}>
            <Text style={styles.busTitle}>
              {t.busName} · {t.busNumber}
            </Text>
            <Text style={styles.subText}>
              {t.from} → {t.to} · ₹{t.fare}
            </Text>
            <Text style={styles.subText}>Ticket ID: {t.ticketId}</Text>
            <TouchableOpacity
              style={styles.btn}
              onPress={() =>
                navigation.navigate('QrTicket', {
                  busName: t.busName,
                  fare: t.fare,
                  seats: t.seats,
                  ticketId: t.ticketId,
                })
              }
            >
              <Text style={styles.btnText}>View QR Ticket</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

export function ProfileScreen(): React.JSX.Element {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      }),
    );
  };

  const rows: { title: string; screen: keyof RootStackParamList }[] = [
    { title: 'Personal Information', screen: 'ProfilePersonal' },
    { title: 'Payment Methods & Wallet', screen: 'ProfilePayment' },
    { title: 'Security & PIN', screen: 'ProfileSecurity' },
    { title: 'App Settings & Alerts', screen: 'ProfileSettings' },
    { title: 'Help & Support', screen: 'HelpSupport' },
  ];

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>{user.name}</Text>
        <View style={styles.card}>
          <Text style={styles.subText}>
            {user.location} · {user.tier}
          </Text>
          <Text style={styles.subText}>
            My Trips: {user.tripsCount} · Wallet: ₹{user.walletBalance.toFixed(2)} · Points:{' '}
            {user.loyaltyPoints}
          </Text>
        </View>

        <View style={styles.card}>
          {rows.map((r) => (
            <TouchableOpacity
              key={r.title}
              style={styles.menuRow}
              onPress={() => navigation.navigate(r.screen as never)}
            >
              <Text style={styles.menuText}>{r.title}</Text>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.btn, { backgroundColor: '#DC2626' }]}
          onPress={handleLogout}
        >
          <Text style={styles.btnText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

export function EPassScreen(): React.JSX.Element {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { activePasses } = useAuth();

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>e-Pass · Digital Travel Passes</Text>
        {activePasses.map((p) => (
          <TouchableOpacity
            key={p.id}
            style={styles.card}
            onPress={() => navigation.navigate('EPassDetail', p)}
          >
            <Text style={styles.busTitle}>{p.title} · Active</Text>
            <Text style={styles.subText}>
              {p.holderName} ({p.passNumber}) · Valid Till {p.validTill}
            </Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('EPassApply')}
        >
          <Text style={styles.btnText}>Apply Student e-Pass</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgCanvas },
  scroll: { padding: Spacing.lg, paddingBottom: 100 },
  headerTitle: { fontSize: 20, fontWeight: '800', color: Colors.primary, marginBottom: 14 },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 12,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  busTitle: { fontSize: 16, fontWeight: '800', color: Colors.primary },
  fare: { fontSize: 16, fontWeight: '800', color: Colors.textPrimary },
  subText: { fontSize: 12, color: Colors.textSecondary, marginTop: 6 },
  btn: {
    marginTop: 12,
    backgroundColor: Colors.primary,
    borderRadius: Radii.pill,
    paddingVertical: 11,
    alignItems: 'center',
  },
  btnText: { color: Colors.surface, fontWeight: '700', fontSize: 13 },
  seatGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginVertical: 16 },
  seatBox: {
    width: '22%',
    paddingVertical: 14,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    backgroundColor: Colors.surface,
  },
  seatSelected: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  seatText: { fontWeight: '700', color: Colors.textPrimary },
  loaderBox: { paddingVertical: 48, alignItems: 'center', gap: 10 },
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F1F8',
  },
  menuText: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  menuArrow: { fontSize: 18, color: Colors.textMuted },
});
