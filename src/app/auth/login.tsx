import { LinearGradient } from "expo-linear-gradient";
import { Stack, useRouter } from "expo-router";
import {
  ArrowRight,
  ChevronLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Smartphone,
} from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Fonts } from "../../../themes/colors";
import { useBooking } from "../../context/BookingContext";

export default function Login() {
  const router = useRouter();
  const { updateUser } = useBooking();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<"email" | "password" | null>(
    null,
  );
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 380,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 380,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLogin = () => {
    setInfoMsg("");
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (password.length < 4) {
      setErrorMsg("Password must be at least 4 characters.");
      return;
    }
    setErrorMsg("");
    setIsSubmitting(true);

    setTimeout(() => {
      updateUser({ email: email.trim() });
      setIsSubmitting(false);
      router.replace("/(tabs)/home");
    }, 350);
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />

      <View style={styles.container}>
        <LinearGradient
          colors={["rgba(225, 29, 72, 0.16)", "rgba(11, 12, 16, 0)"]}
          style={styles.topGlow}
          pointerEvents="none"
        />

        <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
          <View style={styles.topBar}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.backButton}
              activeOpacity={0.75}
            >
              <ChevronLeft color={Colors.textPrimary} size={20} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.guestPill}
              onPress={() => router.replace("/(tabs)/home")}
              activeOpacity={0.75}
            >
              <Text style={styles.guestLink}>Guest Mode</Text>
              <ArrowRight color={Colors.textSecondary} size={14} />
            </TouchableOpacity>
          </View>

          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.keyboardView}
          >
            <ScrollView
              contentContainerStyle={styles.scrollViewContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              <Animated.View
                style={[
                  styles.mainContent,
                  {
                    opacity: fadeAnim,
                    transform: [{ translateY: slideAnim }],
                  },
                ]}
              >
                <View style={styles.brandRow}>
                  <Image
                    source={require("../../../assets/logo.png")}
                    style={styles.logoImage}
                  />
                  <View>
                    <Text style={styles.brandTitle}>Komban</Text>
                    <Text style={styles.brandSub}>LUXURY INTERCITY</Text>
                  </View>
                </View>

                <Text style={styles.heroTxt}>Welcome back</Text>
                <Text style={styles.subTxt}>
                  Sign in to access your e-boarding passes, saved routes, and
                  loyalty rewards.
                </Text>

                {errorMsg ? (
                  <View style={styles.errorBanner}>
                    <Text style={styles.errorText}>{errorMsg}</Text>
                  </View>
                ) : null}

                {infoMsg ? (
                  <View style={styles.infoBanner}>
                    <Text style={styles.infoText}>{infoMsg}</Text>
                  </View>
                ) : null}

                <View style={styles.formCard}>
                  <View style={styles.field}>
                    <Text style={styles.fieldLabel}>Email Address</Text>
                    <View
                      style={[
                        styles.inputShell,
                        focusedField === "email" && styles.inputShellFocused,
                      ]}
                    >
                      <Mail
                        color={
                          focusedField === "email"
                            ? Colors.secondary
                            : Colors.textSecondary
                        }
                        size={18}
                      />
                      <TextInput
                        value={email}
                        onChangeText={(t) => {
                          setEmail(t);
                          if (errorMsg) setErrorMsg("");
                        }}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        placeholder="rishanthan390@gmail.com"
                        placeholderTextColor={Colors.textMuted}
                        style={styles.input}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        selectionColor={Colors.secondary}
                      />
                    </View>
                  </View>

                  <View style={styles.field}>
                    <Text style={styles.fieldLabel}>Password</Text>
                    <View
                      style={[
                        styles.inputShell,
                        focusedField === "password" && styles.inputShellFocused,
                      ]}
                    >
                      <Lock
                        color={
                          focusedField === "password"
                            ? Colors.secondary
                            : Colors.textSecondary
                        }
                        size={18}
                      />
                      <TextInput
                        value={password}
                        onChangeText={(t) => {
                          setPassword(t);
                          if (errorMsg) setErrorMsg("");
                        }}
                        onFocus={() => setFocusedField("password")}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Enter your password"
                        placeholderTextColor={Colors.textMuted}
                        style={styles.input}
                        secureTextEntry={!showPassword}
                        selectionColor={Colors.secondary}
                      />
                      <TouchableOpacity
                        onPress={() => setShowPassword((s) => !s)}
                        style={styles.eyeButton}
                        activeOpacity={0.7}
                      >
                        {showPassword ? (
                          <EyeOff color={Colors.textSecondary} size={18} />
                        ) : (
                          <Eye color={Colors.textSecondary} size={18} />
                        )}
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View style={styles.rowBetween}>
                    <TouchableOpacity
                      style={styles.remember}
                      onPress={() => setRemember((r) => !r)}
                      activeOpacity={0.7}
                    >
                      <View
                        style={[
                          styles.checkbox,
                          remember && styles.checkboxChecked,
                        ]}
                      />
                      <Text style={styles.rememberText}>Remember me</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => {
                        setErrorMsg("");
                        setInfoMsg(
                          "If an account exists for this email, a reset link has been sent.",
                        );
                      }}
                    >
                      <Text style={styles.forgotText}>Forgot password?</Text>
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity
                    style={styles.loginButton}
                    onPress={handleLogin}
                    disabled={isSubmitting}
                    activeOpacity={0.86}
                  >
                    <LinearGradient
                      colors={[Colors.secondary, Colors.secondaryLight]}
                      style={styles.loginGradient}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                    >
                      {isSubmitting ? (
                        <ActivityIndicator color={Colors.textWhite} />
                      ) : (
                        <Text style={styles.loginText}>Sign In</Text>
                      )}
                    </LinearGradient>
                  </TouchableOpacity>
                </View>

                <View style={styles.dividerRow}>
                  <View style={styles.dividerLine} />
                  <Text style={styles.dividerText}>OR</Text>
                  <View style={styles.dividerLine} />
                </View>

                <TouchableOpacity
                  style={styles.otpButton}
                  onPress={() => router.push("/auth/verify/verify")}
                  activeOpacity={0.82}
                >
                  <Smartphone color={Colors.textPrimary} size={18} />
                  <Text style={styles.otpButtonText}>
                    Continue with Mobile OTP
                  </Text>
                </TouchableOpacity>

                <View style={styles.signupContainer}>
                  <Text style={styles.signupText}>New to Komban? </Text>
                  <TouchableOpacity
                    onPress={() => router.push("/auth/signUp")}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.signupLink}>Create an account</Text>
                  </TouchableOpacity>
                </View>
              </Animated.View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  safeArea: {
    flex: 1,
  },
  topGlow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 260,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 6,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceElevated,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  guestPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  guestLink: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.semiBold,
  },
  keyboardView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  mainContent: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
  },
  logoImage: {
    width: 44,
    height: 26,
    resizeMode: "contain",
  },
  brandTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontFamily: Fonts.extraBold,
  },
  brandSub: {
    color: Colors.textSecondary,
    fontSize: 9,
    fontFamily: Fonts.bold,
    letterSpacing: 1.4,
  },
  heroTxt: {
    fontSize: 30,
    color: Colors.textPrimary,
    fontFamily: Fonts.extraBold,
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  subTxt: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    marginBottom: 20,
  },
  errorBanner: {
    backgroundColor: Colors.secondarySoft,
    borderWidth: 1,
    borderColor: Colors.secondary,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 14,
  },
  errorText: {
    color: "#FDA4AF",
    fontSize: 13,
    fontFamily: Fonts.semiBold,
  },
  infoBanner: {
    backgroundColor: Colors.successSoft,
    borderWidth: 1,
    borderColor: Colors.success,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 14,
  },
  infoText: {
    color: Colors.success,
    fontSize: 13,
    fontFamily: Fonts.semiBold,
  },
  formCard: {
    backgroundColor: Colors.primaryCard,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  field: {
    marginBottom: 16,
  },
  fieldLabel: {
    color: Colors.textPrimary,
    marginBottom: 8,
    fontSize: 13,
    fontFamily: Fonts.semiBold,
  },
  inputShell: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.borderSubtle,
    height: 52,
    paddingHorizontal: 14,
  },
  inputShellFocused: {
    borderColor: Colors.secondary,
    backgroundColor: "rgba(225, 29, 72, 0.05)",
  },
  input: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: 15,
    fontFamily: Fonts.regular,
    height: "100%",
  },
  eyeButton: {
    paddingLeft: 8,
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 2,
  },
  remember: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: Colors.borderStrong,
    marginRight: 8,
  },
  checkboxChecked: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  rememberText: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontFamily: Fonts.regular,
  },
  forgotText: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontFamily: Fonts.semiBold,
  },
  loginButton: {
    width: "100%",
  },
  loginGradient: {
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  loginText: {
    color: Colors.textWhite,
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 18,
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.borderSubtle,
  },
  dividerText: {
    color: Colors.textMuted,
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  otpButton: {
    height: 52,
    borderRadius: 14,
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginBottom: 22,
  },
  otpButtonText: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontFamily: Fonts.semiBold,
  },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  signupText: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontFamily: Fonts.regular,
  },
  signupLink: {
    color: Colors.secondary,
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
});
