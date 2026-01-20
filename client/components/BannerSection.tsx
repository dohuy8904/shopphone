import { useEffect, useState } from "react";
import axios from "axios";
import { Banner } from "../types/banner";
import { Link } from "react-router-dom";

export default function BannerSection() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    axios.get("http://localhost:3000/api/banners").then((res) => {
      setBanners(res.data);
    });
  }, []);

  // auto chạy
  useEffect(() => {
    if (banners.length === 0) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [banners]);

  if (banners.length === 0) return null;

  return (
    <div className="relative w-full overflow-hidden rounded-xl">
      {/* SLIDE */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner) => (
          <Link
            to={banner.link || "#"}
            key={banner._id}
            className="min-w-full relative"
          >
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-[360px] object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-10 text-white">
              <h2 className="text-4xl font-bold mb-2">
                {banner.title}
              </h2>
              <p className="text-lg">{banner.description}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* BUTTON */}
      <button
        onClick={() =>
          setCurrent((current - 1 + banners.length) % banners.length)
        }
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded-full hover:bg-black/60"
      >
        ❮
      </button>

      <button
        onClick={() => setCurrent((current + 1) % banners.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded-full hover:bg-black/60"
      >
        ❯
      </button>

      {/* DOT */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition ${
              current === index ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
