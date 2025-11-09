import EnergyMap from "./EnergyMap";

export default function Solution() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="section-container">
        <h2 className="text-center mb-4 text-gray-900">Trải nghiệm cả tiến trình</h2>
        <p className="text-center text-gray-600 text-lg mb-12 md:mb-16">
          Chỉ 3 bước đơn giản, bạn đã có thể ứng dụng chronotype nâng cao khả năng quản lý năng lượng học tập!<br/>Click vào từng bước dưới đây để trải nghiệm nhé!</p>
        <br/>
        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-6 mb-12">
          {/* Step 1 */}
            <div
              className="relative group"
              onClick={() => (window.open("https://testminigame.my.canva.site/quiz-chronotype-20"))}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (window.open("https://testminigame.my.canva.site/quiz-chronotype-20"))}
            >
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-lg border-t-4 border-chronotype-lion h-full transform transition-all duration-200 group-hover:-translate-y-2 group-hover:scale-105 group-hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-chronotype-lion/30">
                {/* Step number */}
                <div className="absolute top-6 right-6 w-12 h-12 bg-chronotype-lion text-white rounded-full flex items-center justify-center font-bold text-xl">
                  1
                </div>

                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                  Làm bài quiz xác định chronotype
                </h3>
                <p className="text-gray-600">
                  Trải nghiệm ngay, không cần đăng ký/đăng nhập.
                </p>
                <div className="mt-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 text-sm text-gray-600">
                  Dự đoán nhanh chronotype và nhận bản đồ năng lượng cá nhân hóa ngay sau quiz.
                </div>
              </div>

              {/* Arrow down (mobile) / right (desktop) */}
              <div className="md:hidden flex justify-center py-4">
                <div className="text-3xl text-chronotype-golden">↓</div>
              </div>
              <div className="hidden md:flex absolute top-1/2 -right-6 transform -translate-y-1/2">
                <div className="text-3xl text-chronotype-golden">→</div>
              </div>
            </div>

          {/* Step 2 */}
            <div
              className="relative group"
              onClick={() => (window.open("https://notebooklm.google.com/notebook/449e6a1b-1b66-47f9-b3d2-d27738805fe9"))}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (window.open("https://notebooklm.google.com/notebook/449e6a1b-1b66-47f9-b3d2-d27738805fe9"))}
            >
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-lg border-t-4 border-chronotype-bear h-full transform transition-all duration-200 group-hover:-translate-y-2 group-hover:scale-105 group-hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-chronotype-bear/30">
                {/* Step number */}
                <div className="absolute top-6 right-6 w-12 h-12 bg-chronotype-bear text-white rounded-full flex items-center justify-center font-bold text-xl">
                  2
                </div>

                <div className="text-4xl mb-4">📊</div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                  Tìm hiểu sâu về chronotype và năng lượng học tập
                </h3>
                <p className="text-gray-600">
                  Xem notebook online để biết cách ứng dung chronotype năng cao khả năng quản lý năng lượng học tập.
                </p>
                <div className="mt-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 text-sm text-gray-600">
                  Tài liệu chi tiết với ví dụ và cách áp dụng để tối ưu lịch học theo nhịp sinh học.
                </div>
              </div>

              {/* Arrow down (mobile) / right (desktop) */}
              <div className="md:hidden flex justify-center py-4">
                <div className="text-3xl text-chronotype-golden">↓</div>
              </div>
              <div className="hidden md:flex absolute top-1/2 -right-6 transform -translate-y-1/2">
                <div className="text-3xl text-chronotype-golden">→</div>
              </div>
            </div>

          {/* Step 3 */}
            <div
              className="relative group"
              onClick={() => (window.open("https://www.facebook.com/story.php?story_fbid=122107680501068087&id=61582042623196&rdid=4zk5Naks4PAsgkYC#"))}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (window.open("https://www.facebook.com/story.php?story_fbid=122107680501068087&id=61582042623196&rdid=4zk5Naks4PAsgkYC#"))}
            >
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-lg border-t-4 border-chronotype-wolf h-full transform transition-all duration-200 group-hover:-translate-y-2 group-hover:scale-105 group-hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-chronotype-wolf/30">
                {/* Step number */}
                <div className="absolute top-6 right-6 w-12 h-12 bg-chronotype-wolf text-white rounded-full flex items-center justify-center font-bold text-xl">
                  3
                </div>

                <div className="text-4xl mb-4">✅</div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                  Trải nghiệm hoạt động thực tế
                </h3>
                <p className="text-gray-600">
                  Tham gia các workshop và thử thách 7 ngày học đúng "giờ vàng".
                </p>
                <div className="mt-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 text-sm text-gray-600">
                  Tham gia cộng đồng, nhận lịch thực hành và thử thách 7 ngày để duy trì thói quen học tập.
                </div>
              </div>
            </div>
        </div>

        {/* Visual proof - Energy Map preview */}

        {/* CTA */}
      </div>
    </section>
  );
}
