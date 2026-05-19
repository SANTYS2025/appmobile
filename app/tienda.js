import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

// Base de datos local con imágenes incluidas para el catálogo
const CATALOGO_TORRES = {
  "Torre Gamer RTX 4070": {
    precio: "$6'500.000 COP",
    imagen: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500&auto=format&fit=crop&q=60",
    procesador: "AMD Ryzen 7 7800X3D / Intel Core i7-14700K",
    grafica: "NVIDIA GeForce RTX 4070 12GB GDDR6X",
    ram: "32GB DDR5 6000MHz RGB (2x16GB)",
    almacenamiento: "2TB SSD NVMe M.2 PCIe 4.0",
    board: "B650 / Z790 Wifi",
    fuente: "750W 80+ Gold Modular",
    chasis: "Chasis Gamer Vidrio Templado + 4 Fanes ARGB",
  },
  "Torre Gamer RTX 3060": {
    precio: "$3'800.000 COP",
    imagen: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?w=500&auto=format&fit=crop&q=60",
    procesador: "AMD Ryzen 5 5600X / Intel Core i5-12400F",
    grafica: "NVIDIA GeForce RTX 3060 12GB GDDR6",
    ram: "16GB DDR4 3200MHz (2x8GB)",
    almacenamiento: "1TB SSD NVMe M.2",
    board: "B550M / B660M",
    fuente: "600W 80+ Bronze",
    chasis: "Chasis ATX Mesh + 3 Fanes RGB",
  },
  "Workstation Ryzen 9": {
    precio: "$7'800.000 COP",
    imagen: "https://images.unsplash.com/photo-1600861195091-690c92f1d2cc?w=500&auto=format&fit=crop&q=60",
    procesador: "AMD Ryzen 9 7950X (16 Núcleos / 32 Hilos)",
    grafica: "NVIDIA RTX 4060 Ti 16GB (Ideal para VRAM)",
    ram: "64GB DDR5 5600MHz (2x32GB)",
    almacenamiento: "2TB SSD NVMe Kingston KC3000 Premium",
    board: "X670E Pro Wifi",
    fuente: "850W 80+ Gold Certificada",
    chasis: "Chasis Profesional Silencioso o Refrigeración Líquida 360mm",
  },
  "Developer i7 32GB": {
    precio: "$4'500.000 COP",
    imagen: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=500&auto=format&fit=crop&q=60",
    procesador: "Intel Core i7-13700 (16 Núcleos)",
    grafica: "Gráficos Integrados Intel UHD 770 (Opcional dedicada)",
    ram: "32GB DDR5 5200MHz (Edición de código masiva y Docker)",
    almacenamiento: "1TB SSD NVMe M.2 Gen4 Ultra Rápido",
    board: "H770M Pro",
    fuente: "650W 80+ Bronze",
    chasis: "Chasis Minimalista Oficina/Estudio con buen flujo de aire",
  },
  "PC Oficina Intel i5": {
    precio: "$1'900.000 COP",
    imagen: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop&q=60",
    procesador: "Intel Core i5-12400",
    grafica: "Gráficos Integrados Intel UHD 730",
    ram: "16GB DDR4 3200MHz (1x16GB o 2x8GB)",
    almacenamiento: "512GB SSD NVMe M.2",
    board: "H610M",
    fuente: "500W Estándar / Certificada",
    chasis: "Chasis Corporativo Slim o Estándar",
  },
};

