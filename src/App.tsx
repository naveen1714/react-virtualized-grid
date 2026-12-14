import React, { useState, useMemo } from "react";

interface RowItem {
  id: number;
  name: string;
  stack: string;
  status: string;
}

const TOTAL_ROWS = 10000;
const ROW_HEIGHT = 40;
const VIEWPORT_HEIGHT = 400;

export default function App() {
  const [scrollTop, setScrollTop] = useState<number>(0);
  const [search, setSearch] = useState<string>("");

  const allRows = useMemo<RowItem[]>(
    () =>
      Array.from({ length: TOTAL_ROWS }, (_, i) => ({
        id: i + 1,
        name: `Engineer #${i + 1}`,
        stack: i % 3 === 0 ? "React + TypeScript" : i % 3 === 1 ? "Next.js + Node" : "JavaScript + Redux",
        status: i % 4 === 0 ? "Review" : "Active",
      })),
    []
  );

  const filtered = useMemo(
    () =>
      allRows.filter(
        (r) =>
          r.name.toLowerCase().includes(search.toLowerCase()) ||
          r.stack.toLowerCase().includes(search.toLowerCase())
      ),
    [allRows, search]
  );

  const startIndex = Math.floor(scrollTop / ROW_HEIGHT);
  const visibleCount = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT) + 2;
  const visibleRows = filtered.slice(startIndex, startIndex + visibleCount);

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 800, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Virtualized Data Grid ({filtered.length.toLocaleString()} Rows)</h1>
      <p style={{ color: "#555" }}>Only {visibleRows.length} DOM nodes are mounted at any time.</p>
      <input
        placeholder="Filter 10,000 rows by name or stack..."
        value={search}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          setSearch(e.target.value);
          setScrollTop(0);
        }}
        style={{ width: "100%", padding: 10, marginBottom: 12 }}
      />
      <div
        onScroll={(e: React.UIEvent<HTMLDivElement>) => setScrollTop(e.currentTarget.scrollTop)}
        style={{ height: VIEWPORT_HEIGHT, overflowY: "auto", border: "1px solid #ccc", borderRadius: 8, position: "relative" }}
      >
        <div style={{ height: filtered.length * ROW_HEIGHT, position: "relative" }}>
          <div style={{ transform: `translateY(${startIndex * ROW_HEIGHT}px)` }}>
            {visibleRows.map((row) => (
              <div
                key={row.id}
                style={{
                  height: ROW_HEIGHT,
                  display: "grid",
                  gridTemplateColumns: "80px 1fr 1fr 100px",
                  alignItems: "center",
                  padding: "0 12px",
                  borderBottom: "1px solid #eee",
                }}
              >
                <strong>#{row.id}</strong>
                <span>{row.name}</span>
                <span>{row.stack}</span>
                <span>{row.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
