export default function FinalCTA() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-blue-900 via-primary to-secondary relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 bg-white rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="relative z-10 section-container text-center">
        <h2 className="text-white mb-6 md:mb-8">
          Sẵn Sàng Học Theo Cách Của Riêng Bạn?
        </h2>

        <p className="text-white/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Hơn 200 học sinh đã khám phá "Giờ Vàng" của mình. Bạn sẵn sàng chưa?
        </p>

        {/* Primary CTA with extra styling */}

        {/* Trust bullets */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 mb-12 flex-wrap">
          <div className="flex items-center gap-2 text-white">
            <span className="w-6 h-6 md:w-7 md:h-7 bg-white/20 rounded-full flex items-center justify-center text-sm">
              ✓
            </span>
            <span>Miễn phí 100%</span>
          </div>
          <div className="flex items-center gap-2 text-white">
            <span className="w-6 h-6 md:w-7 md:h-7 bg-white/20 rounded-full flex items-center justify-center text-sm">
              ✓
            </span>
            <span>Không cần đăng ký</span>
          </div>
        </div>
      </div>
    </section>
  );
}
