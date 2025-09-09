"use client";

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  Tooltip,
  ZoomControl,
  ScaleControl,
} from "react-leaflet";
import type { LatLngBoundsExpression } from "leaflet";

export default function Home() {
  const castles = [
    {
      id: "himeji",
      name_ja: "姫路城 / Himeji Castle",
      prefecture: "Hyogo",
      city: "Himeji",
      type: "Original Keep",
      lat: 34.839,
      lng: 134.693,
      image:
        "https://images.unsplash.com/photo-1593297372293-6aa3e133657b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0",
      description: "Known as the 'White Heron Castle' for its elegant appearance. UNESCO World Heritage Site.",

    },
    {
      id: "matsumoto",
      name_ja: "松本城 / Matsumoto Castle",
      prefecture: "Nagano",
      city: "Matsumoto",
      type: "Original Keep",
      lat: 36.238,
      lng: 137.969,
      image:
        "https://images.unsplash.com/photo-1653961187085-a10391440694?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0",
        description: "Famous for its black exterior, also called 'Crow Castle'. One of Japan’s most complete original castles.",

    },
    {
      id: "osaka",
      name_ja: "大阪城 / Osaka Castle",
      prefecture: "Osaka",
      city: "Osaka",
      type: "Reconstructed Keep",
      lat: 34.687,
      lng: 135.526,
      image:
        "https://images.unsplash.com/photo-1626275515418-ae406fa3da38?q=80&w=1167&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      description: "Originally built by Toyotomi Hideyoshi in the 16th century, Osaka Castle played a major role in the unification of Japan. The current keep is a 20th-century reconstruction.",

    },
    {
      id: "nagoya",
      name_ja: "名古屋城 / Nagoya Castle",
      prefecture: "Aichi",
      city: "Nagoya",
      type: "Reconstructed Keep",
      lat: 35.183,
      lng: 136.899,
      image:
        "https://images.unsplash.com/photo-1719805053349-e8974bb0c60d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

      description: "Built in 1612 by Tokugawa Ieyasu, Nagoya Castle is famous for its golden shachihoko (mythical tiger-fish) roof ornaments. It was heavily damaged in WWII and later reconstructed.",

    },
    {
      id: "hirosaki",
      name_ja: "弘前城 / Hirosaki Castle",
      prefecture: "Aomori",
      city: "Hirosaki",
      type: "Original Keep",
      lat: 40.606,
      lng: 140.463,
      image:
        "https://images.unsplash.com/photo-1679292662445-04703159cc05?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      description: "Completed in 1611, Hirosaki Castle is one of the few original keeps in Japan. It is famous for cherry blossoms, drawing thousands of visitors each spring.",

    },
    {
      id: "inuyama",
      name_ja: "犬山城 / Inuyama Castle",
      prefecture: "Aichi",
      city: "Inuyama",
      type: "Original Keep",
      lat: 35.387,
      lng: 136.939,
      image:
        "https://images.unsplash.com/photo-1694945080807-6c0adb216a03?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      description: "Built in 1537, Inuyama Castle is one of the oldest surviving wooden keeps in Japan. It stands on a hill overlooking the Kiso River and retains much of its original structure.",

    },
    {
      id: "bitchu_matsuyama",
      name_ja: "備中松山城 / Bitchu-Matsuyama Castle",
      prefecture: "Okayama",
      city: "Takahashi",
      type: "Original Keep",
      lat: 34.791,
      lng: 133.621,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/8/83/Bitchu-Matsuyama_Castle01n3200.jpg",
    },
    {
      id: "marugame",
      name_ja: "丸亀城 / Marugame Castle",
      prefecture: "Kagawa",
      city: "Marugame",
      type: "Original Keep",
      lat: 34.286,
      lng: 133.799,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/d/d4/Marugame_Castle_Kagawa.jpg",
    },
    {
      id: "uwajima",
      name_ja: "宇和島城 / Uwajima Castle",
      prefecture: "Ehime",
      city: "Uwajima",
      type: "Original Keep",
      lat: 33.223,
      lng: 132.56,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/6/65/Uwajima_Castle.jpg",
    },
    {
      id: "matsuyama",
      name_ja: "松山城 / Matsuyama Castle",
      prefecture: "Ehime",
      city: "Matsuyama",
      type: "Original Keep",
      lat: 33.841,
      lng: 132.765,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/3/3d/Matsuyama_Castle_in_Ehime_prefecture.jpg",
    },
    {
      id: "kochi",
      name_ja: "高知城 / Kochi Castle",
      prefecture: "Kochi",
      city: "Kochi",
      type: "Original Keep",
      lat: 33.559,
      lng: 133.531,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/6/65/Kochi_Castle_Tenshukaku.jpg",
    },
  ];


   // ★ Fit all pins
  const bounds: LatLngBoundsExpression = [
    [Math.min(...castles.map((c) => c.lat)), Math.min(...castles.map((c) => c.lng))],
    [Math.max(...castles.map((c) => c.lat)), Math.max(...castles.map((c) => c.lng))],
  ];

  // ★ Lock map within Japan
  const JP_BOUNDS: LatLngBoundsExpression = [
    [24.0, 122.0], // SW
    [46.5, 153.0], // NE
  ];

  return (
    <main style={{ fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif", padding: 24 }}>
      <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 12 }}>Japanese Castle</h1>

      <div style={{ height: "70vh", marginBottom: 32, border: "1px solid #ddd", borderRadius: 12, overflow: "hidden" }}>
        <MapContainer
          // 初期は日本の真ん中付近、ただし下の whenCreated ですぐ bounds にフィット
          center={[35.2, 135.5]}
          zoom={6}
          style={{ height: "100%", width: "100%" }}
          scrollWheelZoom
          zoomControl={false} // 位置を右下にするため一旦OFF
          whenCreated={(map) => map.fitBounds(bounds, { padding: [40, 40] })}
        >
          {/* ★ Carto Positron（高コントラスト・見やすい） */}
          <TileLayer
            attribution='&copy; OpenStreetMap &copy; CARTO'
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            detectRetina
            maxZoom={19}
          />

          {/* ズームUIを右下、縮尺バーを左下に */}
          <ZoomControl position="bottomright" />
          <ScaleControl position="bottomleft" />

          {castles.map((c) => (
  <CircleMarker
    key={c.id}
    center={[c.lat, c.lng]}
    radius={9}
    weight={3}
    color="#111"
    fillColor="#2f80ed"
    fillOpacity={0.9}
  >
    {/* ★ 常時表示のラベル */}
    <Tooltip direction="top" offset={[0, -10]} opacity={1} permanent>
      {c.name_ja}
    </Tooltip>

    <Popup>
      <div style={{ fontWeight: 700, marginBottom: 4 }}>{c.name_ja}</div>
      <div style={{ fontSize: 12, color: "#555" }}>
        {c.prefecture} {c.city}（{c.type}）
      </div>
      <div style={{ marginTop: 6 }}>
        <a
          href={`https://www.google.com/maps?q=${c.lat},${c.lng}`}
          target="_blank"
          rel="noreferrer"
        >
          Googleマップで開く
        </a>
      </div>
    </Popup>
  </CircleMarker>
))}

        </MapContainer>
      </div>
             {/* Gallery */}
      <section>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Gallery</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 16,
          }}
        >
          {castles.map((c) => (
            <div
              key={c.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: 12,
                overflow: "hidden",
                background: "#fff",
              }}
            >
              <img
                src={c.image}
                alt={c.name_ja}
                style={{ width: "100%", display: "block" }}
              />
              <div style={{ padding: 12 }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>{c.name_ja}</div>
                <div style={{ fontSize: 12, color: "#666", marginBottom: 6 }}>
                  {c.city}, {c.prefecture} ({c.type})
                </div>
                {c.description && (
                  <p style={{ fontSize: 12, color: "#444", lineHeight: 1.4 }}>
                    {c.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

