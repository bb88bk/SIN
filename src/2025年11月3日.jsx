import React from 'react';
import {
  Search,
  Bell,
  User,
  Settings,
  LayoutDashboard,
  BarChart3,
  Grid3X3,
  Globe2,
  Heart,
  Star,
  Users as UsersIcon,
  Shield,
  Send,
  CreditCard,
} from 'lucide-react';

export default function FantasyAdminPink({
  // 배경 및 로고 (이미지 주소)
  backgroundUrl = 'https://i.mji.rip/2025/11/03/d63c3fafe34c91994cb0b923081af3cd.png',
  logoUrl = 'YOUR_LOGO_URL',

  // 고정 크기 스테이지
  stageWidth = 1200,
  stageHeight = 760,

  // 현재 선택된 메뉴 (기본: 리포트)
  activeMenu = '리포트',

  // 메뉴 (아이콘 8개)
  menu = [
    { icon: LayoutDashboard, title: '대시보드' },
    { icon: BarChart3, title: '리포트' },
    { icon: Grid3X3, title: '그리드' },
    { icon: Globe2, title: '글로벌' },
    { icon: Heart, title: '즐겨찾기' },
    { icon: Star, title: '스타' },
    { icon: UsersIcon, title: '사용자' },
    { icon: Shield, title: '보안' },
  ],

  // 상단 7개 옵션 버튼 배경 (이미지 주소)
  buttonBackgrounds = {
    전국만남:
      'https://i.mji.rip/2025/11/03/6c8eb08a3c92eea7dd23e52838e540e1.jpeg',
    동성환처:
      'https://i.mji.rip/2025/11/03/375e12c9ec65e73031ce0445162cec03.jpeg',
    인기: 'https://i.mji.rip/2025/11/03/f2933f2968f4c32adc327cdc58f825fd.jpeg',
    인플루언서:
      'https://i.mji.rip/2025/11/03/ce51970cf6eba42d038b5f0baafbc404.jpeg',
    고급모델:
      'https://i.mji.rip/2025/11/03/a1048105c91693949c257ee5a9eb54ec.jpeg',
    알바생:
      'https://i.mji.rip/2025/11/03/e529ff642cc0fa0014ca2be704879764.jpeg',
    한일미녀:
      'https://i.mji.rip/2025/11/03/ba60915bcd822716ec385535dcd00eda.jpeg',
  },

  // 표 헤더 (4열)
  tableHeaders = ['열 A', '열 B', '열 C', '열 D'],

  // 하단 다운로드 버튼 (아이콘 이미지 + 영문 라벨 유지)
  downloadIcons = [
    'https://i.mji.rip/2025/10/18/4848e579f61a203ad8a64c57d9ef5308.png',
    'https://i.mji.rip/2025/10/18/1c9278abc5d9347808b79661f5648ec4.png',
    'https://i.mji.rip/2025/10/18/a85757f55aea95a1ca0ef0fd4df1e2b8.png',
    'https://i.mji.rip/2025/10/18/32d65f05426f1e9387f4434379c5295f.png',
  ],
  downloadLabels = ['service', 'download', 'Talk', 'facebook'],

  // 버전
  version = 'v1.0.0',
}) {
  const buttonLabels = [
    '전국만남',
    '동성환처',
    '인기',
    '인플루언서',
    '고급모델',
    '알바생',
    '한일미녀',
  ];

  const safeMenu = Array.isArray(menu) ? menu.slice(0, 8) : [];
  const safeButtons = Array.isArray(buttonLabels) ? buttonLabels : [];
  const safeDownload =
    Array.isArray(downloadIcons) && Array.isArray(downloadLabels)
      ? downloadIcons.slice(0, 4).map((url, i) => ({
          url,
          label: downloadLabels[i] || `App ${i + 1}`,
        }))
      : [];

  // 요약 카드(편집 가능): 라벨/값/보조텍스트 모두 contentEditable
  const summaryCards = [
    {
      icon: UsersIcon,
      label: '참여 수',
      value: '1,284',
      sub: '전주 대비 +12%',
    },
    {
      icon: Send,
      label: '초대 수',
      value: '879',
      sub: '전주 대비 -3%',
    },
    {
      icon: CreditCard,
      label: '주문 금액',
      value: '₩ 12,340,000',
      sub: '전주 대비 +5%',
    },
  ];

  return (
    <div
      className="w-full min-h-screen flex items-center justify-center"
      style={{
        background: 'transparent',
        fontFamily:
          'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, "Noto Sans KR","Noto Sans SC","PingFang SC","Hiragino Sans","Microsoft YaHei", sans-serif',
        padding: 20,
      }}
    >
      {/* 스테이지: 고정 크기 + 내부 배경 */}
      <div
        className="rounded-0 shadow-2xl ring-1 ring-white/30 bg-white/40 backdrop-blur-md overflow-hidden flex flex-col"
        style={{
          width: stageWidth,
          height: stageHeight,
          backgroundImage: backgroundUrl ? `url(${backgroundUrl})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* 상단 바 */}
        <header className="w-full h-16 flex items-center justify-between px-6 bg-pink-100/70 backdrop-blur-md shadow">
          <div className="flex items-center gap-3">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt="로고"
                className="h-10 w-auto object-contain"
              />
            ) : (
              <div className="h-10 w-28 rounded bg-white/70" />
            )}
            <span className="text-xl font-bold text-[#D63384] tracking-wide">
              판타지 관리자
            </span>
          </div>

          {/* 검색/알림/사용자: 살짝 위로 */}
          <div
            className="flex items-center gap-4"
            style={{ transform: 'translateY(-4px)' }}
          >
            <div className="relative">
              <Search
                className="absolute left-2 top-2 text-pink-400"
                size={18}
              />
              <input
                type="text"
                placeholder="검색..."
                className="pl-8 pr-4 py-1 rounded-full bg-white/80 text-sm focus:outline-none border border-pink-200/60"
              />
            </div>
            <Bell className="text-pink-500" size={22} />
            <User className="text-pink-500" size={22} />
          </div>
        </header>

        {/* 본문: 좌우 구분 */}
        <div className="flex flex-1 min-h-0">
          {/* 좌측 메뉴 */}
          <aside className="w-20 bg-pink-200/60 backdrop-blur-md flex flex-col justify-between items-center py-6">
            <nav className="flex flex-col gap-6">
              {safeMenu.map(({ icon: Icon, title }, idx) => {
                const isActive = title === activeMenu;
                return (
                  <button
                    key={idx}
                    className={`p-2 rounded-xl transition focus:outline-none focus:ring-2 focus:ring-pink-300 ${
                      isActive
                        ? 'bg-pink-500 text-white shadow-md ring-2 ring-pink-200 scale-110'
                        : 'hover:bg-white/50 text-pink-700 hover:text-pink-900'
                    }`}
                    title={title || ''}
                    aria-label={title || `menu-${idx + 1}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {Icon ? (
                      <Icon
                        size={24}
                        className={isActive ? 'text-white' : 'text-inherit'}
                      />
                    ) : (
                      <div className="w-6 h-6 rounded bg-white/70" />
                    )}
                  </button>
                );
              })}
            </nav>
            <div className="flex flex-col items-center gap-2">
              <button
                className="p-2 rounded-lg hover:bg-white/50 transition"
                title="설정"
                aria-label="설정"
              >
                <Settings className="text-pink-800" size={22} />
              </button>
              <span className="text-xs text-pink-800/70">{version}</span>
            </div>
          </aside>

          {/* 우측 콘텐츠 */}
          <main className="flex-1 p-6 overflow-y-auto space-y-6 min-h-0">
            {/* 상단 옵션 7개 (배경 + 반투명 오버레이) */}
            <div className="grid grid-cols-7 gap-3">
              {safeButtons.map((label, i) => {
                const bg = buttonBackgrounds && buttonBackgrounds[label];
                return (
                  <div
                    key={i}
                    className="relative h-20 rounded-xl shadow-lg overflow-hidden ring-1 ring-white/30 hover:scale-[1.01] transition"
                    style={{
                      backgroundImage: bg
                        ? `url(${bg})`
                        : 'linear-gradient(135deg,#f9a8d4,#f0abfc)',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-pink-500/25 to-purple-600/25 backdrop-blur-[0.8px]" />
                    <div className="relative z-10 h-full flex items-center justify-center text-white font-semibold tracking-wider">
                      {label}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 요약 카드 3개 (아이콘 + 편집 가능 텍스트) */}
            <div className="grid grid-cols-3 gap-4">
              {summaryCards.map(({ icon: Icon, label, value, sub }, i) => (
                <div
                  key={i}
                  className="bg-white/75 backdrop-blur-md rounded-2xl p-4 shadow-md ring-1 ring-pink-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-pink-200/70 flex items-center justify-center ring-1 ring-white/60">
                      <Icon className="text-pink-700" size={20} />
                    </div>
                    <div className="flex flex-col">
                      <div
                        contentEditable
                        suppressContentEditableWarning
                        className="text-pink-700 text-sm font-semibold outline-none"
                        spellCheck={false}
                      >
                        {label}
                      </div>
                      <div
                        contentEditable
                        suppressContentEditableWarning
                        className="text-2xl font-extrabold text-pink-900 leading-tight outline-none"
                        spellCheck={false}
                      >
                        {value}
                      </div>
                      <div
                        contentEditable
                        suppressContentEditableWarning
                        className="text-xs text-pink-900/70 mt-1 outline-none"
                        spellCheck={false}
                      >
                        {sub}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 표 (4열×4행: 헤더 1 + 데이터 3, 중앙 정렬) */}
            <section className="rounded-2xl shadow-md overflow-hidden ring-1 ring-pink-100 bg-white/80">
              <div className="grid grid-cols-4 text-center">
                {tableHeaders.map((h, i) => (
                  <div
                    key={i}
                    className="h-16 flex items-center justify-center px-4 text-pink-900 font-semibold"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(249,168,212,0.45) 0%, rgba(240,171,252,0.35) 100%)',
                      borderRight:
                        i < 3 ? '1px solid rgba(214,51,132,.15)' : 'none',
                    }}
                  >
                    {h}
                  </div>
                ))}
              </div>
              {[0, 1, 2].map((row) => (
                <div key={row} className="grid grid-cols-4 text-center">
                  {Array.from({ length: 4 }).map((_, col) => {
                    const isOddRow = row % 2 === 1;
                    return (
                      <div
                        key={col}
                        className="h-20 flex items-center justify-center px-4 text-pink-800"
                        style={{
                          background: isOddRow
                            ? 'rgba(255,255,255,.85)'
                            : 'rgba(253,230,240,.7)',
                          borderRight:
                            col < 3 ? '1px solid rgba(214,51,132,.12)' : 'none',
                          borderTop: '1px solid rgba(214,51,132,.12)',
                        }}
                      >
                        열 {col + 1} - 행 {row + 1} 데이터
                      </div>
                    );
                  })}
                </div>
              ))}
            </section>

            {/* 다운로드 영역 (아이콘 + 영문 라벨 유지) */}
            <div className="grid grid-cols-4 gap-4">
              {safeDownload.map(({ url, label }, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="flex items-center gap-3 px-3 py-2 rounded-xl shadow-sm ring-1 hover:ring-2 transition"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(249,168,212,.55) 0%, rgba(240,171,252,.45) 100%)',
                  }}
                  title={label}
                  aria-label={label}
                >
                  <img
                    src={url}
                    alt={label}
                    className="w-8 h-8 object-contain drop-shadow-md"
                  />
                  <span className="text-sm font-semibold text-pink-900 tracking-wide">
                    {label}
                  </span>
                </a>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
