import { useState } from "react";

const chronotypes = [
  {
    name: "Sư Tử",
    emoji: "🦁",
    color: "bg-chronotype-lion",
    slogan: "Chiến binh bình minh",
    traits: [
      "Dậy sớm tự nhiên",
      "Năng lượng cao buổi sáng",
      "Mệt sớm buổi tối",
    ],
    goldenHours: "8h-12h trưa",
    tip: "Làm bài tập khó lúc 9h sáng",
    borderColor: "border-orange-300",
    bgLight: "bg-orange-50",
  },
  {
    name: "Gấu",
    emoji: "🐻",
    color: "bg-chronotype-bear",
    slogan: "Người theo mặt trời",
    traits: [
      "Theo nhịp 24h chuẩn",
      "Linh hoạt nhất",
      "Chiếm 55% dân số",
    ],
    goldenHours: "10h-14h",
    tip: "Học đều trong ngày, nghỉ trưa",
    borderColor: "border-amber-300",
    bgLight: "bg-amber-50",
  },
  {
    name: "Sói",
    emoji: "🐺",
    color: "bg-chronotype-wolf",
    slogan: "Thiên tài đêm khuya",
    traits: [
      "Tỉnh táo buổi tối",
      "Sáng tạo cao",
      "Khó dậy sớm",
    ],
    goldenHours: "17h-22h",
    tip: "Để bài khó cho tối, giữ năng lượng sáng",
    borderColor: "border-purple-300",
    bgLight: "bg-purple-50",
  },
  {
    name: "Cá Heo",
    emoji: "🐬",
    color: "bg-chronotype-dolphin",
    slogan: "Bộ não không ngủ",
    traits: [
      "Ngủ nhạy cảm",
      "Dễ lo lắng",
      "Cần quản lý giấc ngủ",
    ],
    goldenHours: "Linh hoạt",
    tip: "Học phiên ngắn, thiền định trước ngủ",
    borderColor: "border-blue-300",
    bgLight: "bg-blue-50",
  },
];

export default function ChromotypeShowcase() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="section-container">
        <h2 className="text-center mb-4 text-gray-900">
          Khám Phá 4 Loại Chronotype
        </h2>
        <br></br>
        {/* Chronotype Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {chronotypes.map((type, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`chronotype-card ${type.bgLight} border-2 ${type.borderColor} overflow-hidden`}
            >
              {/* Top color bar */}
              <div className={`h-2 w-full ${type.color} mb-4`}></div>

              {/* Emoji and name */}
              <div className="text-center mb-4">
                <div className="text-5xl md:text-6xl mb-2">{type.emoji}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">
                  {type.name}
                </h3>
                <p className="text-gray-600 text-sm md:text-base font-medium italic">
                  "{type.slogan}"
                </p>
              </div>

              {/* Traits */}
              <div className="mb-4">
                <p className="text-xs text-gray-600 font-semibold mb-2 uppercase">
                  Đặc điểm
                </p>
                <ul className="space-y-1">
                  {type.traits.map((trait, i) => (
                    <li
                      key={i}
                      className="text-gray-700 text-sm flex items-start gap-2"
                    >
                      <span className="text-chronotype-golden font-bold">•</span>
                      <span>{trait}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Golden Hours */}
              <div className="mb-4 bg-chronotype-golden/20 rounded-lg p-3 border border-chronotype-golden/30">
                <p className="text-xs text-gray-600 font-semibold mb-1 uppercase">
                  Giờ vàng
                </p>
                <p className="font-bold text-gray-900">{type.goldenHours}</p>
              </div>

              {/* Tip */}
              <div className="bg-white/50 rounded-lg p-3 border border-gray-200">
                <p className="text-xs text-gray-600 font-semibold mb-1">💡 Mẹo</p>
                <p className="text-sm text-gray-700">{type.tip}</p>
              </div>

              {/* Hover effect indicator */}
              {hoveredCard === idx && (
                <div className="absolute inset-0 bg-black/5 rounded-2xl pointer-events-none"></div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="cta-button-primary" onClick={() => window.open("https://testminigame.my.canva.site/quiz-chronotype-20")}>
            KHÁM PHÁ NHANH
          </button>
        </div>
      </div>
    </section>
  );
}
