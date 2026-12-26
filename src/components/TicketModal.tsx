import { LinearGradient } from "expo-linear-gradient";
import { Bus, CheckCircle2, MapPin, QrCode, X } from "lucide-react-native";
import React from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors, Fonts } from "../../themes/colors";
import { BookingRecord } from "../data/mockData";

interface TicketModalProps {
  visible: boolean;
  booking: BookingRecord | null;
  onClose: () => void;
}

export default function TicketModal({
  visible,
  booking,
  onClose,
}: TicketModalProps) {
  if (!booking) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.topBar}>
            <View style={styles.badge}>
              <CheckCircle2 color={Colors.success} size={14} />
              <Text style={styles.badgeText}>E-Boarding Pass</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X color={Colors.textPrimary} size={20} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.ticketCard}>
              <LinearGradient
                colors={[Colors.secondary, Colors.secondaryLight]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.ticketHeader}
              >
                <View style={styles.operatorRow}>
                  <Bus color={Colors.textWhite} size={18} />
                  <Text style={styles.operatorText}>{booking.operator}</Text>
                </View>
                <Text style={styles.classText}>{booking.busClass}</Text>
              </LinearGradient>

              <View style={styles.ticketBody}>
                <View style={styles.routeRow}>
                  <View style={styles.cityBlock}>
                    <Text style={styles.cityCode}>{booking.fromCode}</Text>
                    <Text style={styles.cityName}>{booking.from}</Text>
                    <Text style={styles.timeText}>{booking.departureTime}</Text>
                  </View>

                  <View style={styles.routeLineWrap}>
                    <View style={styles.dot} />
                    <View style={styles.dashedLine} />
                    <Bus color={Colors.secondary} size={16} />
                    <View style={styles.dashedLine} />
                    <View style={styles.dot} />
                  </View>

                  <View style={[styles.cityBlock, { alignItems: "flex-end" }]}>
                    <Text style={styles.cityCode}>{booking.toCode}</Text>
                    <Text style={styles.cityName}>{booking.to}</Text>
                    <Text style={styles.timeText}>{booking.arrivalTime}</Text>
                  </View>
                </View>

                <View style={styles.dividerRow}>
                  <View style={styles.notchLeft} />
                  <View style={styles.perforation} />
                  <View style={styles.notchRight} />
                </View>

                <View style={styles.grid}>
                  <View style={styles.gridItem}>
                    <Text style={styles.label}>Passenger</Text>
                    <Text style={styles.value}>{booking.passengerName}</Text>
                  </View>
                  <View style={styles.gridItem}>
                    <Text style={styles.label}>Travel Date</Text>
                    <Text style={styles.value}>{booking.date}</Text>
                  </View>
                  <View style={styles.gridItem}>
                    <Text style={styles.label}>Seats</Text>
                    <Text style={[styles.value, { color: Colors.highlighter }]}>
                      {booking.seats.join(", ")}
                    </Text>
                  </View>
                  <View style={styles.gridItem}>
                    <Text style={styles.label}>Coach</Text>
                    <Text style={styles.value}>{booking.busNumber}</Text>
                  </View>
                </View>

                <View style={styles.pointsBox}>
                  <View style={styles.pointRow}>
                    <MapPin color={Colors.success} size={14} />
                    <Text style={styles.pointText} numberOfLines={1}>
                      Boarding: {booking.boardingPoint}
                    </Text>
                  </View>
                  <View style={styles.pointRow}>
                    <MapPin color={Colors.secondary} size={14} />
                    <Text style={styles.pointText} numberOfLines={1}>
                      Dropping: {booking.droppingPoint}
                    </Text>
                  </View>
                </View>

                <View style={styles.qrSection}>
                  <View style={styles.qrFrame}>
                    <QrCode color={Colors.primary} size={86} />
                  </View>
                  <Text style={styles.refLabel}>Booking Reference</Text>
                  <Text style={styles.refCode}>{booking.bookingRef}</Text>
                  <Text style={styles.paidText}>
                    Paid LKR {booking.totalPrice.toLocaleString()} •{" "}
                    {booking.paymentMethod}
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.doneBtn} onPress={onClose}>
            <Text style={styles.doneBtnText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.75)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: Colors.primaryCard,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
    maxHeight: "90%",
    borderTopWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: Colors.successSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    color: Colors.success,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surfaceElevated,
    alignItems: "center",
    justifyContent: "center",
  },
  ticketCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  ticketHeader: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  operatorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  operatorText: {
    color: Colors.textWhite,
    fontSize: 15,
    fontFamily: Fonts.bold,
  },
  classText: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 12,
    fontFamily: Fonts.semiBold,
  },
  ticketBody: {
    padding: 18,
  },
  routeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  cityBlock: {
    flex: 1,
  },
  cityCode: {
    color: Colors.textPrimary,
    fontSize: 24,
    fontFamily: Fonts.extraBold,
    letterSpacing: 0.5,
  },
  cityName: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  timeText: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontFamily: Fonts.semiBold,
    marginTop: 4,
  },
  routeLineWrap: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    gap: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.secondary,
  },
  dashedLine: {
    width: 14,
    height: 1.5,
    backgroundColor: Colors.borderStrong,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: -18,
    marginVertical: 12,
  },
  notchLeft: {
    width: 14,
    height: 24,
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    backgroundColor: Colors.primaryCard,
  },
  notchRight: {
    width: 14,
    height: 24,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    backgroundColor: Colors.primaryCard,
  },
  perforation: {
    flex: 1,
    borderBottomWidth: 1.5,
    borderStyle: "dashed",
    borderColor: Colors.borderStrong,
    marginHorizontal: 8,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 14,
  },
  gridItem: {
    width: "47%",
  },
  label: {
    color: Colors.textSecondary,
    fontSize: 11,
    marginBottom: 3,
  },
  value: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
  pointsBox: {
    backgroundColor: "rgba(0,0,0,0.25)",
    borderRadius: 12,
    padding: 12,
    gap: 8,
    marginBottom: 16,
  },
  pointRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  pointText: {
    color: Colors.textPrimary,
    fontSize: 12,
    flex: 1,
  },
  qrSection: {
    alignItems: "center",
    paddingTop: 6,
  },
  qrFrame: {
    backgroundColor: Colors.textWhite,
    padding: 12,
    borderRadius: 16,
    marginBottom: 10,
  },
  refLabel: {
    color: Colors.textSecondary,
    fontSize: 11,
  },
  refCode: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontFamily: Fonts.extraBold,
    letterSpacing: 1,
    marginTop: 2,
  },
  paidText: {
    color: Colors.success,
    fontSize: 12,
    fontFamily: Fonts.semiBold,
    marginTop: 4,
  },
  doneBtn: {
    marginTop: 16,
    backgroundColor: Colors.secondary,
    borderRadius: 14,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  doneBtnText: {
    color: Colors.textWhite,
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
});
