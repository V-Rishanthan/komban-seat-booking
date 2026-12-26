import { LinearGradient } from "expo-linear-gradient";
import { Stack, useRouter } from "expo-router";
import { Bus, ChevronRight, ShieldCheck, Ticket } from "lucide-react-native";
import { useEffect } from "react";
import {
  Image,
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Fonts } from "../../themes/colors";

export default function Index() {
  const router = useRouter();

  const cardTranslate = useSharedValue(120);
  const headerOpacity = useSharedValue(0);
  const buttonsScale = useSharedValue(0.95);

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: (1 - headerOpacity.value) * -8 }],
  }));

  const bottomCardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: cardTranslate.value }],
  }));

  const buttonsAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonsScale.value }],
    opacity: buttonsScale.value,
  }));

  useEffect(() => {
    headerOpacity.value = withTiming(1, { duration: 420 });
    cardTranslate.value = withDelay(
      120,
      withTiming(0, { duration: 650, easing: Easing.out(Easing.cubic) }),
    );
    buttonsScale.value = withDelay(420, withTiming(1, { duration: 380 }));
  }, []);

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />
      <View style={styles.wrapper}>
        <ImageBackground
          source={require("../../assets/landing_img.jpg")}
          style={styles.backgroundImage}
          resizeMode="cover"
        >
          <LinearGradient
            colors={[
              "rgba(11,12,16,0.92)",
              "rgba(11,12,16,0.45)",
              "rgba(11,12,16,0.95)",
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            locations={[0, 0.45, 0.85]}
            style={styles.imageOverlay}
            pointerEvents="none"
          />

          <SafeAreaView style={styles.overlayContainer} edges={["top", "bottom"]}>
            <Animated.View style={[styles.header, headerAnimatedStyle]}>
              <View style={styles.logoRow}>
                <Image
                  source={require("../../assets/logo.png")}
                  style={styles.logoImage}
                />
                <View>
                  <Text style={styles.logoTextInner}>Komban</Text>
                  <Text style={styles.logoTagline}>LUXURY INTERCITY</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.skipButton}
                activeOpacity={0.8}
                onPress={() => router.replace("/(tabs)/home")}
              >
                <View style={styles.skipContent}>
                  <Text style={styles.skipText}>Skip</Text>
                  <ChevronRight color={Colors.textPrimary} size={18} />
                </View>
              </TouchableOpacity>
            </Animated.View>

            <Animated.View style={[styles.bottomCard, bottomCardAnimatedStyle]}>
              <View style={styles.pillRow}>
                <View style={styles.featurePill}>
                  <Bus color={Colors.highlighter} size={13} />
                  <Text style={styles.featurePillText}>Volvo & Scania</Text>
                </View>
                <View style={styles.featurePill}>
                  <Ticket color={Colors.success} size={13} />
                  <Text style={styles.featurePillText}>Instant E-Pass</Text>
                </View>
                <View style={styles.featurePill}>
                  <ShieldCheck color={Colors.info} size={13} />
                  <Text style={styles.featurePillText}>Live GPS</Text>
                </View>
              </View>

              <Text style={styles.title}>Travel Sri Lanka in Comfort</Text>
              <Text style={styles.subtitle}>
                Reserve your exact seat on luxury express coaches across
                Colombo, Kandy, Galle, Jaffna, and Trincomalee.
              </Text>

              <Animated.View
                style={[styles.buttonContainer, buttonsAnimatedStyle]}
              >
                <TouchableOpacity
                  onPress={() => router.push("/auth/login")}
                  style={[styles.button, styles.logInButton]}
                  activeOpacity={0.85}
                >
                  <Text style={styles.loginText}>Log in</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => router.push("/auth/verify/verify")}
                  style={[styles.button, styles.joinButton]}
                  activeOpacity={0.85}
                >
                  <Text style={styles.joinText}>Join Now</Text>
                </TouchableOpacity>
              </Animated.View>
            </Animated.View>
          </SafeAreaView>
        </ImageBackground>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.primary,
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  imageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  overlayContainer: {
    flex: 1,
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logoImage: {
    width: 48,
    height: 26,
    resizeMode: "contain",
  },
  logoTextInner: {
    color: Colors.textPrimary,
    fontFamily: Fonts.extraBold,
    fontSize: 20,
    letterSpacing: -0.3,
  },
  logoTagline: {
    color: Colors.textSecondary,
    fontSize: 9,
    fontFamily: Fonts.bold,
    letterSpacing: 1.4,
  },
  skipButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  skipContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  skipText: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontFamily: Fonts.semiBold,
  },
  bottomCard: {
    backgroundColor: Colors.primaryCard,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingTop: 26,
    paddingBottom: 32,
    paddingHorizontal: 24,
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  pillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginBottom: 16,
  },
  featurePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  featurePillText: {
    color: Colors.textPrimary,
    fontSize: 11,
    fontFamily: Fonts.semiBold,
  },
  title: {
    fontSize: 26,
    color: Colors.textPrimary,
    fontFamily: Fonts.extraBold,
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 21,
    paddingHorizontal: 8,
    marginBottom: 24,
  },
  buttonContainer: {
    flexDirection: "row",
    width: "100%",
    gap: 12,
  },
  button: {
    flex: 1,
    height: 54,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  logInButton: {
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.borderStrong,
  },
  joinButton: {
    backgroundColor: Colors.secondary,
  },
  loginText: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
  joinText: {
    color: Colors.textWhite,
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
});
