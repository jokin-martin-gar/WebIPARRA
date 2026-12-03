import type { Config } from "tailwindcss";

/**
 * Paleta tomada de la demo (lib/design/tokens.ts):
 * - navy  #13294B  azul marino principal (color dominante)
 * - night #0F1F38  azul noche para fondos oscuros
 * - copper #A3491F acento cobre para texto, enlaces y botón principal sobre claro
 * - copper-bright #D06A3A solo en el isotipo y detalles gráficos
 * - cream #F7F5F0  solo en algún bloque puntual
 * - semáforo (ok / warn / bad) solo para mostrar estados
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem" }, screens: { xl: "1200px" } },
    extend: {
      colors: {
        navy: { DEFAULT: "#13294B", 700: "#1A3560", 50: "#EEF1F6" },
        night: "#0F1F38",
        copper: { DEFAULT: "#A3491F", dark: "#8A3C18", bright: "#D06A3A", soft: "#F6E7DE" },
        ink: "#14202E",
        muted: "#55606E",
        line: "#E2E6EC",
        paper: "#F4F6F9", // gris azulado muy suave para alternar fondos
        cream: "#F7F5F0",
        steel: "#3F6496", // familia «Automatizaciones» en el diagrama de piezas
        ok: "#2E7550",
        warn: "#8C580C",
        bad: "#B23A35",
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', "ui-sans-serif", "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        body: ["1.0625rem", { lineHeight: "1.6" }], // 17 px
      },
      borderRadius: { DEFAULT: "6px", md: "6px", lg: "8px" },
      boxShadow: {
        soft: "0 1px 2px rgba(20,32,46,0.05), 0 1px 3px rgba(20,32,46,0.06)",
        lift: "0 2px 4px rgba(20,32,46,0.05), 0 10px 24px -8px rgba(20,32,46,0.14)",
        frame: "0 24px 48px -20px rgba(15,31,56,0.28), 0 2px 6px rgba(15,31,56,0.06)",
      },
      maxWidth: { site: "1200px" },
    },
  },
  plugins: [],
};

export default config;
