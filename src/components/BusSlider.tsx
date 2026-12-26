import { useRouter } from "expo-router";
import { ArrowRight, Clock } from "lucide-react-native";
import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors, Fonts } from "../../themes/colors";
import { useBooking } from "../context/BookingContext";
import { POPULAR_CORRIDORS, PopularCorridor } from "../data/mockData";

const { width } = Dimensions.get("window");
const CARD_WIDTH = Math.min(300, width - 56);

export default function BusSlider() {
  const router = useRouter();
  const { setSearchQuery } = useBooking();

  const handleSelectCorridor = (item: PopularCorridor) => {
    setSearchQuery((prev) => ({
      ...prev,
      from: item.from,
      to: item.to,
    }));
    router.push("/(tabs)/explore");
  };

  return (
    <View style={styles.sliderWrap}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Popular Express Routes</Text>
        <TouchableOpacity onPress={() => router.push("/(tabs)/explore")}>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={POPULAR_CORRIDORS}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => handleSelectCorridor(item)}
          >
            <Image source={item.image} style={styles.image} />
            <View style={styles.cardBody}>
              <View style={styles.chips}>
                <View style={styles.chip}>
                  <Text style={styles.chipText}>{item.line}</Text>
                </View>
                <View style={styles.durationChip}>
                  <Clock color={Colors.textSecondary} size={11} />
                  <Text style={styles.durationText}>{item.duration}</Text>
                </View>
              </View>

              <Text style={styles.title}>{item.routeTitle}</Text>

              <View style={styles.footerRow}>
                <View>
                  <Text style={styles.priceLabel}>From</Text>
                  <Text style={styles.priceValue}>
                    LKR {item.startingPrice.toLocaleString()}
                  </Text>
                </View>
                <View style={styles.goBtn}>
                  <ArrowRight color={Colors.textWhite} size={16} />
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sliderWrap: {
    marginTop: 22,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontFamily: Fonts.bold,
  },
  seeAll: {
    color: Colors.secondary,
    fontSize: 13,
    fontFamily: Fonts.bold,
  },
  listContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: Colors.primaryCard,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  image: {
    width: "100%",
    height: 112,
    resizeMode: "cover",
  },
  cardBody: {
    padding: 14,
  },
  chips: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  chip: {
    backgroundColor: Colors.secondarySoft,
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: 999,
  },
  chipText: {
    color: Colors.secondary,
    fontSize: 11,
    fontFamily: Fonts.bold,
  },
  durationChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  durationText: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontFamily: Fonts.semiBold,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 17,
    fontFamily: Fonts.extraBold,
    marginBottom: 12,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  priceLabel: {
    color: Colors.textMuted,
    fontSize: 11,
  },
  priceValue: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontFamily: Fonts.extraBold,
  },
  goBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
});
