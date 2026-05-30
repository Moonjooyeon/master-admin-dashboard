"use client";

import React, { useState } from "react";

// ── Types ──────────────────────────────────────────────────────────────────────
interface ActiveSite {
    id: string;
    name: string;
    status: "active" | "pending";
}

// ── Mock data ──────────────────────────────────────────────────────────────────
const initialSites: ActiveSite[] = [
    { id: "site-1", name: "1. alpha",   status: "active"  },
    { id: "site-2", name: "2. bravo",   status: "active"  },
    { id: "site-3", name: "3. charlie", status: "active"  },
    { id: "site-4", name: "4. delta",   status: "active"  },
    { id: "site-p", name: "추가 대기",  status: "pending" },
];

const dbResources = [
    { name: "Primary DB",   usage: 87 },
    { name: "Replica 01",   usage: 62 },
    { name: "Redis Cache",  usage: 34 },
    { name: "Backup Store", usage: 21 },
];

const engineModules = [
    { label: "AI 번역 모듈",  active: false },
    { label: "AI 문서 모듈",  active: false },
    { label: "AI 에디팅",     active: true  },
    { label: "AI 매칭 모듈",  active: false },
    { label: "AI 분석 모듈",  active: false },
    { label: "AI 보안 모듈",  active: false },
];

// ── Helpers ────────────────────────────────────────────────────────────────────
function usageColor(pct: number): string {
    if (pct >= 80) return "#E24B4A";
    if (pct >= 55) return "#BA7517";
    return "#1D9E75";
}

// ── Sub-components ─────────────────────────────────────────────────────────────

/** Thin horizontal progress bar */
function UsageBar({ pct }: { pct: number }) {
    return (
        <div
            style={{
                marginTop: 4,
                height: 4,
                borderRadius: 2,
                background: "var(--color-bg-subtle)",
                overflow: "hidden",
            }}
        >
            <div
                style={{
                    height: "100%",
                    width: `${pct}%`,
                    borderRadius: 2,
                    background: usageColor(pct),
                    transition: "width 0.4s ease",
                }}
            />
        </div>
    );
}

