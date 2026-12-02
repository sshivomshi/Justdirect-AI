"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import "@/styles/muggu.css";

type Emotion = "normal" | "happy" | "love" | "surprised" | "sleepy";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
}

const PET_W = 72;
const PET_H = 76;
const PAD = 20;
const CHAT_W = 320;
const CHAT_H = 385;
const HOVER_TIPS = [
  "Hi! I'm Muggu",
  "Click to chat!",
  "Drag me around!",
  "Need help?",
];

const QUICK_CHIPS = [
  { label: "Who are you?", message: "Who are you?" },
  { label: "Do a flip!", message: "Do a flip!" },
  { label: "Help me navigate", message: "Help me navigate" },
];

/**
 * MugguPet — Interactive roaming mascot and smartly anchored AI chatbot widget.
 * Styled in Red (#DC2626), White (#FFFFFF), Soft Blush (#FFF5F5), and Jet Black (#18181B).
 */
export const MugguPet: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [emotion, setEmotion] = useState<Emotion>("normal");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [tooltipText, setTooltipText] = useState("Hi! I'm Muggu");
  const [inputValue, setInputValue] = useState("");
  const [chatPos, setChatPos] = useState<{ left: number; top: number }>({
    left: 20,
    top: 20,
  });
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hey there! I'm Muggu, your Justdirect AI companion. Drag me around or ask me anything about our services!",
    },
  ]);

  const petRef = useRef<HTMLDivElement>(null);
  const pupilLeftRef = useRef<SVGCircleElement>(null);
  const pupilRightRef = useRef<SVGCircleElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Mutable animation & interaction state kept in refs for zero-jank 60fps loop
  const posRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const isHoveringRef = useRef(false);
  const isDraggingRef = useRef(false);
  const isChatOpenRef = useRef(false);
  const isSleepingRef = useRef(false);
  const lastActiveRef = useRef(Date.now());
  const nextMoveTimeRef = useRef(Date.now() + 2000);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const movedDistRef = useRef(0);

  const spawnParticle = useCallback((text: string, color = "#DC2626") => {
    if (typeof document === "undefined") return;
    const el = document.createElement("div");
    el.className = "muggu-particle";
    el.textContent = text;
    el.style.color = color;
    el.style.left = `${posRef.current.x + PET_W / 2 + (Math.random() * 24 - 12)}px`;
    el.style.top = `${posRef.current.y + 8}px`;
    el.style.setProperty("--mx", `${Math.random() * 30 - 15}px`);
    document.body.appendChild(el);
    window.setTimeout(() => el.remove(), 1100);
  }, []);

  const clampPosition = useCallback(() => {
    if (typeof window === "undefined") return;
    const maxX = Math.max(PAD, window.innerWidth - PET_W - PAD);
    const maxY = Math.max(PAD, window.innerHeight - PET_H - PAD);
    posRef.current.x = Math.min(Math.max(PAD, posRef.current.x), maxX);
    posRef.current.y = Math.min(Math.max(PAD, posRef.current.y), maxY);
  }, []);

  const updateChatPosition = useCallback(() => {
    if (typeof window === "undefined") return;
    const width = Math.min(CHAT_W, window.innerWidth - 24);
    const gap = 14;

    let left = posRef.current.x - width - gap;
    if (left < 12) left = posRef.current.x + PET_W + gap;
    if (left + width > window.innerWidth - 12) {
      left = window.innerWidth - width - 12;
    }

    let top = posRef.current.y + PET_H - CHAT_H;
    if (top < 12) top = posRef.current.y;
    if (top + CHAT_H > window.innerHeight - 12) {
      top = window.innerHeight - CHAT_H - 12;
    }

    setChatPos({
      left: Math.max(12, left),
      top: Math.max(12, top),
    });
  }, []);

  const wakeUp = useCallback(() => {
    lastActiveRef.current = Date.now();
    if (isSleepingRef.current) {
      isSleepingRef.current = false;
      setEmotion("normal");
    }
  }, []);

  // Initialize mount coordinates safely on client
  useEffect(() => {
    const startX = Math.max(PAD, window.innerWidth - 110);
    const startY = Math.max(PAD, window.innerHeight - 120);
    posRef.current = { x: startX, y: startY };
    targetRef.current = { x: startX, y: startY };
    setMounted(true);
  }, []);

  // Main requestAnimationFrame roaming + sleep loop
  useEffect(() => {
    if (!mounted) return;
    let rafId = 0;

    const pickNewTarget = () => {
      const maxX = Math.max(PAD, window.innerWidth - PET_W - PAD);
      const maxY = Math.max(PAD, window.innerHeight - PET_H - PAD);
      targetRef.current.x = PAD + Math.random() * Math.max(0, maxX - PAD);
      targetRef.current.y = PAD + Math.random() * Math.max(0, maxY - PAD);
    };

    const tick = () => {
      const pet = petRef.current;
      const now = Date.now();

      if (
        !isHoveringRef.current &&
        !isDraggingRef.current &&
        !isChatOpenRef.current &&
        now - lastActiveRef.current > 15000
      ) {
        if (!isSleepingRef.current) {
          isSleepingRef.current = true;
          setEmotion("sleepy");
          pet?.classList.remove("muggu-hop");
        }
        if (Math.random() < 0.015) spawnParticle("Zzz", "#18181B");
      }

      if (pet) {
        if (
          !isHoveringRef.current &&
          !isDraggingRef.current &&
          !isChatOpenRef.current &&
          !isSleepingRef.current
        ) {
          const dx = targetRef.current.x - posRef.current.x;
          const dy = targetRef.current.y - posRef.current.y;
          const dist = Math.hypot(dx, dy);

          if (dist > 4) {
            const speed = 1.6;
            posRef.current.x += (dx / dist) * speed;
            posRef.current.y += (dy / dist) * speed;
            const tilt = Math.max(-8, Math.min(8, (dx / dist) * 6));
            pet.classList.add("muggu-hop");
            pet.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0) rotate(${tilt}deg)`;
          } else {
            pet.classList.remove("muggu-hop");
            pet.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
            if (now > nextMoveTimeRef.current) {
              pickNewTarget();
              nextMoveTimeRef.current = now + 3500 + Math.random() * 4000;
            }
          }
        } else {
          pet.classList.remove("muggu-hop");
          pet.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [mounted, spawnParticle]);

  // Real-time eye tracking + window resize clamping
  useEffect(() => {
    if (!mounted) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (isSleepingRef.current) return;
      const cx = posRef.current.x + PET_W / 2;
      const cy = posRef.current.y + PET_H / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const maxOffset = 2.6;
      const ox = Math.cos(angle) * maxOffset;
      const oy = Math.sin(angle) * maxOffset;

      if (pupilLeftRef.current) {
        pupilLeftRef.current.setAttribute("cx", String(38 + ox));
        pupilLeftRef.current.setAttribute("cy", String(56 + oy));
      }
      if (pupilRightRef.current) {
        pupilRightRef.current.setAttribute("cx", String(62 + ox));
        pupilRightRef.current.setAttribute("cy", String(56 + oy));
      }
    };

    const handleResize = () => {
      clampPosition();
      if (isChatOpenRef.current) updateChatPosition();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, [mounted, clampPosition, updateChatPosition]);

  // Scroll message list & focus input when chat updates/opens
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isChatOpen]);

  const toggleChat = useCallback(
    (forceClose = false) => {
      const next = forceClose ? false : !isChatOpenRef.current;
      isChatOpenRef.current = next;
      setIsChatOpen(next);
      if (next) {
        setEmotion("happy");
        updateChatPosition();
        window.setTimeout(() => inputRef.current?.focus(), 30);
      } else {
        setEmotion("normal");
      }
    },
    [updateChatPosition]
  );

  // Clean async backend handler — replace with fetch('/api/chat', ...) whenever connecting to an API
  const sendMessageToBackend = useCallback(
    async (userText: string): Promise<string> => {
      const q = userText.toLowerCase();

      if (q.includes("flip") || q.includes("trick") || q.includes("spin")) {
        const pet = petRef.current;
        pet?.classList.add("muggu-flip");
        setEmotion("love");
        spawnParticle("★");
        window.setTimeout(() => {
          pet?.classList.remove("muggu-flip");
          setEmotion("happy");
        }, 700);
        return "Ta-da! 360° flip sticking the landing.";
      }

      if (
        q.includes("cute") ||
        q.includes("love") ||
        q.includes("awesome") ||
        q.includes("cool") ||
        q.includes("good")
      ) {
        setEmotion("love");
        spawnParticle("♥");
        window.setTimeout(() => setEmotion("happy"), 1800);
        return "Aww, thank you! You just made my circuit blush.";
      }

      if (q.includes("who") || q.includes("name")) {
        setEmotion("love");
        spawnParticle("♥");
        window.setTimeout(() => setEmotion("happy"), 1500);
        return "I'm Muggu — Justdirect AI's autonomous site companion! Ask me about our AI engineering divisions or drag me anywhere.";
      }

      if (q.includes("help") || q.includes("navigate") || q.includes("service")) {
        setEmotion("happy");
        return "Use the top bar for Services & Technologies MegaMenus, scroll to Core Philosophy & Solutions for our 6 AI divisions, or click Start a Project to jump to our inquiry form.";
      }

      setEmotion("happy");
      return `You said "${userText}". Wire your API into sendMessageToBackend() inside MugguPet.tsx and I'll answer live!`;
    },
    [spawnParticle]
  );

  const handleSend = useCallback(
    async (rawText: string) => {
      const clean = rawText.trim();
      if (!clean) return;
      wakeUp();

      const userMsg: ChatMessage = {
        id: `${Date.now()}-u`,
        sender: "user",
        text: clean,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInputValue("");

      const replyText = await sendMessageToBackend(clean);
      window.setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { id: `${Date.now()}-b`, sender: "bot", text: replyText },
        ]);
      }, 240);
    },
    [sendMessageToBackend, wakeUp]
  );

  const handleMouseEnter = () => {
    wakeUp();
    isHoveringRef.current = true;
    setTooltipText(HOVER_TIPS[Math.floor(Math.random() * HOVER_TIPS.length)]);
    setEmotion("happy");
    petRef.current?.classList.add("muggu-wiggle");
    spawnParticle("♥");
    window.setTimeout(() => petRef.current?.classList.remove("muggu-wiggle"), 500);
  };

  const handleMouseLeave = () => {
    isHoveringRef.current = false;
    if (!isDraggingRef.current && !isChatOpenRef.current) {
      setEmotion("normal");
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    wakeUp();
    isDraggingRef.current = true;
    setIsDragging(true);
    movedDistRef.current = 0;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    dragOffsetRef.current = {
      x: e.clientX - posRef.current.x,
      y: e.clientY - posRef.current.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    movedDistRef.current = Math.hypot(
      e.clientX - dragStartRef.current.x,
      e.clientY - dragStartRef.current.y
    );
    if (movedDistRef.current > 6) {
      setEmotion("surprised");
      posRef.current.x = e.clientX - dragOffsetRef.current.x;
      posRef.current.y = e.clientY - dragOffsetRef.current.y;
      clampPosition();
      targetRef.current = { ...posRef.current };
      if (isChatOpenRef.current) updateChatPosition();
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (movedDistRef.current <= 6) {
      toggleChat();
    } else {
      petRef.current?.classList.add("muggu-drop");
      setEmotion("happy");
      window.setTimeout(() => {
        petRef.current?.classList.remove("muggu-drop");
        if (!isChatOpenRef.current) setEmotion("normal");
      }, 600);
    }
  };

  if (!mounted) return null;

  const blushOpacity = emotion === "happy" || emotion === "love" ? 0.65 : 0.28;

  return (
    <>
      {/* Roaming SVG Mascot */}
      <div
        id="muggu-pet"
        ref={petRef}
        role="button"
        tabIndex={0}
        aria-label="Chat with Muggu"
        className={isDragging ? "muggu-dragging" : undefined}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            wakeUp();
            toggleChat();
          }
        }}
      >
        <div id="muggu-tooltip">{tooltipText}</div>
        <div id="muggu-body-wrap">
          <svg viewBox="0 0 100 106" width="72" height="76" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="mugguGrad" cx="40%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#FFF1F2" />
              </radialGradient>
            </defs>

            {/* Ground Shadow */}
            <ellipse cx="50" cy="98" rx="24" ry="5" fill="rgba(24,24,27,0.14)" />

            {/* Crimson Heart Sprout */}
            <g className="muggu-sprout">
              <path
                d="M50 28 Q50 18 54 14"
                stroke="#18181B"
                strokeWidth="2.6"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M54 15 C54 9 63 8 63 14 C63 19 54 22 54 22 C54 22 45 19 45 14 C45 8 54 9 54 15 Z"
                fill="#DC2626"
                stroke="#18181B"
                strokeWidth="2"
              />
            </g>

            {/* Bobbing Paws */}
            <ellipse cx="32" cy="88" rx="7" ry="5" fill="#18181B" />
            <ellipse cx="68" cy="88" rx="7" ry="5" fill="#18181B" />

            {/* Rounded White-to-Blush Body */}
            <path
              d="M22 62 C20 38 33 26 50 26 C67 26 80 38 78 62 C76 82 67 90 50 90 C33 90 24 82 22 62 Z"
              fill="url(#mugguGrad)"
              stroke="#18181B"
              strokeWidth="3"
            />

            {/* Rosy Blush Cheeks */}
            <ellipse cx="31" cy="65" rx="6" ry="3.5" fill="#EF4444" opacity={blushOpacity} />
            <ellipse cx="69" cy="65" rx="6" ry="3.5" fill="#EF4444" opacity={blushOpacity} />

            {/* 1. Normal Expression (Cursor Tracking + Periodic Blink) */}
            {emotion === "normal" && (
              <g id="muggu-face-normal">
                <g className="muggu-eye-blink">
                  <circle cx="38" cy="56" r="5.5" fill="#111827" />
                  <circle ref={pupilLeftRef} cx="39.5" cy="54.5" r="2" fill="#FFFFFF" />
                </g>
                <g className="muggu-eye-blink">
                  <circle cx="62" cy="56" r="5.5" fill="#111827" />
                  <circle ref={pupilRightRef} cx="63.5" cy="54.5" r="2" fill="#FFFFFF" />
                </g>
                <path
                  d="M45 64 Q50 69 55 64"
                  stroke="#18181B"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* 2. Happy Expression */}
            {emotion === "happy" && (
              <g id="muggu-face-happy">
                <path
                  d="M32 57 Q38 50 44 57"
                  stroke="#111827"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M56 57 Q62 50 68 57"
                  stroke="#111827"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M44 63 Q50 71 56 63"
                  stroke="#DC2626"
                  strokeWidth="2.8"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* 3. Love Expression */}
            {emotion === "love" && (
              <g id="muggu-face-love">
                <path
                  d="M38 54 C38 50 43 50 43 54 C43 57 38 60 38 60 C38 60 33 57 33 54 C33 50 38 50 38 54 Z"
                  fill="#DC2626"
                />
                <path
                  d="M62 54 C62 50 67 50 67 54 C67 57 62 60 62 60 C62 60 57 57 57 54 C57 50 62 50 62 54 Z"
                  fill="#DC2626"
                />
                <path
                  d="M45 65 Q50 70 55 65"
                  stroke="#18181B"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* 4. Surprised Expression */}
            {emotion === "surprised" && (
              <g id="muggu-face-surprised">
                <circle cx="38" cy="55" r="6" fill="#FFFFFF" stroke="#111827" strokeWidth="2.5" />
                <circle cx="38" cy="55" r="2.2" fill="#111827" />
                <circle cx="62" cy="55" r="6" fill="#FFFFFF" stroke="#111827" strokeWidth="2.5" />
                <circle cx="62" cy="55" r="2.2" fill="#111827" />
                <circle cx="50" cy="67" r="4" fill="#DC2626" stroke="#18181B" strokeWidth="2" />
              </g>
            )}

            {/* 5. Sleepy Expression */}
            {emotion === "sleepy" && (
              <g id="muggu-face-sleepy">
                <path d="M33 57 L43 57" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M57 57 L67 57" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
                <ellipse cx="50" cy="66" rx="3" ry="2" fill="#18181B" />
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Smartly Anchored Chatbot Popover */}
      {isChatOpen && (
        <div
          id="muggu-chat"
          aria-live="polite"
          style={{ left: `${chatPos.left}px`, top: `${chatPos.top}px` }}
        >
          <div className="muggu-chat-header">
            <div className="muggu-chat-title">
              <span className="muggu-status-dot" />
              <span>Muggu</span>
            </div>
            <button
              type="button"
              className="muggu-close-btn"
              onClick={() => toggleChat(true)}
              aria-label="Close chat"
            >
              &times;
            </button>
          </div>

          <div className="muggu-chat-messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`muggu-msg ${
                  msg.sender === "user" ? "muggu-msg-user" : "muggu-msg-bot"
                }`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="muggu-chips">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                className="muggu-chip"
                onClick={() => handleSend(chip.message)}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <form
            className="muggu-chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(inputValue);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              className="muggu-chat-input"
              placeholder="Message Muggu..."
              autoComplete="off"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button type="submit" className="muggu-send-btn">
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
};
