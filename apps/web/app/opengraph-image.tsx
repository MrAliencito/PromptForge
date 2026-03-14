import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 56,
          background:
            "radial-gradient(circle at top, rgba(34,211,238,0.24), transparent 32%), linear-gradient(135deg, #040610 0%, #071122 45%, #12081a 100%)",
          color: "white"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 22,
              background: "rgba(34,211,238,0.16)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28
            }}
          >
            PF
          </div>
          <div style={{ fontSize: 24, letterSpacing: 8 }}>PROMPTFORGE</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 920 }}>
          <div style={{ fontSize: 78, lineHeight: 0.96, fontWeight: 700 }}>
            Diseña, compara y evalúa prompts en un workspace open source con estética premium.
          </div>
          <div style={{ fontSize: 28, color: "rgba(226, 232, 240, 0.85)" }}>
            Historial de versiones, corridas comparativas, datasets, snapshots públicos y un provider mock listo para funcionar en local desde el primer día.
          </div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {["Versionado", "Playground", "Evals", "Galería"].map((item) => (
            <div
              key={item}
              style={{
                padding: "14px 20px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.05)",
                fontSize: 22
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
