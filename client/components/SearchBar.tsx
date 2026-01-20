import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import api from "../axios";
import type { Product } from "../types/product";

export default function SearchBar() {
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [show, setShow] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  // 🔍 Search API (debounce)
  useEffect(() => {
    if (!keyword.trim()) {
      setResults([]);
      setShow(false);
      return;
    }

    const timeout = setTimeout(async () => {
      try {
        const res = await api.get("/api/products/search", {
          params: { q: keyword },
        });
        setResults(res.data);
        setShow(true);
      } catch (err) {
        console.error("Search error:", err);
      }
    }, 300);

    return () => clearTimeout(timeout);
  }, [keyword]);

  // ❌ Click ngoài thì đóng search
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setShow(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={boxRef} className="relative w-full max-w-lg">
      {/* Input */}
      <input
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Tìm sản phẩm: iPhone, Samsung, Xiaomi..."
        className="
          w-full px-4 py-2 rounded-lg
          bg-white
          text-black
          placeholder-gray-500
          border border-gray-300
          focus:outline-none focus:ring-2 focus:ring-blue-500
        "
      />

      {/* Dropdown */}
      {show && results.length > 0 && (
        <div className="absolute top-full left-0 z-50 w-full bg-white mt-2 rounded-lg shadow-lg border">
          {results.map((p) => (
            <Link
              key={p._id}
              to={`/product/${p._id}`}
              onClick={() => setShow(false)}
              className="flex gap-3 px-4 py-3 hover:bg-gray-100"
            >
              <img
                src={p.images?.[0] || "/no-image.png"}
                className="w-12 h-12 object-cover rounded"
                alt={p.name}
              />
              <div>
                <p className="font-semibold text-black line-clamp-1">
                  {p.name}
                </p>
                <p className="text-red-600 font-medium">
                  {p.price.toLocaleString()} ₫
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Không có kết quả */}
      {show && results.length === 0 && (
        <div className="absolute top-full left-0 z-50 w-full bg-white mt-2 rounded-lg shadow border px-4 py-3 text-black">
          Không tìm thấy sản phẩm
        </div>
      )}
    </div>
  );
}
