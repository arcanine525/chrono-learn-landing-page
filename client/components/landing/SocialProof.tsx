export default function SocialProof() {
  const testimonials = [
    {
      quote:
        "Tôi từng nghĩ mình lười, hoá ra mình chỉ là Sói đang bị bắt dậy sớm. Giờ tôi học tối và điểm số tăng vọt!",
      author: "Minh",
      grade: "Lớp 9",
      chronotype: "🐺",
    },
    {
      quote:
  "M��nh là Sư Tử! Giờ mình biết tận dụng buổi sáng và nghỉ ngơi buổi chiều. Cảm ơn Chrono Zone!",
      author: "Hương",
      grade: "Lớp 8",
      chronotype: "🦁",
    },
    {
      quote:
        "Không ngờ rằng học theo nhịp của mình lại hiệu quả đến thế. Bây giờ mình tự tin hơn nhiều!",
      author: "Tuấn",
      grade: "Lớp 10",
      chronotype: "🐻",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="section-container">
        <h2 className="text-center mb-4 text-gray-900">
          200+ Học Sinh Đã Khám Phá Chronotype Của Mình
        </h2>
        <p className="text-center text-gray-600 text-lg mb-12 md:mb-16">
          Cộng đồng Chrono Zone đang phát triển nhanh chóng
        </p>

        {/* Testimonials Grid (rendered above) */}

        {/* CTA */}
        <div className="text-center" onClick={ () => window.open("https://www.facebook.com/profile.php?id=61582042623196", "_blank")}>
          <button className="cta-button-primary">
            THAM GIA CỘNG ĐỒNG
          </button>
        </div>
      </div>
    </section>
  );
}