/** DB Resource Table card */
function DbResourceTable() {
    return (
        <div style={styles.card}>
            <div style={styles.cardHeader}>
                <span style={styles.cardTitle}>DB 리소스</span>
                <span style={styles.badge}>LIVE</span>
            </div>
            <div style={styles.cardBody}>
                {/* Column headers */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 80px",
                        gap: 8,
                        paddingBottom: 6,
                        borderBottom: "0.5px solid var(--color-border)",
                        marginBottom: 4,
                    }}
                >
                    <span style={styles.colHead}>인스턴스</span>
                    <span style={{ ...styles.colHead, textAlign: "right" }}>사용률</span>
                </div>

                {dbResources.map((r) => (
                    <div
                        key={r.name}
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 80px",
                            gap: 8,
                            padding: "6px 0",
                            borderBottom: "0.5px solid var(--color-border-subtle)",
                        }}
                    >
                        <span style={styles.cellName}>{r.name}</span>
                        <div>
              <span style={{ ...styles.mono, fontSize: 11, color: "var(--color-text-secondary)" }}>
                {r.usage}%
              </span>
                            <UsageBar pct={r.usage} />
                        </div>
                    </div>
                ))}

                <div style={{ marginTop: 12, borderTop: "0.5px solid var(--color-border)", paddingTop: 10 }}>
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: 5,
                        }}
                    >
                        <span style={styles.colHead}>연결 풀</span>
                        <span style={{ ...styles.mono, fontSize: 11 }}>248 / 500</span>
                    </div>
                    <div
                        style={{
                            height: 3,
                            borderRadius: 2,
                            background: "var(--color-bg-subtle)",
                            overflow: "hidden",
                        }}
                    >
                        <div
                            style={{
                                height: "100%",
                                width: "49.6%",
                                borderRadius: 2,
                                background: usageColor(62),
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

/** Site Builder Form card */
function SiteBuilderForm({ onAddSite }: { onAddSite: (domain: string) => void }) {
    const [domain, setDomain]     = useState("");
    const [template, setTemplate] = useState("기본형");
    const [region, setRegion]     = useState("ap-northeast-2 (서울)");
    const [flash, setFlash]       = useState(false);

    const handleDeploy = () => {
        if (!domain.trim()) return;
        onAddSite(domain.trim());
        setDomain("");
        setFlash(true);
        setTimeout(() => setFlash(false), 1800);
    };

    return (
        <div style={styles.card}>
            <div style={styles.cardHeader}>
                <span style={styles.cardTitle}>사이트 빌더</span>
            </div>
            <div style={styles.cardBody}>
                <FormField label="도메인">
                    <input
                        className="mad-input"
                        type="text"
                        placeholder="example.com"
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleDeploy()}
                    />
                </FormField>

                <FormField label="템플릿">
                    <select className="mad-select" value={template} onChange={(e) => setTemplate(e.target.value)}>
                        {["기본형", "미디어형", "쇼핑몰형", "커뮤니티형"].map((t) => (
                            <option key={t}>{t}</option>
                        ))}
                    </select>
                </FormField>

                <FormField label="리전">
                    <select className="mad-select" value={region} onChange={(e) => setRegion(e.target.value)}>
                        {[
                            "ap-northeast-2 (서울)",
                            "us-east-1 (버지니아)",
                            "eu-west-1 (아일랜드)",
                        ].map((r) => (
                            <option key={r}>{r}</option>
                        ))}
                    </select>
                </FormField>

                <div style={{ borderTop: "0.5px solid var(--color-border)", margin: "10px 0" }} />

                <button
                    className="mad-deploy-btn"
                    style={{
                        background: flash ? "#1D9E75" : "var(--color-text-primary)",
                    }}
                    onClick={handleDeploy}
                    disabled={!domain.trim()}
                >
                    {flash ? "✓ 배포 완료" : "+ 사이트 배포"}
                </button>
            </div>
        </div>
    );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div style={{ marginBottom: 8 }}>
            <label
                style={{
                    display: "block",
                    fontSize: 10,
                    fontWeight: 500,
                    letterSpacing: "0.05em",
                    textTransform: "uppercase" as const,
                    color: "var(--color-text-tertiary)",
                    marginBottom: 4,
                }}
            >
                {label}
            </label>
            {children}
        </div>
    );
}

