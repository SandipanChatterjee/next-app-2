import React from "react";

type StatItem = {
  label: string;
  value: string;
};

type Card = {
  id: string;
  title: string;
  value: string;
  change?: string;
  description?: string;
  items?: StatItem[];
};

export default function DashboardList({ data }: { data: Card[] }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 16,
      }}
    >
      {data.map((card) => (
        <div
          key={card.id}
          style={{
            padding: 16,
            borderRadius: 12,
            boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
            background: "linear-gradient(180deg,#ffffff,#f7f9fc)",
          }}
        >
          <h3 style={{ margin: 0, fontSize: 14, color: "#0f172a" }}>
            {card.title}
          </h3>
          <div style={{ fontSize: 22, fontWeight: 700, marginTop: 8 }}>
            {card.value}
          </div>
          {card.change && (
            <div
              style={{
                color: card.change.startsWith("+") ? "#047857" : "#b91c1c",
                marginTop: 6,
              }}
            >
              {card.change}
            </div>
          )}
          {card.description && (
            <div style={{ fontSize: 12, color: "#475569", marginTop: 8 }}>
              {card.description}
            </div>
          )}
          {card.items && card.items.length > 0 && (
            <ul style={{ marginTop: 10, paddingLeft: 16 }}>
              {card.items.map((it, i) => (
                <li key={i} style={{ fontSize: 12, color: "#334155" }}>
                  {it.label}: {it.value}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
