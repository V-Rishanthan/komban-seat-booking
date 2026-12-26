import { Stack, useRouter } from "expo-router";
import { ChevronLeft, MessageSquareLock } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Fonts } from "../../../../themes/colors";
import { useBooking } from "../../../context/BookingContext";

const OTPVerification = () => {
  const [code, setCode] = useState<string[]>(["", "", "", ""]);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [error, setError] = useState("");
  const inputs = useRef<Array<TextInput | null>>([]);
  const iconScale = useRef(new Animated.Value(0.8)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;
  const router = useRouter();
  const { user } = useBooking();

  useEffect(() => {
    Animated.parallel([
      Animated.spring(iconScale, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(contentOpacity, {
        toValue: 1,
        duration: 320,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const handleChange = (text: string, idx: number) => {
    const val = text.replace(/[^0-9]/g, "");
    const next = [...code];
    next[idx] = val.slice(-1);
    setCode(next);
    if (error) setError("");
    if (val && idx < inputs.current.length - 1) {
      inputs.current[idx + 1]?.focus();
    }
  };

  const handleKeyPress = ({ nativeEvent }: any, idx: number) => {
    if (nativeEvent.key === "Backspace" && !code[idx] && idx > 0) {
      inputs.current[idx - 1]?.focus();
    }
  };

  const submitCode = () => {
    const joined = code.join("");
    if (joined.length < 4) {
      setError("Please enter the 4-digit verification code.");
      return;
    }
    router.replace("/auth/verify/verified");
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />

      <SafeAreaView style={styles.container}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ChevronLeft color={Colors.textPrimary} size={20} />
        </TouchableOpacity>

        <Animated.View style={[styles.centerArea, { opacity: contentOpacity }]}>
          <Animated.View
            style={[
              styles.verifyIconsCircleOutline,
              { transform: [{ scale: iconScale }] },
            ]}
          >
            <View style={styles.verifyIconsCircle}>
              <MessageSquareLock color={Colors.textWhite} size={48} />
            </View>
          </Animated.View>

          <Text style={styles.heroTxt}>Verification Code</Text>
          <Text style={styles.subTxt}>
            Enter the 4-digit code sent to {user.phone}
          </Text>

          <View style={styles.codeContainer}>
            {Array.from({ length: 4 }).map((_, idx) => (
              <TextInput
                key={idx}
                ref={(el) => {
                  inputs.current[idx] = el;
                }}
                value={code[idx]}
                onChangeText={(t) => handleChange(t, idx)}
                onKeyPress={(e) => handleKeyPress(e, idx)}
                keyboardType={
                  Platform.OS === "ios" ? "number-pad" : "phone-pad"
                }
                maxLength={1}
                style={[
                  styles.codeInput,
                  code[idx] ? styles.codeInputFilled : null,
                ]}
                textContentType="oneTimeCode"
                returnKeyType="done"
                selectionColor={Colors.secondary}
              />
            ))}
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <TouchableOpacity
            style={styles.joinButton}
            onPress={submitCode}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>Verify & Continue</Text>
          </TouchableOpacity>

          <View style={styles.resendRow}>
            <Text style={styles.message}>Didn't receive a code? </Text>
            {secondsLeft > 0 ? (
              <Text style={styles.timerText}>Resend in {secondsLeft}s</Text>
            ) : (
              <TouchableOpacity onPress={() => setSecondsLeft(30)}>
                <Text style={styles.resendLink}>Resend Now</Text>
              </TouchableOpacity>
            )}
          </View>
        </Animated.View>
      </SafeAreaView>
    </>
  );
};

export default OTPVerification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceElevated,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    marginLeft: 20,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  centerArea: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  verifyIconsCircleOutline: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.secondarySoft,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  verifyIconsCircle: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: Colors.secondary,
    justifyContent: "center",
    alignItems: "center",
  },
  heroTxt: {
    color: Colors.textPrimary,
    fontSize: 26,
    fontFamily: Fonts.extraBold,
    textAlign: "center",
    marginBottom: 8,
  },
  subTxt: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: "center",
    marginBottom: 24,
  },
  codeContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  codeInput: {
    width: 58,
    height: 60,
    borderRadius: 14,
    backgroundColor: Colors.primaryCard,
    borderWidth: 1.5,
    borderColor: Colors.borderSubtle,
    textAlign: "center",
    color: Colors.textPrimary,
    fontSize: 22,
    fontFamily: Fonts.extraBold,
  },
  codeInputFilled: {
    borderColor: Colors.secondary,
    backgroundColor: Colors.surfaceElevated,
  },
  errorText: {
    color: "#FDA4AF",
    fontSize: 13,
    fontFamily: Fonts.semiBold,
    marginTop: 14,
  },
  joinButton: {
    height: 54,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 28,
    width: "100%",
    backgroundColor: Colors.secondary,
  },
  buttonText: {
    color: Colors.textWhite,
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
  resendRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
  },
  message: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  timerText: {
    fontSize: 14,
    color: Colors.textMuted,
    fontFamily: Fonts.semiBold,
  },
  resendLink: {
    fontSize: 14,
    color: Colors.secondary,
    fontFamily: Fonts.bold,
  },
});
