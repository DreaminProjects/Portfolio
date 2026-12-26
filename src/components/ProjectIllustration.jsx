export default function ProjectIllustration({ type, bgVar, compact = true }) {
  const heightClass = compact ? 'h-[232px]' : 'h-[260px]';

  return (
    <div
      className={`illustration-zoom relative overflow-hidden rounded-[12px] p-5 ${heightClass}`}
      style={{ backgroundColor: bgVar }}
    >
      {type === 'erp' && (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.12em] text-[var(--art-ink)] uppercase">
            <span>ERP · NEPAL BUSINESS</span>
            <span>● CONNECTED</span>
          </div>

          {/* Tilted Mini ERP Dashboard */}
          <div className="mx-auto my-1 flex w-full max-w-[300px] -rotate-2 gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-3 shadow-sm">
            <div className="flex w-20 flex-col gap-1 border-r border-[var(--border)] pr-2 text-[9px] text-[var(--muted-foreground)]">
              <span className="font-bold text-[var(--foreground)]">Overview</span>
              <span>Accounting</span>
              <span className="font-medium text-[var(--primary)]">Inventory</span>
              <span>Mfg</span>
              <span>Reports</span>
            </div>
            <div className="flex flex-1 flex-col justify-between">
              <div className="text-[9px] font-medium text-[var(--foreground)]">
                One source of truth
              </div>
              <div className="flex items-end gap-1.5 pt-2">
                <div className="h-5 w-3 rounded-t bg-[var(--sage)]" />
                <div className="h-8 w-3 rounded-t bg-[var(--primary)]" />
                <div className="h-6 w-3 rounded-t bg-[var(--sage)]" />
                <div className="h-10 w-3 rounded-t bg-[var(--primary)]" />
                <div className="h-7 w-3 rounded-t bg-[var(--art-ink)]" />
              </div>
            </div>
          </div>

          <div className="text-[11px] font-medium text-[var(--art-ink)]">
            From stock to the shop floor
          </div>
        </div>
      )}

      {type === 'production' && (
        <div className="flex h-full flex-col items-center justify-between text-center">
          <span className="text-[10px] font-semibold tracking-[0.14em] text-[var(--art-ink)] uppercase">
            THE PRODUCTION WORKSPACE
          </span>

          <div className="flex -rotate-2 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 shadow-sm">
            <div className="grid grid-cols-3 gap-1">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <span key={i} className="h-2.5 w-2.5 rounded-[2px] bg-[var(--art-ink)]/80" />
              ))}
            </div>
            <span className="serif-regular text-[19px] text-[var(--foreground)]">
              Great stories. Seamless workflows.
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-medium text-[var(--art-ink)]">
            <span className="rounded-full bg-[var(--card)] px-2.5 py-0.5">Plan</span>
            <span>→</span>
            <span className="rounded-full bg-[var(--card)] px-2.5 py-0.5">Produce</span>
            <span>→</span>
            <span className="rounded-full bg-[var(--card)] px-2.5 py-0.5">Deliver</span>
          </div>
        </div>
      )}

      {type === 'vedlingua' && (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.14em] text-[var(--art-ink)] uppercase">
            <span>VEDLINGUA / KEEP LEARNING</span>
            <span>SANSKRIT · NEWARI</span>
          </div>

          <div className="flex items-center justify-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--card)] text-[42px] font-bold text-[var(--art-ink)] shadow-sm">
              अ
            </div>
            <p className="serif-word max-w-[160px] text-[20px] leading-snug text-[var(--foreground)]">
              A little learning. A lasting connection.
            </p>
          </div>

          <div className="text-[11px] font-medium text-[var(--art-ink)]">
            Structured lessons &amp; quizzes
          </div>
        </div>
      )}

      {type === 'chess' && (
        <div className="flex h-full flex-col items-center justify-between">
          <div className="flex w-full items-center justify-between text-[10px] font-semibold tracking-[0.12em] text-[var(--art-ink)] uppercase">
            <span>OPENCV · PGN</span>
            <span className="rounded-full bg-[var(--card)] px-2.5 py-0.5 text-[var(--primary)]">
              ● Board recognized
            </span>
          </div>

          {/* Tilted 8x8 Mini Board */}
          <div className="-rotate-3 rounded-lg border border-[var(--art-ink)]/30 bg-[var(--card)] p-1.5 shadow-sm">
            <div className="grid grid-cols-8 gap-0.5">
              {Array.from({ length: 32 }).map((_, idx) => {
                const row = Math.floor(idx / 8);
                const col = idx % 8;
                const dark = (row + col) % 2 === 1;
                const piece =
                  idx === 2 ? '♟' : idx === 11 ? '♞' : idx === 20 ? '♔' : idx === 29 ? '♙' : '';
                return (
                  <div
                    key={idx}
                    className={`flex h-4 w-4 items-center justify-center text-[10px] ${
                      dark ? 'bg-[var(--primary)]/80 text-white' : 'bg-[var(--card)] text-[var(--foreground)]'
                    }`}
                  >
                    {piece}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-[11px] font-medium text-[var(--art-ink)]">
            Images &amp; video → PGN moves
          </div>
        </div>
      )}

      {type === 'eventqueue' && (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.14em] text-[var(--art-ink)] uppercase">
            <span>EVENTQUEUE</span>
            <span>● LIVE SOCKETS</span>
          </div>

          <div className="text-center">
            <p className="serif-regular text-[24px] leading-tight text-[var(--foreground)]">
              Make room for connection.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {['DISCOVER', 'BOOK', 'CONNECT ↗'].map((chip) => (
              <span
                key={chip}
                className="rounded-md border border-dashed border-[var(--art-ink)]/50 bg-[var(--card)] px-3 py-1 text-[10px] font-semibold tracking-wider text-[var(--foreground)]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      )}

      {type === 'meatshop' && (
        <div className="flex h-full flex-col items-center justify-between text-center">
          <span className="text-[10px] font-semibold tracking-[0.14em] text-[var(--art-ink)] uppercase">
            LOCAL SHOP. ONLINE.
          </span>

          <div className="flex -rotate-2 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 shadow-sm">
            <span className="text-xl" aria-hidden="true">🛍️</span>
            <span className="serif-regular text-[20px] text-[var(--foreground)]">
              Fresh picks, without the queue.
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-medium text-[var(--art-ink)]">
            <span>✓ Browse</span>
            <span>✓ Order</span>
            <span>Track →</span>
          </div>
        </div>
      )}
    </div>
  );
}
