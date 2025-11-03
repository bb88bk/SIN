import React, { useMemo, useState, Suspense } from 'react';
import {
  PanelRightOpen,
  File,
  Eye,
  Search as SearchIcon,
  X,
} from 'lucide-react';

// 右侧悬浮管理器：自动索引 src 下的所有 jsx 组件并可点击预览
export default function ManagerDock() {
  // 自动索引（相对本文件的 src 根目录）
  const modules = useMemo(
    () => import.meta.glob('./**/*.jsx'), // 懒加载，点击时再加载
    []
  );

  // 过滤掉不需要展示/不适合作为预览入口的文件
  const entries = useMemo(() => {
    const ignored = new Set([
      '/src/main.jsx',
      '/src/App.jsx',
      '/src/ManagerDock.jsx',
      'main.jsx',
      'App.jsx',
      'ManagerDock.jsx',
    ]);
    const list = Object.keys(modules)
      .filter((k) => ![...ignored].some((ig) => k.endsWith(ig)))
      .sort((a, b) => a.localeCompare(b));
    return list;
  }, [modules]);

  const [activePath, setActivePath] = useState(entries[0] || null);
  const [query, setQuery] = useState('');
  const [closed, setClosed] = useState(false);

  // 基于搜索过滤
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter((p) => p.toLowerCase().includes(q));
  }, [entries, query]);

  // 动态懒加载当前组件
  const ActiveComp = useMemo(() => {
    if (!activePath) return null;
    const loader = modules[activePath];
    // 注意：被预览的文件必须默认导出一个 React 组件
    return React.lazy(loader);
  }, [activePath, modules]);

  return (
    <div style={{ minHeight: '100dvh', background: '#0e0e10', color: '#fff' }}>
      <style>{styles}</style>

      {/* 主体区：左侧为预览画布 */}
      <div className="layout">
        <main className="preview">
          {ActiveComp ? (
            <Suspense
              fallback={
                <div className="fallback">
                  <Eye size={18} />
                  <span>Loading preview…</span>
                </div>
              }
            >
              <ActiveComp />
            </Suspense>
          ) : (
            <div className="fallback">
              <Eye size={18} />
              <span>Select a component from the dock →</span>
            </div>
          )}
        </main>

        {/* 右侧悬浮抽屉（鼠标贴近自动展开） */}
        <aside
          className={`dock ${closed ? 'is-hidden' : ''}`}
          role="navigation"
          aria-label="JSX Manager Dock"
        >
          <div className="dock__grip">
            <PanelRightOpen size={16} />
          </div>

          <div className="dock__inner">
            <header className="dock__header">
              <div className="dock__title">
                <File size={16} />
                <span>JSX Manager</span>
              </div>
              <button
                className="dock__close"
                title="Collapse"
                aria-label="Collapse"
                // 仅视觉反馈；抽屉是 hover 展开，点击不真正关闭
                onClick={() => setClosed(true)}
              >
                <X size={14} />
              </button>
            </header>

            {/* 搜索框 */}
            <label className="search">
              <SearchIcon size={14} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search .jsx"
              />
            </label>

            {/* 文件列表 */}
            <div className="list" role="list">
              {filtered.map((p) => {
                const name = p
                  .replace(/^\.?\/*src\//, '')
                  .replace(/^\.\//, '')
                  .replace(/^\//, '');
                const active = p === activePath;
                return (
                  <button
                    key={p}
                    className={`row ${active ? 'is-active' : ''}`}
                    role="listitem"
                    onClick={() => setActivePath(p)}
                    title={name}
                  >
                    <File size={14} />
                    <span className="row__text">{name}</span>
                  </button>
                );
              })}

              {filtered.length === 0 && (
                <div className="empty">
                  <span>No matches</span>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

const styles = `
.layout{
  display:grid;
  grid-template-columns: 1fr; /* 预览占满，右侧抽屉是悬浮 */
  min-height:100dvh;
}

/* 预览画布区域 */
.preview{
  min-height:100dvh;
}

/* 悬浮抽屉（右侧贴边，鼠标贴近展开） */
.dock{
  position:fixed; top:0; right:0; bottom:0;
  width: 320px;
  transform: translateX(calc(100% - 28px)); /* 只留“把手”可见 */
  transition: transform .18s ease;
  z-index: 50;
}
.dock:hover{ transform: translateX(0); }

.dock__grip{
  position:absolute; left:0; top:0; bottom:0; width:28px;
  display:grid; place-items:center;
  background: rgba(255,255,255,.06);
  border-left:1px solid rgba(255,255,255,.18);
  border-right:1px solid rgba(255,255,255,.18);
  backdrop-filter: blur(6px) saturate(120%);
  color:#fff;
}

.dock__inner{
  position:absolute; left:28px; top:0; right:0; bottom:0;
  display:grid; grid-template-rows: auto auto 1fr;
  background: rgba(255,255,255,.10);
  border-left:1px solid rgba(255,255,255,.18);
  backdrop-filter: blur(10px) saturate(120%);
  box-shadow: -18px 0 40px rgba(0,0,0,.35);
}

/* 头部 */
.dock__header{
  display:flex; align-items:center; justify-content:space-between; gap:8px;
  padding:10px 12px; border-bottom:1px solid rgba(255,255,255,.18);
}
.dock__title{
  display:flex; align-items:center; gap:8px; font-weight:900; letter-spacing:.02em;
}
.dock__close{
  border:1px solid rgba(255,255,255,.28);
  background: rgba(255,255,255,.10);
  color:#fff; border-radius:8px; padding:6px; cursor:pointer;
}

/* 搜索 */
.search{
  display:flex; align-items:center; gap:8px; padding:8px 10px;
  border-bottom:1px solid rgba(255,255,255,.12);
}
.search input{
  width:100%; background:transparent; border:none; outline:none; color:#fff;
  font-weight:700; padding:6px 2px;
}
.dock.is-hidden{
  transform: translateX(100%) !important; /* 完全移出视口（连把手都不露） */
  pointer-events: none;  /* 防止悬停又弹出 */
  opacity: 0;
}

/* 列表 */
.list{
  overflow:auto; padding:8px;
}
.row{
  width:100%; display:flex; align-items:center; gap:10px;
  padding:10px 10px; border-radius:10px; cursor:pointer; color:#fff;
  border:1px solid transparent; background:transparent; text-align:left;
}
.row:hover{
  background: rgba(255,255,255,.08);
  border-color: rgba(255,255,255,.18);
}
.row.is-active{
  background: linear-gradient(180deg, rgba(255,255,255,.12), rgba(255,255,255,.08));
  border-color: rgba(255,255,255,.28);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.12);
}
.row__text{
  overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
}
.empty{
  opacity:.7; font-size:14px; display:grid; place-items:center; padding:16px 0;
}

/* 让悬浮层不会遮挡预览组件的交互：无 pointer-events 问题 */
.dock, .dock * { box-sizing: border-box; }
`;
