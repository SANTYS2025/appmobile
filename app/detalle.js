import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function Detalle() {
  const datos = useLocalSearchParams();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Recomendación Generada
      </Text>

      <View style={styles.card}>
        <Text style={styles.nombre}>
          {datos.nombre}
        </Text>

        <Text>
          Uso: {datos.usoPc}
        </Text>

        <Text>
          Presupuesto: {datos.presupuesto}
        </Text>

        <Text>
          Gráfica: {datos.grafica}
        </Text>

        <Text>
          Streaming: {datos.streaming}
        </Text>

        <Text style={styles.recomendacion}>
          💻 {datos.recomendacion}
        </Text>

        {/* Botón para ir a la tienda con los parámetros correctos */}
        <Pressable 
          style={styles.botonTienda}
          onPress={() => {
            router.push({
              pathname: "/tienda",
              params: { 
                pcSeleccionado: datos.recomendacion,
                correoCliente: datos.correo // <-- Aquí transferimos el correo
              }
            });
          }}
        >
          <Text style={styles.botonTiendaTexto}>
            🛒 Ir a comprar a la tienda
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f3f4f6",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 20,
  },

  nombre: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  recomendacion: {
    fontSize: 22,
    fontWeight: "bold",
    color: "green",
    marginTop: 20,
    marginBottom: 20,
  },

  botonTienda: {
    backgroundColor: "#111827",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  botonTiendaTexto: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});