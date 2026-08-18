import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#101010",
        },
        headerTintColor: "#f0c674",
        headerTitleStyle: {
          fontWeight: "bold",
        },
        contentStyle: {
          backgroundColor: "#101010",
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "VlaDB",
        }}
      />

      <Stack.Screen
        name="franchises/[id]"
        options={{
          title: "Franchise",
        }}
      />

      <Stack.Screen
        name="movies/[id]"
        options={{
          title: "Movie",
        }}
      />
    </Stack>
  );
}
