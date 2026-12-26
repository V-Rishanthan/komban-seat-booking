import { LinearGradient } from "expo-linear-gradient";
import { Stack, useRouter } from "expo-router";
import {
  ChevronLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Smartphone,
  User,
} from "lucide-react-native";
import { useEffect, useMemo, useRef, useState } from "react";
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

export default function SignUp() {
  const router = useRouter();
  const { updateUser } = useBooking();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<
    "name" | "email" | "password" | null
  >(null);
  const [errorMsg, setErrorMsg] = useState("");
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

  const passwordStrength = useMemo(() => {
    if (!password) return { level: 0, label: "", color: Colors.borderSubtle };
    if (password.length < 5) {
      return { level: 1, label: "Weak", color: Colors.secondary };
    }
    if (password.length < 8) {
      return { level: 2, label: "Medium", color: Colors.highlighter };
    }
    return { level: 3, label: "Strong", color: Colors.success };
  }, [password]);

  const handleSignUp = () => {
    if (!name.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (password.length < 4) {
      setErrorMsg("Password must be at least 4 characters.");
      return;
    }
    if (!agreeTerms) {
      setErrorMsg("Please accept the Terms & Privacy Policy to continue.");
      return;
    }

    setErrorMsg("");
    setIsSubmitting(true);

    setTimeout(() => {
      updateUser({
        name: name.trim(),
        email: email.trim(),
      });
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

                <Text style={styles.heroTxt}>Create your account</Text>
                <Text style={styles.subTxt}>
                  Book luxury express seats in seconds and earn loyalty points
                  on every trip.
                </Text>

                {errorMsg ? (
                  <View style={styles.errorBanner}>
                    <Text style={styles.errorText}>{errorMsg}</Text>
                  </View>
                ) : null}

                <View style={styles.formCard}>
                  <View style={styles.field}>
                    <Text style={styles.fieldLabel}>Full Name</Text>
                    <View
                      style={[
                        styles.inputShell,
                        focusedField === "name" && styles.inputShellFocused,
                      ]}
                    >
                      <User
                        color={
                          focusedField === "name"
                            ? Colors.secondary
                            : Colors.textSecondary
                        }
                        size={18}
                      />
                      <TextInput
                        value={name}
                        onChangeText={(t) => {
                          setName(t);
                          if (errorMsg) setErrorMsg("");
                        }}
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Rishanthan"
                        placeholderTextColor={Colors.textMuted}
                        style={styles.input}
                        autoCapitalize="words"
                        selectionColor={Colors.secondary}
                      />
                    </View>
                  </View>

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
                        placeholder="Create a strong password"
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

                    {password.length > 0 ? (
                      <View style={styles.strengthRow}>
                        <View style={styles.strengthBars}>
                          {[1, 2, 3].map((step) => (
                            <View
                              key={step}
                              style={[
                                styles.strengthBar,
                                passwordStrength.level >= step && {
                                  backgroundColor: passwordStrength.color,
                                },
                              ]}
                            />
                          ))}
                        </View>
                        <Text
                          style={[
                            styles.strengthLabel,
                            { color: passwordStrength.color },
                          ]}
                        >
                          {passwordStrength.label}
                        </Text>
                      </View>
                    ) : null}
                  </View>

                  <TouchableOpacity
                    style={styles.remember}
                    onPress={() => {
                      setAgreeTerms((r) => !r);
                      if (errorMsg) setErrorMsg("");
                    }}
                    activeOpacity={0.7}
                  >
                    <View
                      style={[
                        styles.checkbox,
                        agreeTerms && styles.checkboxChecked,
                      ]}
                    />
                    <Text style={styles.rememberText}>
                      I agree to Komban's Terms of Service & Privacy Policy
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.SignUpButton}
                    onPress={handleSignUp}
                    disabled={isSubmitting}
                    activeOpacity={0.86}
                  >
                    <LinearGradient
                      colors={[Colors.secondary, Colors.secondaryLight]}
                      style={styles.SignUpGradient}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                    >
                      {isSubmitting ? (
                        <ActivityIndicator color={Colors.textWhite} />
                      ) : (
                        <Text style={styles.SignUpText}>Create Account</Text>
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
                    Register with Mobile Number
                  </Text>
                </TouchableOpacity>

                <View style={styles.signupContainer}>
                  <Text style={styles.signupText}>
                    Already have an account?{" "}
                  </Text>
                  <TouchableOpacity
                    onPress={() => router.push("/auth/login")}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.signupLink}>Sign in</Text>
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
  keyboardView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  mainContent: {
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 18,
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
    fontSize: 28,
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
    marginBottom: 18,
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
  formCard: {
    backgroundColor: Colors.primaryCard,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  field: {
    marginBottom: 15,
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
  strengthRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 8,
  },
  strengthBars: {
    flex: 1,
    flexDirection: "row",
    gap: 6,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.surfaceElevated,
  },
  strengthLabel: {
    fontSize: 11,
    fontFamily: Fonts.bold,
  },
  remember: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    marginTop: 2,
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
    flex: 1,
    color: Colors.textSecondary,
    fontSize: 12,
    fontFamily: Fonts.regular,
    lineHeight: 17,
  },
  SignUpButton: {
    width: "100%",
  },
  SignUpGradient: {
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  SignUpText: {
    color: Colors.textWhite,
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 16,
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
    marginBottom: 20,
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
