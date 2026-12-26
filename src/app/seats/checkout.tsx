import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  QrCode,
  ShieldCheck,
  Tag,
  Wallet,
} from "lucide-react-native";
import { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Fonts } from "../../../themes/colors";
import TicketModal from "../../components/TicketModal";
import { useBooking } from "../../context/BookingContext";
import { BookingRecord, PROMO_OFFERS } from "../../data/mockData";

const PAYMENT_METHODS = [
  { id: "Visa •••• 4821", label: "Visa Card (•••• 4821)", icon: CreditCard },
  { id: "LankaQR", label: "LankaQR Instant Pay", icon: QrCode },
  { id: "Komban Wallet", label: "Komban Wallet", icon: Wallet },
];

export default function Checkout() {
  const router = useRouter();
  const {
    user,
    pendingCheckout,
    getBusById,
    appliedPromoCode,
    setAppliedPromoCode,
    confirmBooking,
  } = useBooking();

  const bus = pendingCheckout ? getBusById(pendingCheckout.busId) : undefined;

  const [passengerName, setPassengerName] = useState(user.name);
  const [passengerPhone, setPassengerPhone] = useState(user.phone);
  const [promoInput, setPromoInput] = useState(appliedPromoCode ?? "");
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0].id);
  const [confirmedTicket, setConfirmedTicket] = useState<BookingRecord | null>(
    null,
  );

  const activeOffer = useMemo(
    () =>
      PROMO_OFFERS.find(
        (p) => p.code.toUpperCase() === promoInput.trim().toUpperCase(),
      ),
    [promoInput],
  );

  if (!pendingCheckout || !bus) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyTitle}>No seats selected</Text>
          <TouchableOpacity
            style={styles.backHomeBtn}
            onPress={() => router.replace("/(tabs)/explore")}
          >
            <Text style={styles.backHomeText}>Browse Coaches</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const baseFare = pendingCheckout.seats.length * bus.price;
  const discountAmount = activeOffer
    ? Math.round((baseFare * activeOffer.discountPercent) / 100)
    : 0;
  const serviceFee = 100;
  const totalAmount = Math.max(0, baseFare - discountAmount + serviceFee);

  const handlePay = () => {
    const ticket = confirmBooking({
      bus,
      seats: pendingCheckout.seats,
      boardingPoint: pendingCheckout.boardingPoint,
      droppingPoint: pendingCheckout.droppingPoint,
      date: pendingCheckout.date,
      passengerName: passengerName.trim() || user.name,
      passengerPhone: passengerPhone.trim() || user.phone,
      paymentMethod,
      totalPrice: totalAmount,
      discountAmount,
    });
    if (activeOffer) {
      setAppliedPromoCode(null);
    }
    setConfirmedTicket(ticket);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.iconBtn}
          activeOpacity={0.8}
        >
          <ArrowLeft color={Colors.textPrimary} size={20} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Trip Summary */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Trip Summary</Text>
          <Text style={styles.routeTitle}>
            {bus.from} → {bus.to}
          </Text>
          <Text style={styles.routeMeta}>
            {pendingCheckout.date} • {bus.departure} • {bus.operator}
          </Text>

          <View style={styles.seatTags}>
            {pendingCheckout.seats.map((seat) => (
              <View key={seat} style={styles.seatTag}>
                <Text style={styles.seatTagText}>Seat {seat}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Passenger Details */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Passenger Details</Text>
          <Text style={styles.inputLabel}>Full Name</Text>
          <TextInput
            value={passengerName}
            onChangeText={setPassengerName}
            style={styles.input}
            placeholder="Passenger name"
            placeholderTextColor={Colors.textMuted}
          />
          <Text style={[styles.inputLabel, { marginTop: 12 }]}>
            Mobile Number (for E-Ticket)
          </Text>
          <TextInput
            value={passengerPhone}
            onChangeText={setPassengerPhone}
            style={styles.input}
            placeholder="+94 76 346 8914"
            placeholderTextColor={Colors.textMuted}
            keyboardType="phone-pad"
          />
        </View>

        {/* Promo Code */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Promo Code</Text>
          <View style={styles.promoRow}>
            <Tag color={Colors.highlighter} size={16} />
            <TextInput
              value={promoInput}
              onChangeText={setPromoInput}
              placeholder="Enter KOMBAN10 or WEEKEND15"
              placeholderTextColor={Colors.textMuted}
              autoCapitalize="characters"
              style={styles.promoInput}
            />
            {activeOffer ? (
              <CheckCircle2 color={Colors.success} size={18} />
            ) : null}
          </View>
          {activeOffer ? (
            <Text style={styles.promoAppliedText}>
              {activeOffer.discountPercent}% discount applied!
            </Text>
          ) : null}
        </View>

        {/* Payment Method */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Payment Method</Text>
          <View style={styles.methodsList}>
            {PAYMENT_METHODS.map((method) => {
              const Icon = method.icon;
              const active = paymentMethod === method.id;
              return (
                <TouchableOpacity
                  key={method.id}
                  style={[styles.methodRow, active && styles.methodRowActive]}
                  onPress={() => setPaymentMethod(method.id)}
                >
                  <View style={styles.methodLeft}>
                    <Icon
                      color={active ? Colors.secondary : Colors.textSecondary}
                      size={18}
                    />
                    <Text style={styles.methodLabel}>{method.label}</Text>
                  </View>
                  <View
                    style={[styles.radio, active && styles.radioActive]}
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Fare Breakdown */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Fare Breakdown</Text>
          <View style={styles.fareRow}>
            <Text style={styles.fareLabel}>
              Base Fare ({pendingCheckout.seats.length} seat
              {pendingCheckout.seats.length > 1 ? "s" : ""})
            </Text>
            <Text style={styles.fareValue}>
              LKR {baseFare.toLocaleString()}
            </Text>
          </View>
          {discountAmount > 0 ? (
            <View style={styles.fareRow}>
              <Text style={[styles.fareLabel, { color: Colors.success }]}>
                Promo Discount
              </Text>
              <Text style={[styles.fareValue, { color: Colors.success }]}>
                - LKR {discountAmount.toLocaleString()}
              </Text>
            </View>
          ) : null}
          <View style={styles.fareRow}>
            <Text style={styles.fareLabel}>Booking & Insurance Fee</Text>
            <Text style={styles.fareValue}>LKR {serviceFee}</Text>
          </View>
          <View style={styles.totalDivider} />
          <View style={styles.fareRow}>
            <Text style={styles.totalLabel}>Total Payable</Text>
            <Text style={styles.totalValue}>
              LKR {totalAmount.toLocaleString()}
            </Text>
          </View>
        </View>

        <View style={styles.securityNote}>
          <ShieldCheck color={Colors.success} size={16} />
          <Text style={styles.securityText}>
            256-bit encrypted checkout • Instant digital boarding pass
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity onPress={handlePay} activeOpacity={0.88}>
          <LinearGradient
            colors={[Colors.secondary, Colors.secondaryLight]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.payButton}
          >
            <Text style={styles.payButtonText}>
              Confirm & Pay LKR {totalAmount.toLocaleString()}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <TicketModal
        visible={Boolean(confirmedTicket)}
        booking={confirmedTicket}
        onClose={() => {
          setConfirmedTicket(null);
          router.replace("/(tabs)/bookings");
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceElevated,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontFamily: Fonts.extraBold,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 110,
    gap: 14,
  },
  card: {
    backgroundColor: Colors.primaryCard,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  cardHeading: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.bold,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  routeTitle: {
    color: Colors.textPrimary,
    fontSize: 19,
    fontFamily: Fonts.extraBold,
  },
  routeMeta: {
    color: Colors.textSecondary,
    fontSize: 13,
    marginTop: 4,
    marginBottom: 12,
  },
  seatTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  seatTag: {
    backgroundColor: Colors.highlighterSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  seatTagText: {
    color: Colors.highlighter,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  inputLabel: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.semiBold,
    marginBottom: 6,
  },
  input: {
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: 14,
    color: Colors.textPrimary,
    fontSize: 14,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  promoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  promoInput: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
  promoAppliedText: {
    color: Colors.success,
    fontSize: 12,
    fontFamily: Fonts.semiBold,
    marginTop: 8,
  },
  methodsList: {
    gap: 8,
  },
  methodRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.surfaceElevated,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  methodRowActive: {
    borderColor: Colors.secondary,
    backgroundColor: Colors.secondarySoft,
  },
  methodLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  methodLabel: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontFamily: Fonts.semiBold,
  },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: Colors.borderStrong,
  },
  radioActive: {
    borderColor: Colors.secondary,
    backgroundColor: Colors.secondary,
  },
  fareRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  fareLabel: {
    color: Colors.textSecondary,
    fontSize: 13,
  },
  fareValue: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontFamily: Fonts.bold,
  },
  totalDivider: {
    height: 1,
    backgroundColor: Colors.borderSubtle,
    marginVertical: 8,
  },
  totalLabel: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontFamily: Fonts.extraBold,
  },
  totalValue: {
    color: Colors.secondary,
    fontSize: 18,
    fontFamily: Fonts.extraBold,
  },
  securityNote: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 4,
  },
  securityText: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.primaryCard,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
  },
  payButton: {
    height: 54,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  payButtonText: {
    color: Colors.textWhite,
    fontSize: 16,
    fontFamily: Fonts.extraBold,
  },
  emptyWrap: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  emptyTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontFamily: Fonts.bold,
    marginBottom: 16,
  },
  backHomeBtn: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  backHomeText: {
    color: Colors.textWhite,
    fontFamily: Fonts.bold,
  },
});
