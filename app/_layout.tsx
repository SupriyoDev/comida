import "@/app/global.css";
import { Stack } from "expo-router";

export default function RootLayout() {
  const isAuth = false;

  return (
    <Stack>
      <Stack.Protected guard={isAuth}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={!isAuth}>
        <Stack.Screen name="(auth)/welcome" />
        <Stack.Screen name="(auth)/sign-in" />
        <Stack.Screen name="(auth)/sign-up" />
      </Stack.Protected>
    </Stack>
  );
}
