export function BirthdayCake({
  candlesOut,
  onTapCandle,
  celebrating,
}) {
  const allLitCount = candlesOut.filter((out) => !out).length;

  return (
    <div className={`cake-scene ${celebrating ? 'is-celebrating' : ''}`}>
      <div className="candles-row" role="group" aria-label="Birthday candles">
        {candlesOut.map((isOut, index) => (
          <button
            key={index}
            type="button"
            className={`candle-btn ${isOut ? 'is-out' : ''}`}
            onClick={() => onTapCandle(index)}
            disabled={isOut}
            aria-label={
              isOut
                ? `Candle ${index + 1} blown out`
                : `Blow out candle ${index + 1}`
            }
            title={isOut ? 'Wish made' : 'Tap to blow out this candle'}
          >
            <span className="candle-flame-glow" aria-hidden="true" />
            <span className="candle-flame" aria-hidden="true" />
            {isOut && <span className="candle-smoke" aria-hidden="true" />}
            <span className="candle-wick" aria-hidden="true" />
            <span className="candle-body" aria-hidden="true" />
          </button>
        ))}
      </div>

      <svg
        className="cake-svg"
        viewBox="0 0 320 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Illustrated two-tier birthday cake with ${allLitCount} lit candles`}
      >
        <defs>
          <linearGradient id="cakeFrostingTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="100%" stopColor="#F4E7D8" />
          </linearGradient>
          <linearGradient id="cakeFrostingBottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBF3E8" />
            <stop offset="100%" stopColor="#EBD8C3" />
          </linearGradient>
          <linearGradient id="dripRose" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E7C7C3" />
            <stop offset="100%" stopColor="#C98F8C" />
          </linearGradient>
          <linearGradient id="cakePlate" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#EFE4D4" />
            <stop offset="50%" stopColor="#FFFDF9" />
            <stop offset="100%" stopColor="#E7D8C3" />
          </linearGradient>
        </defs>

        {/* Warm reflection on top tier when candles are lit */}
        {allLitCount > 0 && (
          <ellipse
            cx="160"
            cy="42"
            rx="72"
            ry="18"
            fill="rgba(255, 209, 122, 0.28)"
          />
        )}

        {/* Top Tier */}
        <rect
          x="90"
          y="36"
          width="140"
          height="58"
          rx="16"
          fill="url(#cakeFrostingTop)"
          stroke="#DFCAAE"
          strokeWidth="1.5"
        />
        {/* Top Tier Scalloped Icing Drip */}
        <path
          d="M90 50 C102 64, 114 64, 126 51 C138 66, 150 66, 160 52 C170 66, 182 66, 194 51 C206 64, 218 64, 230 50 L230 42 C230 37, 224 36, 218 36 L102 36 C96 36, 90 37, 90 42 Z"
          fill="url(#dripRose)"
          opacity="0.88"
        />
        {/* Gold Pearl Garland on Top Tier */}
        <circle cx="108" cy="78" r="2.6" fill="#C6A66B" />
        <circle cx="126" cy="82" r="2.6" fill="#C6A66B" />
        <circle cx="144" cy="84" r="2.6" fill="#C6A66B" />
        <circle cx="160" cy="85" r="3" fill="#C6A66B" />
        <circle cx="176" cy="84" r="2.6" fill="#C6A66B" />
        <circle cx="194" cy="82" r="2.6" fill="#C6A66B" />
        <circle cx="212" cy="78" r="2.6" fill="#C6A66B" />

        {/* Bottom Tier */}
        <rect
          x="56"
          y="92"
          width="208"
          height="78"
          rx="20"
          fill="url(#cakeFrostingBottom)"
          stroke="#D9C1A5"
          strokeWidth="1.5"
        />
        {/* Bottom Tier Rose Ribbon & Swags */}
        <path
          d="M56 112 C76 128, 96 128, 114 114 C132 130, 150 130, 160 115 C170 130, 188 130, 206 114 C224 128, 244 128, 264 112 L264 102 C264 95, 256 92, 248 92 L72 92 C64 92, 56 95, 56 102 Z"
          fill="#FFFDF9"
          opacity="0.92"
        />
        <rect
          x="56"
          y="153"
          width="208"
          height="10"
          rx="4"
          fill="#C98F8C"
          opacity="0.72"
        />

        {/* Delicate Floral Rosettes */}
        <g transform="translate(86, 134)">
          <circle cx="0" cy="0" r="8" fill="#E7C7C3" />
          <circle cx="-3" cy="-2" r="4" fill="#C98F8C" />
          <path d="M8 2 Q16 -2 14 7 Q7 8 8 2 Z" fill="#A9B399" />
        </g>
        <g transform="translate(160, 138)">
          <circle cx="0" cy="0" r="9.5" fill="#E7C7C3" />
          <circle cx="0" cy="-1" r="4.5" fill="#C98F8C" />
          <circle cx="0" cy="-1" r="1.8" fill="#F2E8DA" />
          <path d="M-10 3 Q-19 -2 -16 8 Q-9 9 -10 3 Z" fill="#A9B399" />
          <path d="M10 3 Q19 -2 16 8 Q9 9 10 3 Z" fill="#A9B399" />
        </g>
        <g transform="translate(234, 134)">
          <circle cx="0" cy="0" r="8" fill="#E7C7C3" />
          <circle cx="3" cy="-2" r="4" fill="#C98F8C" />
          <path d="M-8 2 Q-16 -2 -14 7 Q-7 8 -8 2 Z" fill="#A9B399" />
        </g>

        {/* Porcelain Cake Stand */}
        <ellipse
          cx="160"
          cy="173"
          rx="128"
          ry="13"
          fill="url(#cakePlate)"
          stroke="#C6A66B"
          strokeWidth="1.5"
        />
        <path
          d="M142 185 L178 185 L186 212 C186 215, 134 215, 134 212 Z"
          fill="url(#cakePlate)"
          stroke="#D5BE9C"
          strokeWidth="1.3"
        />
        <ellipse
          cx="160"
          cy="214"
          rx="54"
          ry="8"
          fill="#EFE4D4"
          stroke="#C6A66B"
          strokeWidth="1.4"
        />
      </svg>
    </div>
  );
}
