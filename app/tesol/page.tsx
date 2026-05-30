"use client";

import React, { useState, useEffect, useRef } from "react";

// ─────────────────────────────────────────────
//  TYPES
// ─────────────────────────────────────────────
type Section = "home" | "programs" | "curriculum" | "community" | "about";

interface NavItem {
    label: string;
    id: Section;
    sub: { label: string; anchor: string }[];
}

interface Notice {
    title: string;
    date: string;
}

interface Program {
    id: string;
    icon: string;
    name: string;
    eng: string;
    desc: string;
    tags: string[];
    weeks: string;
    featured?: boolean;
}

interface Testimonial {
    initial: string;
    name: string;
    meta: string;
    body: string;
}

interface FaqItem {
    q: string;
    a: string;
}

interface Question {
    q: string;
    options: string[];
    answer: number;
}

// ─────────────────────────────────────────────
//  DATA
// ─────────────────────────────────────────────
const NAV: NavItem[] = [
    {
        label: "회사소개", id: "about",
        sub: [
            { label: "강사 모집", anchor: "#about" },
            { label: "오시는 길", anchor: "#contact" },
            { label: "비전·안내", anchor: "#about" },
        ],
    },
    {
        label: "TESOL 소개", id: "home",
        sub: [
            { label: "TESOL이란?", anchor: "#tesol-intro" },
            { label: "왜 TESOL인가", anchor: "#features" },
            { label: "취업 후 보기", anchor: "#testimonials" },
        ],
    },
    {
        label: "타임스 ITT 과정", id: "programs",
        sub: [
            { label: "ITT 자격증 과정", anchor: "#programs" },
            { label: "정규종합 자격과정", anchor: "#programs" },
            { label: "한영번역 과정", anchor: "#programs" },
            { label: "중급종합 자격과정", anchor: "#programs" },
            { label: "영어지도사 1·2급", anchor: "#programs" },
            { label: "영어지도사 3급", anchor: "#programs" },
        ],
    },
    {
        label: "수강 안내", id: "curriculum",
        sub: [
            { label: "수강과정 안내", anchor: "#curriculum" },
            { label: "수강 자격", anchor: "#curriculum" },
            { label: "레벨테스트 안내", anchor: "#level-test" },
            { label: "수업 일정", anchor: "#schedule" },
        ],
    },
    {
        label: "커뮤니티", id: "community",
        sub: [
            { label: "공지사항", anchor: "#notice" },
            { label: "Q & A", anchor: "#notice" },
            { label: "FAQ", anchor: "#faq" },
            { label: "졸업자 리뷰", anchor: "#testimonials" },
        ],
    },
];

const PROGRAMS: Program[] = [
    {
        id: "itt",
        icon: "◈",
        name: "타임스 ITT 자격증",
        eng: "ITT Certificate Program",
        desc: "국내 유일의 ITT 인증 과정. 이론과 실전을 균형 있게 학습하며, 수료 후 국내·해외 영어교사로 활동할 수 있는 공인 자격증을 취득합니다.",
        tags: ["공인 자격증", "10주", "해외 인증", "취업 연계"],
        weeks: "10주",
        featured: true,
    },
    {
        id: "tesol",
        icon: "◇",
        name: "정규종합 자격과정",
        eng: "Comprehensive TESOL",
        desc: "미국 뉴욕주립대(SUNY) 인증 TESOL 자격증. 영어 교수법, 언어습득이론, 수업 실습 등 전문 과정으로 구성됩니다.",
        tags: ["NYU 인증", "16주"],
        weeks: "16주",
    },
    {
        id: "translate",
        icon: "◎",
        name: "한영번역 과정",
        eng: "Korean–English Translation",
        desc: "전문 번역사를 목표로 하는 체계적인 한영·영한 번역 교육. 다양한 분야의 실전 번역 실습이 포함됩니다.",
        tags: ["번역사 자격", "12주"],
        weeks: "12주",
    },
    {
        id: "mid",
        icon: "○",
        name: "중급종합 자격과정",
        eng: "Intermediate TESOL",
        desc: "TESOL 초급 수료자 또는 중급 영어 수준 이상의 학습자를 위한 심화 자격 과정입니다.",
        tags: ["중급 이상", "8주"],
        weeks: "8주",
    },
    {
        id: "inst12",
        icon: "▷",
        name: "영어지도사 1·2급",
        eng: "English Instructor 1·2",
        desc: "초·중등 영어 교육을 위한 영어지도사 1급 및 2급 자격증 취득 과정. 방과후 학교, 학원 강사를 위한 필수 과정입니다.",
        tags: ["1·2급", "방과후 연계"],
        weeks: "8주",
    },
    {
        id: "inst3",
        icon: "△",
        name: "영어지도사 3급",
        eng: "English Instructor 3",
        desc: "영어 교육에 입문하는 분들을 위한 기초 지도사 자격 과정. 누구나 쉽게 시작할 수 있는 커리큘럼으로 구성됩니다.",
        tags: ["입문자", "6주"],
        weeks: "6주",
    },
];

const NOTICES: Notice[] = [
    { title: "봄학기 TESOL 과정 4/28(화) 개강!", date: "2026.04.02" },
    { title: "4/4(금) 오전 11시 비대면 설명회", date: "2026.03.31" },
    { title: "2026년 ITT 영어교사 수업일정 안내", date: "2026.03.11" },
    { title: "타임스 TESOL 272기 개강", date: "2026.03.11" },
    { title: "3월 21일 TESOL 비대면 설명회 안내", date: "2026.03.11" },
    { title: "온라인 강의도 효과적으로 들을 수 있다면?", date: "2025.12.04" },
    { title: "ITT 영어교사 자격증 해외교생실습 안내", date: "2025.12.03" },
];

const RECENTS: Notice[] = [
    { title: "2026 상반기 수업 일정 확정 안내", date: "2026.04.01" },
    { title: "졸업자 취업 현황 업데이트", date: "2026.03.28" },
    { title: "레벨테스트 무료 신청 이벤트", date: "2026.03.20" },
    { title: "신규 강사 모집 공고 2026년 상반기", date: "2026.03.15" },
    { title: "중급 TESOL 과정 특별 할인 이벤트", date: "2026.03.10" },
    { title: "i-TIMES 온라인 플랫폼 오픈 안내", date: "2026.02.28" },
    { title: "봄학기 조기 등록 혜택 안내", date: "2026.02.01" },
];

const TESTIMONIALS: Testimonial[] = [
    {
        initial: "김",
        name: "김지수님",
        meta: "ITT 자격증 과정 · 현 공립초 영어 교사",
        body: "처음엔 자격증만 딸 생각이었는데, 수업을 들으면서 진짜 영어 교육에 대한 열정이 생겼어요. 강사님들의 수준이 정말 높고, 소수 정예라 1:1 피드백을 꼼꼼히 받을 수 있었습니다.",
    },
    {
        initial: "이",
        name: "이민호님",
        meta: "온라인 TESOL 과정 · 현 영어 학원 강사",
        body: "직장 다니면서도 온라인으로 충분히 소화할 수 있는 구성이었어요. i-TIMES 플랫폼이 정말 편리하고, 오프라인 실습 때 배운 것들이 실제 수업에 바로 적용됩니다.",
    },
    {
        initial: "박",
        name: "박서연님",
        meta: "정규종합 TESOL · 해외교생 수료",
        body: "해외교생실습 프로그램이 타임스의 가장 큰 장점이라고 생각해요. 필리핀 현지 수업에서 실전 경험을 쌓으니 귀국 후 바로 취업할 수 있었습니다.",
    },
];

