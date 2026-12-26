import DateTimePicker from "@react-native-community/datetimepicker";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  ArrowUpDown,
  Bell,
  CalendarDays,
  ChevronRight,
  MapPin,
  QrCode,
  Search,
  Star,
  X,
} from "lucide-react-native";
import { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Fonts } from "../../../themes/colors";
import BusSlider from "../../components/BusSlider";
import TicketModal from "../../components/TicketModal";
import WhatsNewSlider from "../../components/WhatsNewSlider";
import { useBooking } from "../../context/BookingContext";
import { DESTINATIONS } from "../../data/mockData";

const QUICK_ROUTES = [
  { from: "Colombo", to: "Kandy" },
  { from: "Colombo", to: "Galle" },
  { from: "Colombo", to: "Jaffna" },
  { from: "Trincomalee", to: "Colombo" },
];

export default function Home() {
  const router = useRouter();
  const { user, searchQuery, setSearchQuery, bookings } = useBooking();

  const [modalVisible, setModalVisible] = useState(false);
  const [cityFilter, setCityFilter] = useState("");
  const [activeField, setActiveField] = useState<"from" | "to" | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showQuickPass, setShowQuickPass] = useState(false);

  const upcomingBookings = useMemo(
    () => bookings.filter((b) => b.status === "confirmed"),
    [bookings],
  );
  const nextTrip = upcomingBookings[0] ?? null;

  const filteredDestinations = useMemo(() => {
    const q = cityFilter.trim().toLowerCase();
    if (!q) return DESTINATIONS;
    return DESTINATIONS.filter((city) => city.toLowerCase().includes(q));
  }, [cityFilter]);

  function openPicker(field: "from" | "to") {
    setActiveField(field);
    setCityFilter("");
    setModalVisible(true);
  }

  function selectDestination(name: string) {
    setSearchQuery((prev) => ({
      ...prev,
      [activeField === "from" ? "from" : "to"]: name,
    }));
    setModalVisible(false);
    setActiveField(null);
  }

  function swapLocations() {
    if (!searchQuery.to) return;
    setSearchQuery((prev) => ({
      ...prev,
      from: prev.to,
      to: prev.from,
    }));
  }

  function setQuickDate(offsetDays: number) {
    const next = new Date();
    next.setDate(next.getDate() + offsetDays);
    setSearchQuery((prev) => ({ ...prev, date: next }));
  }

  function isSameDay(a: Date, offsetDays: number) {
    const target = new Date();
    target.setDate(target.getDate() + offsetDays);
    return (
      a.getFullYear() === target.getFullYear() &&
      a.getMonth() === target.getMonth() &&
      a.getDate() === target.getDate()
    );
  }

  function onDateChange(_event: any, selected?: Date) {
    if (Platform.OS === "android") {
      setShowDatePicker(false);
    }
    if (selected) {
      setSearchQuery((prev) => ({ ...prev, date: selected }));
    }
  }

  function searchBuses() {
    router.push("/(tabs)/explore");
  }

  const formattedDate = searchQuery.date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const isToday = isSameDay(searchQuery.date, 0);
  const isTomorrow = isSameDay(searchQuery.date, 1);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["rgba(225, 29, 72, 0.16)", "rgba(11, 12, 16, 0)"]}
        style={styles.topGlow}
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Top Header */}
          <View style={styles.topSection}>
            <View style={styles.topSectionLogoContainer}>
              <Image
                source={require("../../../assets/logo.png")}
                style={styles.logoImage}
              />
              <View>
                <Text style={styles.logoTextInner}>Komban</Text>
                <View style={styles.pointsRow}>
                  <Star
                    color={Colors.highlighter}
                    size={11}
                    fill={Colors.highlighter}
                  />
                  <Text style={styles.greetingText}>
                    {user.name} • {user.loyaltyPoints.toLocaleString()} pts
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.rightIcons}>
              <TouchableOpacity
                style={styles.bellIconContainer}
                onPress={() => setShowNotifications(true)}
                activeOpacity={0.8}
              >
                <Bell color={Colors.textPrimary} size={19} />
                {upcomingBookings.length > 0 ? (
                  <View style={styles.badgeDot} />
                ) : null}
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => router.push("/(tabs)/profile")}
                activeOpacity={0.8}
              >
                <Image
                  source={require("../../../assets/profile.jpeg")}
                  style={styles.profileImage}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Hero */}
          <View style={styles.heroContainer}>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>Sri Lanka Express Network</Text>
            </View>
            <Text style={styles.heroTitle}>Where are you heading?</Text>
            <Text style={styles.heroSubtitle}>
              Book verified Volvo & Scania luxury coaches across the island.
            </Text>
          </View>

          {/* Search Card */}
          <View style={styles.searchCard}>
            <View style={styles.locationBar}>
              <View style={styles.routeTimeline}>
                <View style={styles.dotFrom} />
                <View style={styles.timelineDash} />
                <View style={styles.dotTo} />
              </View>

              <View style={styles.routeInputs}>
                <Pressable
                  onPress={() => openPicker("from")}
                  style={styles.cityPressable}
                >
                  <Text style={styles.inputLabel}>From</Text>
                  <Text style={styles.locationTextWrap}>
                    {searchQuery.from || "Select origin"}
                  </Text>
                </Pressable>

                <View style={styles.divider} />

                <Pressable
                  onPress={() => openPicker("to")}
                  style={styles.cityPressable}
                >
                  <Text style={styles.inputLabel}>To</Text>
                  <Text
                    style={[
                      styles.locationTextWrap,
                      !searchQuery.to && styles.placeholderText,
                    ]}
                  >
                    {searchQuery.to || "All destinations"}
                  </Text>
                </Pressable>
              </View>

              <TouchableOpacity
                style={styles.locationButton}
                onPress={swapLocations}
                activeOpacity={0.8}
              >
                <ArrowUpDown color={Colors.textWhite} size={17} />
              </TouchableOpacity>
            </View>

            {/* Date Row */}
            <Pressable
              onPress={() => setShowDatePicker(true)}
              style={styles.dateRow}
            >
              <View style={styles.dateLeft}>
                <View style={styles.calendarIconBox}>
                  <CalendarDays color={Colors.secondary} size={18} />
                </View>
                <View>
                  <Text style={styles.inputLabel}>Departure Date</Text>
                  <Text style={styles.dateText}>{formattedDate}</Text>
                </View>
              </View>
              <View style={styles.quickDateRow}>
                <TouchableOpacity
                  style={[
                    styles.quickDateChip,
                    isToday && styles.quickDateChipActive,
                  ]}
                  onPress={() => setQuickDate(0)}
                >
                  <Text
                    style={[
                      styles.quickDateText,
                      isToday && styles.quickDateTextActive,
                    ]}
                  >
                    Today
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.quickDateChip,
                    isTomorrow && styles.quickDateChipActive,
                  ]}
                  onPress={() => setQuickDate(1)}
                >
                  <Text
                    style={[
                      styles.quickDateText,
                      isTomorrow && styles.quickDateTextActive,
                    ]}
                  >
                    Tomorrow
                  </Text>
                </TouchableOpacity>
              </View>
            </Pressable>

            <TouchableOpacity onPress={searchBuses} activeOpacity={0.88}>
              <LinearGradient
                colors={[Colors.secondary, Colors.secondaryLight]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.searchButton}
              >
                <Search color={Colors.textWhite} size={18} />
                <Text style={styles.searchButtonText}>Search Coaches</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Quick 1-Tap Routes */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickRoutesScroll}
          >
            {QUICK_ROUTES.map((route) => (
              <TouchableOpacity
                key={`${route.from}-${route.to}`}
                style={styles.quickRouteChip}
                onPress={() => {
                  setSearchQuery((prev) => ({
                    ...prev,
                    from: route.from,
                    to: route.to,
                  }));
                  router.push("/(tabs)/explore");
                }}
                activeOpacity={0.8}
              >
                <Text style={styles.quickRouteText}>
                  {route.from} → {route.to}
                </Text>
                <ChevronRight color={Colors.textSecondary} size={14} />
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Next Upcoming Trip Banner */}
          {nextTrip ? (
            <TouchableOpacity
              style={styles.nextTripCard}
              onPress={() => setShowQuickPass(true)}
              activeOpacity={0.86}
            >
              <View style={styles.nextTripLeft}>
                <View style={styles.nextTripBadge}>
                  <Text style={styles.nextTripBadgeText}>NEXT TRIP</Text>
                </View>
                <Text style={styles.nextTripRoute}>
                  {nextTrip.from} → {nextTrip.to}
                </Text>
                <Text style={styles.nextTripMeta}>
                  {nextTrip.date} • {nextTrip.departureTime} • Seats{" "}
                  {nextTrip.seats.join(", ")}
                </Text>
              </View>
              <View style={styles.passBtn}>
                <QrCode color={Colors.textWhite} size={18} />
                <Text style={styles.passBtnText}>Pass</Text>
              </View>
            </TouchableOpacity>
          ) : null}

          <BusSlider />
          <WhatsNewSlider />
        </ScrollView>

        {showDatePicker && (
          <DateTimePicker
            value={searchQuery.date}
            mode="date"
            minimumDate={new Date()}
            display="default"
            onChange={onDateChange}
          />
        )}
      </SafeAreaView>

      {/* City Picker Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                Select {activeField === "from" ? "Origin" : "Destination"}
              </Text>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={styles.modalCloseIcon}
              >
                <X color={Colors.textPrimary} size={18} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalSearchBox}>
              <Search color={Colors.textSecondary} size={16} />
              <TextInput
                value={cityFilter}
                onChangeText={setCityFilter}
                placeholder="Search city..."
                placeholderTextColor={Colors.textMuted}
                style={styles.modalSearchInput}
              />
            </View>

            {activeField === "to" ? (
              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => selectDestination("")}
              >
                <MapPin color={Colors.info} size={16} />
                <Text style={[styles.modalItemText, { color: Colors.info }]}>
                  All Destinations
                </Text>
              </TouchableOpacity>
            ) : null}

            <FlatList
              data={filteredDestinations}
              keyExtractor={(i) => i}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => selectDestination(item)}
                >
                  <MapPin color={Colors.secondary} size={16} />
                  <Text style={styles.modalItemText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>

      {/* Notifications Modal */}
      <Modal
        visible={showNotifications}
        animationType="fade"
        transparent
        onRequestClose={() => setShowNotifications(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Notifications</Text>
              <TouchableOpacity
                onPress={() => setShowNotifications(false)}
                style={styles.modalCloseIcon}
              >
                <X color={Colors.textPrimary} size={18} />
              </TouchableOpacity>
            </View>

            <View style={styles.notifCard}>
              <Text style={styles.notifTitle}>
                {upcomingBookings.length} Upcoming Trip
                {upcomingBookings.length === 1 ? "" : "s"}
              </Text>
              <Text style={styles.notifBody}>
                Your e-boarding passes are ready in the Tickets tab. Arrive 15
                minutes before departure.
              </Text>
            </View>
            <View style={styles.notifCard}>
              <Text style={styles.notifTitle}>Promo Code KOMBAN10</Text>
              <Text style={styles.notifBody}>
                Enjoy 10% off your next Luxury AC Volvo or Scania booking.
              </Text>
            </View>
          </View>
        </View>
      </Modal>

      <TicketModal
        visible={showQuickPass}
        booking={nextTrip}
        onClose={() => setShowQuickPass(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  topGlow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 260,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  topSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  topSectionLogoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logoImage: {
    width: 44,
    height: 28,
    resizeMode: "contain",
  },
  logoTextInner: {
    color: Colors.textPrimary,
    fontFamily: Fonts.extraBold,
    fontSize: 18,
  },
  pointsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 1,
  },
  greetingText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.medium,
  },
  rightIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  bellIconContainer: {
    backgroundColor: Colors.surfaceElevated,
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  badgeDot: {
    position: "absolute",
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.secondary,
  },
  profileImage: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: Colors.secondary,
  },
  heroContainer: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 14,
  },
  heroBadge: {
    alignSelf: "flex-start",
    backgroundColor: Colors.highlighterSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    marginBottom: 8,
  },
  heroBadgeText: {
    color: Colors.highlighter,
    fontSize: 11,
    fontFamily: Fonts.bold,
  },
  heroTitle: {
    color: Colors.textPrimary,
    fontSize: 28,
    fontFamily: Fonts.extraBold,
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontFamily: Fonts.regular,
    marginTop: 4,
  },
  searchCard: {
    marginHorizontal: 16,
    backgroundColor: Colors.primaryCard,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    gap: 12,
  },
  locationBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  routeTimeline: {
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    paddingVertical: 6,
  },
  dotFrom: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.success,
  },
  timelineDash: {
    width: 1.5,
    height: 30,
    backgroundColor: Colors.borderStrong,
    marginVertical: 4,
  },
  dotTo: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.secondary,
  },
  routeInputs: {
    flex: 1,
  },
  cityPressable: {
    paddingVertical: 3,
  },
  inputLabel: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontFamily: Fonts.semiBold,
  },
  locationTextWrap: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontFamily: Fonts.bold,
    marginTop: 2,
  },
  placeholderText: {
    color: Colors.textMuted,
    fontFamily: Fonts.semiBold,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderSubtle,
    marginVertical: 8,
  },
  locationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.secondary,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },
  dateRow: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    paddingVertical: 11,
    paddingHorizontal: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  dateLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  calendarIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: Colors.secondarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  dateText: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontFamily: Fonts.bold,
    marginTop: 2,
  },
  quickDateRow: {
    flexDirection: "row",
    gap: 6,
  },
  quickDateChip: {
    backgroundColor: "rgba(255,255,255,0.06)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "transparent",
  },
  quickDateChipActive: {
    backgroundColor: Colors.secondarySoft,
    borderColor: Colors.secondary,
  },
  quickDateText: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontFamily: Fonts.semiBold,
  },
  quickDateTextActive: {
    color: Colors.secondary,
    fontFamily: Fonts.bold,
  },
  searchButton: {
    height: 52,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  searchButtonText: {
    color: Colors.textWhite,
    fontFamily: Fonts.bold,
    fontSize: 16,
  },
  quickRoutesScroll: {
    paddingHorizontal: 16,
    gap: 8,
    marginTop: 14,
  },
  quickRouteChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.primaryCard,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  quickRouteText: {
    color: Colors.textPrimary,
    fontSize: 12,
    fontFamily: Fonts.semiBold,
  },
  nextTripCard: {
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: Colors.primaryCard,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  nextTripLeft: {
    flex: 1,
  },
  nextTripBadge: {
    alignSelf: "flex-start",
    backgroundColor: Colors.successSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 5,
  },
  nextTripBadgeText: {
    color: Colors.success,
    fontSize: 10,
    fontFamily: Fonts.extraBold,
    letterSpacing: 0.5,
  },
  nextTripRoute: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
  nextTripMeta: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.regular,
    marginTop: 2,
  },
  passBtn: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  passBtnText: {
    color: Colors.textWhite,
    fontSize: 11,
    fontFamily: Fonts.bold,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: Colors.primaryCard,
    padding: 20,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: "72%",
    borderTopWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  modalTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontFamily: Fonts.extraBold,
  },
  modalCloseIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.surfaceElevated,
    alignItems: "center",
    justifyContent: "center",
  },
  modalSearchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  modalSearchInput: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: 14,
    fontFamily: Fonts.regular,
  },
  modalItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSubtle,
  },
  modalItemText: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontFamily: Fonts.semiBold,
  },
  notifCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  notifTitle: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontFamily: Fonts.bold,
    marginBottom: 4,
  },
  notifBody: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontFamily: Fonts.regular,
    lineHeight: 18,
  },
});
