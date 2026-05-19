import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#111827",
        },
        headerTintColor: "#ffffff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen
        name="login"
        options={{
          title: "Login",
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="index"
        options={{
          title: "Formulario",
        }}
      />

      <Stack.Screen
        name="lista"
        options={{
          title: "Lista",
        }}
      />

      <Stack.Screen
        name="detalle"
        options={{
          title: "Detalle",
        }}
      />
    </Stack>
  );
}