const FAQS: FaqItem[] = [
    {
        q: "TESOL 자격증은 어떤 곳에서 활용할 수 있나요?",
        a: "국내 초·중·고 영어 교사, 영어 학원 강사, 방과후 학교 강사, 기업체 영어 강사, 해외 어학원 강사 등 다양한 분야에서 활용 가능합니다. 타임스의 ITT 자격증은 해외 취업 시에도 공식 인정됩니다.",
    },
    {
        q: "영어 실력이 부족해도 수강할 수 있나요?",
        a: "네, 가능합니다. 수강 전 무료 레벨 테스트를 통해 본인의 수준에 맞는 과정을 추천해드립니다. 중급 이상이면 어렵지 않게 따라올 수 있도록 설계된 커리큘럼입니다.",
    },
    {
        q: "직장을 다니면서도 수강이 가능한가요?",
        a: "물론입니다. i-TIMES 온라인 과정을 통해 시간·장소 제약 없이 수강할 수 있습니다. 오프라인 과정도 주중·주말반을 나누어 운영하므로 직장인들도 충분히 병행 가능합니다.",
    },
    {
        q: "해외교생실습은 어디서 진행되나요?",
        a: "현재 필리핀 현지 학교 및 미국 연계 기관에서 교생실습을 진행하고 있습니다. 세부 일정 및 연계 학교는 매 기수별로 상이할 수 있으니 입학 상담 시 확인 부탁드립니다.",
    },
    {
        q: "수강료 분납이 가능한가요?",
        a: "네, 카드 할부(무이자 할부 포함) 및 분납 제도를 운영하고 있습니다. 자세한 내용은 수강 상담 시 문의해 주시면 안내드립니다.",
    },
];

const QUIZ_QUESTIONS: Question[] = [
    { q: "다음 중 올바른 문장은?", options: ["I goes to school", "I go to school"], answer: 1 },
    { q: "과거 진행형의 올바른 형태는?", options: ["was + ~ing", "have + p.p."], answer: 0 },
    { q: "빈칸에 알맞은 단어: She ___ been waiting for an hour.", options: ["has", "have"], answer: 0 },
    { q: "올바른 비교급 표현은?", options: ["more better", "much better"], answer: 1 },
];

// ─────────────────────────────────────────────
//  HOOKS
// ─────────────────────────────────────────────
function useScrollReveal() {
    useEffect(() => {
        const els = document.querySelectorAll(".ts-reveal");
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("ts-revealed"); io.unobserve(e.target); } }),
            { threshold: 0.1 }
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);
}

// ─────────────────────────────────────────────
//  SMALL COMPONENTS
// ─────────────────────────────────────────────

function Eyebrow({ label }: { label: string }) {
    return (
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div style={{ width: 28, height: 1, background: "#c8b88a", flexShrink: 0 }} />
            <span style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase" as const, color: "#c8b88a", fontWeight: 400 }}>
        {label}
      </span>
        </div>
    );
}

function GoldButton({ children, onClick, outline }: { children: React.ReactNode; onClick?: () => void; outline?: boolean }) {
    const [hovered, setHovered] = useState(false);
    return (
        <button
            onClick={onClick}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "13px 28px",
                background: outline ? "transparent" : (hovered ? "#b8882e" : "#c8b88a"),
                border: outline ? "1px solid rgba(255,255,255,0.2)" : "none",
                borderRadius: 4,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13, fontWeight: 500, letterSpacing: "0.08em",
                color: outline ? (hovered ? "#fff" : "rgba(255,255,255,0.75)") : "#0d0d0d",
                cursor: "pointer",
                transition: "all 0.2s",
                transform: hovered ? "translateY(-1px)" : "none",
            }}
        >
            {children}
        </button>
    );
}

