import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ArrowLeft,
  Bus,
  Disc,
  MapPin,
  Star,
} from "lucide-react-native";
import { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Fonts } from "../../../themes/colors";
import { useBooking } from "../../context/BookingContext";

const STANDARD_ROWS = ["A", "B", "C", "D", "E", "F", "G", "H"];

export default function SeatSelection() {
  const router = useRouter();
  const { busId } = useLocalSearchParams<{ busId?: string }>();
  const { buses, getBusById, searchQuery, setPendingCheckout } = useBooking();

  const bus = (busId ? getBusById(busId) : undefined) ?? buses[0];

  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [boardingPoint, setBoardingPoint] = useState(
    bus.boardingPoints[0] ?? bus.fromTerminal,
  );
  const [droppingPoint, setDroppingPoint] = useState(
    bus.droppingPoints[0] ?? bus.toTerminal,
  );

  const seatRows = useMemo(() => {
    return STANDARD_ROWS.map((row) => ({
      row,
      left: [`${row}1`, `${row}2`],
      right: [`${row}3`, `${row}4`],
    }));
  }, []);

  const rearBench = ["I1", "I2", "I3", "I4", "I5"];

  const toggleSeat = (seatCode: string) => {
    if (bus.bookedSeatIds.includes(seatCode)) return;
    setSelectedSeats((prev) =>
      prev.includes(seatCode)
        ? prev.filter((id) => id !== seatCode)
        : prev.length < 6
          ? [...prev, seatCode]
          : prev,
    );
  };

  const renderSeat = (seatCode: string) => {
    const isBooked = bus.bookedSeatIds.includes(seatCode);
    const isSelected = selectedSeats.includes(seatCode);

    return (
      <TouchableOpacity
        key={seatCode}
        style={[
          styles.seat,
          isBooked && styles.seatBooked,
          isSelected && styles.seatSelected,
        ]}
        onPress={() => toggleSeat(seatCode)}
        disabled={isBooked}
        activeOpacity={0.75}
      >
        <View
          style={[
            styles.seatHeadrest,
            isBooked && styles.headrestBooked,
            isSelected && styles.headrestSelected,
          ]}
        />
        <Text
          style={[
            styles.seatNumber,
            isBooked && styles.seatNumberBooked,
            isSelected && styles.seatNumberSelected,
          ]}
        >
          {seatCode}
        </Text>
      </TouchableOpacity>
    );
  };

  const totalPrice = selectedSeats.length * bus.price;
  const availableCount = bus.totalSeats - bus.bookedSeatIds.length;

  const handleContinue = () => {
    if (selectedSeats.length === 0) return;
    const formattedDate = searchQuery.date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    setPendingCheckout({
      busId: bus.id,
      seats: selectedSeats,
      boardingPoint,
      droppingPoint,
      date: formattedDate,
    });
    router.push("/seats/checkout" as any);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.iconBtn}
          activeOpacity={0.8}
        >
          <ArrowLeft color={Colors.textPrimary} size={20} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Select Seats</Text>
          <Text style={styles.headerSubtitle}>
            {bus.from} → {bus.to} • Max 6 seats
          </Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Route Info */}
        <View style={styles.routeCard}>
          <View style={styles.routeHeader}>
            <View style={styles.operatorContainer}>
              <Bus color={Colors.secondary} size={18} />
              <Text style={styles.operatorName}>{bus.operator}</Text>
            </View>
            <View style={styles.ratingContainer}>
              <Star
                color={Colors.highlighter}
                size={13}
                fill={Colors.highlighter}
              />
              <Text style={styles.ratingText}>{bus.rating.toFixed(1)}</Text>
            </View>
          </View>

          <View style={styles.routeStations}>
            <View style={styles.station}>
              <Text style={styles.stationTerminal}>{bus.fromCode}</Text>
              <Text style={styles.stationTime}>{bus.departure}</Text>
              <Text style={styles.stationName}>{bus.from}</Text>
            </View>

            <View style={styles.routeLineContainer}>
              <View style={styles.routeDot} />
              <View style={styles.routeLine} />
              <Text style={styles.durationText}>{bus.duration}</Text>
              <View style={styles.routeLine} />
              <View style={styles.routeDot} />
            </View>

            <View style={[styles.station, { alignItems: "flex-end" }]}>
              <Text style={styles.stationTerminal}>{bus.toCode}</Text>
              <Text style={styles.stationTime}>{bus.arrival}</Text>
              <Text style={styles.stationName}>{bus.to}</Text>
            </View>
          </View>
        </View>

        {/* Legend & Stats */}
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, styles.legendAvailable]} />
            <Text style={styles.legendText}>Available ({availableCount})</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, styles.legendSelected]} />
            <Text style={styles.legendText}>
              Selected ({selectedSeats.length})
            </Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendBox, styles.legendBooked]} />
            <Text style={styles.legendText}>
              Booked ({bus.bookedSeatIds.length})
            </Text>
          </View>
        </View>

        {/* Coach Deck Diagram */}
        <View style={styles.coachShell}>
          <View style={styles.coachFront}>
            <View style={styles.entranceBadge}>
              <Text style={styles.entranceText}>DOOR</Text>
            </View>
            <Text style={styles.coachDeckLabel}>FRONT • {bus.busClass}</Text>
            <View style={styles.driverWheel}>
              <Disc color={Colors.textSecondary} size={22} />
            </View>
          </View>

          <View style={styles.deckDivider} />

          {seatRows.map(({ row, left, right }) => (
            <View key={row} style={styles.seatRow}>
              <View style={styles.seatPair}>{left.map(renderSeat)}</View>
              <View style={styles.aisleLabelWrap}>
                <Text style={styles.rowLabel}>{row}</Text>
              </View>
              <View style={styles.seatPair}>{right.map(renderSeat)}</View>
            </View>
          ))}

          {/* Rear 5-seat bench */}
          <View style={styles.rearRow}>
            {rearBench.map(renderSeat)}
          </View>
        </View>

        {/* Boarding & Dropping Points */}
        <View style={styles.pointsCard}>
          <Text style={styles.pointsHeading}>Boarding Point</Text>
          <View style={styles.pointsList}>
            {bus.boardingPoints.map((pt) => {
              const active = boardingPoint === pt;
              return (
                <TouchableOpacity
                  key={pt}
                  style={[styles.pointChip, active && styles.pointChipActive]}
                  onPress={() => setBoardingPoint(pt)}
                >
                  <MapPin
                    color={active ? Colors.textWhite : Colors.success}
                    size={14}
                  />
                  <Text
                    style={[
                      styles.pointChipText,
                      active && styles.pointChipTextActive,
                    ]}
                  >
                    {pt}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={[styles.pointsHeading, { marginTop: 14 }]}>
            Dropping Point
          </Text>
          <View style={styles.pointsList}>
            {bus.droppingPoints.map((pt) => {
              const active = droppingPoint === pt;
              return (
                <TouchableOpacity
                  key={pt}
                  style={[styles.pointChip, active && styles.pointChipActive]}
                  onPress={() => setDroppingPoint(pt)}
                >
                  <MapPin
                    color={active ? Colors.textWhite : Colors.secondary}
                    size={14}
                  />
                  <Text
                    style={[
                      styles.pointChipText,
                      active && styles.pointChipTextActive,
                    ]}
                  >
                    {pt}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Sticky Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomBarLeft}>
          <Text style={styles.selectedSeatsText}>
            {selectedSeats.length > 0
              ? `Seats: ${selectedSeats.join(", ")}`
              : "Tap seats to select"}
          </Text>
          <Text style={styles.totalPriceText}>
            LKR {totalPrice.toLocaleString()}
          </Text>
        </View>
        <TouchableOpacity
          style={[
            styles.proceedButton,
            selectedSeats.length === 0 && styles.proceedDisabled,
          ]}
          onPress={handleContinue}
          disabled={selectedSeats.length === 0}
          activeOpacity={0.85}
        >
          <Text style={styles.proceedButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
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
  headerCenter: {
    alignItems: "center",
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontFamily: Fonts.extraBold,
  },
  headerSubtitle: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  scrollContent: {
    paddingBottom: 110,
  },
  routeCard: {
    backgroundColor: Colors.primaryCard,
    marginHorizontal: 16,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  routeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  operatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  operatorName: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontFamily: Fonts.bold,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.highlighterSoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  ratingText: {
    color: Colors.highlighter,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  routeStations: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  station: {
    flex: 1,
  },
  stationTerminal: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontFamily: Fonts.bold,
  },
  stationTime: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontFamily: Fonts.extraBold,
    marginTop: 2,
  },
  stationName: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  routeLineContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 6,
  },
  routeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.secondary,
  },
  routeLine: {
    width: 14,
    height: 1.5,
    backgroundColor: Colors.borderStrong,
  },
  durationText: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontFamily: Fonts.semiBold,
  },
  legend: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 18,
    marginBottom: 14,
    paddingHorizontal: 16,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  legendBox: {
    width: 14,
    height: 14,
    borderRadius: 4,
  },
  legendAvailable: {
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.borderStrong,
  },
  legendSelected: {
    backgroundColor: Colors.highlighter,
  },
  legendBooked: {
    backgroundColor: "rgba(255,255,255,0.06)",
    opacity: 0.45,
  },
  legendText: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontFamily: Fonts.semiBold,
  },
  coachShell: {
    marginHorizontal: 16,
    backgroundColor: Colors.primaryCard,
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    marginBottom: 16,
  },
  coachFront: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  entranceBadge: {
    backgroundColor: Colors.infoSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  entranceText: {
    color: Colors.info,
    fontSize: 10,
    fontFamily: Fonts.extraBold,
  },
  coachDeckLabel: {
    color: Colors.textMuted,
    fontSize: 11,
    fontFamily: Fonts.bold,
    letterSpacing: 1,
  },
  driverWheel: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surfaceElevated,
    alignItems: "center",
    justifyContent: "center",
  },
  deckDivider: {
    height: 1,
    backgroundColor: Colors.borderSubtle,
    marginBottom: 14,
  },
  seatRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  seatPair: {
    flexDirection: "row",
    gap: 8,
  },
  aisleLabelWrap: {
    width: 28,
    alignItems: "center",
  },
  rowLabel: {
    color: Colors.textMuted,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  seat: {
    width: 52,
    height: 50,
    borderRadius: 12,
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 4,
  },
  seatHeadrest: {
    width: 26,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.borderStrong,
    marginBottom: 4,
  },
  headrestBooked: {
    backgroundColor: "transparent",
  },
  headrestSelected: {
    backgroundColor: "rgba(0,0,0,0.28)",
  },
  seatBooked: {
    backgroundColor: "rgba(255,255,255,0.03)",
    borderColor: "transparent",
    opacity: 0.4,
  },
  seatSelected: {
    backgroundColor: Colors.highlighter,
    borderColor: Colors.highlighter,
  },
  seatNumber: {
    color: Colors.textPrimary,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  seatNumberBooked: {
    color: Colors.textMuted,
  },
  seatNumberSelected: {
    color: Colors.primary,
    fontFamily: Fonts.extraBold,
  },
  rearRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
  },
  pointsCard: {
    marginHorizontal: 16,
    backgroundColor: Colors.primaryCard,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  pointsHeading: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontFamily: Fonts.bold,
    marginBottom: 10,
  },
  pointsList: {
    gap: 8,
  },
  pointChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  pointChipActive: {
    backgroundColor: Colors.secondarySoft,
    borderColor: Colors.secondary,
  },
  pointChipText: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontFamily: Fonts.semiBold,
  },
  pointChipTextActive: {
    color: Colors.textPrimary,
    fontFamily: Fonts.bold,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.primaryCard,
    paddingHorizontal: 18,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
  },
  bottomBarLeft: {
    flex: 1,
    paddingRight: 12,
  },
  selectedSeatsText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.semiBold,
  },
  totalPriceText: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontFamily: Fonts.extraBold,
    marginTop: 2,
  },
  proceedButton: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 14,
  },
  proceedDisabled: {
    opacity: 0.45,
  },
  proceedButtonText: {
    color: Colors.textWhite,
    fontSize: 15,
    fontFamily: Fonts.bold,
  },
});
