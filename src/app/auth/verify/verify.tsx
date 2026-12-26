import { LinearGradient } from "expo-linear-gradient";
import { Stack, useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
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
import { Colors, Fonts } from "../../../../themes/colors";
import { useBooking } from "../../../context/BookingContext";

const Verify = () => {
  const router = useRouter();
  const { updateUser } = useBooking();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const headerOpacity = useSharedValue(0);
  const cardTranslate = useSharedValue(120);

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: (1 - headerOpacity.value) * -8 }],
  }));

  const bottomCardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: cardTranslate.value }],
  }));

  useEffect(() => {
    headerOpacity.value = withTiming(1, { duration: 360 });
    cardTranslate.value = withDelay(
      100,
      withTiming(0, { duration: 550, easing: Easing.out(Easing.cubic) }),
    );
  }, []);

  const handleSendCode = () => {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9) {
      setError("Enter a valid Sri Lankan mobile number (e.g. 76 346 8914).");
      return;
    }
    setError("");
    updateUser({ phone: `+94 ${digits}` });
    router.push("/auth/otp/otp");
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />

      <ImageBackground
        source={require("../../../../assets/verify.jpg")}
        style={styles.backgroundImage}
      >
        <LinearGradient
          colors={[
            "rgba(11,12,16,0.9)",
            "rgba(11,12,16,0.5)",
            "rgba(11,12,16,0.95)",
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          locations={[0, 0.45, 0.88]}
          style={styles.imageOverlay}
          pointerEvents="none"
        />

        <SafeAreaView style={styles.overlayContainer} edges={["top", "bottom"]}>
          <Animated.View style={[styles.header, headerAnimatedStyle]}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
              activeOpacity={0.7}
            >
              <ChevronLeft color={Colors.textPrimary} size={20} />
            </TouchableOpacity>

            <View style={styles.logoWrap}>
              <Image
                source={require("../../../../assets/logo.png")}
                style={styles.logoImage}
              />
              <Text style={styles.logoText}>Komban</Text>
            </View>
          </Animated.View>

          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
          >
            <Animated.View style={[styles.bottomCard, bottomCardAnimatedStyle]}>
              <Text style={styles.title}>Verify Your Number</Text>
              <Text style={styles.subtitle}>
                We'll send a 4-digit verification code to confirm your mobile
                number for e-ticket delivery.
              </Text>

              {error ? <Text style={styles.errorText}>{error}</Text> : null}

              <View style={styles.buttonContainer}>
                <View style={styles.inputWrapper}>
                  <View style={styles.countryBadge}>
                    <Text style={styles.countryCode}>🇱🇰 +94</Text>
                  </View>
                  <TextInput
                    value={phone}
                    onChangeText={(t) => {
                      setPhone(t);
                      if (error) setError("");
                    }}
                    style={styles.input}
                    placeholder="76 346 8914"
                    placeholderTextColor={Colors.textMuted}
                    keyboardType={
                      Platform.OS === "ios" ? "number-pad" : "phone-pad"
                    }
                    textContentType="telephoneNumber"
                    maxLength={12}
                  />
                </View>

                <TouchableOpacity
                  onPress={handleSendCode}
                  style={styles.joinButton}
                  activeOpacity={0.85}
                >
                  <Text style={styles.buttonText}>Send Verification Code</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.policyText}>
                By continuing, you agree to Komban's Terms of Service and
                Privacy Policy.
              </Text>
            </Animated.View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
};

export default Verify;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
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
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  logoWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  logoText: {
    fontSize: 20,
    color: Colors.textPrimary,
    fontFamily: Fonts.extraBold,
  },
  logoImage: {
    width: 44,
    height: 24,
    resizeMode: "contain",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  bottomCard: {
    backgroundColor: Colors.primaryCard,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingTop: 28,
    paddingBottom: 32,
    paddingHorizontal: 24,
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  title: {
    fontSize: 22,
    color: Colors.textPrimary,
    fontFamily: Fonts.extraBold,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 18,
  },
  errorText: {
    color: "#FDA4AF",
    fontSize: 13,
    fontFamily: Fonts.semiBold,
    marginBottom: 12,
    textAlign: "center",
  },
  buttonContainer: {
    width: "100%",
    gap: 12,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    height: 54,
    borderRadius: 16,
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  countryBadge: {
    backgroundColor: "rgba(255,255,255,0.06)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    marginRight: 10,
  },
  countryCode: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
  input: {
    flex: 1,
    height: "100%",
    color: Colors.textPrimary,
    fontSize: 16,
    fontFamily: Fonts.semiBold,
  },
  joinButton: {
    height: 54,
    borderRadius: 16,
    backgroundColor: Colors.secondary,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: Colors.textWhite,
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
  policyText: {
    color: Colors.textMuted,
    fontSize: 12,
    textAlign: "center",
    marginTop: 16,
    lineHeight: 18,
  },
});
