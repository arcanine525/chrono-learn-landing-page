import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-blue-50 to-white pt-20 pb-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="relative z-10 section-container text-center">
        {/* Animated Clock Visualization */}
        <div className="mb-8 md:mb-12 flex justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            {/* Clock circle */}
            <svg
              viewBox="0 0 400 400"
              className="w-full h-full"
              style={{ opacity: 1 - scrollY * 0.001 }}
            >
              {/* Outer circle */}
              <circle
                cx="200"
                cy="200"
                r="190"
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="2"
              />

              {/* 24h markers */}
              {Array.from({ length: 24 }).map((_, i) => {
                const angle = (i / 24) * 360;
                const isMainHour = i % 6 === 0;
                const outerR = isMainHour ? 180 : 175;
                const innerR = isMainHour ? 160 : 168;

                const x1 = 200 + innerR * Math.cos((angle - 90) * (Math.PI / 180));
                const y1 = 200 + innerR * Math.sin((angle - 90) * (Math.PI / 180));
                const x2 = 200 + outerR * Math.cos((angle - 90) * (Math.PI / 180));
                const y2 = 200 + outerR * Math.sin((angle - 90) * (Math.PI / 180));

                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isMainHour ? "#1F2937" : "#D1D5DB"}
                    strokeWidth={isMainHour ? 2 : 1}
                  />
                );
              })}

              {/* Animals positioned around clock */}
              {/* Lion - 6AM (sunrise) */}
              <g transform="translate(200, 200)">
                <text
                  x="0"
                  y="-160"
                  textAnchor="middle"
                  fontSize="48"
                  fill="#FFA726"
                >
                  🦁
                </text>
              </g>

              {/* Bear - 12PM (noon) */}
              <g transform="translate(200, 200)">
                <text
                  x="160"
                  y="20"
                  textAnchor="middle"
                  fontSize="48"
                  fill="#8D6E63"
                >
                  🐻
                </text>
              </g>

              {/* Wolf - 10PM (night) */}
              <g transform="translate(200, 200)">
                <text
                  x="0"
                  y="180"
                  textAnchor="middle"
                  fontSize="48"
                  fill="#7E57C2"
                >
                  🐺
                </text>
              </g>

              {/* Dolphin - Center */}
              <g transform="translate(200, 200)">
                <text
                  x="-160"
                  y="20"
                  textAnchor="middle"
                  fontSize="48"
                  fill="#42A5F5"
                >
                  🐬
                </text>
              </g>

              {/* Center circle */}
              <circle cx="200" cy="200" r="30" fill="#4CAF50" opacity="0.3" />
            </svg>
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="mb-4 md:mb-6 leading-tight">
          Bạn Có Phải Đang{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            Học Sai Giờ?
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          Khám phá nhịp sinh học của bạn và biến mỗi giờ học thành{" "}
          <span className="font-semibold text-chronotype-golden">"Giờ Vàng"</span>
        </p>

        {/* Trust Indicators */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-10 md:mb-16 text-sm md:text-base text-gray-600 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-green-500 font-bold">✓</span>
            <span>Không cần đăng ký</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-500 font-bold">✓</span>
            <span>Miễn phí 100%</span>
          </div>
        </div>

        {/* Primary CTA */}
        <button className="cta-button-primary-glow mb-12 md:mb-16 text-base md:text-lg px-6 md:px-10 py-4 md:py-5" onClick={ () => window.open('https://testminigame.my.canva.site/quiz-chronotype-20') }>
          KHÁM PHÁ NHỊP HỌC CỦA TÔI
        </button>

        {/* Scroll Indicator */}
        <div
          className="flex flex-col items-center justify-center gap-2 text-gray-500 animate-bounce"
          style={{ opacity: 1 - Math.min(scrollY / 200, 1) }}
        >
          <span className="text-sm md:text-base">Vuốt xuống để biết thêm</span>
          <ChevronDown className="w-5 h-5 md:w-6 md:h-6" />
        </div>
      </div>
    </section>
  );
}
