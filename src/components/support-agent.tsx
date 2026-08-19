import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Bot,
  Sparkles,
  Send,
  X,
  Minimize2,
  RotateCcw,
  MessageSquare,
  Check,
  Calendar,
  ArrowRight,
  User,
  ShieldCheck,
  Phone,
  Mail,
  Zap,
  HelpCircle,
  Clock,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
  options?: { label: string; action: string }[];
  action?: { label: string; href?: string; customAction?: string };
  isLeadForm?: boolean;
}

const QUICK_QUESTIONS = [
  { label: "⚡ ¿Qué servicios ofrecen?", action: "servicios" },
  { label: "🤖 ¿Cómo funciona un Agente de IA?", action: "agente_ia" },
  { label: "📊 ¿Cómo cotizan un proyecto?", action: "precios" },
  { label: "📅 Agendar una consulta", action: "agendar" },
];

function playNotificationSound() {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12); // A5
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch {
    // Ignore audio context autoplay restrictions gracefully
  }
}

export function SupportAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const [hasOpened, setHasOpened] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Lead Form State inside chat
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const [showScrollBottom, setShowScrollBottom] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-1",
      sender: "bot",
      text: "¡Hola! 👋 Soy **Siti**, el Agente de Inteligencia Artificial de **SiteLabs**.\n\n¿En qué puedo ayudarte hoy? Selecciona una opción rápida o escribe tu consulta.",
      timestamp: formatTime(new Date()),
      options: QUICK_QUESTIONS,
    },
  ]);

  function scrollToBottom() {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  const handleChatScroll = () => {
    const el = chatContainerRef.current;
    if (!el) return;
    const isUp = el.scrollHeight - el.scrollTop - el.clientHeight > 140;
    setShowScrollBottom(isUp);
  };

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      setHasOpened(true);
      scrollToBottom();
    }
  }, [isOpen, messages]);

  // Direct native wheel scroll handler for 100% reliable wheel scrolling
  useEffect(() => {
    const el = chatContainerRef.current;
    if (!el || !isOpen || isMinimized) return;

    const onNativeWheel = (e: WheelEvent) => {
      e.stopPropagation();
      e.preventDefault();
      el.scrollTop += e.deltaY;
      handleChatScroll();
    };

    el.addEventListener("wheel", onNativeWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onNativeWheel);
    };
  }, [isOpen, isMinimized]);

  // Global event listener to allow triggering the AI Agent from anywhere in the app
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setIsMinimized(false);
    };
    window.addEventListener("open-ai-support", handleOpen);
    return () => window.removeEventListener("open-ai-support", handleOpen);
  }, []);

  function handleSend(userText?: string, actionKey?: string) {
    const textToSend = userText || inputValue;
    if (!textToSend.trim() && !actionKey) return;

    const userMessageId = `user-${Date.now()}`;
    const newMsg: Message = {
      id: userMessageId,
      sender: "user",
      text: textToSend,
      timestamp: formatTime(new Date()),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputValue("");
    setIsTyping(true);
    scrollToBottom();

    // Generate AI response
    setTimeout(() => {
      const response = generateAIResponse(textToSend, actionKey);
      setMessages((prev) => [...prev, response]);
      setIsTyping(false);
      playNotificationSound();
      scrollToBottom();
    }, 900);
  }

  function handleOptionClick(option: { label: string; action: string }) {
    handleSend(option.label, option.action);
  }

  function handleResetChat() {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: "bot",
        text: "¡Chat reiniciado! 🔄 Soy **Siti**, tu asistente de SiteLabs. ¿En qué más puedo ayudarte?",
        timestamp: formatTime(new Date()),
        options: QUICK_QUESTIONS,
      },
    ]);
    setLeadSubmitted(false);
  }

  function handleLeadSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!leadName.trim() || !leadEmail.trim()) return;

    setLeadSubmitted(true);
    const confirmMsg: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: `¡Excelente, **${leadName}**! 🎉 Hemos recibido tus datos correctamente (\`${leadEmail}\`).\n\nUn especialista de SiteLabs se pondrá en contacto contigo a la brevedad para brindarte una asesoría personalizada.`,
      timestamp: formatTime(new Date()),
      action: {
        label: "Ver nuestros servicios",
        href: "#servicios",
      },
    };

    setMessages((prev) => [...prev, confirmMsg]);
    scrollToBottom();
  }

  return (
    <>
      {/* Floating Trigger Widget (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-[9990] flex flex-col items-end gap-3">
        {/* Callout Bubble (Visible before first click) */}
        {!hasOpened && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.4 }}
            className="group relative flex items-center gap-3 rounded-2xl border border-primary/30 bg-card/95 p-3.5 shadow-2xl backdrop-blur-xl max-w-xs"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-orange-600 text-primary-foreground shadow-md">
              <Bot className="h-5 w-5 animate-pulse" />
            </div>
            <div className="flex-1 text-left">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Agente IA Siti • 24/7
              </div>
              <p className="mt-0.5 text-xs text-foreground font-medium">
                ¿Tienes dudas sobre tu proyecto? ¡Chatea conmigo!
              </p>
            </div>
            <button
              onClick={() => setHasOpened(true)}
              className="text-muted-foreground hover:text-foreground p-1 transition-colors"
              aria-label="Cerrar sugerencia"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}

        {/* Floating Action Button */}
        {!isOpen && (
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setIsOpen(true)}
            data-cursor-hover
            aria-label="Abrir asistente de soporte de IA"
            className="group relative flex items-center gap-3 rounded-full border border-primary/40 bg-card/90 px-5 py-3 shadow-[0_0_35px_rgba(255,122,0,0.35)] backdrop-blur-xl transition-all duration-300 hover:border-primary hover:shadow-[0_0_45px_rgba(255,122,0,0.55)]"
          >
            {/* Glowing ring animation */}
            <span className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-primary via-orange-500 to-purple-600 opacity-40 blur transition duration-500 group-hover:opacity-75" />

            <div className="relative flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-orange-500 text-primary-foreground shadow-lg">
                <Bot className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-card bg-emerald-500" />
                </span>
              </div>

              <div className="hidden sm:flex flex-col items-start pr-1 text-left">
                <span className="text-xs font-bold tracking-tight text-foreground flex items-center gap-1">
                  Soporte IA <Sparkles className="h-3 w-3 text-primary" />
                </span>
                <span className="text-[10px] text-muted-foreground">Siti • Respuesta instantánea</span>
              </div>

              {unreadCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground shadow-md animate-bounce">
                  {unreadCount}
                </span>
              )}
            </div>
          </motion.button>
        )}
      </div>

      {/* Floating Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            data-lenis-prevent="true"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              height: isMinimized ? "72px" : "580px",
            }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "fixed bottom-6 right-4 sm:right-6 z-[9995] flex w-[calc(100vw-2rem)] sm:w-[410px] flex-col overflow-hidden rounded-3xl border border-primary/30 bg-card/95 shadow-[0_0_60px_-10px_rgba(255,122,0,0.3)] backdrop-blur-2xl transition-all duration-300",
              isMinimized && "h-[72px]"
            )}
          >
            {/* Header */}
            <div className="relative flex items-center justify-between border-b border-border/60 bg-surface/90 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-primary via-orange-500 to-purple-600 text-primary-foreground shadow-md">
                  <Bot className="h-5 w-5" />
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                    <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-surface bg-emerald-500" />
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-bold text-foreground tracking-tight">
                      Siti — Agente IA
                    </h3>
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary border border-primary/20">
                      SiteLabs
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    En línea • Asistencia 24/7
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1 text-muted-foreground">
                <button
                  onClick={handleResetChat}
                  title="Reiniciar chat"
                  className="rounded-lg p-1.5 hover:bg-surface hover:text-foreground transition-colors"
                  aria-label="Reiniciar conversación"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setIsMinimized((prev) => !prev)}
                  title={isMinimized ? "Expandir" : "Minimizar"}
                  className="rounded-lg p-1.5 hover:bg-surface hover:text-foreground transition-colors"
                  aria-label={isMinimized ? "Expandir ventana" : "Minimizar ventana"}
                >
                  <Minimize2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="Cerrar"
                  className="rounded-lg p-1.5 hover:bg-surface hover:text-foreground transition-colors"
                  aria-label="Cerrar chat de soporte"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Chat Body (Hidden when minimized) */}
            {!isMinimized && (
              <>
                <div
                  ref={chatContainerRef}
                  tabIndex={0}
                  data-lenis-prevent="true"
                  onScroll={handleChatScroll}
                  onWheel={(e) => e.stopPropagation()}
                  className="flex-1 overflow-y-auto p-4 space-y-4 chat-scroll relative focus:outline-none"
                >
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className={cn(
                        "flex flex-col max-w-[88%]",
                        msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                      )}
                    >
                      {/* Message Bubble */}
                      <div
                        className={cn(
                          "rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-sm",
                          msg.sender === "user"
                            ? "bg-gradient-to-r from-primary to-orange-500 text-primary-foreground rounded-br-xs font-medium"
                            : "bg-surface/90 text-foreground border border-border/80 rounded-bl-xs backdrop-blur-md"
                        )}
                      >
                        <FormattedText text={msg.text} />

                        {/* Action Link Button if provided */}
                        {msg.action && (
                          <div className="mt-3">
                            <a
                              href={msg.action.href || "#contacto"}
                              onClick={() => {
                                setIsOpen(false);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-[11px] font-bold text-primary-foreground shadow-md transition-all hover:bg-primary-hover hover:gap-2"
                            >
                              <span>{msg.action.label}</span>
                              <ArrowRight className="h-3 w-3" />
                            </a>
                          </div>
                        )}
                      </div>

                      <span className="mt-1 px-1 text-[9px] text-muted-foreground/70">
                        {msg.timestamp}
                      </span>

                      {/* Options Chips */}
                      {msg.options && msg.options.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5 w-full">
                          {msg.options.map((opt) => (
                            <button
                              key={opt.action}
                              onClick={() => handleOptionClick(opt)}
                              data-cursor-hover
                              className="inline-flex items-center gap-1 rounded-xl border border-primary/30 bg-primary/10 px-3 py-1.5 text-[11px] font-medium text-primary transition-all duration-200 hover:border-primary hover:bg-primary/20 hover:text-foreground text-left cursor-pointer"
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Inline Lead Form */}
                      {msg.isLeadForm && !leadSubmitted && (
                        <motion.form
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          onSubmit={handleLeadSubmit}
                          className="mt-3 w-full rounded-2xl border border-primary/30 bg-surface p-3.5 shadow-lg space-y-2.5"
                        >
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-primary">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            <span>Solicitar Asesoría Personalizada</span>
                          </div>
                          <div>
                            <input
                              type="text"
                              placeholder="Tu nombre completo *"
                              required
                              value={leadName}
                              onChange={(e) => setLeadName(e.target.value)}
                              className="w-full rounded-xl border border-border bg-card px-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                            />
                          </div>
                          <div>
                            <input
                              type="email"
                              placeholder="Tu correo electrónico *"
                              required
                              value={leadEmail}
                              onChange={(e) => setLeadEmail(e.target.value)}
                              className="w-full rounded-xl border border-border bg-card px-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                            />
                          </div>
                          <div>
                            <input
                              type="tel"
                              placeholder="Teléfono / WhatsApp (opcional)"
                              value={leadPhone}
                              onChange={(e) => setLeadPhone(e.target.value)}
                              className="w-full rounded-xl border border-border bg-card px-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                            />
                          </div>
                          <button
                            type="submit"
                            className="w-full rounded-xl bg-primary py-2 text-xs font-bold text-primary-foreground transition-all hover:bg-primary-hover shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <span>Enviar solicitud</span>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          </button>
                        </motion.form>
                      )}
                    </motion.div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 rounded-2xl border border-border bg-surface/80 px-4 py-2.5 w-fit"
                    >
                      <Bot className="h-4 w-4 text-primary animate-spin" />
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce" />
                      </div>
                      <span className="text-[10px] text-muted-foreground ml-1">Siti está escribiendo...</span>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Floating Jump to Bottom Button */}
                {showScrollBottom && (
                  <button
                    type="button"
                    onClick={() => {
                      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="absolute bottom-20 right-6 z-20 flex items-center gap-1.5 rounded-full border border-primary/40 bg-card/95 px-3 py-1.5 text-[11px] font-semibold text-primary shadow-lg backdrop-blur-md transition-all hover:bg-primary hover:text-primary-foreground hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <span>Último mensaje</span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                )}

                {/* Footer Input Bar */}
                <div className="border-t border-border/60 bg-surface/90 p-3 backdrop-blur-md">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSend();
                    }}
                    className="flex items-center gap-2"
                  >
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Escribe tu mensaje o pregunta aquí..."
                      className="flex-1 rounded-full border border-border bg-card/80 px-4 py-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
                    />
                    <button
                      type="submit"
                      disabled={!inputValue.trim()}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-all hover:bg-primary-hover hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
                      aria-label="Enviar mensaje"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                  <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground px-1">
                    <span>Agente Impulsado por SiteLabs AI</span>
                    <a
                      href="https://wa.me/522212829599?text=Hola,%20estaba%20chateando%20con%20Siti%20y%20me%20gustar%C3%ADa%20hablar%20con%20un%20humano"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors underline cursor-pointer"
                    >
                      Hablar con un humano
                    </a>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Simple Helper component for clean Markdown-like bold formatting and lists
function FormattedText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1">
      {lines.map((line, idx) => {
        if (!line.trim()) return <div key={idx} className="h-1" />;

        // Handle simple bold tags **word**
        const parts = line.split(/(\*\*.*?\*\*|\`.*?\`)/g);
        return (
          <p key={idx}>
            {parts.map((part, pIdx) => {
              if (part.startsWith("**") && part.endsWith("**")) {
                return (
                  <strong key={pIdx} className="font-bold text-foreground">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              if (part.startsWith("`") && part.endsWith("`")) {
                return (
                  <code key={pIdx} className="rounded bg-primary/20 px-1 py-0.5 font-mono text-[11px] text-primary">
                    {part.slice(1, -1)}
                  </code>
                );
              }
              return part;
            })}
          </p>
        );
      })}
    </div>
  );
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// Logic engine for contextual and specific responses about SiteLabs
function generateAIResponse(userText: string, actionKey?: string): Message {
  const query = userText.toLowerCase().trim();

  // 1. GREETINGS & CASUAL
  if (
    query === "hola" ||
    query === "buenas" ||
    query.startsWith("hola") ||
    query.startsWith("buenos dias") ||
    query.startsWith("buenas tardes") ||
    query.startsWith("buenas noches") ||
    query === "que tal" ||
    query === "hey"
  ) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "¡Hola! Un gusto saludarte. 😊 Soy **Siti**, el agente virtual de **SiteLabs**.\n\n¿En qué te puedo ayudar hoy? Puedes preguntarme sobre tiempos de entrega, nuestros servicios, agentes de IA o agendar una llamada con el equipo.",
      timestamp: formatTime(new Date()),
      options: [
        { label: "⚡ ¿Qué servicios ofrecen?", action: "servicios" },
        { label: "⏱️ ¿Cuánto tardan?", action: "tiempos" },
        { label: "🤖 Agentes de IA", action: "agente_ia" },
        { label: "📅 Agendar consulta", action: "agendar" },
      ],
    };
  }

  if (query.includes("gracias") || query.includes("muchas gracias") || query === "ok" || query === "vale" || query === "perfecto") {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "¡Con mucho gusto! Estoy aquí para ayudarte en lo que necesites. Si quieres que revisemos tu proyecto en detalle, podemos agendar una videollamada rápida.",
      timestamp: formatTime(new Date()),
      action: {
        label: "📅 Agendar videollamada",
        href: "https://wa.me/522212829599?text=Hola,%20me%20gustar%C3%ADa%20agendar%20una%20videollamada",
      },
      options: [
        { label: "⚡ Ver servicios", action: "servicios" },
        { label: "📋 Dejar mis datos", action: "formulario" },
      ],
    };
  }

  // 2. DELIVERY TIMES / DURATION
  if (
    actionKey === "tiempos" ||
    query.includes("tiempo") ||
    query.includes("tardan") ||
    query.includes("cuanto tarda") ||
    query.includes("cuánto tarda") ||
    query.includes("plazo") ||
    query.includes("días") ||
    query.includes("dias") ||
    query.includes("entrega") ||
    query.includes("duracion") ||
    query.includes("duración")
  ) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "En **SiteLabs** nos destacamos por entregas ultrarrápidas sin comprometer la calidad:\n\n• 🌐 **Desarrollo Web desde cero**: máximo **5 días** hábiles.\n• 🎨 **Diseño Gráfico & Branding**: entre **1 a 2 días** hábiles.\n• 🤖 **Agentes de IA & Automatizaciones**: de **3 a 7 días** según integraciones.\n\nTodo comienza inmediatamente tras la sesión de descubrimiento.",
      timestamp: formatTime(new Date()),
      options: [
        { label: "📅 Agendar consulta", action: "agendar" },
        { label: "⚡ Ver servicios", action: "servicios" },
        { label: "📋 Solicitar cotización", action: "formulario" },
      ],
    };
  }

  // 3. E-COMMERCE & PAYMENT GATEWAYS
  if (
    query.includes("tienda") ||
    query.includes("ecommerce") ||
    query.includes("e-commerce") ||
    query.includes("pasarela") ||
    query.includes("pago") ||
    query.includes("stripe") ||
    query.includes("paypal") ||
    query.includes("vender en linea") ||
    query.includes("vender en línea") ||
    query.includes("carrito")
  ) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "Desarrollamos **Tiendas en Línea y Pasarelas de Pago** optimizadas para convertir:\n\n• Integración segura con **Stripe, PayPal y Mercado Pago**.\n• Catálogo autoadministrable fácil de actualizar.\n• Checkout fluido sin fricciones.\n• 100% adaptable a móviles y ultraveloz.\n• Notificaciones automáticas de pedidos por WhatsApp o Email.",
      timestamp: formatTime(new Date()),
      options: [
        { label: "📅 Cotizar mi tienda online", action: "formulario" },
        { label: "💬 Hablar por WhatsApp", action: "agendar" },
      ],
    };
  }

  // 4. REMOTE WORK / GLOBAL CLIENTS / LOCATION
  if (
    query.includes("donde estan") ||
    query.includes("dónde están") ||
    query.includes("ubicacion") ||
    query.includes("ubicación") ||
    query.includes("mexico") ||
    query.includes("méxico") ||
    query.includes("fuera") ||
    query.includes("pais") ||
    query.includes("país") ||
    query.includes("remoto") ||
    query.includes("internacional") ||
    query.includes("estados unidos") ||
    query.includes("españa")
  ) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "Operamos de forma **100% remota a nivel global** 🌍.\n\nNuestra base principal está en México, pero trabajamos con clientes y marcas de Estados Unidos, Latinoamérica y España con videollamadas, entregas en tiempo real y comunicación directa por WhatsApp o Slack.",
      timestamp: formatTime(new Date()),
      options: [
        { label: "📅 Agendar videollamada", action: "agendar" },
        { label: "⚡ Ver casos de éxito", action: "casos" },
      ],
    };
  }

  // 5. SUPPORT & WARRANTY POST-LAUNCH
  if (
    query.includes("soporte") ||
    query.includes("garantia") ||
    query.includes("garantía") ||
    query.includes("mantenimiento") ||
    query.includes("despues") ||
    query.includes("después") ||
    query.includes("actualizar") ||
    query.includes("cambios")
  ) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "¡Por supuesto! 🛡️ **Todos nuestros proyectos incluyen garantía y soporte técnico post-lanzamiento**.\n\nAdemás, entregamos un tutorial personalizado para que tu equipo aprenda a operar la web, y ofrecemos planes opcionales de mantenimiento mensual, optimización y nuevas funcionalidades.",
      timestamp: formatTime(new Date()),
      options: [
        { label: "📅 Agendar consulta", action: "agendar" },
        { label: "⚡ Ver servicios", action: "servicios" },
      ],
    };
  }

  // 6. PROCESS / HOW WE WORK
  if (
    query.includes("proceso") ||
    query.includes("como trabajan") ||
    query.includes("cómo trabajan") ||
    query.includes("como es el proceso") ||
    query.includes("cómo es el proceso") ||
    query.includes("pasos") ||
    query.includes("fases")
  ) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "Nuestro método de trabajo consta de **4 fases claras**:\n\n1. 🔍 **Fase 01 - Consultoría & Descubrimiento**: Entendemos tus objetivos y definimos el alcance.\n2. 🎨 **Fase 02 - Estrategia & UI/UX**: Wireframes interactivos y diseño visual de alto nivel.\n3. ⚡ **Fase 03 - Desarrollo & IA**: Código limpio, responsive y agentes inteligentes.\n4. 🚀 **Fase 04 - Lanzamiento & Soporte**: Publicación, configuración de dominio y capacitación.",
      timestamp: formatTime(new Date()),
      options: [
        { label: "📅 Iniciar con una consulta", action: "agendar" },
        { label: "📋 Solicitar cotización", action: "formulario" },
      ],
    };
  }

  // 7. BRANDING / LOGOS / DESIGN
  if (
    query.includes("branding") ||
    query.includes("logo") ||
    query.includes("diseño") ||
    query.includes("diseno") ||
    query.includes("identidad") ||
    query.includes("rebranding") ||
    query.includes("colores") ||
    query.includes("marca")
  ) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "En **Branding e Identidad Visual** creamos marcas memorables:\n\n• Diseño o rediseño de Logotipo e Isotipo.\n• Manual de Identidad de Marca (Brand Book).\n• Tipografías, paleta de colores y guías de uso.\n• Aplicaciones digitales y assets listos para producción.\n• Entrega express en 1 a 2 días tras el descubrimiento.",
      timestamp: formatTime(new Date()),
      options: [
        { label: "🎨 Cotizar mi identidad visual", action: "formulario" },
        { label: "📅 Agendar llamada", action: "agendar" },
      ],
    };
  }

  // 8. 3D RENDERS & MOTION / ANIMATION
  if (
    query.includes("render") ||
    query.includes("3d") ||
    query.includes("animacion") ||
    query.includes("animación") ||
    query.includes("motion") ||
    query.includes("video")
  ) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "Creamos **Renders 3D de Productos y Animaciones Digitales**:\n\n• Renders fotorrealistas de producto para e-commerce o marketing.\n• Motion graphics interactivos para sitios web.\n• Animaciones cinemáticas para lanzamientos de productos.\n• Modelado y texturizado de alta fidelidad.",
      timestamp: formatTime(new Date()),
      options: [
        { label: "📋 Cotizar renders / animación", action: "formulario" },
        { label: "📅 Agendar consulta", action: "agendar" },
      ],
    };
  }

  // 9. AUTOMATION & CRM (Make, Zapier, WhatsApp API)
  if (
    query.includes("automatiz") ||
    query.includes("flujo") ||
    query.includes("make") ||
    query.includes("zapier") ||
    query.includes("crm") ||
    query.includes("hubspot") ||
    query.includes("sheets") ||
    query.includes("notion")
  ) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "Conectamos tu ecosistema de herramientas para operar en piloto automático:\n\n• Integración de WhatsApp API con CRM (HubSpot, Salesforce).\n• Disparadores automáticos por comportamiento de compra.\n• Sincronización en tiempo real con Google Sheets o Notion.\n• Reducción de tareas repetitivas hasta un 90%.\n• Monitoreo 24/7 de tus integraciones.",
      timestamp: formatTime(new Date()),
      options: [
        { label: "🤖 Agentes de IA", action: "agente_ia" },
        { label: "📋 Cotizar automatización", action: "formulario" },
        { label: "📅 Agendar consulta", action: "agendar" },
      ],
    };
  }

  // 10. TECH STACK / SEO / SPEED
  if (
    query.includes("tecnolog") ||
    query.includes("stack") ||
    query.includes("react") ||
    query.includes("typescript") ||
    query.includes("vite") ||
    query.includes("next") ||
    query.includes("seo") ||
    query.includes("velocidad") ||
    query.includes("rendimiento") ||
    query.includes("lighthouse")
  ) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "Construimos con arquitectura moderna para máxima velocidad:\n\n• **Frontend**: React, TypeScript, Vite, TanStack, Tailwind CSS, GSAP.\n• **Rendimiento**: Puntaje Lighthouse promedio de 98/100 y carga sub-segundo.\n• **SEO Técnico**: Indexación inmediata, OpenGraph y accesibilidad WCAG.\n• **Infraestructura**: Cloudflare Edge / Vercel con disponibilidad global 99.99%.",
      timestamp: formatTime(new Date()),
      options: [
        { label: "⚡ Ver servicios", action: "servicios" },
        { label: "📅 Agendar consulta técnica", action: "agendar" },
      ],
    };
  }

  // 11. GENERAL SERVICES
  if (actionKey === "servicios" || query.includes("servicio") || query.includes("ofrecen") || query.includes("hacen")) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "En **SiteLabs** creamos productos digitales de alto impacto:\n\n1. 🌐 **Sitios Web & Apps**: Desarrollo a medida en React/TypeScript (máx. 5 días).\n2. 🤖 **Agentes de IA 24/7**: Asistentes entrenados para WhatsApp, Web y CRM.\n3. 🔄 **Automatización de Flujos**: Conexiones inteligentes con Make, Zapier y HubSpot.\n4. 🛒 **E-Commerce & Pagos**: Tiendas con Stripe y checkout ultraveloz.\n5. 🎨 **Branding & 3D**: Identidad de marca, diseño UI/UX y renders fotorrealistas.",
      timestamp: formatTime(new Date()),
      options: [
        { label: "🤖 Agentes de IA", action: "agente_ia" },
        { label: "📊 ¿Cómo cotizan?", action: "precios" },
        { label: "⏱️ Tiempos de entrega", action: "tiempos" },
        { label: "📅 Agendar consulta", action: "agendar" },
      ],
    };
  }

  // 12. AI AGENTS SPECIFIC
  if (actionKey === "agente_ia" || query.includes("agente") || query.includes("bot") || query.includes("whatsapp") || query.includes("ia") || query.includes("inteligencia artificial")) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "Nuestros **Agentes de IA para Ventas y Soporte** se entrenan directamente con la información de tu empresa:\n\n• Responden dudas complejas de clientes 24/7.\n• Califican prospectos (Leads) de forma automática.\n• Agendan citas directo en tu calendario.\n• Se integran a WhatsApp, Webchat y CRM.\n• Pasan a un agente humano cuando es necesario.",
      timestamp: formatTime(new Date()),
      options: [
        { label: "📝 Solicitar cotización de IA", action: "formulario" },
        { label: "📅 Agendar demostración", action: "agendar" },
      ],
    };
  }

  // 13. PRICING & QUOTES (NEVER FIXED NUMBERS - CUSTOM EVALUATION)
  if (
    actionKey === "precios" ||
    query.includes("precio") ||
    query.includes("precios") ||
    query.includes("cuesta") ||
    query.includes("cuanto") ||
    query.includes("cuánto") ||
    query.includes("costo") ||
    query.includes("costos") ||
    query.includes("cotiz") ||
    query.includes("presupuesto") ||
    query.includes("tarifa") ||
    query.includes("paquete") ||
    query.includes("cobran") ||
    query.includes("valor")
  ) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "En **SiteLabs** no manejamos precios fijos ni paquetes genéricos. 🎯\n\nEl costo de cada proyecto se define a través de una **evaluación previa y personalizada de tu negocio**, cotizando únicamente los servicios específicos que requieres (desarrollo web, agentes de IA, automatización o branding).\n\n¿Te gustaría que evaluemos tu proyecto para preparar una cotización a tu medida?",
      timestamp: formatTime(new Date()),
      action: {
        label: "📅 Agendar consulta de evaluación",
        href: "https://wa.me/522212829599?text=Hola,%20me%20gustar%C3%ADa%20una%20evaluaci%C3%B3n%20para%20cotizar%20mi%20proyecto",
      },
      options: [
        { label: "📋 Dejar mis datos en el chat", action: "formulario" },
        { label: "⚡ Ver servicios disponibles", action: "servicios" },
      ],
    };
  }

  // 14. APPOINTMENT / CALENDAR / WHATSAPP
  if (actionKey === "agendar" || query.includes("agendar") || query.includes("cita") || query.includes("consulta") || query.includes("llamada") || query.includes("demo") || query.includes("hablar") || query.includes("reunion") || query.includes("reunión")) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "¡Excelente decisión! 🚀 Podemos agendar una consulta de 15 minutos para entender tus objetivos y proponer la mejor estrategia digital.",
      timestamp: formatTime(new Date()),
      action: {
        label: "💬 Agendar por WhatsApp",
        href: "https://wa.me/522212829599?text=Hola,%20me%20gustar%C3%ADa%20agendar%20una%20consulta",
      },
      options: [
        { label: "📋 Dejar mis datos en el chat", action: "formulario" },
      ],
    };
  }

  // 15. CONTACT FORM TRIGGER
  if (actionKey === "formulario" || query.includes("contacto") || query.includes("datos") || query.includes("correo") || query.includes("email") || query.includes("telefono") || query.includes("teléfono")) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "Por favor, completa este breve formulario para que un especialista de SiteLabs te contacte directamente:",
      timestamp: formatTime(new Date()),
      isLeadForm: true,
    };
  }

  // 16. CASE STUDIES / PORTFOLIO
  if (actionKey === "casos" || query.includes("casos") || query.includes("portafolio") || query.includes("proyectos") || query.includes("ejemplos") || query.includes("clientes")) {
    return {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "Hemos desarrollado soluciones para marcas como **M3M6 Ambiental**, **Taquería El Pipirín**, **Meraki Studio** y más.\n\nPuedes explorar nuestros casos de éxito completos y métricas de rendimiento en la sección de proyectos.",
      timestamp: formatTime(new Date()),
      action: {
        label: "🚀 Ver casos de éxito",
        href: "/proyectos",
      },
      options: [
        { label: "📅 Agendar consulta", action: "agendar" },
        { label: "⚡ Ver servicios", action: "servicios" },
      ],
    };
  }

  // 17. FALLBACK / INTELLIGENT ROUTING
  return {
    id: `bot-${Date.now()}`,
    sender: "bot",
    text: `Entiendo tu consulta sobre "${userText}".\n\nEn **SiteLabs** desarrollamos productos digitales a medida: sitios web de alto rendimiento, agentes de IA personalizados y automatización de procesos.\n\n¿Te gustaría agendar una consulta o dejar tus datos para que un especialista te asesore?`,
    timestamp: formatTime(new Date()),
    options: [
      { label: "⚡ Ver servicios", action: "servicios" },
      { label: "⏱️ Tiempos de entrega", action: "tiempos" },
      { label: "📋 Solicitar cotización", action: "formulario" },
      { label: "📅 Agendar consulta", action: "agendar" },
    ],
  };
}