// ─────────────────────────────────────────────
//  LEVEL TEST MODAL
// ─────────────────────────────────────────────
function LevelTestModal({ onClose }: { onClose: () => void }) {
    const [step, setStep] = useState(0);
    const [score, setScore] = useState(0);
    const [chosen, setChosen] = useState<number | null>(null);
    const [form, setForm] = useState({ name: "", phone: "" });
    const [submitting, setSubmitting] = useState(false);
    const [done, setDone] = useState(false);

    const isDone = step >= QUIZ_QUESTIONS.length;

    const handleAnswer = (idx: number) => {
        if (chosen !== null) return;
        setChosen(idx);
        if (idx === QUIZ_QUESTIONS[step].answer) setScore((s) => s + 1);
        setTimeout(() => { setChosen(null); setStep((s) => s + 1); }, 520);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        await new Promise((r) => setTimeout(r, 1500));
        setSubmitting(false);
        setDone(true);
    };

    return (
        <div
            style={{
                position: "fixed", inset: 0, zIndex: 1000,
                background: "rgba(0,0,0,0.85)",
                display: "flex", alignItems: "center", justifyContent: "center",
                padding: "1rem",
            }}
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <div style={{
                background: "#111009", border: "1px solid #1e1c18",
                borderRadius: 8, padding: "40px 36px", width: "100%", maxWidth: 420,
                position: "relative",
                animation: "ltFadeUp 0.35s forwards",
            }}>
                <button
                    onClick={onClose}
                    style={{ position: "absolute", top: 16, right: 18, background: "none", border: "none", color: "#3a3830", fontSize: 20, cursor: "pointer", lineHeight: 1 }}
                >×</button>

                {done ? (
                    <div style={{ textAlign: "center" }}>
                        <div style={{ width: 72, height: 72, borderRadius: "50%", border: "1px solid #1e1c18", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                            <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: "#c8b88a", lineHeight: 1 }}>{score}</span>
                            <span style={{ fontSize: 10, color: "#3a3830" }}>/ {QUIZ_QUESTIONS.length}</span>
                        </div>
                        <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, color: "#f0ece4", marginBottom: 8 }}>상담 신청 완료</p>
                        <p style={{ fontSize: 13, color: "#5a5650", lineHeight: 1.7, marginBottom: 24 }}>담당자가 빠른 시일 내에 연락드리겠습니다.</p>
                        <GoldButton onClick={onClose}>닫기</GoldButton>
                    </div>
                ) : (
                    <>
                        <Eyebrow label="English Level Assessment" />
                        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: "#f0ece4", lineHeight: 1.15, marginBottom: 8 }}>
                            당신의 영어,<br /><em style={{ fontStyle: "italic", color: "#c8b88a" }}>지금 어디쯤</em>인가요?
                        </h2>
                        <p style={{ fontSize: 12, color: "#4a4840", fontWeight: 300, marginBottom: 24, lineHeight: 1.7 }}>
                            {QUIZ_QUESTIONS.length}문항으로 레벨을 진단하고 맞춤 과정을 추천받으세요.
                        </p>

                        {/* progress */}
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
                            <div style={{ flex: 1, height: 1, background: "#1e1c18", position: "relative", overflow: "hidden" }}>
                                <div style={{
                                    position: "absolute", top: 0, left: 0, height: "100%",
                                    width: `${((isDone ? QUIZ_QUESTIONS.length : step) / QUIZ_QUESTIONS.length) * 100}%`,
                                    background: "#c8b88a", transition: "width 0.5s ease",
                                }} />
                            </div>
                            <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 11, color: "#3e3c38", whiteSpace: "nowrap" }}>
                {isDone ? "완료" : `${step + 1} / ${QUIZ_QUESTIONS.length}`}
              </span>
                        </div>

                        {!isDone ? (
                            <div key={step} style={{ animation: "ltFadeUp 0.35s forwards" }}>
                                <p style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#3e3c38", marginBottom: 10 }}>문항 {step + 1}</p>
                                <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18, color: "#f0ece4", marginBottom: 18, lineHeight: 1.35 }}>{QUIZ_QUESTIONS[step].q}</p>
                                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                    {QUIZ_QUESTIONS[step].options.map((opt, idx) => (
                                        <button
                                            key={idx}
                                            disabled={chosen !== null}
                                            onClick={() => handleAnswer(idx)}
                                            style={{
                                                display: "flex", alignItems: "center", gap: 12,
                                                padding: "13px 16px",
                                                border: `1px solid ${chosen !== null && idx === QUIZ_QUESTIONS[step].answer ? "#3a6a42" : chosen === idx ? "#6a2a2a" : "#1e1c18"}`,
                                                borderRadius: 4, background: chosen !== null && idx === QUIZ_QUESTIONS[step].answer ? "#0c180e" : chosen === idx ? "#180c0c" : "transparent",
                                                cursor: chosen !== null ? "default" : "pointer",
                                                textAlign: "left", width: "100%",
                                                transition: "all 0.2s",
                                            }}
                                        >
                      <span style={{ width: 20, height: 20, borderRadius: "50%", border: "1px solid #2a2820", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#4a4840", flexShrink: 0, fontFamily: "'DM Serif Display', serif" }}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                                            <span style={{ fontSize: 13, color: "#a09888", fontWeight: 300 }}>{opt}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div key="form" style={{ animation: "ltFadeUp 0.35s forwards" }}>
                                <div style={{ width: 72, height: 72, borderRadius: "50%", border: "1px solid #1e1c18", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                                    <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, color: "#c8b88a", lineHeight: 1 }}>{score}</span>
                                    <span style={{ fontSize: 10, color: "#3a3830" }}>/ {QUIZ_QUESTIONS.length}</span>
                                </div>
                                <p style={{ textAlign: "center", fontFamily: "'DM Serif Display', serif", fontSize: 18, color: "#f0ece4", marginBottom: 6 }}>테스트 완료!</p>
                                <p style={{ textAlign: "center", fontSize: 12, color: "#5a5650", marginBottom: 22, lineHeight: 1.7 }}>정확한 레벨 분석 결과와 맞춤 혜택을 안내해 드립니다.</p>
                                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                    {[
                                        { id: "lt-name", type: "text", label: "이름", key: "name" as const },
                                        { id: "lt-phone", type: "tel", label: "연락처 (010-XXXX-XXXX)", key: "phone" as const },
                                    ].map(({ id, type, label, key }) => (
                                        <div key={id} style={{ position: "relative" }}>
                                            <input
                                                id={id} type={type} required placeholder={label}
                                                value={form[key]}
                                                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                                                style={{
                                                    width: "100%", padding: "16px 14px 8px",
                                                    background: "#0d0c08", border: "1px solid #1e1c18", borderRadius: 4,
                                                    fontSize: 13, color: "#f0ece4",
                                                    fontFamily: "'DM Sans', sans-serif", fontWeight: 300,
                                                    outline: "none", caretColor: "#c8b88a",
                                                }}
                                            />
                                            <label htmlFor={id} style={{ position: "absolute", top: form[key] ? 8 : "50%", left: 14, transform: form[key] ? "none" : "translateY(-50%)", fontSize: form[key] ? 9 : 12, color: "#3a3830", pointerEvents: "none", transition: "all 0.2s", letterSpacing: "0.04em" }}>{label}</label>
                                        </div>
                                    ))}
                                    <button
                                        type="submit" disabled={submitting}
                                        style={{
                                            width: "100%", padding: 14, background: "#c8b88a", border: "none", borderRadius: 4,
                                            fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500, letterSpacing: "0.08em",
                                            color: "#0d0d0d", cursor: submitting ? "not-allowed" : "pointer",
                                            opacity: submitting ? 0.4 : 1, marginTop: 4,
                                        }}
                                    >
                                        {submitting ? "전송 중…" : "결과 확인 및 상담 신청"}
                                    </button>
                                </form>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

// ─────────────────────────────────────────────
//  SECTION: HERO
// ─────────────────────────────────────────────
function Hero({ onTestClick }: { onTestClick: () => void }) {
    return (
        <section id="hero" style={{
            background: "#0d0d0d",
            minHeight: "100vh",
            display: "flex", alignItems: "center",
            position: "relative", overflow: "hidden",
        }}>
            {/* decorative grid */}
            <div style={{
                position: "absolute", inset: 0, pointerEvents: "none",
                backgroundImage: "linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px)",
                backgroundSize: "72px 72px",
            }} />
            {/* glow */}
            <div style={{
                position: "absolute", top: "30%", right: "15%",
                width: 500, height: 500, borderRadius: "50%",
                background: "radial-gradient(circle,rgba(200,184,138,.07) 0%,transparent 70%)",
                pointerEvents: "none",
            }} />

            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2.5rem", position: "relative", zIndex: 1, width: "100%" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "6rem", alignItems: "center" }}>

                    {/* LEFT */}
                    <div>
                        <Eyebrow label="대한민국 No.1 TESOL 전문기관" />

                        <h1 style={{
                            fontFamily: "'DM Serif Display', serif",
                            fontSize: "clamp(40px, 5.5vw, 72px)",
                            lineHeight: 1.06, color: "#f0ece4",
                            marginBottom: 22,
                            opacity: 0, animation: "ltFadeUp .65s .1s forwards",
                        }}>
                            영어교사의<br />
                            <em style={{ fontStyle: "italic", color: "#c8b88a" }}>꿈을 현실로</em>
                        </h1>

                        <p style={{
                            fontSize: 15, color: "#5a5650", lineHeight: 1.85,
                            marginBottom: 36, maxWidth: 460, fontWeight: 300,
                            opacity: 0, animation: "ltFadeUp .65s .22s forwards",
                        }}>
                            1997년 설립 이후 272기 이상의 졸업생을 배출한 타임스 TESOL.<br />
                            미국 뉴욕주립대 인증 TESOL부터 ITT 영어교사 자격증까지,<br />
                            체계적인 커리큘럼으로 당신의 첫 걸음을 함께합니다.
                        </p>

                        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", opacity: 0, animation: "ltFadeUp .65s .34s forwards" }}>
                            <GoldButton onClick={onTestClick}>무료 레벨 테스트</GoldButton>
                            <GoldButton outline onClick={() => document.getElementById("programs")?.scrollIntoView({ behavior: "smooth" })}>
                                과정 안내 →
                            </GoldButton>
                        </div>

                        {/* stats row */}
                        <div style={{
                            display: "flex", gap: "2.5rem", marginTop: 52,
                            paddingTop: 36, borderTop: "1px solid #1a1812",
                            opacity: 0, animation: "ltFadeUp .65s .44s forwards",
                        }}>
                            {[
                                { num: "272기", label: "TESOL 졸업" },
                                { num: "27년", label: "설립 연혁" },
                                { num: "98%", label: "취업 연계율" },
                            ].map((s) => (
                                <div key={s.label}>
                                    <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 30, color: "#c8b88a", lineHeight: 1, marginBottom: 4 }}>{s.num}</div>
                                    <div style={{ fontSize: 11, color: "#3a3830", letterSpacing: "0.08em", textTransform: "uppercase" }}>{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT — notice card */}
                    <div style={{
                        background: "rgba(255,255,255,.03)",
                        border: "1px solid #1a1812",
                        borderRadius: 8, padding: "30px 26px",
                        opacity: 0, animation: "ltFadeUp .65s .28s forwards",
                    }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid #1a1812" }}>
                            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#c8b88a" }} />
                            <span style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#5a5650" }}>최신 공지</span>
                        </div>
                        {NOTICES.slice(0, 5).map((n) => (
                            <div key={n.title} style={{ padding: "10px 0", borderBottom: "1px solid #131108", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
                                <span style={{ fontSize: 12.5, color: "#7a7870", fontWeight: 300, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>{n.title}</span>
                                <span style={{ fontSize: 10, color: "#2a2820", flexShrink: 0 }}>{n.date}</span>
                            </div>
                        ))}
                        <button
                            onClick={() => document.getElementById("notice")?.scrollIntoView({ behavior: "smooth" })}
                            style={{ marginTop: 18, width: "100%", padding: "11px", background: "transparent", border: "1px solid #1a1812", borderRadius: 4, fontSize: 12, color: "#4a4840", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.06em", transition: "border-color 0.2s, color 0.2s" }}
                        >
                            전체 공지 보기
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ─────────────────────────────────────────────
//  SECTION: QUICK MENU
// ─────────────────────────────────────────────
function QuickMenu({ onTestClick }: { onTestClick: () => void }) {
    const items = [
        { icon: "◈", label: "수강 신청", sub: "온·오프라인 등록", onClick: () => document.getElementById("programs")?.scrollIntoView({ behavior: "smooth" }) },
        { icon: "◎", label: "레벨 테스트", sub: "무료 영어 진단", onClick: onTestClick },
        { icon: "◇", label: "수업 일정", sub: "2026년 개강일", onClick: () => document.getElementById("schedule")?.scrollIntoView({ behavior: "smooth" }) },
        { icon: "△", label: "졸업자 리뷰", sub: "실제 수강 후기", onClick: () => document.getElementById("testimonials")?.scrollIntoView({ behavior: "smooth" }) },
    ];
    return (
        <div style={{ background: "#0a0907", borderBottom: "1px solid #1a1812" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2.5rem", display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
                {items.map((item) => (
                    <button
                        key={item.label}
                        onClick={item.onClick}
                        style={{
                            background: "transparent", border: "none", borderRight: "1px solid #1a1812",
                            padding: "26px 20px", textAlign: "center", cursor: "pointer",
                            transition: "background 0.2s", fontFamily: "'DM Sans', sans-serif",
                        }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(200,184,138,0.05)"; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
                    >
                        <div style={{ fontSize: 22, color: "#c8b88a", marginBottom: 8, fontFamily: "serif" }}>{item.icon}</div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: "#9a9488", marginBottom: 3 }}>{item.label}</div>
                        <div style={{ fontSize: 10, color: "#3a3830", letterSpacing: "0.06em" }}>{item.sub}</div>
                    </button>
                ))}
            </div>
        </div>
    );
}

// ─────────────────────────────────────────────
//  SECTION: PROGRAMS
// ─────────────────────────────────────────────
function Programs() {
    return (
        <section id="programs" style={{ background: "#0f0e0b", padding: "100px 0" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2.5rem" }}>
                <div className="ts-reveal">
                    <Eyebrow label="Programs" />
                    <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(28px,3.5vw,44px)", color: "#f0ece4", marginBottom: 10, lineHeight: 1.15 }}>개설 과정 안내</h2>
                    <p style={{ fontSize: 14, color: "#3a3830", fontWeight: 300, marginBottom: 56, lineHeight: 1.8 }}>타임스의 대표 TESOL·ITT 과정을 한눈에 확인하세요.</p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                    {/* Featured card */}
                    {(() => {
                        const p = PROGRAMS[0];
                        return (
                            <div
                                key={p.id}
                                className="ts-reveal"
                                style={{
                                    gridColumn: "span 3",
                                    display: "grid", gridTemplateColumns: "1fr 1fr",
                                    border: "1px solid #2a2418", borderRadius: 8, overflow: "hidden",
                                    background: "#141209",
                                    transition: "border-color 0.25s",
                                    cursor: "default",
                                }}
                                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "#c8b88a44"; }}
                                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "#2a2418"; }}
                            >
                                <div style={{ padding: "40px 36px", borderRight: "1px solid #1a1812" }}>
                                    <div style={{ fontSize: 28, color: "#c8b88a", marginBottom: 16, fontFamily: "serif" }}>{p.icon}</div>
                                    <p style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#3a3830", marginBottom: 6 }}>{p.eng}</p>
                                    <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, color: "#f0ece4", marginBottom: 14, lineHeight: 1.2 }}>{p.name}</h3>
                                    <p style={{ fontSize: 13.5, color: "#5a5650", lineHeight: 1.85, fontWeight: 300 }}>{p.desc}</p>
                                </div>
                                <div style={{ padding: "40px 36px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
                                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                                        {p.tags.map((t) => (
                                            <span key={t} style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, background: "rgba(200,184,138,0.08)", color: "#6a6450", border: "1px solid rgba(200,184,138,0.12)" }}>{t}</span>
                                        ))}
                                    </div>
                                    <div style={{ display: "flex", alignItems: "center", gap: "3rem" }}>
                                        <div>
                                            <div style={{ fontSize: 10, color: "#3a3830", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 3 }}>과정 기간</div>
                                            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: "#c8b88a" }}>{p.weeks}</div>
                                        </div>
                                        <button style={{ padding: "11px 22px", background: "#c8b88a", border: "none", borderRadius: 4, fontSize: 12, fontWeight: 500, letterSpacing: "0.08em", color: "#0d0d0d", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                                            자세히 보기
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })()}

                    {/* Regular cards */}
                    {PROGRAMS.slice(1).map((p) => (
                        <div
                            key={p.id}
                            className="ts-reveal"
                            style={{
                                border: "1px solid #1a1812", borderRadius: 8,
                                background: "#0f0e0b", overflow: "hidden",
                                transition: "border-color 0.25s, transform 0.25s",
                                cursor: "default",
                            }}
                            onMouseEnter={(e) => {
                                const el = e.currentTarget as HTMLDivElement;
                                el.style.borderColor = "#c8b88a33";
                                el.style.transform = "translateY(-3px)";
                            }}
                            onMouseLeave={(e) => {
                                const el = e.currentTarget as HTMLDivElement;
                                el.style.borderColor = "#1a1812";
                                el.style.transform = "none";
                            }}
                        >
                            <div style={{ padding: "28px 26px 20px", borderBottom: "1px solid #131108" }}>
                                <div style={{ fontSize: 22, color: "#c8b88a", marginBottom: 14, fontFamily: "serif" }}>{p.icon}</div>
                                <p style={{ fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase", color: "#2a2820", marginBottom: 5 }}>{p.eng}</p>
                                <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 17, color: "#f0ece4", marginBottom: 10, lineHeight: 1.3 }}>{p.name}</h3>
                                <p style={{ fontSize: 13, color: "#4a4840", lineHeight: 1.8, fontWeight: 300 }}>{p.desc}</p>
                            </div>
                            <div style={{ padding: "16px 26px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                                    {p.tags.map((t) => (
                                        <span key={t} style={{ padding: "2px 8px", borderRadius: 20, fontSize: 10, background: "#131108", color: "#3a3830", border: "1px solid #1a1812" }}>{t}</span>
                                    ))}
                                </div>
                                <span style={{ fontSize: 12, color: "#c8b88a44", cursor: "pointer", transition: "color 0.2s" }}
                                      onMouseEnter={(e) => { (e.currentTarget as HTMLSpanElement).style.color = "#c8b88a"; }}
                                      onMouseLeave={(e) => { (e.currentTarget as HTMLSpanElement).style.color = "#c8b88a44"; }}
                                >→</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─────────────────────────────────────────────
//  SECTION: NOTICE
// ─────────────────────────────────────────────
function NoticeSection() {
    return (
        <section id="notice" style={{ background: "#0d0d0d", padding: "80px 0", borderTop: "1px solid #131108" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2.5rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }} className="ts-reveal">
                    {[
                        { title: "공지사항", data: NOTICES },
                        { title: "최근공지", data: RECENTS },
                    ].map(({ title, data }) => (
                        <div key={title}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18, paddingBottom: 14, borderBottom: "1px solid #c8b88a22" }}>
                                <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 16, color: "#f0ece4" }}>{title}</span>
                                <span style={{ fontSize: 11, color: "#3a3830", cursor: "pointer", letterSpacing: "0.06em" }}>더보기 +</span>
                            </div>
                            {data.map((n) => (
                                <div key={n.title} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, padding: "10px 0", borderBottom: "1px solid #0f0e0b", cursor: "default" }}
                                     onMouseEnter={(e) => { (e.currentTarget.firstChild as HTMLElement).style.color = "#c8b88a"; }}
                                     onMouseLeave={(e) => { (e.currentTarget.firstChild as HTMLElement).style.color = "#4a4840"; }}
                                >
                                    <span style={{ fontSize: 13, color: "#4a4840", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", transition: "color 0.2s", fontWeight: 300 }}>{n.title}</span>
                                    <span style={{ fontSize: 10, color: "#2a2820", flexShrink: 0 }}>{n.date}</span>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─────────────────────────────────────────────
//  SECTION: FEATURES
// ─────────────────────────────────────────────
function Features() {
    const items = [
        { num: "01", title: "미국 공인 TESOL 자격", desc: "뉴욕주립대(SUNY) 공식 인증 파트너로, 국제적으로 통용되는 TESOL 자격증을 국내에서 취득할 수 있습니다." },
        { num: "02", title: "27년 검증된 커리큘럼", desc: "1997년 설립 이래 272기 이상의 졸업생을 배출한 국내 최장수 TESOL 전문기관. 현장 피드백이 반영된 커리큘럼입니다." },
        { num: "03", title: "해외교생 실습 연계", desc: "필리핀, 미국 등 해외 학교에서의 교생실습 기회 제공. 실전 교육 현장에서 교수 역량을 키울 수 있습니다." },
        { num: "04", title: "온·오프라인 병행 수업", desc: "대면 강의와 i-TIMES 온라인 플랫폼을 통한 복습 및 비대면 수업을 병행하여 시간·장소 제약이 없습니다." },
        { num: "05", title: "소수정예 밀착 지도", desc: "학습자 한 명 한 명에게 맞춤 피드백을 제공하는 소수정예 수업으로, 빠르고 확실한 실력 향상을 보장합니다." },
        { num: "06", title: "체계적인 취업 지원", desc: "국내 학원, 공립학교, 해외 어학원 등 다양한 진로로의 취업을 위한 포트폴리오·면접 준비까지 지원합니다." },
    ];
    return (
        <section id="features" style={{ background: "#0a0907", padding: "100px 0", borderTop: "1px solid #131108" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2.5rem" }}>
                <div className="ts-reveal">
                    <Eyebrow label="Why Times" />
                    <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(28px,3.5vw,44px)", color: "#f0ece4", marginBottom: 10, lineHeight: 1.15 }}>타임스를 선택하는 이유</h2>
                    <p style={{ fontSize: 14, color: "#3a3830", fontWeight: 300, marginBottom: 56, lineHeight: 1.8 }}>1997년 설립 이후 쌓아온 신뢰와 전문성, 그리고 검증된 커리큘럼.</p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                    {items.map((item) => (
                        <div
                            key={item.num}
                            className="ts-reveal"
                            style={{ background: "#0d0c09", border: "1px solid #1a1812", borderRadius: 8, padding: "32px 28px", position: "relative", overflow: "hidden", transition: "border-color 0.2s" }}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "#2a2418"; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "#1a1812"; }}
                        >
                            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 52, color: "rgba(200,184,138,0.05)", lineHeight: 1, marginBottom: 18 }}>{item.num}</div>
                            <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 16, color: "#c8b88a", marginBottom: 10, lineHeight: 1.3 }}>{item.title}</h3>
                            <p style={{ fontSize: 13, color: "#4a4840", lineHeight: 1.85, fontWeight: 300 }}>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─────────────────────────────────────────────
//  SECTION: CURRICULUM TABS
// ─────────────────────────────────────────────
function Curriculum() {
    const [tab, setTab] = useState(0);
    const tabs = ["ITT 자격증 과정", "정규종합 TESOL", "온라인 과정"];
    const data = [
        {
            side: { title: "타임스 ITT 자격증", sub: "ITT Certificate", specs: [["기간", "10주"], ["수업 방식", "대면 + 온라인"], ["대상", "대졸 이상"], ["자격", "ITT 공인 자격증"], ["실습", "해외교생실습 연계"]] },
            modules: [
                { num: "Module 01", title: "영어 교수법 기초 (SLA Theory)", desc: "제2언어 습득 이론, 효과적인 영어 수업 설계의 기초 원리를 학습합니다." },
                { num: "Module 02", title: "수업 기술 & 발음 지도", desc: "영어 발음 교정, Phonics 지도법, 수업 참여 유도 기술을 익힙니다." },
                { num: "Module 03", title: "교재 개발 & 수업 시연", desc: "실제 교재를 분석하고 직접 수업 자료를 제작하여 모의 수업을 진행합니다." },
                { num: "Module 04", title: "학습자 평가 & 피드백", desc: "학생의 영어 수준을 진단하고 효과적인 피드백을 제공하는 방법론입니다." },
                { num: "Module 05", title: "최종 실습 & 자격 취득", desc: "실전 수업 실습 및 포트폴리오 제출을 통해 ITT 자격증을 취득합니다." },
            ],
        },
        {
            side: { title: "정규종합 TESOL", sub: "Comprehensive TESOL", specs: [["기간", "16주"], ["인증", "NYU(뉴욕주립대)"], ["대상", "대졸 이상"], ["자격", "TESOL 국제자격"]] },
            modules: [
                { num: "Module 01", title: "언어습득이론 (Linguistics)", desc: "언어학 기초, 제2언어 습득 과정, 영어 음운론·형태론·통사론을 다룹니다." },
                { num: "Module 02", title: "교수법 (Methods & Approaches)", desc: "CLT, TPR, Task-Based Learning 등 현대 영어 교수법을 이론과 실습으로 학습합니다." },
                { num: "Module 03", title: "수업 실습 (Teaching Practicum)", desc: "실제 수업 설계 및 강의 실습, 동료 및 강사의 피드백을 반영한 개선 훈련입니다." },
                { num: "Module 04", title: "평가 및 교재론", desc: "교육 평가의 원리와 교재 선정·개발의 기준을 학습합니다." },
            ],
        },
        {
            side: { title: "온라인 TESOL 과정", sub: "Online Program", specs: [["플랫폼", "i-TIMES LMS"], ["방식", "비대면 화상 + VOD"], ["기간", "8주 단기"], ["장점", "전국 어디서나"]] },
            modules: [
                { num: "Week 01–02", title: "온라인 오리엔테이션 & 이론", desc: "i-TIMES 플랫폼 활용법, 기초 교수법 이론 VOD 강의." },
                { num: "Week 03–05", title: "화상 수업 실습", desc: "Zoom 기반 소그룹 화상 강의, 실시간 피드백 제공." },
                { num: "Week 06–08", title: "포트폴리오 & 자격 취득", desc: "온라인 수업 포트폴리오 제출 및 최종 자격증 발급." },
            ],
        },
    ];
    return (
        <section id="curriculum" style={{ background: "#0d0d0d", padding: "100px 0", borderTop: "1px solid #131108" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2.5rem" }}>
                <div className="ts-reveal">
                    <Eyebrow label="Curriculum" />
                    <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(28px,3.5vw,44px)", color: "#f0ece4", marginBottom: 40, lineHeight: 1.15 }}>과정별 커리큘럼</h2>
                </div>

                {/* Tabs */}
                <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #1a1812", marginBottom: 40 }} className="ts-reveal">
                    {tabs.map((t, i) => (
                        <button
                            key={t}
                            onClick={() => setTab(i)}
                            style={{
                                padding: "12px 24px", background: "none", border: "none",
                                borderBottom: `2px solid ${tab === i ? "#c8b88a" : "transparent"}`,
                                fontSize: 13, fontWeight: tab === i ? 500 : 400,
                                color: tab === i ? "#c8b88a" : "#3a3830",
                                cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                                letterSpacing: "0.04em", transition: "color 0.2s",
                                marginBottom: -1,
                            }}
                        >
                            {t}
                        </button>
                    ))}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 36 }} className="ts-reveal">
                    {/* Side */}
                    <div style={{ background: "#0a0907", border: "1px solid #1a1812", borderRadius: 8, padding: "28px 22px" }}>
                        <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: 17, color: "#f0ece4", marginBottom: 4 }}>{data[tab].side.title}</p>
                        <p style={{ fontSize: 10, color: "#3a3830", letterSpacing: "0.1em", marginBottom: 22 }}>{data[tab].side.sub}</p>
                        {data[tab].side.specs.map(([k, v], i) => (
                            <React.Fragment key={k}>
                                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "8px 0" }}>
                                    <span style={{ color: "#3a3830" }}>{k}</span>
                                    <span style={{ color: "#c8b88a", fontWeight: 500 }}>{v}</span>
                                </div>
                                {i < data[tab].side.specs.length - 1 && <div style={{ height: 1, background: "#131108" }} />}
                            </React.Fragment>
                        ))}
                    </div>
                    {/* Modules */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        {data[tab].modules.map((m) => (
                            <div key={m.num} style={{ background: "#0a0907", border: "1px solid #1a1812", borderLeft: "2px solid #c8b88a33", borderRadius: "0 8px 8px 0", padding: "16px 20px" }}>
                                <p style={{ fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: "#3a3830", marginBottom: 5 }}>{m.num}</p>
                                <p style={{ fontSize: 14, fontWeight: 500, color: "#c8b88a", marginBottom: 5, fontFamily: "'DM Serif Display', serif" }}>{m.title}</p>
                                <p style={{ fontSize: 12.5, color: "#4a4840", lineHeight: 1.75, fontWeight: 300 }}>{m.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

// ─────────────────────────────────────────────
//  SECTION: TESTIMONIALS
// ─────────────────────────────────────────────
function Testimonials() {
    return (
        <section id="testimonials" style={{ background: "#0a0907", padding: "100px 0", borderTop: "1px solid #131108" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2.5rem" }}>
                <div className="ts-reveal">
                    <Eyebrow label="Reviews" />
                    <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(28px,3.5vw,44px)", color: "#f0ece4", marginBottom: 10, lineHeight: 1.15 }}>졸업자 리뷰</h2>
                    <p style={{ fontSize: 14, color: "#3a3830", fontWeight: 300, marginBottom: 56, lineHeight: 1.8 }}>타임스 TESOL을 수료한 실제 졸업생들의 이야기입니다.</p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                    {TESTIMONIALS.map((t) => (
                        <div
                            key={t.name}
                            className="ts-reveal"
                            style={{ background: "#0d0c09", border: "1px solid #1a1812", borderRadius: 8, padding: "28px", transition: "border-color 0.2s" }}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "#2a2418"; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "#1a1812"; }}
                        >
                            <div style={{ color: "#c8b88a", fontSize: 13, letterSpacing: 2, marginBottom: 14 }}>★★★★★</div>
                            <p style={{ fontSize: 13.5, color: "#4a4840", lineHeight: 1.85, marginBottom: 22, fontStyle: "italic", fontWeight: 300 }}>"{t.body}"</p>
                            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                <div style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(200,184,138,0.12)", border: "1px solid rgba(200,184,138,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Serif Display', serif", fontSize: 15, color: "#c8b88a", flexShrink: 0 }}>
                                    {t.initial}
                                </div>
                                <div>
                                    <div style={{ fontSize: 13, fontWeight: 500, color: "#9a9488", marginBottom: 2 }}>{t.name}</div>
                                    <div style={{ fontSize: 11, color: "#2a2820" }}>{t.meta}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─────────────────────────────────────────────
//  SECTION: FAQ
// ─────────────────────────────────────────────
function FAQ() {
    const [open, setOpen] = useState<number | null>(0);
    return (
        <section id="faq" style={{ background: "#0d0d0d", padding: "100px 0", borderTop: "1px solid #131108" }}>
            <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 2.5rem" }}>
                <div className="ts-reveal" style={{ textAlign: "center", marginBottom: 52 }}>
                    <Eyebrow label="FAQ" />
                    <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(28px,3.5vw,44px)", color: "#f0ece4", lineHeight: 1.15 }}>자주 묻는 질문</h2>
                </div>
                <div className="ts-reveal" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {FAQS.map((item, i) => (
                        <div key={i} style={{ border: "1px solid #1a1812", borderRadius: 6, overflow: "hidden", background: "#0a0907" }}>
                            <button
                                onClick={() => setOpen(open === i ? null : i)}
                                style={{
                                    width: "100%", padding: "18px 22px", background: "none", border: "none",
                                    display: "flex", justifyContent: "space-between", alignItems: "center",
                                    cursor: "pointer", fontFamily: "'DM Sans', sans-serif", textAlign: "left",
                                    gap: 16,
                                }}
                            >
                                <span style={{ fontSize: 14, fontWeight: 500, color: "#9a9488" }}>{item.q}</span>
                                <span style={{ fontSize: 18, color: open === i ? "#c8b88a" : "#2a2820", transform: open === i ? "rotate(45deg)" : "none", transition: "transform 0.25s, color 0.2s", flexShrink: 0, lineHeight: 1 }}>+</span>
                            </button>
                            {open === i && (
                                <div style={{ padding: "0 22px 18px", borderTop: "1px solid #131108", paddingTop: 16 }}>
                                    <p style={{ fontSize: 13.5, color: "#4a4840", lineHeight: 1.85, fontWeight: 300 }}>{item.a}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─────────────────────────────────────────────
//  SECTION: CTA
// ─────────────────────────────────────────────
function CTA({ onTestClick }: { onTestClick: () => void }) {
    return (
        <section style={{ background: "#0a0907", padding: "120px 0", borderTop: "1px solid #131108", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", fontFamily: "'DM Serif Display', serif", fontSize: 220, fontWeight: 700, color: "rgba(255,255,255,0.012)", pointerEvents: "none", whiteSpace: "nowrap", letterSpacing: "-0.02em" }}>
                TESOL
            </div>
            <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 2.5rem", textAlign: "center", position: "relative", zIndex: 1 }} className="ts-reveal">
                <Eyebrow label="시작하기" />
                <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(32px,4.5vw,56px)", color: "#f0ece4", lineHeight: 1.1, marginBottom: 16 }}>
                    지금 바로<br /><em style={{ fontStyle: "italic", color: "#c8b88a" }}>시작하세요</em>
                </h2>
                <p style={{ fontSize: 15, color: "#3a3830", lineHeight: 1.85, marginBottom: 40, fontWeight: 300 }}>
                    무료 레벨 테스트부터 1:1 상담까지,<br />
                    타임스 TESOL이 당신의 첫 걸음을 함께합니다.
                </p>
                <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", marginBottom: 28 }}>
                    <GoldButton onClick={onTestClick}>무료 레벨 테스트 신청</GoldButton>
                    <GoldButton outline onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                        수강 상담 문의
                    </GoldButton>
                </div>
                <p style={{ fontSize: 11, color: "#2a2820", letterSpacing: "0.06em" }}>
                    TEL: 02-558-1690 &nbsp;·&nbsp; 평일 09:00–18:00 &nbsp;·&nbsp; kjkim@timesmedia.co.kr
                </p>
            </div>
        </section>
    );
}

// ─────────────────────────────────────────────
//  SECTION: CONTACT
// ─────────────────────────────────────────────
function Contact() {
    return (
        <section id="contact" style={{ background: "#0d0d0d", padding: "80px 0", borderTop: "1px solid #131108" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2.5rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 60, alignItems: "start" }} className="ts-reveal">
                    <div>
                        <Eyebrow label="Contact" />
                        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: "#f0ece4", marginBottom: 32, lineHeight: 1.2 }}>오시는 길</h2>
                        <div style={{ background: "#0a0907", border: "1px solid #1a1812", borderRadius: 8, height: 260, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
                            <span style={{ fontSize: 32, color: "#2a2820" }}>◎</span>
                            <span style={{ fontSize: 13, color: "#3a3830" }}>서울특별시 강남구 봉은사로19길 26, 6층</span>
                            <span style={{ fontSize: 11, color: "#2a2820" }}>(우) 06753 · 지도 API 연동 예정</span>
                        </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                        {[
                            { icon: "◎", label: "전화", value: "02-558-1690" },
                            { icon: "◇", label: "이메일", value: "kjkim@timesmedia.co.kr" },
                            { icon: "△", label: "주소", value: "서울 강남구 봉은사로19길 26, 6층" },
                            { icon: "○", label: "운영 시간", value: "평일 09:00–18:00 / 토 09:00–13:00" },
                        ].map((item) => (
                            <div key={item.label} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                                <div style={{ width: 36, height: 36, borderRadius: 8, background: "#0a0907", border: "1px solid #1a1812", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: "#c8b88a", flexShrink: 0 }}>{item.icon}</div>
                                <div>
                                    <div style={{ fontSize: 10, color: "#2a2820", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 3 }}>{item.label}</div>
                                    <div style={{ fontSize: 14, color: "#6a6860" }}>{item.value}</div>
                                </div>
                            </div>
                        ))}
                        <button style={{ width: "100%", padding: "13px", background: "#FEE500", border: "none", borderRadius: 4, fontSize: 13, fontWeight: 700, color: "#191919", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", marginTop: 6 }}>
                            💬 카카오톡 채널 상담
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ─────────────────────────────────────────────
//  FOOTER
// ─────────────────────────────────────────────
function Footer() {
    const cols = [
        { title: "과정 안내", links: ["ITT 자격증 과정", "정규종합 TESOL", "한영번역 과정", "중급종합 자격과정", "영어지도사 1·2급", "영어지도사 3급", "온라인 TESOL"] },
        { title: "수강 안내", links: ["수강과정 안내", "수강 자격", "초등 안내", "레벨테스트 안내", "레벨테스트 Tip 신청", "수업 일정"] },
        { title: "커뮤니티", links: ["공지사항", "Q & A", "FAQ", "졸업자 리뷰", "Instagram", "Naver Blog", "i-TIMES 플랫폼"] },
    ];
    return (
        <footer style={{ background: "#070605", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "56px 2.5rem 28px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "260px 1fr 1fr 1fr", gap: 40, marginBottom: 44 }}>
                    <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                            <div style={{ width: 36, height: 36, background: "#c8b88a", borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Serif Display', serif", fontSize: 16, fontWeight: 700, color: "#0d0d0d" }}>T</div>
                            <div>
                                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 15, color: "#f0ece4" }}>타임스 TESOL</div>
                                <div style={{ fontSize: 9, color: "#3a3830", letterSpacing: "0.14em", textTransform: "uppercase" }}>Times TESOL · ITT</div>
                            </div>
                        </div>
                        <p style={{ fontSize: 11.5, color: "#2a2820", lineHeight: 1.9 }}>
                            (주)타임스미디어<br />
                            사업자등록번호: 101-86-07479<br />
                            통신판매업: 강남-13441<br />
                            대표이사: 최국희<br />
                            TEL: 02-558-1690<br />
                            COPYRIGHT 1997–2026 TIMES MEDIA
                        </p>
                    </div>
                    {cols.map((col) => (
                        <div key={col.title}>
                            <div style={{ fontSize: 10, fontWeight: 600, color: "#3a3830", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>{col.title}</div>
                            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 9 }}>
                                {col.links.map((l) => (
                                    <li key={l}><a href="#" style={{ fontSize: 13, color: "#2a2820", textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#c8b88a44"; }} onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#2a2820"; }}>{l}</a></li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.04)", paddingTop: 22, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                    <div style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap" }}>
                        {["회사소개", "개인정보처리방침", "이용약관", "이메일 무단수집 거부", "찾아오시는 길"].map((l) => (
                            <a key={l} href="#" style={{ fontSize: 11, color: "#2a2820", textDecoration: "none" }}>{l}</a>
                        ))}
                    </div>
                    <span style={{ fontSize: 11, color: "#1a1810" }}>서울 강남구 봉은사로19길 26, 6층</span>
                </div>
            </div>
        </footer>
    );
}

// ─────────────────────────────────────────────
//  HEADER / NAV
// ─────────────────────────────────────────────
function Header({ onTestClick }: { onTestClick: () => void }) {
    const [scrolled, setScrolled] = useState(false);
    const [openMenu, setOpenMenu] = useState<number | null>(null);

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", handler);
        return () => window.removeEventListener("scroll", handler);
    }, []);

    return (
        <>
            {/* top bar */}
            <div style={{ background: "#070605", borderBottom: "1px solid rgba(255,255,255,0.04)", padding: "0.4rem 2.5rem", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "1.2rem" }}>
                {["출강신청", "오시는 길", "LOGIN", "JOIN"].map((l) => (
                    <a key={l} href="#" style={{ fontSize: 11, color: "#2a2820", textDecoration: "none", letterSpacing: "0.04em", transition: "color 0.2s" }}
                       onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#c8b88a"; }}
                       onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#2a2820"; }}
                    >{l}</a>
                ))}
                <div style={{ width: 1, height: 10, background: "rgba(255,255,255,0.06)" }} />
                {[["Ig", "Instagram"], ["Yt", "YouTube"], ["Nv", "Naver Blog"]].map(([abbr, title]) => (
                    <a key={abbr} href="#" title={title} style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "#2a2820", textDecoration: "none", transition: "background 0.2s, color 0.2s" }}
                       onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "rgba(200,184,138,0.15)"; el.style.color = "#c8b88a"; }}
                       onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "rgba(255,255,255,0.04)"; el.style.color = "#2a2820"; }}
                    >{abbr}</a>
                ))}
            </div>

            {/* main nav */}
            <header style={{
                background: scrolled ? "rgba(13,13,9,0.97)" : "#0d0d09",
                backdropFilter: scrolled ? "blur(12px)" : "none",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                position: "sticky", top: 0, zIndex: 100,
                transition: "background 0.3s",
            }}>
                <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
                    {/* logo */}
                    <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
                        <div style={{ width: 38, height: 38, background: "#c8b88a", borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Serif Display', serif", fontSize: 17, fontWeight: 700, color: "#0d0d0d" }}>T</div>
                        <div>
                            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 16, color: "#f0ece4", lineHeight: 1.1 }}>타임스 TESOL</div>
                            <div style={{ fontSize: 8.5, color: "#3a3830", letterSpacing: "0.14em", textTransform: "uppercase" }}>Times TESOL · ITT</div>
                        </div>
                    </a>

                    {/* nav */}
                    <nav style={{ display: "flex", alignItems: "center", gap: 0 }}>
                        {NAV.map((item, i) => (
                            <div
                                key={item.label}
                                style={{ position: "relative" }}
                                onMouseEnter={() => setOpenMenu(i)}
                                onMouseLeave={() => setOpenMenu(null)}
                            >
                                <a
                                    href={`#${item.id}`}
                                    style={{
                                        display: "flex", alignItems: "center", height: 64, padding: "0 16px",
                                        fontSize: 13, fontWeight: 400, color: openMenu === i ? "#f0ece4" : "#6a6860",
                                        textDecoration: "none", transition: "color 0.2s", whiteSpace: "nowrap",
                                        letterSpacing: "0.04em",
                                    }}
                                >
                                    {item.label}
                                </a>
                                {openMenu === i && (
                                    <div style={{
                                        position: "absolute", top: 64, left: 0,
                                        background: "#0d0c09", border: "1px solid #1a1812",
                                        borderTop: "1px solid #c8b88a33", minWidth: 160,
                                        boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                                    }}>
                                        {item.sub.map((s) => (
                                            <a
                                                key={s.label}
                                                href={s.anchor}
                                                style={{ display: "block", padding: "10px 18px", fontSize: 12.5, color: "#4a4840", textDecoration: "none", borderBottom: "1px solid #0f0e0b", transition: "background 0.15s, color 0.15s", letterSpacing: "0.02em" }}
                                                onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "#131108"; el.style.color = "#c8b88a"; }}
                                                onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "transparent"; el.style.color = "#4a4840"; }}
                                            >
                                                {s.label}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}

                        <button
                            onClick={onTestClick}
                            style={{ marginLeft: 16, padding: "8px 18px", background: "rgba(200,184,138,0.1)", border: "1px solid rgba(200,184,138,0.2)", borderRadius: 4, fontSize: 12, fontWeight: 500, color: "#c8b88a", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.06em", transition: "background 0.2s" }}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(200,184,138,0.18)"; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(200,184,138,0.1)"; }}
                        >
                            레벨 테스트
                        </button>
                    </nav>
                </div>
            </header>
        </>
    );
}

// ─────────────────────────────────────────────
//  ROOT
// ─────────────────────────────────────────────
export default function TimesTESOLSite() {
    const [showTest, setShowTest] = useState(false);

    useScrollReveal();

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { font-family: 'DM Sans', sans-serif; background: #0d0d0d; color: #f0ece4; overflow-x: hidden; }

        .ts-reveal {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.65s ease, transform 0.65s ease;
        }
        .ts-revealed {
          opacity: 1;
          transform: none;
        }

        @keyframes ltFadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0907; }
        ::-webkit-scrollbar-thumb { background: #2a2418; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #c8b88a33; }
      `}</style>

            <Header onTestClick={() => setShowTest(true)} />
            <Hero onTestClick={() => setShowTest(true)} />
            <QuickMenu onTestClick={() => setShowTest(true)} />
            <Programs />
            <NoticeSection />
            <Features />
            <Curriculum />
            <Testimonials />
            <FAQ />
            <CTA onTestClick={() => setShowTest(true)} />
            <Contact />
            <Footer />

            {showTest && <LevelTestModal onClose={() => setShowTest(false)} />}
        </>
    );
}