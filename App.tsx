import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Camera,
  Clock,
  MapPin,
  Phone,
  RotateCw,
  Scissors,
  Store,
} from 'lucide-react';
import { CALENDAR_WEEKS, DEFAULT_CAFE_INFO } from './data/calendarWeeks';
import { CafeInfo, CustomImagesMap } from './types/calendar';
import { CalendarSheet } from './components/CalendarSheet';
import { ImageChangeModal } from './components/ImageChangeModal';
import { CafeInfoModal } from './components/CafeInfoModal';
import { OfflineIndicator, PWAInstallButton } from './components/PWAControls';

const STORAGE_KEYS = {
  WEEK_INDEX: 'ky_uc_pho_xua_week_index_v1',
  CAFE_INFO: 'ky_uc_pho_xua_shop_info_v1',
  CUSTOM_IMAGES: 'ky_uc_pho_xua_custom_images_v1',
};

function readStorageJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentWeekIndex, setCurrentWeekIndex] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WEEK_INDEX);
      const parsed = saved ? parseInt(saved, 10) : 0;
      if (!Number.isNaN(parsed) && parsed >= 0 && parsed < CALENDAR_WEEKS.length) {
        return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return 0;
  });

  const [cafeInfo, setCafeInfo] = useState<CafeInfo>(() => {
    const stored = readStorageJSON<CafeInfo>(STORAGE_KEYS.CAFE_INFO, DEFAULT_CAFE_INFO);
    if (
      stored.shopName === 'Tiệm Cà Phê Hiên Xưa' &&
      stored.street === '42 Phan Châu Trinh'
    ) {
      try {
        localStorage.setItem(STORAGE_KEYS.CAFE_INFO, JSON.stringify(DEFAULT_CAFE_INFO));
      } catch {
        // ignore storage quota errors
      }
      return DEFAULT_CAFE_INFO;
    }
    return stored;
  });

  const [customImages, setCustomImages] = useState<CustomImagesMap>(() =>
    readStorageJSON<CustomImagesMap>(STORAGE_KEYS.CUSTOM_IMAGES, {})
  );

  const [isFlipped, setIsFlipped] = useState(false);
  const [tearDirection, setTearDirection] = useState(1);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isCafeModalOpen, setIsCafeModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const currentWeek = CALENDAR_WEEKS[currentWeekIndex];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WEEK_INDEX, String(currentWeekIndex));
    } catch {
      // ignore storage quota errors
    }
  }, [currentWeekIndex]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handleNextWeek = () => {
    setTearDirection(1);
    setIsFlipped(false);
    setCurrentWeekIndex((prev) => (prev + 1) % CALENDAR_WEEKS.length);
  };

  const handlePrevWeek = () => {
    setTearDirection(-1);
    setIsFlipped(false);
    setCurrentWeekIndex((prev) => (prev - 1 + CALENDAR_WEEKS.length) % CALENDAR_WEEKS.length);
  };

  const handleSelectWeek = (index: number) => {
    setTearDirection(index >= currentWeekIndex ? 1 : -1);
    setIsFlipped(false);
    setCurrentWeekIndex(index);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveCafeInfo = (updated: CafeInfo) => {
    setCafeInfo(updated);
    try {
      localStorage.setItem(STORAGE_KEYS.CAFE_INFO, JSON.stringify(updated));
      showToast('Đã lưu thông tin quán tại Đà Nẵng');
    } catch {
      showToast('Không thể lưu vào bộ nhớ trình duyệt');
    }
  };

  const handleSaveWeekImage = (weekId: string, dataUrlOrUrl: string) => {
    const nextMap = { ...customImages, [weekId]: dataUrlOrUrl };
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_IMAGES, JSON.stringify(nextMap));
      setCustomImages(nextMap);
      showToast(`Đã cập nhật ảnh cổ vật cho Tuần ${String(currentWeek.weekNumber).padStart(2, '0')}`);
    } catch {
      showToast('Bộ nhớ trình duyệt đầy, hãy chọn ảnh nhẹ hơn hoặc dùng URL');
    }
  };

  const handleResetWeekImage = (weekId: string) => {
    const nextMap = { ...customImages };
    delete nextMap[weekId];
    setCustomImages(nextMap);
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_IMAGES, JSON.stringify(nextMap));
      showToast('Đã khôi phục ảnh mặc định của tuần');
    } catch {
      // ignore
    }
  };

  const jumpToFront = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsFlipped(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToBack = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsFlipped(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-dvh flex flex-col text-[#f4ebd9] pb-20 lg:pb-12">
      {/* Three-Zone Top Bar Contract */}
      <header className="w-full border-b border-[#c59b5f]/20 bg-[#1a120d]/90 backdrop-blur-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={jumpToFront}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#f4ebd9] whitespace-nowrap shrink-0"
          >
            Ký Ức Phố Xưa
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-6 text-sm text-[#d6c2a5]"
          >
            <a
              href="#to-lich"
              onClick={jumpToFront}
              className="hover:text-[#f4ebd9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Tờ lịch tuần
            </a>
            <a
              href="#mat-sau"
              onClick={jumpToBack}
              className="hover:text-[#f4ebd9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Mặt sau tri ân
            </a>
            <a
              href="#muc-luc"
              className="hover:text-[#f4ebd9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Mục lục cổ vật
            </a>
            <a
              href="#thong-tin-quan"
              className="hover:text-[#f4ebd9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Quán Đà Nẵng
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsCafeModalOpen(true)}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-[#9b2c2c] hover:bg-[#822222] text-[#fbf5ea] text-xs font-semibold border border-[#d7b174]/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Store className="w-3.5 h-3.5 text-[#f3d8a3]" />
              <span>Cập nhật quán</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Editorial Workspace */}
      <main id="top" className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-8">
        {/* Intro Strip */}
        <div className="mb-6 sm:mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#c59b5f]/15 pb-5">
          <div className="max-w-2xl">
            <p className="font-archive text-xs uppercase tracking-[0.2em] text-[#d7b174]">
              Ấn phẩm lịch xé tuần · Kỷ vật tặng khách
            </p>
            <h1
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#f7efe2] mt-1 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Ký Ức Phố Xưa & Vị Đắng Cà Phê
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PWAInstallButton variant="dark" />
          </div>
        </div>

        {/* Two-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,490px)_1fr] gap-8 lg:gap-10 items-start">
          {/* Left Column: Tactile Weekly Tear-Off Calendar */}
          <section id="to-lich" aria-label="Tờ lịch xé tuần">
            <CalendarSheet
              week={currentWeek}
              totalWeeks={CALENDAR_WEEKS.length}
              customImage={customImages[currentWeek.id]}
              cafeInfo={cafeInfo}
              isFlipped={isFlipped}
              tearDirection={tearDirection}
              onToggleFlip={() => setIsFlipped((prev) => !prev)}
              onNextWeek={handleNextWeek}
              onPrevWeek={handlePrevWeek}
              onOpenImageModal={() => setIsImageModalOpen(true)}
              onResetWeekImage={() => handleResetWeekImage(currentWeek.id)}
              onOpenCafeModal={() => setIsCafeModalOpen(true)}
            />
          </section>

          {/* Right Column: Da Nang Cafe Identity & 8-Week Archive Ledger */}
          <aside className="space-y-6">
            {/* Da Nang Cafe Synced Card */}
            <section
              id="thong-tin-quan"
              className="rounded-xl border border-[#c59b5f]/25 bg-[#261b14]/90 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#c59b5f]/20">
                <div>
                  <p className="font-archive text-[11px] uppercase tracking-[0.18em] text-[#d7b174]">
                    Thông tin đồng bộ trên lịch
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#f7efe2] mt-1">
                    {cafeInfo.shopName}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCafeModalOpen(true)}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-[#c59b5f]/40 bg-[#32241b] hover:bg-[#3d2c21] text-xs font-medium text-[#f4ebd9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Store className="w-3.5 h-3.5 text-[#d7b174]" />
                  <span>Sửa thông tin quán</span>
                </button>
              </div>

              <p className="mt-3 text-sm italic leading-relaxed text-[#dfd0ba]">
                “{cafeInfo.slogan}”
              </p>

              <dl className="mt-4 space-y-2 text-xs sm:text-sm text-[#e6d8c3]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#d7b174] shrink-0 mt-0.5" />
                  <div>
                    <dt className="sr-only">Địa chỉ tại Đà Nẵng</dt>
                    <dd>
                      {cafeInfo.street}, {cafeInfo.ward}, {cafeInfo.city}
                    </dd>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#d7b174] shrink-0" />
                    <span>{cafeInfo.hours}</span>
                  </div>
                  <div className="flex items-center gap-2 font-archive">
                    <Phone className="w-4 h-4 text-[#d7b174] shrink-0" />
                    <span>{cafeInfo.phone}</span>
                  </div>
                </div>
              </dl>

              <div className="mt-4 pt-3.5 border-t border-dashed border-[#c59b5f]/25">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#d7b174]">
                  Lời mời & Quà tặng khách ghé quán
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#f4ebd9]">
                  {cafeInfo.guestOffer}
                </p>
              </div>
            </section>

            {/* Curated Antique Index Ledger */}
            <section
              id="muc-luc"
              className="rounded-xl border border-[#c59b5f]/25 bg-[#231912]/90 p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#c59b5f]/20">
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#f7efe2] flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#d7b174]" />
                    <span>Mục lục {CALENDAR_WEEKS.length} tuần cổ vật</span>
                  </h2>
                  <p className="text-xs text-[#bfa98e] mt-0.5">
                    Chạm để lật nhanh đến bất kỳ tuần nào hoặc đổi ảnh kỷ vật riêng
                  </p>
                </div>
                <span className="font-archive text-xs text-[#d7b174] whitespace-nowrap">
                  {String(currentWeekIndex + 1).padStart(2, '0')}/{String(CALENDAR_WEEKS.length).padStart(2, '0')}
                </span>
              </div>

              <div className="divide-y divide-[#c59b5f]/15 mt-2">
                {CALENDAR_WEEKS.map((item, idx) => {
                  const isActive = idx === currentWeekIndex;
                  const hasCustom = Boolean(customImages[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectWeek(idx)}
                      className={`w-full text-left py-3 px-2.5 -mx-2.5 rounded-lg transition-colors flex items-center justify-between gap-3 min-h-[54px] cursor-pointer ${
                        isActive
                          ? 'bg-[#36271d] text-[#fbf5ea]'
                          : 'hover:bg-[#2c1f17] text-[#dccab0]'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-[11px] font-archive text-[#c59b5f]">
                          <span>Tuần {String(item.weekNumber).padStart(2, '0')}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{item.dateRange}</span>
                          {hasCustom && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#e79b86]">Ảnh riêng</span>
                            </>
                          )}
                        </div>
                        <p className="font-display text-sm sm:text-base font-semibold truncate mt-0.5">
                          {item.title}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-medium shrink-0 ${
                          isActive ? 'text-[#f3d8a3]' : 'text-[#9e866f]'
                        }`}
                      >
                        {isActive ? 'Đang mở' : 'Mở tờ →'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </aside>
        </div>
      </main>

      {/* Mobile Fixed Thumb Navigation Bar (<= 15% mobile height cap) */}
      <nav
        aria-label="Thanh thao tác nhanh di động"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-[58px] bg-[#1a120d]/95 backdrop-blur-md border-t border-[#c59b5f]/25 px-2 grid grid-cols-4 items-center"
      >
        <button
          type="button"
          onClick={() => setIsFlipped((prev) => !prev)}
          className="flex flex-col items-center justify-center min-h-[44px] text-[#e6d6bf] active:text-[#d7b174] cursor-pointer"
        >
          <RotateCw className="w-[18px] h-[18px]" />
          <span className="text-[10px] font-medium mt-1 whitespace-nowrap">
            {isFlipped ? 'Mặt trước' : 'Mặt sau'}
          </span>
        </button>

        <button
          type="button"
          onClick={handleNextWeek}
          className="flex flex-col items-center justify-center min-h-[44px] text-[#f3d8a3] active:scale-95 cursor-pointer"
        >
          <Scissors className="w-[18px] h-[18px] text-[#e06c6c]" />
          <span className="text-[10px] font-semibold mt-1 whitespace-nowrap">Xé tuần mới</span>
        </button>

        <button
          type="button"
          onClick={() => setIsImageModalOpen(true)}
          className="flex flex-col items-center justify-center min-h-[44px] text-[#e6d6bf] active:text-[#d7b174] cursor-pointer"
        >
          <Camera className="w-[18px] h-[18px]" />
          <span className="text-[10px] font-medium mt-1 whitespace-nowrap">Đổi ảnh</span>
        </button>

        <button
          type="button"
          onClick={() => setIsCafeModalOpen(true)}
          className="flex flex-col items-center justify-center min-h-[44px] text-[#e6d6bf] active:text-[#d7b174] cursor-pointer"
        >
          <Store className="w-[18px] h-[18px]" />
          <span className="text-[10px] font-medium mt-1 whitespace-nowrap">Sửa quán</span>
        </button>
      </nav>

      {/* Modals */}
      <ImageChangeModal
        isOpen={isImageModalOpen}
        week={currentWeek}
        currentCustomImage={customImages[currentWeek.id]}
        onClose={() => setIsImageModalOpen(false)}
        onSaveImage={handleSaveWeekImage}
        onResetImage={handleResetWeekImage}
      />

      <CafeInfoModal
        isOpen={isCafeModalOpen}
        cafeInfo={cafeInfo}
        onClose={() => setIsCafeModalOpen(false)}
        onSave={handleSaveCafeInfo}
      />

      {/* Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed top-16 right-4 z-50 rounded-lg border border-[#d7b174]/40 bg-[#2b1d14] px-4 py-2.5 text-xs font-medium text-[#f4ebd9] shadow-xl"
        >
          {toastMessage}
        </div>
      )}

      <OfflineIndicator />
    </div>
  );
}