export default function Tienda() {
  const { pcSeleccionado, correoCliente } = useLocalSearchParams();
  const router = useRouter();

  // Estado para manejar la vista detallada de una sola torre
  const [pcEnDetalle, setPcEnDetalle] = useState(pcSeleccionado || null);

  const procederAlPago = (nombrePc) => {
    const correoFinal = correoCliente || "tu correo electrónico";
    alert(
      `¡Compra realizada con éxito! 🎉\n\n` +
      `Tu pedido e información detallada de la ${nombrePc} ` +
      `te llegará al correo proporcionado en el formulario:\n📧 ${correoFinal}`
    );
  };

  // VISTA 1: Detalles técnicos de la torre seleccionada
  if (pcEnDetalle) {
    const infoPC = CATALOGO_TORRES[pcEnDetalle] || CATALOGO_TORRES["PC Oficina Intel i5"];

    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>Detalle del Producto</Text>

        <View style={styles.cardDetalle}>
          <Image source={{ uri: infoPC.imagen }} style={styles.imagenDetalle} />
          
          <Text style={styles.modelo}>{pcEnDetalle}</Text>
          <Text style={styles.precio}>{infoPC.precio}</Text>
          
          <View style={styles.divisor} />
          
          <Text style={styles.subtitulo}>Componentes Incluidos:</Text>
          
          <View style={styles.componenteBox}>
            <Text style={styles.componenteLabel}>🧠 Procesador:</Text>
            <Text style={styles.componenteTexto}>{infoPC.procesador}</Text>
          </View>

          <View style={styles.componenteBox}>
            <Text style={styles.componenteLabel}>🎮 Tarjeta Gráfica:</Text>
            <Text style={styles.componenteTexto}>{infoPC.grafica}</Text>
          </View>

          <View style={styles.componenteBox}>
            <Text style={styles.componenteLabel}>⚡ Memoria RAM:</Text>
            <Text style={styles.componenteTexto}>{infoPC.ram}</Text>
          </View>

          <View style={styles.componenteBox}>
            <Text style={styles.componenteLabel}>💾 Almacenamiento:</Text>
            <Text style={styles.componenteTexto}>{infoPC.almacenamiento}</Text>
          </View>

          <View style={styles.componenteBox}>
            <Text style={styles.componenteLabel}>🔌 Tarjeta Madre:</Text>
            <Text style={styles.componenteTexto}>{infoPC.board}</Text>
          </View>

          <View style={styles.componenteBox}>
            <Text style={styles.componenteLabel}>🔋 Fuente de Poder:</Text>
            <Text style={styles.componenteTexto}>{infoPC.fuente}</Text>
          </View>

          <View style={styles.componenteBox}>
            <Text style={styles.componenteLabel}>📦 Chasis / Caja:</Text>
            <Text style={styles.componenteTexto}>{infoPC.chasis}</Text>
          </View>

          <Pressable style={styles.botonCompra} onPress={() => procederAlPago(pcEnDetalle)}>
            <Text style={styles.botonCompraTexto}>Proceder al Pago 🚀</Text>
          </Pressable>

          <View style={styles.grupoBotonesFlujo}>
            <Pressable style={styles.botonVolver} onPress={() => setPcEnDetalle(null)}>
              <Text style={styles.botonVolverTexto}>⬅ Catálogo</Text>
            </Pressable>

            <Pressable style={styles.botonInicio} onPress={() => router.replace("/")}>
              <Text style={styles.botonInicioTexto}>🏠 Inicio</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    );
  }

  // VISTA 2: El catálogo general de la tienda
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Catálogo de Torres</Text>
      <Text style={styles.infoAviso}>Selecciona una torre para ver sus componentes y comprar</Text>

      {Object.keys(CATALOGO_TORRES).map((nombreTorre) => {
        const item = CATALOGO_TORRES[nombreTorre];
        const esRecomendado = nombreTorre === pcSeleccionado;

        return (
          <Pressable
            key={nombreTorre}
            style={[styles.cardCatalogo, esRecomendado && styles.cardRecomendada]}
            onPress={() => setPcEnDetalle(nombreTorre)}
          >
            <Image source={{ uri: item.imagen }} style={styles.imagenCatalogo} />
            
            <View style={styles.infoCatalogoContainer}>
              {esRecomendado && (
                <View style={styles.badgeRecomendado}>
                  <Text style={styles.badgeTexto}>⭐ Tu Recomendación</Text>
                </View>
              )}
              <Text style={styles.tituloTorre}>{nombreTorre}</Text>
              <Text style={styles.precioTorre}>{item.precio}</Text>
              <Text style={styles.textoClic}>Ver detalles ➜</Text>
            </View>
          </Pressable>
        );
      })}

      <View style={styles.grupoBotonesFlujo}>
        <Pressable style={styles.botonVolverMenu} onPress={() => router.back()}>
          <Text style={styles.botonVolverMenuTexto}>Atrás</Text>
        </Pressable>

        <Pressable style={styles.botonInicioMenu} onPress={() => router.replace("/")}>
          <Text style={styles.botonInicioMenuTexto}>🏠 Ir al Inicio</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#f3f4f6", flexGrow: 1 },
  titulo: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 6, color: "#111827" },
  infoAviso: { fontSize: 14, color: "#6b7280", textAlign: "center", marginBottom: 20 },
  
  // Catálogo General
  cardCatalogo: { backgroundColor: "white", borderRadius: 20, marginBottom: 16, overflow: "hidden", elevation: 3, flexDirection: "row" },
  cardRecomendada: { borderWidth: 2, borderColor: "#16a34a" },
  imagenCatalogo: { width: 120, height: 120 },
  infoCatalogoContainer: { flex: 1, padding: 12, justifyContent: "center" },
  tituloTorre: { fontSize: 18, fontWeight: "bold", color: "#111827" },
  precioTorre: { fontSize: 16, fontWeight: "bold", color: "#16a34a", marginTop: 4 },
  textoClic: { fontSize: 13, color: "#2563eb", fontWeight: "600", marginTop: 8 },
  badgeRecomendado: { backgroundColor: "#16a34a", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, alignSelf: "flex-start", marginBottom: 4 },
  badgeTexto: { color: "white", fontSize: 11, fontWeight: "bold" },
  
  // Vista de Detalles
  cardDetalle: { backgroundColor: "white", padding: 20, borderRadius: 24, elevation: 4 },
  imagenDetalle: { width: "100%", height: 200, borderRadius: 16, marginBottom: 16 },
  modelo: { fontSize: 24, fontWeight: "bold", color: "#111827", textAlign: "center" },
  precio: { fontSize: 22, fontWeight: "bold", color: "#16a34a", textAlign: "center", marginTop: 6 },
  divisor: { height: 1, backgroundColor: "#e5e7eb", marginVertical: 16 },
  subtitulo: { fontSize: 18, fontWeight: "bold", marginBottom: 12, color: "#374151" },
  componenteBox: { marginBottom: 14 },
  componenteLabel: { fontSize: 14, fontWeight: "bold", color: "#4b5563" },
  componenteTexto: { fontSize: 15, color: "#1f2937", marginTop: 2 },
  
  // Contenedor para botones alineados en fila
  grupoBotonesFlujo: { flexDirection: "row", gap: 10, marginTop: 12 },

  // Botones internos de la vista de Detalle
  botonCompra: { backgroundColor: "#16a34a", padding: 16, borderRadius: 14, alignItems: "center", marginTop: 20 },
  botonCompraTexto: { color: "white", fontWeight: "bold", fontSize: 16 },
  botonVolver: { flex: 1, backgroundColor: "transparent", padding: 14, borderRadius: 14, alignItems: "center", borderWidth: 1, borderColor: "#9ca3af" },
  botonVolverTexto: { color: "#4b5563", fontWeight: "bold" },
  botonInicio: { flex: 1, backgroundColor: "#111827", padding: 14, borderRadius: 14, alignItems: "center" },
  botonInicioTexto: { color: "white", fontWeight: "bold" },
  
  // Botones inferiores del Catálogo
  botonVolverMenu: { flex: 1, backgroundColor: "transparent", padding: 14, borderRadius: 14, alignItems: "center", borderWidth: 1, borderColor: "#9ca3af" },
  botonVolverMenuTexto: { color: "#4b5563", fontWeight: "bold" },
  botonInicioMenu: { flex: 1, backgroundColor: "#111827", padding: 14, borderRadius: 14, alignItems: "center" },
  botonInicioMenuTexto: { color: "white", fontWeight: "bold" },
});