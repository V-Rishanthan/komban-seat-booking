import { useRouter } from "expo-router";
import {
  Bus,
  MapPin,
  RotateCcw,
  Star,
  Ticket,
  Timer,
  Wifi,
} from "lucide-react-native";
import { useMemo, useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Fonts } from "../../../themes/colors";
import { useBooking } from "../../context/BookingContext";
import { BusClass, BusService } from "../../data/mockData";

const CLASS_FILTERS: Array<"All" | BusClass> = [
  "All",
  "Luxury AC",
  "Executive",
  "Night Express",
  "Semi-Luxury",
];

export default function Explore() {
  const router = useRouter();
  const { buses, searchQuery, setSearchQuery } = useBooking();
  const [selectedClass, setSelectedClass] = useState<"All" | BusClass>("All");
  const [sortBy, setSortBy] = useState<"price" | "rating">("rating");

  const filteredBuses = useMemo(() => {
    const list = buses.filter((bus) => {
      const matchesFrom =
        !searchQuery.from ||
        bus.from.toLowerCase() === searchQuery.from.toLowerCase();
      const matchesTo =
        !searchQuery.to ||
        bus.to.toLowerCase() === searchQuery.to.toLowerCase();
      const matchesClass =
        selectedClass === "All" || bus.busClass === selectedClass;
      return matchesFrom && matchesTo && matchesClass;
    });

    return [...list].sort((a, b) =>
      sortBy === "price" ? a.price - b.price : b.rating - a.rating,
    );
  }, [buses, searchQuery.from, searchQuery.to, selectedClass, sortBy]);

  const hasRouteFilter = Boolean(searchQuery.from || searchQuery.to);

  const clearRouteFilter = () => {
    setSearchQuery((prev) => ({ ...prev, from: "", to: "" }));
    setSelectedClass("All");
  };

  const renderBusCard = ({ item }: { item: BusService }) => {
    const seatsLeft = item.totalSeats - item.bookedSeatIds.length;
    return (
      <View style={styles.busCard}>
        <View style={styles.busHeader}>
          <View style={styles.operatorContainer}>
            <View style={styles.busIconBox}>
              <Bus color={Colors.secondary} size={18} />
            </View>
            <View>
              <Text style={styles.operatorName}>{item.operator}</Text>
              <Text style={styles.coachModel}>
                {item.coachModel} • {item.busNumber}
              </Text>
            </View>
          </View>

          <View style={styles.ratingContainer}>
            <Star color={Colors.highlighter} size={13} fill={Colors.highlighter} />
            <Text style={styles.ratingText}>{item.rating.toFixed(1)}</Text>
          </View>
        </View>

        <View style={styles.timeContainer}>
          <View style={styles.timeColumn}>
            <Text style={styles.cityCode}>{item.fromCode}</Text>
            <Text style={styles.timeValue}>{item.departure}</Text>
            <Text style={styles.cityLabel}>{item.from}</Text>
          </View>

          <View style={styles.durationColumn}>
            <View style={styles.durationLine} />
            <View style={styles.durationBadge}>
              <Timer color={Colors.textSecondary} size={12} />
              <Text style={styles.durationText}>{item.duration}</Text>
            </View>
            <View style={styles.durationLine} />
          </View>

          <View style={[styles.timeColumn, { alignItems: "flex-end" }]}>
            <Text style={styles.cityCode}>{item.toCode}</Text>
            <Text style={styles.timeValue}>{item.arrival}</Text>
            <Text style={styles.cityLabel}>{item.to}</Text>
          </View>
        </View>

        <View style={styles.amenitiesRow}>
          <View style={styles.classBadge}>
            <Text style={styles.classBadgeText}>{item.busClass}</Text>
          </View>
          {item.amenities.slice(0, 3).map((amenity) => (
            <View key={amenity} style={styles.amenityChip}>
              {amenity === "Wi-Fi" ? (
                <Wifi color={Colors.textSecondary} size={11} />
              ) : null}
              <Text style={styles.amenityText}>{amenity}</Text>
            </View>
          ))}
        </View>

        <View style={styles.cardFooter}>
          <View>
            <Text style={styles.seatsLeft}>
              {seatsLeft} seat{seatsLeft === 1 ? "" : "s"} available
            </Text>
            <Text style={styles.priceValue}>
              LKR {item.price.toLocaleString()}
              <Text style={styles.perSeat}> / seat</Text>
            </Text>
          </View>

          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/seats/seatSelection",
                params: { busId: item.id },
              })
            }
            style={styles.bookButton}
            activeOpacity={0.85}
          >
            <Ticket color={Colors.textWhite} size={16} />
            <Text style={styles.bookButtonText}>Select Seats</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Available Coaches</Text>
          <Text style={styles.headerSubtitle}>
            {hasRouteFilter
              ? `${searchQuery.from || "Any"} → ${searchQuery.to || "All"}`
              : "All Sri Lanka Express Routes"}
          </Text>
        </View>

        {hasRouteFilter ? (
          <TouchableOpacity
            style={styles.resetBtn}
            onPress={clearRouteFilter}
            activeOpacity={0.8}
          >
            <RotateCcw color={Colors.textPrimary} size={14} />
            <Text style={styles.resetBtnText}>Show All</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Filter Chips */}
      <View style={styles.filtersWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {CLASS_FILTERS.map((filter) => {
            const active = selectedClass === filter;
            return (
              <TouchableOpacity
                key={filter}
                onPress={() => setSelectedClass(filter)}
                style={[styles.filterChip, active && styles.filterChipActive]}
              >
                <Text
                  style={[
                    styles.filterText,
                    active && styles.filterTextActive,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.sortRow}>
          <Text style={styles.resultCount}>
            {filteredBuses.length} coach{filteredBuses.length === 1 ? "" : "es"}{" "}
            found
          </Text>
          <TouchableOpacity
            onPress={() =>
              setSortBy((prev) => (prev === "rating" ? "price" : "rating"))
            }
          >
            <Text style={styles.sortLabel}>
              Sort: {sortBy === "rating" ? "Top Rated" : "Lowest Price"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={filteredBuses}
        renderItem={renderBusCard}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <MapPin color={Colors.textSecondary} size={42} />
            <Text style={styles.emptyTitle}>No Coaches Found</Text>
            <Text style={styles.emptySubtitle}>
              Try clearing your route or class filter to browse all available
              routes.
            </Text>
            <TouchableOpacity
              style={styles.clearEmptyBtn}
              onPress={clearRouteFilter}
            >
              <Text style={styles.clearEmptyText}>Browse All Routes</Text>
            </TouchableOpacity>
          </View>
        }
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
    fontFamily: Fonts.semiBold,
    marginTop: 2,
  },
  resetBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  resetBtnText: {
    color: Colors.textPrimary,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  filtersWrap: {
    marginBottom: 8,
  },
  filterScroll: {
    paddingHorizontal: 16,
    gap: 8,
    paddingBottom: 10,
  },
  filterChip: {
    backgroundColor: Colors.primaryCard,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  filterChipActive: {
    backgroundColor: Colors.secondary,
    borderColor: Colors.secondary,
  },
  filterText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  filterTextActive: {
    color: Colors.textWhite,
  },
  sortRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  resultCount: {
    color: Colors.textMuted,
    fontSize: 12,
    fontFamily: Fonts.semiBold,
  },
  sortLabel: {
    color: Colors.secondary,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 112,
  },
  busCard: {
    backgroundColor: Colors.primaryCard,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  busHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  operatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  busIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: Colors.secondarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  operatorName: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontFamily: Fonts.bold,
  },
  coachModel: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.highlighterSoft,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  ratingText: {
    color: Colors.highlighter,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },
  timeColumn: {
    flex: 1,
  },
  cityCode: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontFamily: Fonts.bold,
  },
  timeValue: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontFamily: Fonts.extraBold,
    marginTop: 2,
  },
  cityLabel: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  durationColumn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
  },
  durationLine: {
    width: 12,
    height: 1,
    backgroundColor: Colors.borderStrong,
  },
  durationBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.primaryCard,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  durationText: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontFamily: Fonts.semiBold,
  },
  amenitiesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 14,
  },
  classBadge: {
    backgroundColor: Colors.infoSoft,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  classBadgeText: {
    color: Colors.info,
    fontSize: 11,
    fontFamily: Fonts.bold,
  },
  amenityChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  amenityText: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontFamily: Fonts.semiBold,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
    paddingTop: 12,
  },
  seatsLeft: {
    color: Colors.success,
    fontSize: 11,
    fontFamily: Fonts.bold,
    marginBottom: 2,
  },
  priceValue: {
    color: Colors.textPrimary,
    fontSize: 19,
    fontFamily: Fonts.extraBold,
  },
  perSeat: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.medium,
  },
  bookButton: {
    backgroundColor: Colors.secondary,
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  bookButtonText: {
    color: Colors.textWhite,
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
  emptyBox: {
    alignItems: "center",
    paddingVertical: 56,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontFamily: Fonts.extraBold,
    marginTop: 14,
  },
  emptySubtitle: {
    color: Colors.textSecondary,
    fontSize: 13,
    textAlign: "center",
    marginTop: 6,
    marginBottom: 20,
    lineHeight: 19,
  },
  clearEmptyBtn: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  clearEmptyText: {
    color: Colors.textWhite,
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
});
