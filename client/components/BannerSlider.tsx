import { useEffect, useState } from "react";

const banners = [
  {
    id: 1,
    image:
      "https://cdn2.cellphones.com.vn/x/media/ltsoft/promotion/banner-iphone-15.png",
    link: "/product/iphone-15",
  },
  {
    id: 2,
    image:
      "https://cdn2.cellphones.com.vn/x/media/ltsoft/promotion/banner-samsung.png",
    link: "/product/samsung",
  },
  {
    id: 3,
    image:
      "https://cdn2.cellphones.com.vn/x/media/ltsoft/promotion/banner-xiaomi.png",
    link: "/product/xiaomi",
  },
];

export default function BannerSlider() {
  const [current, setCurrent] = useState(0);

  // auto chạy
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full overflow-hidden rounded-xl">
      {/* SLIDE */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner) => (
          <a
            key={banner.id}
            href={banner.link}
            className="min-w-full block"
          >
            <img
              src={banner.image}
              alt=""
              className="w-full h-[360px] object-cover"
            />
          </a>
        ))}
      </div>

      {/* BUTTON */}
      <button
        onClick={() =>
          setCurrent((current - 1 + banners.length) % banners.length)
        }
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded-full hover:bg-black/60"
      >
        ❮
      </button>

      <button
        onClick={() => setCurrent((current + 1) % banners.length)}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded-full hover:bg-black/60"
      >
        ❯
      </button>

      {/* DOT */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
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
