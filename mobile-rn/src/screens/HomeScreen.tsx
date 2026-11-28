import React, { useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { BSRTCLogo } from '../components/BSRTCLogo';
import { useAuth } from '../context/AuthContext';
import { Colors, Radii, Spacing } from '../theme/tokens';

export function HomeScreen(): React.JSX.Element {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { lang, toggleLang, user } = useAuth();
  const [mode, setMode] = useState<'local' | 'interstate'>('local');
  const [localRoute, setLocalRoute] = useState({ from: 'Patna Junction', to: 'Gandhi Maidan' });
  const [interstateRoute, setInterstateRoute] = useState({
    from: 'Patna, Bihar',
    to: 'Delhi, Delhi',
  });
  const [searching, setSearching] = useState(false);

  const handleFindBuses = (filter?: string) => {
    setSearching(true);
    setTimeout(() => {
      setSearching(false);
      navigation.navigate('BusList', { mode, filter });
    }, 350);
  };

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <BSRTCLogo size={38} />
            <View>
              <Text style={styles.greeting}>
                {lang === 'hi' ? `नमस्ते, ${user.name.split(' ')[0]} 👋` : `Hello, ${user.name.split(' ')[0]} 👋`}
              </Text>
              <Text style={styles.location}>
                {lang === 'hi' ? 'पटना, बिहार' : user.location}
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.langBtn} onPress={toggleLang}>
            <Text style={styles.langText}>{lang === 'en' ? 'English ›' : 'हिन्दी ›'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchCard}>
          <View style={styles.tabRow}>
            <TouchableOpacity
              style={[styles.tabBtn, mode === 'local' && styles.tabBtnActive]}
              onPress={() => setMode('local')}
            >
              <Text style={[styles.tabLabel, mode === 'local' && styles.tabLabelActive]}>
                {lang === 'hi' ? 'लोकल बस' : 'Local Bus'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tabBtn, mode === 'interstate' && styles.tabBtnActive]}
              onPress={() => setMode('interstate')}
            >
              <Text style={[styles.tabLabel, mode === 'interstate' && styles.tabLabelActive]}>
                {lang === 'hi' ? 'इंटरस्टेट' : 'Interstate'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.routeHeaderRow}>
            <Text style={styles.routeLabel}>
              {mode === 'local'
                ? `From: ${localRoute.from}  →  To: ${localRoute.to}`
                : `From: ${interstateRoute.from}  →  To: ${interstateRoute.to}`}
            </Text>
            <TouchableOpacity
              onPress={() => {
                if (mode === 'local') {
                  setLocalRoute({ from: localRoute.to, to: localRoute.from });
                } else {
                  setInterstateRoute({ from: interstateRoute.to, to: interstateRoute.from });
                }
              }}
            >
              <Text style={styles.swapText}>⇄ Swap</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.dateLabel}>Journey Date: Today, 12 June 2026</Text>

          <TouchableOpacity
            style={styles.findBtn}
            disabled={searching}
            onPress={() => handleFindBuses()}
          >
            {searching ? (
              <ActivityIndicator color={Colors.surface} />
            ) : (
              <Text style={styles.findBtnText}>
                {mode === 'local' ? 'Find Nearby Buses' : 'Find Interstate Buses'}
              </Text>
            )}
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
          {['All Buses', 'Pink Bus', 'AC Bus', 'Express'].map((chip) => (
            <TouchableOpacity
              key={chip}
              style={styles.filterChip}
              onPress={() =>
                handleFindBuses(chip === 'Pink Bus' ? 'pink' : chip === 'AC Bus' ? 'ac' : undefined)
              }
            >
              <Text style={styles.filterChipText}>{chip}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.pinkBanner}>
          <Text style={styles.pinkTitle}>🌸 Pink Bus Service</Text>
          <Text style={styles.pinkSub}>Safe Travel For Women · Women-only transport</Text>
          <TouchableOpacity style={styles.pinkBtn} onPress={() => handleFindBuses('pink')}>
            <Text style={styles.pinkBtnText}>Find Pink Bus →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.quickRow}>
          {[
            { label: 'Live Tracking', onPress: () => navigation.navigate('TrackBusEntry') },
            { label: 'Nearby Stops', onPress: () => navigation.navigate('NearbyStops') },
            { label: 'e-Pass', onPress: () => navigation.navigate('EPass') },
          ].map((item) => (
            <TouchableOpacity key={item.label} style={styles.qaCard} onPress={item.onPress}>
              <Text style={styles.qaText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.announcement}
          onPress={() => navigation.navigate('Announcements')}
        >
          <Text style={styles.announcementTitle}>📢 Announcements · New</Text>
          <Text style={styles.announcementBody}>
            Heavy traffic near Gandhi Maidan. Buses may get delayed by 5-10 mins (Tap to view)
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgCanvas },
  scroll: { padding: Spacing.lg, paddingBottom: 100 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  greeting: { fontSize: 12, color: Colors.textMuted },
  location: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary },
  langBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, backgroundColor: Colors.surface },
  langText: { fontSize: 12, fontWeight: '700', color: Colors.primary },
  searchCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 12,
  },
  tabRow: { flexDirection: 'row', backgroundColor: '#F3F1F8', borderRadius: Radii.pill, padding: 4, marginBottom: 12 },
  tabBtn: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: Radii.pill },
  tabBtnActive: { backgroundColor: Colors.surface, elevation: 2 },
  tabLabel: { fontSize: 13, fontWeight: '700', color: Colors.textSecondary },
  tabLabelActive: { color: Colors.primary },
  routeHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, gap: 8 },
  routeLabel: { flex: 1, fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  swapText: { fontSize: 12, fontWeight: '700', color: Colors.primary },
  dateLabel: { fontSize: 12, color: Colors.textMuted, marginBottom: 14 },
  findBtn: { backgroundColor: Colors.primary, borderRadius: Radii.pill, paddingVertical: 13, alignItems: 'center' },
  findBtnText: { color: Colors.surface, fontWeight: '700', fontSize: 14 },
  chipScroll: { marginBottom: 14 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: Colors.surface,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 8,
  },
  filterChipText: { fontSize: 12, fontWeight: '700', color: Colors.primary },
  pinkBanner: {
    backgroundColor: Colors.pinkLight,
    borderColor: Colors.pinkBorder,
    borderWidth: 1,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    marginBottom: 16,
  },
  pinkTitle: { fontSize: 16, fontWeight: '800', color: Colors.pink },
  pinkSub: { fontSize: 12, color: Colors.textSecondary, marginVertical: 6 },
  pinkBtn: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.pink,
    borderRadius: Radii.pill,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  pinkBtnText: { color: Colors.surface, fontWeight: '700', fontSize: 12 },
  quickRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  qaCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Radii.md,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  qaText: { fontSize: 12, fontWeight: '700', color: Colors.primary },
  announcement: { backgroundColor: Colors.primary, borderRadius: Radii.lg, padding: Spacing.lg },
  announcementTitle: { color: Colors.surface, fontWeight: '800', fontSize: 14, marginBottom: 4 },
  announcementBody: { color: '#EDE9FE', fontSize: 12, lineHeight: 18 },
});
