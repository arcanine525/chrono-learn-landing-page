import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Quiz có chính xác không?",
    answer:
      "Có! Quiz dựa trên MEQ (Morningness-Eveningness Questionnaire) và MCTQ, được nghiên cứu bởi Horne & Östberg từ 1976 và validate bởi hàng nghìn nghiên cứu sau đó. Độ chính xác ~85%.",
  },
  {
    question: "Có mất phí không?",
    answer:
      "Hoàn toàn MIỄN PHÍ cho học sinh! Không cần thẻ tín dụng, không spam email.",
  },
  {
    question: "Làm sao nếu giờ vàng trùng giờ học?",
    answer:
      "Bạn vẫn có thể tối ưu! Dùng giờ học để tiếp thu kiến thức, rồi học SÂU vào Giờ Vàng ở nhà. Chrono Zone sẽ hướng dẫn bạn cách sắp xếp bài tập theo năng lượng.",
  },
  {
    question: "Chronotype có thay đổi được không?",
    answer:
      "Không hoàn toàn, vì nó do gen quyết định. Nhưng bạn CÓ THỂ điều chỉnh nhẹ (~1-2 giờ) bằng ánh sáng, thói quen ngủ. Chrono Zone sẽ chỉ bạn cách!",
  },
  {
    question: "Dữ liệu của tôi có an toàn không?",
    answer:
      "Tuyệt đối an toàn! Chúng tôi không lưu trữ dữ liệu cá nhân mà không có sự đồng ý. Tất cả thông tin được mã hóa và bảo mật.",
  },
  {
    question: "Tôi có th��� chia sẻ kết quả không?",
    answer:
      "Có! Sau khi hoàn thành quiz, bạn sẽ nhận được một badge đẹp có thể chia sẻ lên Instagram, TikTok, hoặc Zalo với bạn bè.",
  },
];

export default function FAQ() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="section-container">
        {/* FAQ content removed (commented-out JSX cleared) */}
      </div>
    </section>
  );
}
