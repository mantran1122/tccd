"use client";

import { useState, useEffect, useCallback } from "react";

type Level = "nhe" | "trung" | "nong";

interface Card {
  id: string;
  content: string;
  level: Level;
}

const DEFAULT_CARDS: Card[] = [
  { id: "1", content: "Hôn nhau thật lâu trong 1 phút mà không được dùng tay", level: "nhe" },
  { id: "2", content: "Thì thầm vào tai người kia điều bạn thích nhất ở họ", level: "nhe" },
  { id: "3", content: "Massage nhẹ nhàng cho người kia trong 3 phút, họ có thể nhắm mắt", level: "nhe" },
  { id: "4", content: "Nói 5 điều bạn yêu quý ở người kia mà không được lặp lại điều đã nói trước đây", level: "nhe" },
  { id: "5", content: "Nhìn thẳng vào mắt nhau trong 1 phút mà không được cười", level: "nhe" },
  { id: "6", content: "Hát 1 bài hát yêu thích dành cho người kia, dù hát có hay hay không", level: "nhe" },
  { id: "7", content: "Cõng người kia đi một vòng phòng", level: "nhe" },
  { id: "8", content: "Gọi tên thật ngọt của người kia và ôm thật chặt trong 1 phút", level: "nhe" },
  { id: "9", content: "Vẽ hình trái tim lên lưng người kia bằng ngón tay, họ phải đoán ra hình gì", level: "nhe" },
  { id: "10", content: "Cho người kia ăn một món bằng tay của bạn, thật chậm rãi", level: "nhe" },
  { id: "11", content: "Hôn người kia ở bất cứ vị trí nào trên khuôn mặt", level: "trung" },
  { id: "12", content: "Cởi một món đồ của người kia bằng chỉ một tay", level: "trung" },
  { id: "13", content: "Blindfold người kia rồi chạm nhẹ tay lên da họ, họ phải đoán bạn đang chạm đâu", level: "trung" },
  { id: "14", content: "Thì thầm vào tai người kia 3 điều bạn muốn làm với họ tối nay", level: "trung" },
  { id: "15", content: "Hôn dọc theo cổ của người kia trong 20 giây", level: "trung" },
  { id: "16", content: "Nhảy một điệu slow dance cùng nhau trong 2 phút, không cần nhạc", level: "trung" },
  { id: "17", content: "Cởi áo của nhau, mỗi người phải dùng chỉ một tay", level: "trung" },
  { id: "18", content: "Người kia ngồi lên đùi bạn, cả hai phải giữ nguyên tư thế đó trong 3 phút", level: "trung" },
  { id: "19", content: "Hôn người kia từ tai xuống cổ, không được dừng lại quá 2 giây ở một chỗ", level: "trung" },
  { id: "20", content: "Thì thầm vào tai người kia điều bạn muốn nhất lúc này", level: "trung" },
  { id: "21", content: "Massage toàn bộ lưng của người kia, dùng dầu nếu có", level: "nong" },
  { id: "22", content: "Hôn người kia ở bất cứ vị trí nào họ chỉ vào", level: "nong" },
  { id: "23", content: "Hai người tắm cùng nhau trong 5 phút", level: "nong" },
  { id: "24", content: "Kể cho nhau nghe một fantasy bí mật mà bạn chưa bao giờ chia sẻ", level: "nong" },
  { id: "25", content: "Chụp một bức ảnh sexy của người kia để chỉ hai người biết", level: "nong" },
  { id: "26", content: "Người kia chọn một vị trí, bạn phải hôn đúng nơi đó trong 30 giây", level: "nong" },
  { id: "27", content: "Lột bỏ quần áo của nhau thật chậm, mỗi lần chỉ tháo một thứ", level: "nong" },
  { id: "28", content: "Nói cho nhau nghe chi tiết nhất về điều bạn muốn làm với người kia", level: "nong" },
  { id: "29", content: "Massage người kia ở bất cứ vị trí nào họ muốn trong 5 phút", level: "nong" },
  { id: "30", content: "Thực hiện ngay một điều bạn và người kia đã từng muốn thử mà chưa dám", level: "nong" },
  { id: "31", content: "Dùng miệng hôn và liếm từ cổ xuống bụng người kia, thật chậm — họ không được động đậy", level: "nong" },
  { id: "32", content: "Hai người thử một tư thế hoàn toàn mới mà chưa từng làm, tự chọn và thực hiện ngay", level: "nong" },
  { id: "33", content: "Người kia nằm xuống, bạn dùng tay và miệng chiều chuộng khắp người họ trong 10 phút — họ chỉ được thụ động", level: "nong" },
  { id: "34", content: "Roleplay: một người là 'kẻ lạ' gặp nhau lần đầu, bắt đầu từ đầu như chưa từng biết nhau — càng kéo dài càng tốt", level: "nong" },
  { id: "35", content: "Thực hiện oral cho người kia cho đến khi họ xin dừng", level: "nong" },
  { id: "36", content: "Bịt mắt người kia, dùng miệng và tay khám phá toàn thân họ — họ phải đoán bạn đang làm gì", level: "nong" },
  { id: "37", content: "Hai người tự sướng trước mặt nhau cùng lúc, nhìn thẳng vào mắt nhau", level: "nong" },
  { id: "38", content: "Người kia trói nhẹ tay bạn (dây buộc tóc, cà vạt...), sau đó muốn làm gì thì làm trong 5 phút — bạn không được dùng tay", level: "nong" },
  { id: "39", content: "Nhắn tin mô tả chi tiết điều bạn muốn làm với người kia — trong khi cả hai đang ngồi cạnh nhau và không được nhìn điện thoại của nhau, sau đó thực hiện đúng như đã nhắn", level: "nong" },
  { id: "40", content: "Bạn ngồi lên người kia và kiểm soát hoàn toàn tốc độ, nhịp điệu — người kia chỉ được nằm và tận hưởng", level: "nong" },
];

