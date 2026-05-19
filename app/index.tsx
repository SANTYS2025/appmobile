import React, { useEffect, useState } from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "../lib/supabase";

export default function Home() {
  const router = useRouter();

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [usoPc, setUsoPc] = useState("");
  const [presupuesto, setPresupuesto] = useState("");
  const [grafica, setGrafica] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [acepta, setAcepta] = useState(false);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    verificarSesion();
  }, []);

  const verificarSesion = async () => {
    const { data } = await supabase.auth.getSession();

    if (!data.session) {
      router.replace("/login");
    }
  };

  const generarRecomendacion = () => {
    if (usoPc === "Gaming" && presupuesto === "Alto") {
      return "Torre Gamer RTX 4070";
    }

    if (usoPc === "Gaming" && presupuesto === "Medio") {
      return "Torre Gamer RTX 3060";
    }

    if (usoPc === "Diseño") {
      return "Workstation Ryzen 9";
    }

    if (usoPc === "Programación") {
      return "Developer i7 32GB";
    }

    return "PC Oficina Intel i5";
  };

  const guardar = async () => {
    if (!nombre || !correo || !usoPc || !presupuesto || !grafica) {
      alert("Complete todos los campos");
      return;
    }

    if (!acepta) {
      alert("Debe aceptar términos y condiciones");
      return;
    }

    const recomendacion = generarRecomendacion();

    try {
      setCargando(true);

      const { error } = await supabase
        .from("recomendaciones_pc")
        .insert([
          {
            nombre,
            correo: correo,
            acepta_terminos: acepta,
            uso_pc: usoPc,
            presupuesto: presupuesto,
            calidad_grafica: grafica,
            streaming: streaming,
            recomendacion: recomendacion,
          },
        ]);

      if (error) {
        alert(error.message);
        return;
      }

      router.push({
        pathname: "/detalle",
        params: {
          nombre,
          correo, // <-- Enviamos el correo a la pantalla de detalle para la opción 1
          recomendacion,
          usoPc,
          presupuesto,
          grafica,
          streaming: streaming ? "Sí" : "No",
        },
      });
    } catch (error) {
      alert("Error guardando");
    } finally {
      setCargando(false);
    }
  };

  const Opcion = ({ valor, seleccionado, onPress }) => (
    <Pressable
      style={[
        styles.opcion,
        seleccionado && styles.opcionActiva,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.opcionTexto,
          seleccionado && styles.opcionTextoActivo,
        ]}
      >
        {valor}
      </Text>
    </Pressable>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Configura tu PC</Text>

      <TextInput
        placeholder="Nombre"
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        placeholder="Correo"
        style={styles.input}
        value={correo}
        onChangeText={setCorreo}
      />

      <Text style={styles.label}>Uso del PC</Text>
      {[
        "Gaming",
        "Diseño",
        "Programación",
        "Oficina",
      ].map((item) => (
        <Opcion
          key={item}
          valor={item}
          seleccionado={usoPc === item}
          onPress={() => setUsoPc(item)}
        />
      ))}

      <Text style={styles.label}>Presupuesto</Text>
      {["Bajo", "Medio", "Alto"].map((item) => (
        <Opcion
          key={item}
          valor={item}
          seleccionado={presupuesto === item}
          onPress={() => setPresupuesto(item)}
        />
      ))}

      <Text style={styles.label}>Calidad gráfica</Text>
      {["1080p", "2K", "4K"].map((item) => (
        <Opcion
          key={item}
          valor={item}
          seleccionado={grafica === item}
          onPress={() => setGrafica(item)}
        />
      ))}

      <Pressable
        style={styles.check}
        onPress={() => setStreaming(!streaming)}
      >
        <Text>{streaming ? "☑" : "☐"} Haré streaming</Text>
      </Pressable>

      <Pressable
        style={styles.check}
        onPress={() => setAcepta(!acepta)}
      >
        <Text>{acepta ? "☑" : "☐"} Acepto términos</Text>
      </Pressable>

      <Pressable style={styles.boton} onPress={guardar}>
        {cargando ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.botonTexto}>Generar recomendación</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f3f4f6",
    flexGrow: 1,
  },
  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
  },
  label: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 10,
  },
  opcion: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  opcionActiva: {
    backgroundColor: "#111827",
  },
  opcionTexto: {
    fontSize: 16,
  },
  opcionTextoActivo: {
    color: "white",
    fontWeight: "bold",
  },
  check: {
    marginTop: 10,
  },
  boton: {
    backgroundColor: "#111827",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 20,
  },
  botonTexto: {
    color: "white",
    fontWeight: "bold",
  },
});