export default function ScienceCredibility() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="section-container">
        <h2 className="text-center mb-12 md:mb-16 text-gray-900">
          Khoa Học Đằng Sau 'Chronotype'
        </h2>

        {/* Timeline visualization */}
        <div className="mb-12 md:mb-16">
          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-md">
            {/* 24h Timeline */}
            <div className="mb-8">
              <div className="relative h-24 md:h-32 bg-gradient-to-r from-yellow-200 via-blue-200 to-purple-200 rounded-xl overflow-hidden">
                {/* Time labels */}
                <div className="absolute inset-0 flex items-center justify-between px-4 md:px-6">
                  <div className="text-center">
                    <p className="text-xs md:text-sm font-bold text-yellow-900">
                      🌅 SÁNG
                    </p>
                    <p className="text-xs md:text-sm text-yellow-800">
                      6AM-12PM
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs md:text-sm font-bold text-blue-900">
                      ☀️ TRƯA
                    </p>
                    <p className="text-xs md:text-sm text-blue-800">
                      12PM-6PM
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs md:text-sm font-bold text-purple-900">
                      🌙 TỐI
                    </p>
                    <p className="text-xs md:text-sm text-purple-800">
                      6PM-12AM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key processes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
                <p className="font-semibold text-gray-900 mb-2">Cortisol ↑</p>
                <p className="text-gray-600 text-sm md:text-base">
                  Hormone thức dậy tăng cao → Bạn tỉnh táo, năng lượng cao
                </p>
              </div>
              <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                <p className="font-semibold text-gray-900 mb-2">Melatonin ↑</p>
                <p className="text-gray-600 text-sm md:text-base">
                  Hormone ngủ tăng cao → Bạn mệt mỏi, buồn ngủ
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Research citations */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 md:p-8 shadow-md border-l-4 border-primary">
            <p className="text-lg md:text-xl font-bold text-gray-900 mb-2">
              📚 Horne & Östberg (1976)
            </p>
            <p className="text-gray-600 text-sm md:text-base">
              MEQ (Morningness-Eveningness Questionnaire) - Bài kiểm tra chronotype tiêu chuẩn
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 md:p-8 shadow-md border-l-4 border-secondary">
            <p className="text-lg md:text-xl font-bold text-gray-900 mb-2">
              📚 Dr. Michael Breus (2016)
            </p>
            <p className="text-gray-600 text-sm md:text-base">
              4 Chronotypes Model - Sư Tử, Gấu, Sói, Cá Heo
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
