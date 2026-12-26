import { Check, Tag } from "lucide-react-native";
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
import { PROMO_OFFERS } from "../data/mockData";

const { width } = Dimensions.get("window");
const CARD_WIDTH = Math.min(320, width - 56);

export default function WhatsNewSlider() {
  const { appliedPromoCode, setAppliedPromoCode } = useBooking();

  return (
    <View style={styles.container}>
      <View style={styles.newThingHero}>
        <Text style={styles.heroTxt}>Offers & Promos</Text>
        {appliedPromoCode ? (
          <View style={styles.appliedPill}>
            <Check color={Colors.success} size={12} />
            <Text style={styles.appliedPillText}>{appliedPromoCode} Active</Text>
          </View>
        ) : null}
      </View>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={PROMO_OFFERS}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.flatListContent}
        renderItem={({ item }) => {
          const isApplied = appliedPromoCode === item.code;
          return (
            <View style={styles.card}>
              <View style={styles.cardInner}>
                <View style={styles.cardText}>
                  <View style={styles.badge}>
                    <Tag color={Colors.highlighter} size={11} />
                    <Text style={styles.badgeText}>{item.badge}</Text>
                  </View>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardSubtitle}>{item.subtitle}</Text>

                  <TouchableOpacity
                    style={[
                      styles.viewBtn,
                      isApplied && styles.viewBtnApplied,
                    ]}
                    onPress={() =>
                      setAppliedPromoCode(isApplied ? null : item.code)
                    }
                    activeOpacity={0.85}
                  >
                    <Text style={styles.viewBtnText}>
                      {isApplied ? `Applied (${item.code})` : `Apply ${item.code}`}
                    </Text>
                  </TouchableOpacity>
                </View>
                <Image source={item.image} style={styles.cardImage} />
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 22,
  },
  newThingHero: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  heroTxt: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontFamily: Fonts.bold,
  },
  appliedPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.successSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  appliedPillText: {
    color: Colors.success,
    fontSize: 11,
    fontFamily: Fonts.bold,
  },
  flatListContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: Colors.primaryCard,
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  cardInner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  cardText: {
    flex: 1,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    alignSelf: "flex-start",
    backgroundColor: Colors.highlighterSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 6,
  },
  badgeText: {
    color: Colors.highlighter,
    fontSize: 10,
    fontFamily: Fonts.extraBold,
  },
  cardTitle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontFamily: Fonts.bold,
    marginBottom: 4,
  },
  cardSubtitle: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginBottom: 12,
    lineHeight: 17,
  },
  viewBtn: {
    backgroundColor: Colors.secondary,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 10,
    alignSelf: "flex-start",
  },
  viewBtnApplied: {
    backgroundColor: Colors.success,
  },
  viewBtnText: {
    color: Colors.textWhite,
    fontFamily: Fonts.bold,
    fontSize: 12,
  },
  cardImage: {
    width: 82,
    height: 92,
    borderRadius: 14,
    resizeMode: "cover",
  },
});
