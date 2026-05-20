export default function HoChiMinhInfographic() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 via-white to-sky-100 overflow-hidden text-slate-800">
      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 text-8xl">🪷</div>
        <div className="absolute top-32 right-20 text-7xl">🎋</div>
        <div className="absolute bottom-20 left-20 text-8xl">🌾</div>
        <div className="absolute bottom-10 right-10 text-7xl">🪷</div>
      </div>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-20">
        <div className="bg-white/70 backdrop-blur-md rounded-[40px] shadow-2xl p-10 max-w-5xl border border-white/50">
          <h2 className="text-sky-500 text-lg md:text-2xl tracking-[6px] font-semibold uppercase mb-4">
            Chào Mừng Kỷ Niệm
          </h2>

          <h1 className="text-4xl md:text-7xl font-black leading-tight text-sky-700 drop-shadow-lg">
            Ngày Sinh Chủ tịch
            <br />
            Hồ Chí Minh
          </h1>

          <div className="mt-6 inline-block bg-sky-500 text-white px-8 py-3 rounded-full text-xl font-bold shadow-lg">
            19 / 05 / 2026
          </div>

          <p className="mt-8 text-base md:text-xl leading-relaxed text-slate-700 max-w-3xl mx-auto">
            Tưởng nhớ vị lãnh tụ kính yêu của dân tộc Việt Nam – người đã dành trọn đời cho độc lập,
            tự do và hạnh phúc của nhân dân.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative px-6 pb-20">
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Left */}
          <div className="space-y-8">
            <div className="bg-white/80 backdrop-blur-lg rounded-[30px] p-6 shadow-xl border border-sky-100">
              <div className="text-5xl mb-4">🪷</div>
              <h3 className="text-2xl font-bold text-sky-700 mb-4">Biểu tượng Sen Việt</h3>
              <p className="leading-relaxed text-slate-700">
                Hoa sen tượng trưng cho sự thanh cao, giản dị và tinh thần dân tộc – cũng là hình ảnh gắn liền
                với Chủ tịch Hồ Chí Minh.
              </p>
            </div>

            <div className="bg-gradient-to-br from-sky-400 to-sky-600 rounded-[30px] p-6 text-white shadow-xl">
              <div className="text-5xl mb-4">🎋</div>
              <h3 className="text-2xl font-bold mb-4">Tre – Lúa – Nứa</h3>
              <p className="leading-relaxed opacity-95">
                Hình ảnh làng quê Việt Nam với tre xanh, đồng lúa và nứa mang nét đẹp bình dị,
                thể hiện sức sống bền bỉ của dân tộc.
              </p>
            </div>
          </div>

          {/* Center */}
          <div className="flex items-center justify-center">
            <div className="relative bg-white/80 backdrop-blur-xl rounded-[40px] shadow-2xl p-6 border border-white/60">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/2/21/Ho_Chi_Minh_1946.jpg"
                alt="Chủ tịch Hồ Chí Minh"
                className="w-full max-w-md object-cover rounded-[30px] shadow-xl"
              />

              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-sky-500 text-white px-6 py-3 rounded-full shadow-lg font-bold text-lg">
                Hồ Chí Minh
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="space-y-8">
            <div className="bg-white/80 backdrop-blur-lg rounded-[30px] p-6 shadow-xl border border-sky-100">
              <div className="text-5xl mb-4">🏞️</div>
              <h3 className="text-2xl font-bold text-sky-700 mb-4">Quê hương Nghệ An</h3>
              <p className="leading-relaxed text-slate-700">
                Nghệ An – quê hương của Chủ tịch Hồ Chí Minh, nơi lưu giữ những giá trị văn hóa,
                truyền thống yêu nước và tinh thần hiếu học.
              </p>
            </div>

            <div className="bg-gradient-to-br from-white to-sky-100 rounded-[30px] p-6 shadow-xl border border-sky-100">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-2xl font-bold text-sky-700 mb-4">Thông điệp</h3>
              <p className="leading-relaxed text-slate-700">
                Tuổi trẻ hôm nay tiếp bước lý tưởng của Bác, xây dựng đất nước giàu mạnh,
                văn minh và phát triển.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-10 text-center border-t border-sky-200 bg-white/60 backdrop-blur-md">
        <p className="text-sky-700 font-semibold tracking-wide text-lg">
          Kỷ niệm ngày sinh Chủ tịch Hồ Chí Minh • 2026
        </p>
      </footer>
    </div>
  );
}