const LEVEL_CONFIG = {
  nhe:  { label: "Nhẹ nhàng", emoji: "🌸", color: "#ffb3c6", glow: "glowClass-nhe",  bg: "rgba(255,179,198,0.12)", border: "rgba(255,179,198,0.45)" },
  trung:{ label: "Táo bạo",   emoji: "🔥", color: "#ff85c2", glow: "glowClass-trung", bg: "rgba(255,133,194,0.15)", border: "rgba(255,133,194,0.5)"  },
  nong: { label: "Nóng bỏng", emoji: "💋", color: "#eb2f96", glow: "glowClass-nong",  bg: "rgba(235,47,150,0.18)",  border: "rgba(235,47,150,0.6)"   },
} as const;

const PARTICLES = ["💕", "💗", "✨", "💫", "🌸", "💖", "⭐", "💝"];

const STORAGE_KEY = "capDoi_cards";
const SETTINGS_KEY = "capDoi_settings";

function loadCards(): Card[] {
  try { const r = localStorage.getItem(STORAGE_KEY); if (r) return JSON.parse(r); } catch {}
  return DEFAULT_CARDS;
}
function saveCards(c: Card[]) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(c)); } catch {} }
function loadLevels(): Level[] {
  try { const r = localStorage.getItem(SETTINGS_KEY); if (r) return JSON.parse(r); } catch {}
  return ["nhe", "trung", "nong"];
}
function saveLevels(l: Level[]) { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(l)); } catch {} }

/* ── Floating particle component ── */
interface ParticleItem { id: number; emoji: string; left: number; size: number; duration: number; delay: number; }

function FloatingParticles() {
  const [items, setItems] = useState<ParticleItem[]>([]);

  useEffect(() => {
    const list: ParticleItem[] = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      emoji: PARTICLES[i % PARTICLES.length],
      left: Math.random() * 100,
      size: 10 + Math.random() * 16,
      duration: 8 + Math.random() * 12,
      delay: Math.random() * 10,
    }));
    setItems(list);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {items.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}

/* ── Sparkle burst on card reveal ── */
interface SparklePoint { id: number; color: string; tx: string; ty: string; }

