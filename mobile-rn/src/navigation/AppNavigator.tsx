import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SplashScreen, LoginScreen, OtpScreen } from '../screens/AuthScreens';
import { HomeScreen } from '../screens/HomeScreen';
import {
  BusListScreen,
  SeatSelectionScreen,
  QrTicketScreen,
  LiveTrackingScreen,
  MyTicketsScreen,
  ProfileScreen,
  EPassScreen,
} from '../screens/BookingAndTrackingScreens';
import {
  AnnouncementsScreen,
  CancelSuccessScreen,
  CancelSummaryScreen,
  EPassApplyScreen,
  EPassDetailScreen,
  HelpSupportScreen,
  NearbyStopsScreen,
  PassengerDetailsScreen,
  PaymentScreen,
  ProcessingGatewayScreen,
  ProcessingPurchaseScreen,
  ProfilePaymentScreen,
  ProfilePersonalScreen,
  ProfileSecurityScreen,
  ProfileSettingsScreen,
  TrackBusEntryScreen,
} from '../screens/ExtraScreens';
import { Colors } from '../theme/tokens';

export interface BookingParams {
  busName: string;
  busNumber: string;
  fare: number;
  mode: 'local' | 'interstate';
  seats?: string[];
  from: string;
  to: string;
}

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Otp: { mobile: string };
  MainTabs: undefined;
  BusList: { mode: 'local' | 'interstate'; filter?: string };
  SelectSeats: { busId: string };
  PassengerDetails: BookingParams;
  Payment: BookingParams & { passengerName: string };
  ProcessingGateway: BookingParams & { passengerName: string };
  ProcessingPurchase: BookingParams & { passengerName: string };
  QrTicket: { busName: string; fare: number; seats?: string[]; ticketId?: string };
  LiveTracking: undefined;
  TrackBusEntry: undefined;
  NearbyStops: undefined;
  Announcements: undefined;
  EPass: undefined;
  EPassApply: undefined;
  EPassDetail: {
    id: string;
    title: string;
    validTill: string;
    holderName: string;
    passNumber: string;
  };
  CancelSummary: { ticketId: string; busName: string; fare: number };
  CancelSuccess: { refund: number };
  ProfilePersonal: undefined;
  ProfilePayment: undefined;
  ProfileSecurity: undefined;
  ProfileSettings: undefined;
  HelpSupport: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function MainTabs(): React.JSX.Element {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textPrimary,
        tabBarStyle: {
          height: 64,
          borderRadius: 32,
          marginHorizontal: 16,
          marginBottom: 12,
          position: 'absolute',
          backgroundColor: Colors.surface,
          borderTopWidth: 0,
          elevation: 8,
        },
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen
        name="MyTickets"
        component={MyTicketsScreen}
        options={{ title: 'My Tickets' }}
      />
      <Tab.Screen
        name="TrackBus"
        component={LiveTrackingScreen}
        options={{ title: 'Track Bus' }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export function AppNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Otp" component={OtpScreen} />
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="BusList" component={BusListScreen} />
      <Stack.Screen name="SelectSeats" component={SeatSelectionScreen} />
      <Stack.Screen name="PassengerDetails" component={PassengerDetailsScreen} />
      <Stack.Screen name="Payment" component={PaymentScreen} />
      <Stack.Screen name="ProcessingGateway" component={ProcessingGatewayScreen} />
      <Stack.Screen name="ProcessingPurchase" component={ProcessingPurchaseScreen} />
      <Stack.Screen name="QrTicket" component={QrTicketScreen} />
      <Stack.Screen name="LiveTracking" component={LiveTrackingScreen} />
      <Stack.Screen name="TrackBusEntry" component={TrackBusEntryScreen} />
      <Stack.Screen name="NearbyStops" component={NearbyStopsScreen} />
      <Stack.Screen name="Announcements" component={AnnouncementsScreen} />
      <Stack.Screen name="EPass" component={EPassScreen} />
      <Stack.Screen name="EPassApply" component={EPassApplyScreen} />
      <Stack.Screen name="EPassDetail" component={EPassDetailScreen} />
      <Stack.Screen name="CancelSummary" component={CancelSummaryScreen} />
      <Stack.Screen name="CancelSuccess" component={CancelSuccessScreen} />
      <Stack.Screen name="ProfilePersonal" component={ProfilePersonalScreen} />
      <Stack.Screen name="ProfilePayment" component={ProfilePaymentScreen} />
      <Stack.Screen name="ProfileSecurity" component={ProfileSecurityScreen} />
      <Stack.Screen name="ProfileSettings" component={ProfileSettingsScreen} />
      <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
    </Stack.Navigator>
  );
}
