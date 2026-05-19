import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "../lib/supabase.js";

function MenuNavegacion({ router }) {
  return (
    <View style={styles.menuContainer}>
      <Pressable
        style={styles.menuBoton}
        onPress={() => router.replace("/")}
      >
        <Text style={styles.menuTexto}>
          📝 Formulario
        </Text>
      </Pressable>

      <Pressable
        style={styles.menuBoton}
        onPress={() => router.push("/lista")}
      >
        <Text style={styles.menuTexto}>
          📋 Lista
        </Text>
      </Pressable>
    </View>
  );
}

export default function Lista() {
  const router = useRouter();

  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      setCargando(true);

      const { data, error } = await supabase
        .from("recomendaciones_pc")
        .select("*")
        .order("id", { ascending: false });

      if (error) {
        alert(error.message);
        return;
      }

      setDatos(data || []);
    } catch (error) {
      alert("Error cargando datos");
    } finally {
      setCargando(false);
    }
  };

  const obtenerColor = (recomendacion) => {
    if (!recomendacion) return "#6b7280";

    if (recomendacion.includes("RTX")) {
      return "#16a34a";
    }

    if (recomendacion.includes("Workstation")) {
      return "#2563eb";
    }

    if (recomendacion.includes("Developer")) {
      return "#7c3aed";
    }

    return "#ea580c";
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.headerCard}>
        <Text style={styles.nombre}>
          {item.nombre}
        </Text>

        <View
          style={[
            styles.badge,
            {
              backgroundColor: obtenerColor(item.recomendacion),
            },
          ]}
        >
          <Text style={styles.badgeTexto}>
            PC Recomendada
          </Text>
        </View>
      </View>

      <Text style={styles.recomendacion}>
        💻 {item.recomendacion}
      </Text>

      <View style={styles.infoContainer}>
        <Text style={styles.info}>
          🎮 Uso: {item.uso_pc}
        </Text>

        <Text style={styles.info}>
          💰 Presupuesto: {item.presupuesto}
        </Text>

        <Text style={styles.info}>
          🖥️ Gráficos: {item.calidad_grafica}
        </Text>

        <Text style={styles.info}>
          📡 Streaming: {item.streaming ? "Sí" : "No"}
        </Text>

        <Text style={styles.info}>
          📧 {item.correo}
        </Text>

        <Text style={styles.info}>
          ✅ Términos: {item.acepta_terminos ? "Aceptados" : "No"}
        </Text>

        {/* Botón directo a la tienda desde el historial */}
        <Pressable 
          style={styles.botonTarjetaTienda}
          onPress={() => {
            router.push({
              pathname: "/tienda",
              params: { 
                pcSeleccionado: item.recomendacion,
                correoCliente: item.correo 
              }
            });
          }}
        >
          <Text style={styles.botonTarjetaTiendaTexto}>🛒 Comprar esta torre</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <MenuNavegacion router={router} />

      <Text style={styles.titulo}>
        Historial de PCs
      </Text>

      {cargando ? (
        <View style={styles.loader}>
          <ActivityIndicator
            size="large"
            color="#111827"
          />
        </View>
      ) : datos.length === 0 ? (
        <View style={styles.vacio}>
          <Text style={styles.vacioTexto}>
            No hay recomendaciones guardadas
          </Text>
        </View>
      ) : (
        <FlatList
          data={datos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f3f4f6",
  },
  menuContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  menuBoton: {
    flex: 1,
    backgroundColor: "#111827",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  menuTexto: {
    color: "white",
    fontWeight: "bold",
    fontSize: 13,
  },
  titulo: {
    fontSize: 28,
    marginBottom: 20,
    fontWeight: "bold",
    textAlign: "center",
    color: "#111827",
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  vacio: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  vacioTexto: {
    fontSize: 16,
    color: "#6b7280",
  },
  card: {
    backgroundColor: "white",
    padding: 18,
    marginBottom: 14,
    borderRadius: 18,
    elevation: 4,
  },
  headerCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  nombre: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeTexto: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  recomendacion: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 14,
    color: "#111827",
  },
  infoContainer: {
    gap: 6,
  },
  info: {
    fontSize: 15,
    color: "#374151",
  },
  botonTarjetaTienda: {
    backgroundColor: "#111827",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 12,
  },
  botonTarjetaTiendaTexto: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },
});