/** Infrastructure Stats card */
function InfrastructureStats({ siteCount }: { siteCount: number }) {
    const stats = [
        { label: "활성 사이트",  value: siteCount,          sub: "가동 중"    },
        { label: "서버 수",      value: 12 + (siteCount - 4), sub: "인스턴스" },
        { label: "CPU 평균",     value: "54%",               sub: "전체 평균"  },
        { label: "메모리",       value: "68%",               sub: "사용 중"    },
    ];

    return (
        <div style={styles.card}>
            <div style={styles.cardHeader}>
                <span style={styles.cardTitle}>인프라 현황</span>
            </div>
            <div style={styles.cardBody}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 6,
                    }}
                >
                    {stats.map((s) => (
                        <div key={s.label} style={styles.statCell}>
                            <div style={styles.statLabel}>{s.label}</div>
                            <div style={styles.statValue}>{s.value}</div>
                            <div style={styles.statSub}>{s.sub}</div>
                        </div>
                    ))}
                </div>

                {/* Uptime row */}
                <div style={{ ...styles.statCell, marginTop: 6, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                        <div style={styles.statLabel}>업타임</div>
                        <div style={{ ...styles.mono, fontSize: 13, fontWeight: 600, color: "#1D9E75" }}>99.7%</div>
                    </div>
                    <div
                        style={{
                            flex: 1,
                            marginLeft: 12,
                            height: 4,
                            borderRadius: 2,
                            background: "var(--color-bg-subtle)",
                            overflow: "hidden",
                        }}
                    >
                        <div style={{ height: "100%", width: "99.7%", borderRadius: 2, background: "#1D9E75" }} />
                    </div>
                </div>

                {/* Network row */}
                <div
                    style={{
                        ...styles.statCell,
                        marginTop: 6,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <div>
                        <div style={styles.statLabel}>네트워크</div>
                        <div style={{ ...styles.mono, fontSize: 13, fontWeight: 500 }}>2.4 Gbps</div>
                    </div>
                    <span style={{ fontSize: 10, color: "#1D9E75" }}>▲ 정상</span>
                </div>
            </div>
        </div>
    );
}

/** Active Channel List card */
function ActiveChannelList({ sites, siteCount }: { sites: ActiveSite[]; siteCount: number }) {
    return (
        <div style={styles.card}>
            <div style={styles.cardHeader}>
                <span style={styles.cardTitle}>활성 채널</span>
                <span style={styles.badge}>
          {siteCount} / {siteCount + 1}
        </span>
            </div>
            <div style={styles.cardBody}>
                {sites.map((site) => (
                    <div
                        key={site.id}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            padding: "7px 0",
                            borderBottom: "0.5px solid var(--color-border-subtle)",
                        }}
                    >
                        {/* Status dot */}
                        <div
                            style={{
                                width: 6,
                                height: 6,
                                borderRadius: "50%",
                                flexShrink: 0,
                                background: site.status === "active" ? "#1D9E75" : "#BA7517",
                            }}
                        />

                        {/* Name */}
                        <span
                            style={{
                                flex: 1,
                                fontSize: 12,
                                fontWeight: 500,
                                color:
                                    site.status === "pending"
                                        ? "var(--color-text-tertiary)"
                                        : "var(--color-text-primary)",
                            }}
                        >
              {site.name}
            </span>

                        {/* Tag */}
                        <span
                            style={
                                site.status === "active"
                                    ? styles.tagActive
                                    : styles.tagPending
                            }
                        >
              {site.status === "active" ? "active" : "pending"}
            </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ── Main Dashboard ─────────────────────────────────────────────────────────────
export default function MasterDashboard() {
    const [sites, setSites]         = useState<ActiveSite[]>(initialSites);
    const [siteCount, setSiteCount] = useState(4);

    const handleAddSite = (domain: string) => {
        const newCount = siteCount + 1;
        setSiteCount(newCount);
        setSites((prev) => {
            const siteName = domain.split(".")[0] || "신규";
            const newSite: ActiveSite = {
                id:     `site-${Date.now()}`,
                name:   `${newCount}. ${siteName}`,
                status: "active",
            };
            const actives = prev.filter((s) => s.status === "active");
            const pending = prev.find((s) => s.status === "pending");
            return pending ? [...actives, newSite, pending] : [...actives, newSite];
        });
    };

    return (
        <>
            {/* ── Inline CSS (scoped via class prefix) ── */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans+KR:wght@300;400;500;600&display=swap');

        :root {
          --color-bg:            #f5f5f3;
          --color-surface:       #ffffff;
          --color-bg-subtle:     #f0efec;
          --color-border:        rgba(0,0,0,0.14);
          --color-border-subtle: rgba(0,0,0,0.07);
          --color-text-primary:  #1a1a18;
          --color-text-secondary:#555551;
          --color-text-tertiary: #888780;
        }

        @media (prefers-color-scheme: dark) {
          :root {
            --color-bg:            #111110;
            --color-surface:       #1c1c1a;
            --color-bg-subtle:     #252523;
            --color-border:        rgba(255,255,255,0.12);
            --color-border-subtle: rgba(255,255,255,0.06);
            --color-text-primary:  #f0ede8;
            --color-text-secondary:#a09e98;
            --color-text-tertiary: #5f5e5a;
          }
        }

        .mad-input {
          width: 100%;
          height: 32px;
          padding: 0 8px;
          font-size: 12px;
          font-family: 'IBM Plex Mono', monospace;
          border: 0.5px solid var(--color-border);
          border-radius: 8px;
          background: var(--color-bg-subtle);
          color: var(--color-text-primary);
          outline: none;
          transition: border-color 0.15s;
          box-sizing: border-box;
        }
        .mad-input:focus { border-color: var(--color-text-secondary); }
        .mad-input::placeholder { color: var(--color-text-tertiary); }

        .mad-select {
          width: 100%;
          height: 32px;
          padding: 0 8px;
          font-size: 12px;
          font-family: 'IBM Plex Mono', monospace;
          border: 0.5px solid var(--color-border);
          border-radius: 8px;
          background: var(--color-bg-subtle);
          color: var(--color-text-primary);
          outline: none;
          appearance: none;
          -webkit-appearance: none;
          cursor: pointer;
          box-sizing: border-box;
        }

        .mad-deploy-btn {
          width: 100%;
          height: 32px;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.03em;
          border: none;
          border-radius: 8px;
          color: var(--color-surface);
          cursor: pointer;
          transition: opacity 0.15s, background 0.25s;
        }
        .mad-deploy-btn:hover  { opacity: 0.88; }
        .mad-deploy-btn:active { opacity: 0.72; }
        .mad-deploy-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        .mad-chip {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          font-weight: 500;
          padding: 5px 12px;
          border-radius: 8px;
          border: 0.5px solid var(--color-border);
          background: var(--color-bg-subtle);
          color: var(--color-text-secondary);
          cursor: default;
          transition: border-color 0.15s, color 0.15s;
        }
        .mad-chip:hover { border-color: var(--color-text-tertiary); color: var(--color-text-primary); }
        .mad-chip-active {
          background: rgba(29,158,117,0.1);
          border-color: rgba(29,158,117,0.45);
          color: #1D9E75;
        }
      `}</style>

            <div
                style={{
                    fontFamily: "'IBM Plex Sans KR', sans-serif",
                    background: "var(--color-bg)",
                    minHeight: "100vh",
                }}
            >
                {/* ── Header ── */}
                <header
                    style={{
                        background: "var(--color-surface)",
                        borderBottom: "0.5px solid var(--color-border)",
                        height: 52,
                        padding: "0 1.5rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    {/* Brand */}
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div
                            style={{
                                width: 8,
                                height: 8,
                                borderRadius: "50%",
                                background: "#1D9E75",
                                boxShadow: "0 0 0 3px rgba(29,158,117,0.2)",
                                flexShrink: 0,
                            }}
                        />
                        <span
                            style={{
                                fontFamily: "'IBM Plex Mono', monospace",
                                fontSize: 12,
                                fontWeight: 600,
                                letterSpacing: "0.08em",
                                color: "var(--color-text-primary)",
                            }}
                        >
              MASTER ADMIN ENGINE{" "}
                            <span style={{ color: "var(--color-text-tertiary)", fontWeight: 400 }}>v1.6.4</span>
            </span>
                    </div>

                    {/* Stats */}
                    <div style={{ display: "flex" }}>
                        {[
                            { label: "활성 채널",  value: String(siteCount) },
                            { label: "총 트래픽",  value: "180 TB" },
                            { label: "전체 매출",  value: "1.57억" },
                        ].map((s, i) => (
                            <div
                                key={s.label}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 6,
                                    padding: "0 16px",
                                    borderLeft: i === 0 ? "0.5px solid var(--color-border-subtle)" : "0.5px solid var(--color-border-subtle)",
                                    height: 52,
                                }}
                            >
                                <span style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>{s.label}</span>
                                <span
                                    style={{
                                        fontFamily: "'IBM Plex Mono', monospace",
                                        fontSize: 12,
                                        fontWeight: 500,
                                        color: "var(--color-text-primary)",
                                    }}
                                >
                  {s.value}
                </span>
                            </div>
                        ))}
                    </div>
                </header>

                <main style={{ padding: "1.25rem 1.5rem 0" }}>
                    {/* ── Engine Module Bar ── */}
                    <section
                        style={{
                            background: "var(--color-surface)",
                            border: "0.5px solid var(--color-border-subtle)",
                            borderRadius: 12,
                            padding: "1rem 1.25rem",
                            marginBottom: "1.25rem",
                        }}
                    >
                        <div
                            style={{
                                fontSize: 11,
                                fontWeight: 500,
                                letterSpacing: "0.06em",
                                color: "var(--color-text-tertiary)",
                                textTransform: "uppercase",
                                marginBottom: "0.75rem",
                            }}
                        >
                            6대 핵심 엔진 코어 &amp; 6대 확장 플러그인
                        </div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                            {engineModules.map((m) => (
                                <div
                                    key={m.label}
                                    className={`mad-chip${m.active ? " mad-chip-active" : ""}`}
                                >
                                    <div
                                        style={{
                                            width: 5,
                                            height: 5,
                                            borderRadius: "50%",
                                            background: m.active ? "#1D9E75" : "var(--color-text-tertiary)",
                                        }}
                                    />
                                    {m.label}
                                    {m.active && (
                                        <span style={{ fontSize: 10, opacity: 0.7 }}>즉시 활성</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ── 4-column Grid ── */}
                    <section
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                            gap: "1rem",
                            paddingBottom: "1.5rem",
                        }}
                    >
                        <DbResourceTable />
                        <SiteBuilderForm onAddSite={handleAddSite} />
                        <InfrastructureStats siteCount={siteCount} />
                        <ActiveChannelList sites={sites} siteCount={siteCount} />
                    </section>
                </main>
            </div>
        </>
    );
}

// ── Shared style tokens ────────────────────────────────────────────────────────
const styles = {
    mono: {
        fontFamily: "'IBM Plex Mono', monospace",
    } as React.CSSProperties,

    card: {
        background:   "var(--color-surface)",
        border:       "0.5px solid var(--color-border-subtle)",
        borderRadius: 12,
        overflow:     "hidden",
    } as React.CSSProperties,

    cardHeader: {
        padding:        "0.875rem 1rem 0",
        display:        "flex",
        alignItems:     "center",
        justifyContent: "space-between",
        marginBottom:   "0.875rem",
    } as React.CSSProperties,

    cardTitle: {
        fontSize:      11,
        fontWeight:    500,
        letterSpacing: "0.05em",
        color:         "var(--color-text-tertiary)",
        textTransform: "uppercase",
    } as React.CSSProperties,

    cardBody: {
        padding: "0 1rem 1rem",
    } as React.CSSProperties,

    badge: {
        fontFamily:    "'IBM Plex Mono', monospace",
        fontSize:      10,
        padding:       "2px 7px",
        borderRadius:  8,
        border:        "0.5px solid var(--color-border-subtle)",
        color:         "var(--color-text-tertiary)",
        letterSpacing: "0.04em",
    } as React.CSSProperties,

    colHead: {
        fontSize:      10,
        fontWeight:    500,
        letterSpacing: "0.04em",
        color:         "var(--color-text-tertiary)",
        textTransform: "uppercase",
    } as React.CSSProperties,

    cellName: {
        fontSize:   11,
        fontWeight: 500,
        color:      "var(--color-text-primary)",
    } as React.CSSProperties,

    input: {
        // Applied via className="mad-input" — here only for inline override if needed
    } as React.CSSProperties,

    select: {} as React.CSSProperties,

    btnPrimary: {
        // Applied via className="mad-deploy-btn"
    } as React.CSSProperties,

    statCell: {
        background:   "var(--color-bg-subtle)",
        borderRadius: 8,
        padding:      "8px 10px",
    } as React.CSSProperties,

    statLabel: {
        fontSize:      10,
        fontWeight:    500,
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        color:         "var(--color-text-tertiary)",
        marginBottom:  2,
    } as React.CSSProperties,

    statValue: {
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize:   16,
        fontWeight: 600,
        color:      "var(--color-text-primary)",
    } as React.CSSProperties,

    statSub: {
        fontSize:  10,
        color:     "var(--color-text-tertiary)",
        marginTop: 1,
    } as React.CSSProperties,

    tagActive: {
        fontFamily:   "'IBM Plex Mono', monospace",
        fontSize:     10,
        padding:      "2px 6px",
        borderRadius: 6,
        color:        "#0F6E56",
        background:   "rgba(29,158,117,0.1)",
        border:       "0.5px solid rgba(29,158,117,0.35)",
    } as React.CSSProperties,

    tagPending: {
        fontFamily:   "'IBM Plex Mono', monospace",
        fontSize:     10,
        padding:      "2px 6px",
        borderRadius: 6,
        color:        "#854F0B",
        background:   "rgba(186,117,23,0.1)",
        border:       "0.5px solid rgba(186,117,23,0.35)",
    } as React.CSSProperties,
};