import React, { useRef, useState, useCallback } from 'react';
import { ShieldCheck, ShieldX } from 'lucide-react';

/* =========================
   可调参数（直接在这里改）
   ========================= */
const CONFIG = {
  // 左下角文案位置与大小
  nameLeft: 100, // px 左边距
  nameBottom: 80, // px 下边距
  nameFontSize: 48, // 姓名字号
  serialFontSize: 48, // 编号字号

  // 右下角激活按钮位置与大小
  btnRight: 150, // px 右边距
  btnBottom: 80, // px 下边距
  iconSize: 35, // 图标大小
  btnPaddingX: 40, // 水平内边距 px
  btnPaddingY: 12, // 垂直内边距 px
};

/* ================
   16:9 VIP 卡组件
   ================ */
function VIPCard({
  active,
  onToggle,
  stageWidth = 1280,
  backgroundUrl = 'https://i.mji.rip/2025/11/03/ad7fd13074bfab041a1b477d52c61870.png',
  portraitUrl = 'https://i.mji.rip/2025/11/03/beafbe00ac145a223b61a8eec8d803a0.png',
  name = '홍 길 동',
  serial = 'E-0001',
}) {
  const stageHeight = Math.round((stageWidth * 9) / 16);

  return (
    <div
      className="relative overflow-hidden rounded-2xl shadow-2xl"
      style={{
        width: stageWidth,
        height: stageHeight,
        backgroundImage: `url(${backgroundUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        fontFamily:
          'Microsoft YaHei, "Noto Sans KR", system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
      }}
    >
      {/* 右侧人物 PNG（放大并可只展示部分） */}
      <div className="absolute inset-y-0 right-0" style={{ width: '50%' }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,255,.10) 0%, rgba(255,255,255,0) 35%), radial-gradient(60% 90% at 70% 50%, rgba(255,255,255,.18), transparent 70%)',
            mixBlendMode: 'screen',
          }}
        />
        {portraitUrl && (
          <img
            src={portraitUrl}
            alt="人物"
            className="absolute object-cover pointer-events-none select-none"
            style={{
              right: '10%',
              bottom: '-60%',
              height: '105%',
              transform: 'scale(1.5)',
              transformOrigin: 'bottom right',
              filter: 'drop-shadow(0 10px 28px rgba(0,0,0,.25))',
              opacity: 0.8,
            }}
          />
        )}
      </div>

      {/* 左下角姓名和编号，分两行 */}
      <div
        className="absolute select-none"
        style={{
          left: `${CONFIG.nameLeft}px`,
          bottom: `${CONFIG.nameBottom}px`,
          color: '#fff',
          textShadow: '0 2px 6px rgba(0,0,0,.55)',
        }}
      >
        <div
          style={{
            fontSize: `${CONFIG.nameFontSize}px`,
            fontWeight: 800,
            letterSpacing: '0.5px',
          }}
        >
          이름：{name}
        </div>
        <div
          className="font-mono tracking-wider"
          style={{
            marginTop: '8px',
            fontSize: `${CONFIG.serialFontSize}px`,
            textShadow: '0 1px 8px rgba(0,0,0,.50)',
          }}
        >
          NO.：{serial}
        </div>
      </div>

      {/* 右下角激活按钮 */}
      <button
        onClick={onToggle}
        className="absolute flex items-center gap-3 rounded-full text-white font-semibold shadow-lg transition"
        style={{
          right: CONFIG.btnRight,
          bottom: CONFIG.btnBottom,
          padding: `${CONFIG.btnPaddingY}px ${CONFIG.btnPaddingX}px`,
          background: active ? 'rgba(34,197,94,.92)' : 'rgba(107,114,128,.92)',
          backdropFilter: 'blur(2px)',
        }}
        title="切换激活状态"
        aria-pressed={active}
      >
        {active ? (
          <ShieldCheck size={CONFIG.iconSize} />
        ) : (
          <ShieldX size={CONFIG.iconSize} />
        )}
        {active ? '활성화' : '비활성화'}
      </button>
    </div>
  );
}

/* =========================
   页面容器（仅输入框 + 按钮）
   ========================= */
export default function VIPCardPage() {
  const [active, setActive] = useState(true);
  const [name, setName] = useState('홍 길 동');
  const [serial, setSerial] = useState('E-0001');
  const cardRef = useRef(null);

  const handleToggle = useCallback(() => setActive((v) => !v), []);

  const handleScreenshot = useCallback(async () => {
    const html2canvas = (await import('html2canvas')).default;
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, {
      useCORS: true,
      backgroundColor: null,
      scale: Math.max(2, window.devicePixelRatio || 2),
      logging: false,
    });
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `vip-card-${active ? 'active' : 'inactive'}.png`;
    a.click();
  }, [active]);

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center gap-10"
      style={{
        background: '#0b0f17',
        fontFamily:
          'Microsoft YaHei, "Noto Sans KR", system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
        padding: 24,
      }}
    >
      {/* 客户可见输入区与控制按钮（不参与截图） */}
      <div
        className="flex flex-wrap items-end gap-10"
        data-html2canvas-ignore="true"
      >
        <div className="flex flex-col gap-2">
          <label className="text-white/90 text-sm">姓名</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-3 py-2 rounded bg-white/90 text-black w-64"
            placeholder="输入姓名"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-white/90 text-sm">编号（NO.）</label>
          <input
            value={serial}
            onChange={(e) => setSerial(e.target.value)}
            className="px-3 py-2 rounded bg-white/90 text-black w-64"
            placeholder="输入编号"
          />
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={handleToggle}
            className="px-5 py-2.5 rounded-lg text-white font-semibold shadow"
            style={{
              background: active
                ? 'rgba(34,197,94,.92)'
                : 'rgba(107,114,128,.92)',
            }}
          >
            {active ? '切换至未激活状态' : '切换至已激活状态'}
          </button>
          <button
            onClick={handleScreenshot}
            className="px-5 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold shadow"
          >
            保存截图
          </button>
        </div>
      </div>

      {/* 截图目标 */}
      <div ref={cardRef}>
        <VIPCard
          active={active}
          onToggle={handleToggle}
          stageWidth={1280}
          backgroundUrl="https://i.mji.rip/2025/11/03/df98a13619eb6ba2c6ec046d0760cc5a.png"
          portraitUrl="https://i.mji.rip/2025/11/03/beafbe00ac145a223b61a8eec8d803a0.png"
          name={name}
          serial={serial}
        />
      </div>
    </div>
  );
}
