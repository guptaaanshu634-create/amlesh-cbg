export type Language = 'en' | 'hi';

export type BookingMode = 'local' | 'interstate';

export type TripType = 'one-way' | 'round-trip' | 'multi-city';

export type ScreenRoute =
  | 'splash'
  | 'login'
  | 'otp'
  | 'home'
  | 'bus-list'
  | 'select-seats'
  | 'passenger-details'
  | 'payment'
  | 'processing-gateway'
  | 'processing-ticket'
  | 'ticket-generated'
  | 'qr-ticket'
  | 'my-tickets'
  | 'track-entry'
  | 'live-tracking'
  | 'nearby-stops'
  | 'announcements'
  | 'e-pass'
  | 'e-pass-apply'
  | 'epass-detail'
  | 'cancel-summary'
  | 'cancel-processing'
  | 'cancel-success'
  | 'profile'
  | 'profile-personal'
  | 'profile-payment'
  | 'profile-security'
  | 'profile-notifications'
  | 'profile-settings'
  | 'help-support'
  | 'notifications';

export type BusFilterType = 'all' | 'pink' | 'ac' | 'express' | 'seat' | 'sleeper';

export type PaymentMethodType = 'upi' | 'wallet' | 'card' | 'cash' | 'phonepe';

export interface UserProfile {
  name: string;
  location: string;
  locationHi: string;
  tier: string;
  phone: string;
  otpPhoneDisplay: string;
  email: string;
  college: string;
  studentId: string;
  gender: 'Male' | 'Female';
  tripsCount: number;
  walletBalance: number;
  loyaltyPoints: number;
  appVersion: string;
}

export interface SavedPaymentMethod {
  id: string;
  type: PaymentMethodType;
  title: string;
  subtitle: string;
  isDefault?: boolean;
}

export interface NotificationPreferences {
  busArrivalAlerts: boolean;
  bookingSms: boolean;
  whatsappUpdates: boolean;
  promotions: boolean;
}

export interface SecuritySettings {
  biometricEnabled: boolean;
  pinEnabled: boolean;
  securityPin: string;
}

export interface LocalBus {
  id: string;
  name: string;
  busNumber: string;
  rating: number;
  busType: string;
  isPink: boolean;
  fare: number;
  currentStop: string;
  currentStopTime: string;
  nextStop: string;
  nextStopTime: string;
  etaText: string;
  etaMins: number;
  distanceKm: string;
  seatsLeft?: number;
  statusLabel?: string;
  crowdLevel?: string;
  speedKmh?: number;
  durationMins?: number;
}

export interface InterstateBus {
  id: string;
  name: string;
  busNumber: string;
  isPink: boolean;
  badge?: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  fromStop: string;
  toStop: string;
  seatsLeft: number;
  seatLayoutLabel: string;
  fare: number;
  amenities: string[];
  driverContact: string;
}

export interface SeatItem {
  id: string;
  row: string;
  col: number;
  status: 'available' | 'booked';
}

export interface ActiveTicket {
  id: string;
  ticketId: string;
  bookingId?: string;
  busName: string;
  busNumber: string;
  isPink: boolean;
  mode: BookingMode;
  from: string;
  to: string;
  currentStop?: string;
  droppingStop?: string;
  journeyTime: string;
  departureTime?: string;
  arrivalTime?: string;
  reportingTime?: string;
  date: string;
  fare: number;
  passengerName: string;
  passengerCount: number;
  seats?: string[];
  seat?: string;
  etaText?: string;
  status: 'Active Journey' | 'Bus Arriving' | 'Booking Confirmed';
  driverContact?: string;
}

export interface HistoryTicket {
  id: string;
  ticketId: string;
  busName: string;
  busNumber: string;
  from: string;
  to: string;
  dateTime: string;
  duration: string;
  paymentStatus: 'Paid' | 'Refund Processed';
  status: 'Completed' | 'Cancelled';
  rating?: number;
  feedbackSubmitted?: boolean;
}

export interface EPassCategory {
  id: string;
  title: string;
  description: string;
  theme: 'purple' | 'pink' | 'orange' | 'green';
  avatarType: 'student' | 'women' | 'senior' | 'divyang';
}

export interface ActivePass {
  id: string;
  title: string;
  validTill: string;
  status: 'Active';
  holderName: string;
  passNumber: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'notification' | 'promotion';
  unread: boolean;
}

export interface PassengerDraft {
  fullName: string;
  mobile: string;
  gender: 'Male' | 'Female';
  emergencyContact: string;
  passengerCount: number;
  coPassengers: string[];
}
