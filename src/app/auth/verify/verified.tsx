import { Stack, useRouter } from "expo-router";
import { CircleCheckBig } from "lucide-react-native";
import { useEffect, useRef } from "react";
import {
  Animated,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Fonts } from "../../../../themes/colors";
import { useBooking } from "../../../context/BookingContext";

const Verified = () => {
  const router = useRouter();
  const { user } = useBooking();
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.container}>
        <View style={styles.centerArea}>
          <Animated.View
            style={[
              styles.verifyIconsCircleOutline,
              { transform: [{ scale: scaleAnim }] },
            ]}
          >
            <View style={styles.verifyIconsCircle}>
              <CircleCheckBig color={Colors.textWhite} size={52} />
            </View>
          </Animated.View>

          <Animated.Text style={[styles.heroTxt, { opacity: textOpacity }]}>
            Welcome, {user.name}!
          </Animated.Text>
          <Animated.Text style={[styles.subTxt, { opacity: textOpacity }]}>
            Your mobile number is verified. You're all set to book luxury
            express coaches across Sri Lanka.
          </Animated.Text>

          <TouchableOpacity
            style={styles.continueBtn}
            onPress={() => router.replace("/(tabs)/home")}
            activeOpacity={0.85}
          >
            <Text style={styles.continueBtnText}>Start Exploring</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
};

export default Verified;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  centerArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 28,
  },
  verifyIconsCircleOutline: {
    width: 132,
    height: 132,
    borderRadius: 66,
    backgroundColor: Colors.successSoft,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  verifyIconsCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.success,
    justifyContent: "center",
    alignItems: "center",
  },
  heroTxt: {
    color: Colors.textPrimary,
    fontSize: 28,
    fontFamily: Fonts.extraBold,
    textAlign: "center",
    marginBottom: 10,
  },
  subTxt: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 36,
  },
  continueBtn: {
    width: "100%",
    height: 54,
    borderRadius: 16,
    backgroundColor: Colors.secondary,
    justifyContent: "center",
    alignItems: "center",
  },
  continueBtnText: {
    color: Colors.textWhite,
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
});
