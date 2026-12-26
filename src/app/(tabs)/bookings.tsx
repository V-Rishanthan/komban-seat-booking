import { useRouter } from "expo-router";
import {
  Bus,
  Calendar,
  Clock,
  MapPin,
  QrCode,
  Ticket,
} from "lucide-react-native";
import { useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Fonts } from "../../../themes/colors";
import TicketModal from "../../components/TicketModal";
import { useBooking } from "../../context/BookingContext";
import { BookingRecord } from "../../data/mockData";

export default function Bookings() {
  const router = useRouter();
  const { bookings, cancelBooking, setSearchQuery } = useBooking();
  const [selectedTab, setSelectedTab] = useState<
    "upcoming" | "past" | "cancelled"
  >("upcoming");
  const [activeTicket, setActiveTicket] = useState<BookingRecord | null>(null);

  const counts = useMemo(
    () => ({
      upcoming: bookings.filter((b) => b.status === "confirmed").length,
      past: bookings.filter((b) => b.status === "completed").length,
      cancelled: bookings.filter((b) => b.status === "cancelled").length,
    }),
    [bookings],
  );

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      if (selectedTab === "upcoming") return booking.status === "confirmed";
      if (selectedTab === "past") return booking.status === "completed";
      return booking.status === "cancelled";
    });
  }, [bookings, selectedTab]);

  const getStatusColor = (status: BookingRecord["status"]) => {
    switch (status) {
      case "confirmed":
        return Colors.success;
      case "completed":
        return Colors.info;
      case "cancelled":
        return Colors.secondary;
    }
  };

  const handleCancel = (item: BookingRecord) => {
    Alert.alert(
      "Cancel Booking",
      `Cancel seats ${item.seats.join(", ")} for ${item.from} → ${item.to}?`,
      [
        { text: "Keep Ticket", style: "cancel" },
        {
          text: "Cancel Booking",
          style: "destructive",
          onPress: () => cancelBooking(item.id),
        },
      ],
    );
  };

  const handleBookAgain = (item: BookingRecord) => {
    setSearchQuery((prev) => ({
      ...prev,
      from: item.from,
      to: item.to,
    }));
    router.push("/(tabs)/explore");
  };

  const renderBookingCard = ({ item }: { item: BookingRecord }) => {
    const statusColor = getStatusColor(item.status);
    return (
      <View style={styles.bookingCard}>
        <View style={styles.cardHeader}>
          <View style={styles.operatorContainer}>
            <Bus color={Colors.secondary} size={16} />
            <Text style={styles.operatorName}>{item.operator}</Text>
          </View>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: `${statusColor}22` },
            ]}
          >
            <Text style={[styles.statusText, { color: statusColor }]}>
              {item.status.toUpperCase()}
            </Text>
          </View>
        </View>

        <View style={styles.routeContainer}>
          <View style={styles.locationInfo}>
            <MapPin color={Colors.success} size={14} />
            <Text style={styles.locationText}>{item.from}</Text>
          </View>
          <Text style={styles.arrowText}>→</Text>
          <View style={styles.locationInfo}>
            <MapPin color={Colors.secondary} size={14} />
            <Text style={styles.locationText}>{item.to}</Text>
          </View>
        </View>

        <View style={styles.dateTimeContainer}>
          <View style={styles.dateTimeItem}>
            <Calendar color={Colors.textSecondary} size={14} />
            <Text style={styles.dateTimeText}>{item.date}</Text>
          </View>
          <View style={styles.dateTimeItem}>
            <Clock color={Colors.textSecondary} size={14} />
            <Text style={styles.dateTimeText}>{item.departureTime}</Text>
          </View>
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Coach</Text>
            <Text style={styles.detailValue}>{item.busNumber}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Seats</Text>
            <Text style={[styles.detailValue, { color: Colors.highlighter }]}>
              {item.seats.join(", ")}
            </Text>
          </View>
          <View style={[styles.detailRow, { marginBottom: 0 }]}>
            <Text style={styles.detailLabel}>Reference</Text>
            <Text style={styles.detailValue}>{item.bookingRef}</Text>
          </View>
        </View>

        <View style={styles.footerContainer}>
          <View>
            <Text style={styles.priceLabel}>Total Paid</Text>
            <Text style={styles.priceValue}>
              LKR {item.totalPrice.toLocaleString()}
            </Text>
          </View>

          <View style={styles.actionButtons}>
            {item.status === "confirmed" ? (
              <>
                <TouchableOpacity
                  style={styles.downloadButton}
                  onPress={() => setActiveTicket(item)}
                >
                  <QrCode color={Colors.textWhite} size={15} />
                  <Text style={styles.downloadButtonText}>View Pass</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => handleCancel(item)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
              </>
            ) : null}

            {item.status === "completed" ? (
              <TouchableOpacity
                style={styles.rebookButton}
                onPress={() => handleBookAgain(item)}
              >
                <Text style={styles.rebookButtonText}>Book Again</Text>
              </TouchableOpacity>
            ) : null}

            {item.status === "cancelled" ? (
              <TouchableOpacity
                style={styles.rebookButton}
                onPress={() => handleBookAgain(item)}
              >
                <Text style={styles.rebookButtonText}>Rebook Route</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Tickets</Text>
        <Text style={styles.headerSubtitle}>
          {bookings.length} total booking{bookings.length === 1 ? "" : "s"}
        </Text>
      </View>

      <View style={styles.tabContainer}>
        {(["upcoming", "past", "cancelled"] as const).map((tab) => {
          const active = selectedTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, active && styles.activeTab]}
              onPress={() => setSelectedTab(tab)}
            >
              <Text style={[styles.tabText, active && styles.activeTabText]}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)} ({counts[tab]})
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {filteredBookings.length > 0 ? (
        <FlatList
          data={filteredBookings}
          renderItem={renderBookingCard}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ticket color={Colors.textSecondary} size={56} />
          <Text style={styles.emptyTitle}>No {selectedTab} tickets</Text>
          <Text style={styles.emptyText}>
            Reserve a seat on any express coach and your digital boarding pass
            will appear here.
          </Text>
          <TouchableOpacity
            style={styles.bookButton}
            onPress={() => router.push("/(tabs)/explore")}
          >
            <Text style={styles.bookButtonText}>Explore Coaches</Text>
          </TouchableOpacity>
        </View>
      )}

      <TicketModal
        visible={Boolean(activeTicket)}
        booking={activeTicket}
        onClose={() => setActiveTicket(null)}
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
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 26,
    fontFamily: Fonts.extraBold,
  },
  headerSubtitle: {
    color: Colors.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginBottom: 14,
    gap: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: Colors.primaryCard,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  activeTab: {
    backgroundColor: Colors.secondary,
    borderColor: Colors.secondary,
  },
  tabText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  activeTabText: {
    color: Colors.textWhite,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 112,
  },
  bookingCard: {
    backgroundColor: Colors.primaryCard,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  operatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  operatorName: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusText: {
    fontSize: 10,
    fontFamily: Fonts.extraBold,
    letterSpacing: 0.4,
  },
  routeContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginBottom: 12,
    paddingVertical: 12,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 14,
  },
  locationInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  locationText: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
  arrowText: {
    color: Colors.secondary,
    fontSize: 18,
    fontFamily: Fonts.extraBold,
  },
  dateTimeContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  dateTimeItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  dateTimeText: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontFamily: Fonts.semiBold,
  },
  detailsContainer: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  detailLabel: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  detailValue: {
    color: Colors.textPrimary,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  footerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  priceLabel: {
    color: Colors.textSecondary,
    fontSize: 11,
  },
  priceValue: {
    color: Colors.textPrimary,
    fontSize: 17,
    fontFamily: Fonts.extraBold,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 8,
  },
  downloadButton: {
    backgroundColor: Colors.success,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  downloadButtonText: {
    color: Colors.textWhite,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  cancelButton: {
    backgroundColor: Colors.secondarySoft,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.secondary,
  },
  cancelButtonText: {
    color: Colors.secondary,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  rebookButton: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  rebookButtonText: {
    color: Colors.textWhite,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
    paddingBottom: 90,
  },
  emptyTitle: {
    color: Colors.textPrimary,
    fontSize: 19,
    fontFamily: Fonts.extraBold,
    marginTop: 14,
    marginBottom: 6,
  },
  emptyText: {
    color: Colors.textSecondary,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 19,
    marginBottom: 20,
  },
  bookButton: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 14,
  },
  bookButtonText: {
    color: Colors.textWhite,
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
});
