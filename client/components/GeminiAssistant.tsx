import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Send,
  Sparkles,
  X,
  Bot,
  User,
  ChevronDown,
  RefreshCw,
} from "lucide-react";
import api from "../axios";

/* ================= TYPES ================= */
interface Product {
  _id: string;
  name: string;
  price: number;
  images?: string[];
}

interface Message {
  role: "user" | "ai";
  text: string;
  products?: Product[];
}

/* ================= QUICK SUGGEST ================= */
const QUICK_SUGGESTIONS = [
  "Điện thoại tầm giá 15 triệu",
  "iPhone dưới 20 triệu",
  "Samsung chơi game tốt",
  "Máy pin trâu cho sinh viên",
];

/* ================= COMPONENT ================= */
const GeminiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: "Xin chào! Tôi là **ShopPhone AI** 🤖. Bạn muốn tìm điện thoại theo **giá**, **hãng** hay **nhu cầu sử dụng**?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  /* ================= AUTO SCROLL ================= */
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  /* ================= SEND MESSAGE ================= */
  const handleSend = async (textToSend?: string) => {
    const userInput = textToSend || prompt;
    if (!userInput.trim() || isLoading) return;

    setMessages((prev) => [...prev, { role: "user", text: userInput }]);
    setPrompt("");
    setIsLoading(true);

    try {
      const res = await api.post("/api/chat", {
        message: userInput,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: res.data.answer,
          products: res.data.products || [],
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "❌ Hệ thống đang bận, vui lòng thử lại sau.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  /* ================= CLEAR CHAT ================= */
  const clearChat = () => {
    setMessages([
      {
        role: "ai",
        text: "Cuộc trò chuyện đã được làm mới. Tôi có thể giúp gì cho bạn?",
      },
    ]);
  };

  /* ================= RENDER ================= */
  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="bg-white w-[380px] h-[600px] rounded-3xl shadow-2xl flex flex-col overflow-hidden">
          {/* ===== HEADER ===== */}
          <div className="bg-red-600 p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot size={22} />
              <span className="font-bold">ShopPhone AI</span>
            </div>
            <div className="flex gap-2">
              <button onClick={clearChat} title="Làm mới">
                <RefreshCw size={18} />
              </button>
              <button onClick={() => setIsOpen(false)}>
                <X size={20} />
              </button>
            </div>
          </div>

          {/* ===== MESSAGES ===== */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50"
          >
            {messages.map((msg, idx) => (
              <div key={idx}>
                {/* TEXT MESSAGE */}
                <div
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2 rounded-xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-red-600 text-white"
                        : "bg-white border text-gray-800"
                    }`}
                  >
                    {msg.text.split("**").map((p, i) =>
                      i % 2 ? <strong key={i}>{p}</strong> : p
                    )}
                  </div>
                </div>

                {/* ===== PRODUCTS (STYLE GIỐNG ẢNH) ===== */}
                {msg.products && msg.products.length > 0 && (
                  <div className="mt-3 space-y-2 pl-2">
                    {msg.products.map((p) => (
                      <Link
                        key={p._id}
                        to={`/product/${p._id}`}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 bg-white border rounded-lg p-2 hover:bg-gray-50 transition"
                      >
                        <img
                          src={p.images?.[0] || "/no-image.png"}
                          alt={p.name}
                          className="w-12 h-12 object-cover rounded-md border"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-black line-clamp-1">
                            {p.name}
                          </p>
                          <p className="text-sm font-bold text-red-600">
                            {p.price.toLocaleString()} ₫
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <p className="text-xs text-gray-400">AI đang xử lý...</p>
            )}
          </div>

          {/* ===== INPUT ===== */}
          <div className="p-4 border-t space-y-2 bg-white">
            {messages.length < 3 && (
              <div className="flex gap-2 overflow-x-auto">
                {QUICK_SUGGESTIONS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(s)}
                    className="text-xs px-3 py-1 rounded-full border bg-gray-100 hover:bg-red-100"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div className="flex gap-2">
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Nhập câu hỏi..."
                className="flex-1 border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/30"
              />
              <button
                onClick={() => handleSend()}
                disabled={!prompt.trim() || isLoading}
                className="bg-red-600 text-white p-3 rounded-xl disabled:opacity-50"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* ===== FLOAT BUTTON ===== */
        <button
          onClick={() => setIsOpen(true)}
          className="bg-red-600 text-white p-5 rounded-full shadow-xl flex items-center gap-2 hover:scale-105 transition"
        >
          <Sparkles className="text-yellow-300" />
          <ChevronDown className="-rotate-90" />
        </button>
      )}
    </div>
  );
};

export default GeminiAssistant;
