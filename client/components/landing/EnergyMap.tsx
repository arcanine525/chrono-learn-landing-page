import { useState } from "react";

type ChronotypeKey = "lion" | "bear" | "wolf" | "dolphin";

const CHRONOTYPE_META: Record<ChronotypeKey, any> = {
  lion: {
    label: "Sư Tử",
    golden: "8h-12h",
    low: "20h-23h",
    peakActivities: [
      "Bài tập khó (đọc kỹ, giải toán)",
      "Lập kế hoạch/đọc lý thuyết",
      "Tập trung viết bài"
    ],
    lowActivities: ["Thư giãn nhẹ", "Tắm nước ấm", "Chuẩn bị ngủ"]
  },
  bear: {
    label: "Gấu",
    golden: "10h-14h",
    low: "22h-6h",
    peakActivities: ["Học đều (phiên 45-90m)", "Thực hành bài tập", "Ôn tập"],
    lowActivities: ["Ngủ trưa ngắn", "Đi bộ nhẹ", "Tập thở"]
  },
  wolf: {
    label: "Sói",
    golden: "17h-22h",
    low: "6h-9h",
    peakActivities: ["Viết sáng tạo", "Làm project", "Thiết kế/Brainstorm"],
    lowActivities: ["Thói quen sáng nhẹ", "Uống nước", "Lên lịch ngày"]
  },
  dolphin: {
    label: "Cá Heo",
    golden: "Linh hoạt",
    low: "Thay đổi",
    peakActivities: ["Phiên ngắn tập trung (25-40m)", "Thiền/khởi động", "Ghi chú tóm tắt"],
    lowActivities: ["Kỹ thuật thư giãn", "Rutine ngủ", "Micro-breaks"]
  }
};

export default function EnergyMap() {
  const [selected, setSelected] = useState<ChronotypeKey>("bear");

  const meta = CHRONOTYPE_META[selected];

  return (
    <div className="bg-gradient-to-br from-chronotype-bear/10 to-chronotype-golden/10 rounded-xl p-6 md:p-8 border-2 border-chronotype-golden">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-lg font-bold">Bản đồ năng lượng</h4>
          <p className="text-sm text-gray-600">Chọn chronotype để xem hoạt động đề xuất</p>
        </div>

        <div className="flex gap-2 items-center">
          <label className="text-sm text-gray-700 mr-2">Chronotype</label>
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value as ChronotypeKey)}
            className="rounded-md border px-3 py-2 bg-white"
          >
            <option value="lion">Sư Tử (Lion)</option>
            <option value="bear">Gấu (Bear)</option>
            <option value="wolf">Sói (Wolf)</option>
            <option value="dolphin">Cá Heo (Dolphin)</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Peak energy */}
        <div className="bg-white rounded-lg p-4 border shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h5 className="font-semibold">Peak / Giờ vàng</h5>
            <span className="text-sm text-gray-600">{meta.golden}</span>
          </div>

          <ul className="space-y-2">
            {meta.peakActivities.map((a: string, i: number) => (
              <li key={i} className="text-sm text-gray-700 flex items-start gap-3">
                <span className="text-chronotype-golden font-bold">•</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Low energy */}
        <div className="bg-white rounded-lg p-4 border shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h5 className="font-semibold">Low / Thời điểm thấp</h5>
            <span className="text-sm text-gray-600">{meta.low}</span>
          </div>

          <ul className="space-y-2">
            {meta.lowActivities.map((a: string, i: number) => (
              <li key={i} className="text-sm text-gray-700 flex items-start gap-3">
                <span className="text-gray-400 font-bold">•</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Small legend / tips */}
      <div className="mt-4 text-sm text-gray-600">
        <strong>Tip:</strong> Dùng giờ vàng cho nhiệm vụ đòi hỏi tập trung. Đặt các tác vụ nhẹ nhàng vào thời điểm thấp năng lượng.
      </div>
    </div>
  );
}