function SparkleBurst({ trigger }: { trigger: number }) {
  const [sparks, setSparks] = useState<SparklePoint[]>([]);

  useEffect(() => {
    if (trigger === 0) return;
    const colors = ["#ffb3c6", "#ff85c2", "#eb2f96", "#fff", "#ffd6e7"];
    const list: SparklePoint[] = Array.from({ length: 14 }, (_, i) => {
      const angle = (i / 14) * 360;
      const dist = 60 + Math.random() * 60;
      const rad = (angle * Math.PI) / 180;
      return {
        id: i,
        color: colors[i % colors.length],
        tx: `${Math.cos(rad) * dist}px`,
        ty: `${Math.sin(rad) * dist}px`,
      };
    });
    setSparks(list);
    const t = setTimeout(() => setSparks([]), 700);
    return () => clearTimeout(t);
  }, [trigger]);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 10 }}>
      {sparks.map((s) => (
        <span
          key={s.id}
          className="sparkle"
          style={{
            background: s.color,
            "--tx": s.tx,
            "--ty": s.ty,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

type Screen = "game" | "manage" | "settings";

export default function CardGame() {
  const [cards, setCards] = useState<Card[]>([]);
  const [activeLevels, setActiveLevels] = useState<Level[]>(["nhe", "trung", "nong"]);
  const [currentCard, setCurrentCard] = useState<Card | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [screen, setScreen] = useState<Screen>("game");
  const [usedIds, setUsedIds] = useState<Set<string>>(new Set());
  const [isAnimating, setIsAnimating] = useState(false);
  const [sparkleTrigger, setSparkleTrigger] = useState(0);

  const [editCard, setEditCard] = useState<Card | null>(null);
  const [newContent, setNewContent] = useState("");
  const [newLevel, setNewLevel] = useState<Level>("nhe");
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    setCards(loadCards());
    setActiveLevels(loadLevels());
  }, []);

  const filteredCards = cards.filter((c) => activeLevels.includes(c.level));

  const drawCard = useCallback(() => {
    if (isAnimating) return;
    const available = filteredCards.filter((c) => !usedIds.has(c.id));
    const pool = available.length > 0 ? available : filteredCards;
    if (pool.length === 0) return;
    if (available.length === 0) setUsedIds(new Set());
    const picked = pool[Math.floor(Math.random() * pool.length)];

    if (isFlipped) {
      setIsAnimating(true);
      setIsFlipped(false);
      setTimeout(() => {
        setCurrentCard(picked);
        setUsedIds((prev) => new Set([...prev, picked.id]));
        setIsFlipped(true);
        setSparkleTrigger((n) => n + 1);
        setIsAnimating(false);
      }, 380);
    } else {
      setCurrentCard(picked);
      setUsedIds((prev) => new Set([...prev, picked.id]));
      setIsFlipped(true);
      setSparkleTrigger((n) => n + 1);
    }
  }, [filteredCards, isFlipped, isAnimating, usedIds]);

  const resetGame = () => { setIsFlipped(false); setCurrentCard(null); setUsedIds(new Set()); };

  const toggleLevel = (level: Level) => {
    const next = activeLevels.includes(level)
      ? activeLevels.length > 1 ? activeLevels.filter((l) => l !== level) : activeLevels
      : [...activeLevels, level];
    setActiveLevels(next);
    saveLevels(next);
    resetGame();
  };

  const deleteCard = (id: string) => { const n = cards.filter((c) => c.id !== id); setCards(n); saveCards(n); };
  const startEdit = (card: Card) => { setEditCard(card); setNewContent(card.content); setNewLevel(card.level); };
  const saveEdit = () => {
    if (!editCard || !newContent.trim()) return;
    const n = cards.map((c) => c.id === editCard.id ? { ...c, content: newContent.trim(), level: newLevel } : c);
    setCards(n); saveCards(n); setEditCard(null);
  };
  const addCard = () => {
    if (!newContent.trim()) return;
    const card: Card = { id: Date.now().toString(), content: newContent.trim(), level: newLevel };
    const n = [...cards, card]; setCards(n); saveCards(n);
    setNewContent(""); setNewLevel("nhe"); setShowAddForm(false);
  };
  const resetToDefault = () => {
    if (confirm("Khôi phục thẻ mặc định? Thẻ tự thêm sẽ bị xoá.")) { setCards(DEFAULT_CARDS); saveCards(DEFAULT_CARDS); }
  };

  return (
    <div
      className="flex flex-col h-full relative"
      style={{ background: "radial-gradient(ellipse at 20% 20%, #3d0a28 0%, #1a0a12 40%, #0d0008 100%)" }}
    >
      {/* Animated background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        <div className="orb" style={{ width: 300, height: 300, top: "5%", left: "-10%", background: "rgba(235,47,150,0.12)", animationDuration: "14s" }} />
        <div className="orb" style={{ width: 250, height: 250, top: "50%", right: "-8%", background: "rgba(255,133,194,0.1)", animationDuration: "18s", animationDelay: "3s" }} />
        <div className="orb" style={{ width: 200, height: 200, bottom: "10%", left: "20%", background: "rgba(196,29,127,0.1)", animationDuration: "22s", animationDelay: "7s" }} />
      </div>

      <FloatingParticles />

      {/* Header */}
      <div className="relative flex items-center justify-between px-5 pt-4 pb-3" style={{ zIndex: 10 }}>
        <div>
          <h1 className="text-2xl font-black gradient-text tracking-tight">
            {screen === "game" && "Game Cặp Đôi"}
            {screen === "manage" && "Quản lý thẻ"}
            {screen === "settings" && "Cài đặt"}
          </h1>
          <p className="text-xs mt-0.5" style={{ color: "rgba(255,179,198,0.45)" }}>
            {screen === "game" ? "💕 dành riêng cho hai mình" : screen === "manage" ? "✏️ thêm / sửa / xoá thẻ" : "⚙️ tuỳ chỉnh trò chơi"}
          </p>
        </div>
        {screen === "game" && (
          <div
            className="px-3 py-1.5 rounded-full text-xs font-bold"
            style={{ background: "rgba(255,133,194,0.1)", border: "1px solid rgba(255,133,194,0.25)", color: "#ff85c2" }}
          >
            {filteredCards.length} thẻ
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden relative" style={{ zIndex: 10 }}>
        {screen === "game" && (
          <GameScreen
            filteredCards={filteredCards}
            currentCard={currentCard}
            isFlipped={isFlipped}
            isAnimating={isAnimating}
            usedIds={usedIds}
            sparkleTrigger={sparkleTrigger}
            drawCard={drawCard}
            resetGame={resetGame}
            activeLevels={activeLevels}
            toggleLevel={toggleLevel}
          />
        )}
        {screen === "manage" && (
          <ManageScreen
            cards={cards}
            editCard={editCard}
            newContent={newContent}
            newLevel={newLevel}
            showAddForm={showAddForm}
            setNewContent={setNewContent}
            setNewLevel={setNewLevel}
            setShowAddForm={setShowAddForm}
            startEdit={startEdit}
            saveEdit={saveEdit}
            deleteCard={deleteCard}
            addCard={addCard}
            setEditCard={setEditCard}
            resetToDefault={resetToDefault}
          />
        )}
        {screen === "settings" && (
          <SettingsScreen activeLevels={activeLevels} toggleLevel={toggleLevel} totalCards={cards.length} />
        )}
      </div>

      {/* Bottom nav */}
      <nav
        className="relative flex items-center justify-around px-2"
        style={{
          zIndex: 10,
          paddingTop: 8,
          paddingBottom: "max(env(safe-area-inset-bottom), 14px)",
          background: "rgba(13,0,8,0.85)",
          backdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(255,133,194,0.12)",
        }}
      >
        {(["game", "manage", "settings"] as Screen[]).map((s) => {
          const active = screen === s;
          return (
            <button
              key={s}
              onClick={() => setScreen(s)}
              className="flex flex-col items-center gap-1 px-5 py-1.5 rounded-2xl transition-all tap-scale"
              style={{
                background: active ? "rgba(255,133,194,0.12)" : "transparent",
                border: active ? "1px solid rgba(255,133,194,0.2)" : "1px solid transparent",
              }}
            >
              <span className={`text-2xl ${active ? "nav-active" : ""}`}>
                {s === "game" ? "🃏" : s === "manage" ? "✏️" : "⚙️"}
              </span>
              <span
                className="text-xs font-semibold"
                style={{ color: active ? "#ff85c2" : "rgba(255,133,194,0.35)" }}
              >
                {s === "game" ? "Chơi" : s === "manage" ? "Thẻ bài" : "Cài đặt"}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

/* ────────── GAME SCREEN ────────── */
function GameScreen({
  filteredCards, currentCard, isFlipped, isAnimating, usedIds,
  sparkleTrigger, drawCard, resetGame, activeLevels, toggleLevel,
}: {
  filteredCards: Card[]; currentCard: Card | null; isFlipped: boolean;
  isAnimating: boolean; usedIds: Set<string>; sparkleTrigger: number;
  drawCard: () => void; resetGame: () => void;
  activeLevels: Level[]; toggleLevel: (l: Level) => void;
}) {
  const played = usedIds.size;
  const total = filteredCards.length;
  const progress = total > 0 ? played / total : 0;
  const lvl = currentCard?.level ?? "nhe";

  return (
    <div className="flex flex-col h-full px-4 py-3 gap-4">
      {/* Level filter pills */}
      <div className="flex gap-2 justify-center">
        {(["nhe", "trung", "nong"] as Level[]).map((level) => {
          const cfg = LEVEL_CONFIG[level];
          const active = activeLevels.includes(level);
          return (
            <button
              key={level}
              onClick={() => toggleLevel(level)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all tap-scale"
              style={{
                background: active ? cfg.bg : "rgba(255,255,255,0.04)",
                border: `1px solid ${active ? cfg.border : "rgba(255,255,255,0.08)"}`,
                color: active ? cfg.color : "rgba(255,255,255,0.25)",
                boxShadow: active ? `0 0 12px ${cfg.bg}` : "none",
              }}
            >
              <span>{cfg.emoji}</span>
              <span>{cfg.label}</span>
            </button>
          );
        })}
      </div>

      {/* Card */}
      <div className="flex-1 flex flex-col items-center justify-center gap-5">
        {filteredCards.length === 0 ? (
          <div className="text-center" style={{ color: "rgba(255,133,194,0.45)" }}>
            <div className="text-6xl mb-4">🃏</div>
            <p className="font-semibold">Không có thẻ nào</p>
          </div>
        ) : (
          <div
            className="perspective-1000 w-full cursor-pointer select-none relative tap-scale"
            style={{ maxWidth: "340px", height: "430px" }}
            onClick={!isAnimating ? drawCard : undefined}
          >
            <SparkleBurst trigger={sparkleTrigger} />

            <div className={`card-inner ${isFlipped ? "flipped" : ""}`}>
              {/* ── Back ── */}
              <div
                className="card-face card-face-back glow-nhe flex flex-col items-center justify-center gap-5 overflow-hidden"
                style={{
                  background: "linear-gradient(145deg, #3d1228 0%, #5c1842 50%, #3d1228 100%)",
                  border: "1.5px solid rgba(255,133,194,0.25)",
                }}
              >
                {/* Diamond grid pattern */}
                <svg className="card-pattern" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="diamonds" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M15 2 L28 15 L15 28 L2 15 Z" fill="none" stroke="#ff85c2" strokeWidth="0.8"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#diamonds)"/>
                </svg>

                {/* Corner ornaments */}
                {["top-3 left-3", "top-3 right-3 rotate-90", "bottom-3 right-3 rotate-180", "bottom-3 left-3 -rotate-90"].map((pos, i) => (
                  <div key={i} className={`absolute ${pos} w-8 h-8 pointer-events-none`} style={{ opacity: 0.4 }}>
                    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2 2 L14 2 L2 14 Z" fill="rgba(255,133,194,0.6)"/>
                      <path d="M2 2 L2 10" stroke="#ff85c2" strokeWidth="1.5"/>
                      <path d="M2 2 L10 2" stroke="#ff85c2" strokeWidth="1.5"/>
                    </svg>
                  </div>
                ))}

                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div className="pulse-heart text-7xl" style={{ filter: "drop-shadow(0 0 16px rgba(235,47,150,0.8))" }}>💕</div>
                  <div className="flex flex-col items-center gap-1">
                    <p className="text-sm font-black tracking-[0.25em] uppercase" style={{ color: "rgba(255,133,194,0.7)" }}>
                      Chạm để lật
                    </p>
                    <div className="flex gap-1">
                      {["✦", "✦", "✦"].map((s, i) => (
                        <span key={i} className="text-xs" style={{ color: "rgba(255,133,194,0.35)" }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="shimmer-sweep" />
              </div>

              {/* ── Front ── */}
              <div
                className={`card-face card-face-front flex flex-col items-center justify-center p-6 gap-5 overflow-hidden glow-${lvl}`}
                style={{
                  background: `linear-gradient(145deg, #1e0817 0%, ${
                    lvl === "nhe" ? "#3d1228" : lvl === "trung" ? "#3d0f2a" : "#3d0820"
                  } 60%, #1e0817 100%)`,
                  border: `1.5px solid ${LEVEL_CONFIG[lvl].border}`,
                }}
              >
                {currentCard && (
                  <>
                    {/* Corner ornaments front */}
                    {["top-3 left-3", "top-3 right-3 rotate-90", "bottom-3 right-3 rotate-180", "bottom-3 left-3 -rotate-90"].map((pos, i) => (
                      <div key={i} className={`absolute ${pos} w-6 h-6 pointer-events-none`} style={{ opacity: 0.35 }}>
                        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M2 2 L14 2 L2 14 Z" fill={LEVEL_CONFIG[currentCard.level].color}/>
                        </svg>
                      </div>
                    ))}

                    {/* Level badge */}
                    <div
                      className="flex items-center gap-1.5 px-4 py-1.5 rounded-full font-black text-xs tracking-wider uppercase"
                      style={{
                        background: LEVEL_CONFIG[currentCard.level].bg,
                        border: `1px solid ${LEVEL_CONFIG[currentCard.level].border}`,
                        color: LEVEL_CONFIG[currentCard.level].color,
                        boxShadow: `0 0 16px ${LEVEL_CONFIG[currentCard.level].bg}`,
                      }}
                    >
                      <span>{LEVEL_CONFIG[currentCard.level].emoji}</span>
                      <span>{LEVEL_CONFIG[currentCard.level].label}</span>
                    </div>

                    {/* Content */}
                    <p
                      className="text-center font-semibold leading-relaxed z-10"
                      style={{ color: "#fff", fontSize: "1.1rem", textShadow: `0 0 20px ${LEVEL_CONFIG[currentCard.level].color}40` }}
                    >
                      {currentCard.content}
                    </p>

                    <p className="absolute bottom-4 text-xs" style={{ color: "rgba(255,133,194,0.35)" }}>
                      ✦ chạm để lật thẻ mới ✦
                    </p>

                    <div className="shimmer-sweep" />
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Progress */}
        {total > 0 && (
          <div className="w-full" style={{ maxWidth: "340px" }}>
            <div className="flex justify-between items-center text-xs mb-2">
              <span style={{ color: "rgba(255,133,194,0.5)" }}>
                {played} / {total} thẻ đã lật
              </span>
              {played === total && (
                <button
                  onClick={resetGame}
                  className="font-bold px-3 py-1 rounded-full tap-scale"
                  style={{
                    background: "rgba(235,47,150,0.2)",
                    border: "1px solid rgba(235,47,150,0.4)",
                    color: "#eb2f96",
                  }}
                >
                  ✦ Chơi lại
                </button>
              )}
            </div>
            <div className="w-full rounded-full overflow-hidden" style={{ height: 6, background: "rgba(255,133,194,0.08)" }}>
              <div
                className="h-full rounded-full progress-bar transition-all duration-700"
                style={{
                  width: `${progress * 100}%`,
                  background: "linear-gradient(90deg, #ffb3c6, #ff85c2, #eb2f96)",
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ────────── MANAGE SCREEN ────────── */
function ManageScreen({
  cards, editCard, newContent, newLevel, showAddForm,
  setNewContent, setNewLevel, setShowAddForm,
  startEdit, saveEdit, deleteCard, addCard, setEditCard, resetToDefault,
}: {
  cards: Card[]; editCard: Card | null; newContent: string; newLevel: Level;
  showAddForm: boolean; setNewContent: (v: string) => void; setNewLevel: (v: Level) => void;
  setShowAddForm: (v: boolean) => void; startEdit: (c: Card) => void; saveEdit: () => void;
  deleteCard: (id: string) => void; addCard: () => void;
  setEditCard: (c: Card | null) => void; resetToDefault: () => void;
}) {
  return (
    <div className="h-full overflow-y-auto px-4 py-3 pb-8">
      <button
        onClick={() => { setShowAddForm(!showAddForm); setEditCard(null); }}
        className="w-full py-3 rounded-2xl font-bold text-sm mb-4 transition-all tap-scale"
        style={{
          background: showAddForm ? "rgba(235,47,150,0.2)" : "rgba(255,133,194,0.08)",
          border: `1px solid ${showAddForm ? "rgba(235,47,150,0.5)" : "rgba(255,133,194,0.2)"}`,
          color: "#ff85c2",
          boxShadow: showAddForm ? "0 0 20px rgba(235,47,150,0.15)" : "none",
        }}
      >
        {showAddForm ? "✕ Đóng" : "+ Thêm thẻ mới"}
      </button>

      {showAddForm && (
        <div className="rounded-2xl p-4 mb-5" style={{ background: "rgba(255,133,194,0.05)", border: "1px solid rgba(255,133,194,0.15)" }}>
          <CardForm content={newContent} level={newLevel} onContentChange={setNewContent}
            onLevelChange={setNewLevel} onSave={addCard} onCancel={() => setShowAddForm(false)} saveLabel="Thêm thẻ" />
        </div>
      )}

      {editCard && (
        <div className="fixed inset-0 z-50 flex items-end justify-center" style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}>
          <div className="w-full rounded-t-3xl p-5 max-w-lg"
            style={{ background: "linear-gradient(180deg, #2a0f1e, #1a0a12)", border: "1px solid rgba(255,133,194,0.2)" }}>
            <div className="w-10 h-1 rounded-full mx-auto mb-4" style={{ background: "rgba(255,133,194,0.3)" }} />
            <h3 className="font-black text-center mb-4 gradient-text">Chỉnh sửa thẻ</h3>
            <CardForm content={newContent} level={newLevel} onContentChange={setNewContent}
              onLevelChange={setNewLevel} onSave={saveEdit} onCancel={() => setEditCard(null)} saveLabel="Lưu" />
          </div>
        </div>
      )}

      {(["nhe", "trung", "nong"] as Level[]).map((level) => {
        const levelCards = cards.filter((c) => c.level === level);
        if (!levelCards.length) return null;
        const cfg = LEVEL_CONFIG[level];
        return (
          <div key={level} className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-base">{cfg.emoji}</span>
              <p className="text-xs font-black uppercase tracking-widest" style={{ color: cfg.color }}>
                {cfg.label}
              </p>
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: cfg.bg, color: cfg.color }}>
                {levelCards.length}
              </span>
            </div>
            {levelCards.map((card) => (
              <div
                key={card.id}
                className="flex items-start gap-3 p-3 rounded-xl mb-2"
                style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${cfg.border}30` }}
              >
                <p className="flex-1 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.82)" }}>
                  {card.content}
                </p>
                <div className="flex gap-1.5 shrink-0">
                  <button onClick={() => startEdit(card)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-base tap-scale"
                    style={{ background: "rgba(255,133,194,0.1)" }}>✏️</button>
                  <button onClick={() => deleteCard(card.id)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-base tap-scale"
                    style={{ background: "rgba(235,47,150,0.1)" }}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        );
      })}

      <button onClick={resetToDefault}
        className="w-full py-3 rounded-2xl text-xs mt-2 tap-scale"
        style={{ background: "rgba(255,255,255,0.04)", color: "rgba(255,133,194,0.4)", border: "1px solid rgba(255,133,194,0.08)" }}>
        Khôi phục thẻ mặc định
      </button>
    </div>
  );
}

/* ────────── CARD FORM ────────── */
function CardForm({ content, level, onContentChange, onLevelChange, onSave, onCancel, saveLabel }: {
  content: string; level: Level;
  onContentChange: (v: string) => void; onLevelChange: (v: Level) => void;
  onSave: () => void; onCancel: () => void; saveLabel: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <textarea
        value={content} onChange={(e) => onContentChange(e.target.value)}
        placeholder="Nội dung thẻ..." rows={3}
        className="w-full rounded-xl px-3 py-2.5 text-sm resize-none outline-none"
        style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,133,194,0.25)", color: "#fff" }}
        autoFocus
      />
      <div className="flex gap-2">
        {(["nhe", "trung", "nong"] as Level[]).map((l) => {
          const cfg = LEVEL_CONFIG[l];
          return (
            <button key={l} onClick={() => onLevelChange(l)}
              className="flex-1 py-2 rounded-xl text-xs font-bold transition-all tap-scale"
              style={{
                background: level === l ? cfg.bg : "transparent",
                border: `1px solid ${level === l ? cfg.border : "rgba(255,255,255,0.08)"}`,
                color: level === l ? cfg.color : "rgba(255,255,255,0.3)",
                boxShadow: level === l ? `0 0 10px ${cfg.bg}` : "none",
              }}>
              {cfg.emoji} {cfg.label}
            </button>
          );
        })}
      </div>
      <div className="flex gap-2">
        <button onClick={onCancel} className="flex-1 py-3 rounded-xl text-sm tap-scale"
          style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.5)" }}>
          Huỷ
        </button>
        <button onClick={onSave} disabled={!content.trim()}
          className="flex-1 py-3 rounded-xl text-sm font-black transition-all tap-scale"
          style={{
            background: content.trim() ? "linear-gradient(135deg, #eb2f96, #c41d7f)" : "rgba(255,255,255,0.05)",
            color: content.trim() ? "#fff" : "rgba(255,255,255,0.25)",
            boxShadow: content.trim() ? "0 4px 20px rgba(235,47,150,0.4)" : "none",
          }}>
          {saveLabel}
        </button>
      </div>
    </div>
  );
}

/* ────────── SETTINGS SCREEN ────────── */
function SettingsScreen({ activeLevels, toggleLevel, totalCards }: {
  activeLevels: Level[]; toggleLevel: (l: Level) => void; totalCards: number;
}) {
  return (
    <div className="px-4 py-4 flex flex-col gap-4">
      <div className="rounded-2xl p-4" style={{ background: "rgba(255,133,194,0.04)", border: "1px solid rgba(255,133,194,0.12)" }}>
        <p className="text-sm font-black mb-1 gradient-text">Mức độ kích hoạt</p>
        <p className="text-xs mb-4" style={{ color: "rgba(255,255,255,0.35)" }}>
          Ít nhất phải chọn 1 mức độ.
        </p>
        {(["nhe", "trung", "nong"] as Level[]).map((level) => {
          const cfg = LEVEL_CONFIG[level];
          const active = activeLevels.includes(level);
          return (
            <button key={level} onClick={() => toggleLevel(level)}
              className="flex items-center justify-between w-full py-3.5 px-4 rounded-xl mb-2 transition-all tap-scale"
              style={{
                background: active ? cfg.bg : "rgba(255,255,255,0.02)",
                border: `1px solid ${active ? cfg.border : "rgba(255,255,255,0.06)"}`,
                boxShadow: active ? `0 0 16px ${cfg.bg}` : "none",
              }}>
              <div className="flex items-center gap-3">
                <span className="text-2xl">{cfg.emoji}</span>
                <p className="font-bold text-sm" style={{ color: active ? cfg.color : "rgba(255,255,255,0.35)" }}>
                  {cfg.label}
                </p>
              </div>
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                style={{ background: active ? cfg.color : "rgba(255,255,255,0.08)", color: active ? "#1a0a12" : "transparent" }}>
                ✓
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl p-4" style={{ background: "rgba(255,133,194,0.04)", border: "1px solid rgba(255,133,194,0.12)" }}>
        <p className="text-sm font-black mb-3 gradient-text">Thông tin</p>
        <div className="flex justify-between items-center py-2" style={{ borderBottom: "1px solid rgba(255,133,194,0.08)" }}>
          <span className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>Tổng số thẻ</span>
          <span className="font-black" style={{ color: "#ff85c2" }}>{totalCards}</span>
        </div>
        <p className="text-xs mt-3" style={{ color: "rgba(255,255,255,0.2)" }}>
          Dữ liệu lưu hoàn toàn trên thiết bị của bạn. Không ai khác có thể xem.
        </p>
      </div>
    </div>
  );
}
