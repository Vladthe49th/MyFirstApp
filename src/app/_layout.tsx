import { View, ActivityIndicator } from "react-native";
import { Redirect, Slot, useRouter, useSegments } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { PinProvider, usePin } from "@/context/PinContext";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useEffect } from "react";

const InitialLayout = () => {
  const { token, isLoading } = useAuth();

  const { hasPin, isPinUnlocked, isPinLoading } = usePin();

  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading || isPinLoading) return;

    const inAuthGroup = segments[0] === "(auth)";
    const inPinGroup = segments[0] === "(pin)";

    // Пользователь не авторизован
    if (!token && !inAuthGroup) {
      router.replace("/(auth)/login");
      return;
    }

    // Пользователь авторизован, но PIN ещё не создан
    if (token && !hasPin && !inPinGroup) {
      router.replace("/(pin)/create-pin");
      return;
    }

    // PIN существует, но приложение заблокировано
    if (token && hasPin && !isPinUnlocked && !inPinGroup) {
      router.replace("/(pin)/enter-pin");
      return;
    }

    // Пользователь авторизован и PIN введён
    if (token && isPinUnlocked && (inAuthGroup || inPinGroup)) {
      router.replace("/(tabs)/profile");
    }
  }, [token, isLoading, isPinLoading, hasPin, isPinUnlocked, segments]);

  if (isLoading || isPinLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="#6e0e36" />
      </View>
    );
  }

  return <Slot />;
};

const RootLayout = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <PinProvider>
            <InitialLayout />
          </PinProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default RootLayout;
