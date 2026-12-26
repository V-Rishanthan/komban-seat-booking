import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  Bell,
  Bus,
  Calendar,
  ChevronRight,
  Edit3,
  HelpCircle,
  LogOut,
  MapPin,
  MessageCircle,
  Shield,
  Star,
  Wallet,
  X,
} from "lucide-react-native";
import { useState } from "react";
import {
  Alert,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Fonts } from "../../../themes/colors";
import { useBooking } from "../../context/BookingContext";

export default function Profile() {
  const router = useRouter();
  const { user, updateUser, bookings, setSearchQuery } = useBooking();
  const [notifications, setNotifications] = useState(true);
  const [editModal, setEditModal] = useState(false);
  const [routesModal, setRoutesModal] = useState(false);

  const [draftName, setDraftName] = useState(user.name);
  const [draftEmail, setDraftEmail] = useState(user.email);
  const [draftPhone, setDraftPhone] = useState(user.phone);

  const nextTierTarget = 2000;
  const progressPct = Math.min(
    100,
    Math.round((user.loyaltyPoints / nextTierTarget) * 100),
  );
  const pointsRemaining = Math.max(0, nextTierTarget - user.loyaltyPoints);

  const saveProfile = () => {
    updateUser({
      name: draftName.trim() || user.name,
      email: draftEmail.trim() || user.email,
      phone: draftPhone.trim() || user.phone,
    });
    setEditModal(false);
  };

  const handleLogout = () => {
    Alert.alert("Log Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log Out",
        style: "destructive",
        onPress: () => router.replace("/"),
      },
    ]);
  };

  const accountItems = [
    {
      icon: Calendar,
      title: "My Tickets",
      subtitle: `${bookings.length} reservation${bookings.length === 1 ? "" : "s"}`,
      onPress: () => router.push("/(tabs)/bookings"),
    },
    {
      icon: Bus,
      title: "Saved Routes",
      subtitle: `${user.savedRoutes.length} frequent corridors`,
      onPress: () => setRoutesModal(true),
    },
    {
      icon: Wallet,
      title: "Payment Methods",
      subtitle: "Visa •••• 4821, LankaQR",
      onPress: () =>
        Alert.alert(
          "Payment Methods",
          "Visa •••• 4821 (Default)\nLankaQR Instant Pay\nKomban Wallet",
        ),
    },
  ];

  const supportItems = [
    {
      icon: MessageCircle,
      title: "24/7 Support",
      subtitle: "Hotline: +94 11 234 5678",
      onPress: () =>
        Alert.alert(
          "Komban Support",
          "Call +94 11 234 5678 or email support@komban.lk for immediate trip assistance.",
        ),
    },
    {
      icon: Shield,
      title: "Privacy & Security",
      subtitle: "Encrypted e-ticket data",
      onPress: () =>
        Alert.alert(
          "Privacy & Security",
          "Your passenger details and payment tokens are protected with 256-bit TLS encryption.",
        ),
    },
    {
      icon: HelpCircle,
      title: "Travel FAQ",
      subtitle: "Baggage, refunds & boarding",
      onPress: () =>
        Alert.alert(
          "Travel FAQ",
          "• Arrive 15 mins before departure.\n• Free cancellation up to 6 hours prior.\n• 20kg luggage allowance per seat.",
        ),
    },
  ];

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
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Profile</Text>
            <TouchableOpacity
              style={styles.editTopBtn}
              onPress={() => {
                setDraftName(user.name);
                setDraftEmail(user.email);
                setDraftPhone(user.phone);
                setEditModal(true);
              }}
              activeOpacity={0.8}
            >
              <Edit3 color={Colors.textPrimary} size={14} />
              <Text style={styles.editTopBtnText}>Edit</Text>
            </TouchableOpacity>
          </View>

          {/* Membership Hero Card */}
          <LinearGradient
            colors={[Colors.surfaceElevated, Colors.primaryCard]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.memberCard}
          >
            <View style={styles.memberTopRow}>
              <Image
                source={require("../../../assets/profile.jpeg")}
                style={styles.profileImage}
              />
              <View style={styles.memberInfo}>
                <View style={styles.nameBadgeRow}>
                  <Text style={styles.userName} numberOfLines={1}>
                    {user.name}
                  </Text>
                  <View style={styles.memberBadge}>
                    <Star
                      color={Colors.highlighter}
                      size={11}
                      fill={Colors.highlighter}
                    />
                    <Text style={styles.memberText}>PREMIUM</Text>
                  </View>
                </View>
                <Text style={styles.userEmail} numberOfLines={1}>
                  {user.email}
                </Text>
                <Text style={styles.userPhone}>{user.phone}</Text>
              </View>
            </View>

            <View style={styles.loyaltyDivider} />

            <View style={styles.loyaltyHeader}>
              <Text style={styles.loyaltyTitle}>Gold Tier Progress</Text>
              <Text style={styles.loyaltyPoints}>
                {user.loyaltyPoints.toLocaleString()} /{" "}
                {nextTierTarget.toLocaleString()} pts
              </Text>
            </View>
            <View style={styles.progressBar}>
              <View
                style={[styles.progressFill, { width: `${progressPct}%` }]}
              />
            </View>
            <Text style={styles.progressText}>
              {pointsRemaining > 0
                ? `${pointsRemaining} more points to unlock Gold Tier perks`
                : "Gold Tier unlocked!"}
            </Text>
          </LinearGradient>

          {/* Compact 3-Column KPI Strip */}
          <View style={styles.kpiRow}>
            <View style={styles.kpiCard}>
              <Bus color={Colors.secondary} size={17} />
              <Text style={styles.kpiNumber}>{bookings.length}</Text>
              <Text style={styles.kpiLabel}>Trips</Text>
            </View>
            <View style={styles.kpiCard}>
              <MapPin color={Colors.info} size={17} />
              <Text style={styles.kpiNumber}>{user.totalDistanceKm}</Text>
              <Text style={styles.kpiLabel}>KM Traveled</Text>
            </View>
            <View style={styles.kpiCard}>
              <Wallet color={Colors.success} size={17} />
              <Text style={styles.kpiNumber}>
                LKR {user.savedAmountLkr.toLocaleString()}
              </Text>
              <Text style={styles.kpiLabel}>Saved</Text>
            </View>
          </View>

          {/* Account Section */}
          <View style={styles.menuSection}>
            <Text style={styles.sectionTitle}>Travel & Payments</Text>
            <View style={styles.menuContainer}>
              {accountItems.map(
                ({ icon: Icon, title, subtitle, onPress }, idx) => (
                  <TouchableOpacity
                    key={title}
                    style={[
                      styles.menuItem,
                      idx === accountItems.length - 1 && {
                        borderBottomWidth: 0,
                      },
                    ]}
                    onPress={onPress}
                    activeOpacity={0.75}
                  >
                    <View style={styles.menuIconContainer}>
                      <Icon color={Colors.secondary} size={19} />
                    </View>
                    <View style={styles.menuContent}>
                      <Text style={styles.menuTitle}>{title}</Text>
                      <Text style={styles.menuSubtitle}>{subtitle}</Text>
                    </View>
                    <ChevronRight color={Colors.textMuted} size={18} />
                  </TouchableOpacity>
                ),
              )}
            </View>
          </View>

          {/* Support Section */}
          <View style={styles.menuSection}>
            <Text style={styles.sectionTitle}>Support & Legal</Text>
            <View style={styles.menuContainer}>
              {supportItems.map(
                ({ icon: Icon, title, subtitle, onPress }, idx) => (
                  <TouchableOpacity
                    key={title}
                    style={[
                      styles.menuItem,
                      idx === supportItems.length - 1 && {
                        borderBottomWidth: 0,
                      },
                    ]}
                    onPress={onPress}
                    activeOpacity={0.75}
                  >
                    <View style={styles.menuIconContainer}>
                      <Icon color={Colors.secondary} size={19} />
                    </View>
                    <View style={styles.menuContent}>
                      <Text style={styles.menuTitle}>{title}</Text>
                      <Text style={styles.menuSubtitle}>{subtitle}</Text>
                    </View>
                    <ChevronRight color={Colors.textMuted} size={18} />
                  </TouchableOpacity>
                ),
              )}
            </View>
          </View>

          {/* Preferences */}
          <View style={styles.preferencesSection}>
            <Text style={styles.sectionTitle}>Preferences</Text>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceLeft}>
                <View style={styles.menuIconContainer}>
                  <Bell color={Colors.textPrimary} size={18} />
                </View>
                <View>
                  <Text style={styles.preferenceText}>Trip & Gate Alerts</Text>
                  <Text style={styles.menuSubtitle}>
                    Boarding reminders & delays
                  </Text>
                </View>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{
                  false: Colors.surfaceElevated,
                  true: Colors.secondary,
                }}
                thumbColor={Colors.textWhite}
              />
            </View>
          </View>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
            activeOpacity={0.85}
          >
            <LogOut color={Colors.secondary} size={18} />
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>

          <Text style={styles.versionText}>Komban Transit v2.0.0</Text>
        </ScrollView>
      </SafeAreaView>

      {/* Edit Profile Modal */}
      <Modal
        visible={editModal}
        animationType="slide"
        transparent
        onRequestClose={() => setEditModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profile</Text>
              <TouchableOpacity
                onPress={() => setEditModal(false)}
                style={styles.modalCloseBtn}
              >
                <X color={Colors.textPrimary} size={18} />
              </TouchableOpacity>
            </View>

            <Text style={styles.inputLabel}>Full Name</Text>
            <TextInput
              value={draftName}
              onChangeText={setDraftName}
              style={styles.input}
              placeholderTextColor={Colors.textMuted}
            />
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              value={draftEmail}
              onChangeText={setDraftEmail}
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={Colors.textMuted}
            />
            <Text style={styles.inputLabel}>Phone</Text>
            <TextInput
              value={draftPhone}
              onChangeText={setDraftPhone}
              style={styles.input}
              keyboardType="phone-pad"
              placeholderTextColor={Colors.textMuted}
            />

            <TouchableOpacity style={styles.saveBtn} onPress={saveProfile}>
              <Text style={styles.saveBtnText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Saved Routes Modal */}
      <Modal
        visible={routesModal}
        animationType="slide"
        transparent
        onRequestClose={() => setRoutesModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Saved Routes</Text>
              <TouchableOpacity
                onPress={() => setRoutesModal(false)}
                style={styles.modalCloseBtn}
              >
                <X color={Colors.textPrimary} size={18} />
              </TouchableOpacity>
            </View>

            {user.savedRoutes.map((route) => (
              <TouchableOpacity
                key={`${route.from}-${route.to}`}
                style={styles.savedRouteRow}
                onPress={() => {
                  setSearchQuery((prev) => ({
                    ...prev,
                    from: route.from,
                    to: route.to,
                  }));
                  setRoutesModal(false);
                  router.push("/(tabs)/explore");
                }}
              >
                <Text style={styles.savedRouteText}>
                  {route.from} → {route.to}
                </Text>
                <Text style={styles.savedRouteAction}>Search</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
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
    height: 240,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 28,
    fontFamily: Fonts.extraBold,
    letterSpacing: -0.4,
  },
  editTopBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  editTopBtnText: {
    color: Colors.textPrimary,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  memberCard: {
    marginHorizontal: 16,
    marginBottom: 14,
    padding: 18,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  memberTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  profileImage: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2.5,
    borderColor: Colors.secondary,
  },
  memberInfo: {
    flex: 1,
  },
  nameBadgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 3,
  },
  userName: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontFamily: Fonts.extraBold,
    flexShrink: 1,
  },
  memberBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.highlighterSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  memberText: {
    color: Colors.highlighter,
    fontSize: 10,
    fontFamily: Fonts.extraBold,
    letterSpacing: 0.4,
  },
  userEmail: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontFamily: Fonts.regular,
  },
  userPhone: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.medium,
    marginTop: 2,
  },
  loyaltyDivider: {
    height: 1,
    backgroundColor: Colors.borderSubtle,
    marginVertical: 14,
  },
  loyaltyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  loyaltyTitle: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontFamily: Fonts.bold,
  },
  loyaltyPoints: {
    color: Colors.secondary,
    fontSize: 13,
    fontFamily: Fonts.extraBold,
  },
  progressBar: {
    height: 7,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 6,
  },
  progressFill: {
    height: "100%",
    backgroundColor: Colors.secondary,
    borderRadius: 4,
  },
  progressText: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontFamily: Fonts.regular,
  },
  kpiRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 20,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: Colors.primaryCard,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  kpiNumber: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontFamily: Fonts.extraBold,
    marginTop: 2,
  },
  kpiLabel: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontFamily: Fonts.medium,
  },
  menuSection: {
    marginHorizontal: 16,
    marginBottom: 18,
  },
  sectionTitle: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.bold,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 8,
    marginLeft: 2,
  },
  menuContainer: {
    backgroundColor: Colors.primaryCard,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSubtle,
  },
  menuIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: Colors.secondarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontFamily: Fonts.semiBold,
  },
  menuSubtitle: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.regular,
    marginTop: 2,
  },
  preferencesSection: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  preferenceItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.primaryCard,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  preferenceLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  preferenceText: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontFamily: Fonts.semiBold,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: Colors.secondarySoft,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.secondary,
  },
  logoutText: {
    color: Colors.secondary,
    fontSize: 15,
    fontFamily: Fonts.bold,
  },
  versionText: {
    color: Colors.textMuted,
    fontSize: 12,
    fontFamily: Fonts.regular,
    textAlign: "center",
    marginTop: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.72)",
    justifyContent: "flex-end",
  },
  modalCard: {
    backgroundColor: Colors.primaryCard,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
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
  modalCloseBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.surfaceElevated,
    alignItems: "center",
    justifyContent: "center",
  },
  inputLabel: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.semiBold,
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: 14,
    color: Colors.textPrimary,
    fontSize: 14,
    fontFamily: Fonts.regular,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  saveBtn: {
    backgroundColor: Colors.secondary,
    height: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  saveBtnText: {
    color: Colors.textWhite,
    fontSize: 15,
    fontFamily: Fonts.bold,
  },
  savedRouteRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.surfaceElevated,
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  savedRouteText: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontFamily: Fonts.bold,
  },
  savedRouteAction: {
    color: Colors.secondary,
    fontSize: 13,
    fontFamily: Fonts.bold,
  },
});
