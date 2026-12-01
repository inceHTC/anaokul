import type { Avatar } from "@content/staff";

const LINE = "#1f2433";

/**
 * Parametrik illüstrasyon portre: saç, ten, gözlük ve kıyafet rengi
 * kişiye göre değişir. Gerçek fotoğraf yerine kullanılır. Dekoratif.
 */
export function StaffAvatar({
  avatar,
  className,
}: {
  avatar: Avatar;
  className?: string;
}) {
  const { bg, skin, hair, style, glasses, shirt } = avatar;

  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="200" height="200" fill={bg} />

      {/* Uzun saç arkada kalır */}
      {style === "long" && (
        <path d="M58 96c0-40 22-62 42-62s42 22 42 62v62H58Z" fill={hair} />
      )}
      {style === "bob" && (
        <path
          d="M60 100c0-38 20-58 40-58s40 20 40 58v20c-8 6-72 6-80 0Z"
          fill={hair}
        />
      )}

      {/* Gövde */}
      <path
        d="M38 200c4-40 30-58 62-58s58 18 62 58Z"
        fill={shirt}
        stroke={LINE}
        strokeWidth="3"
      />
      <path
        d="M88 142h24v14c0 6-24 6-24 0Z"
        fill={skin}
        stroke={LINE}
        strokeWidth="3"
      />

      {/* Baş */}
      <ellipse
        cx="100"
        cy="98"
        rx="34"
        ry="38"
        fill={skin}
        stroke={LINE}
        strokeWidth="3"
      />

      {/* Ön saç */}
      {style === "short" && (
        <path
          d="M66 92c0-26 16-38 34-38s34 12 34 38c-10-12-26-16-40-14-12 2-20 6-28 14Z"
          fill={hair}
          stroke={LINE}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}
      {style === "bun" && (
        <>
          <circle
            cx="100"
            cy="52"
            r="15"
            fill={hair}
            stroke={LINE}
            strokeWidth="3"
          />
          <path
            d="M66 94c0-28 16-40 34-40s34 12 34 40c-6-14-20-22-34-22s-28 8-34 22Z"
            fill={hair}
            stroke={LINE}
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </>
      )}
      {(style === "long" || style === "bob") && (
        <path
          d="M66 96c2-26 16-40 34-40s32 14 34 40c-14-6-24-18-28-28-8 14-24 24-40 28Z"
          fill={hair}
          stroke={LINE}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}
      {style === "curly" && (
        <g fill={hair} stroke={LINE} strokeWidth="3">
          {[
            [74, 76],
            [86, 62],
            [102, 58],
            [118, 64],
            [128, 80],
            [68, 94],
            [132, 96],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="14" />
          ))}
        </g>
      )}
      {style === "bald" && (
        <path
          d="M68 104c-2-8-2-14 0-20M132 104c2-8 2-14 0-20"
          stroke={hair}
          strokeWidth="7"
          strokeLinecap="round"
        />
      )}

      {/* Yüz: sade, ifade sıcak */}
      <circle cx="88" cy="102" r="3.4" fill={LINE} />
      <circle cx="112" cy="102" r="3.4" fill={LINE} />
      <path
        d="M90 118c6 6 14 6 20 0"
        fill="none"
        stroke={LINE}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="80" cy="114" r="5" fill="#ef9d7c" opacity="0.5" />
      <circle cx="120" cy="114" r="5" fill="#ef9d7c" opacity="0.5" />

      {glasses && (
        <g fill="none" stroke={LINE} strokeWidth="3">
          <circle cx="88" cy="102" r="10" />
          <circle cx="112" cy="102" r="10" />
          <path d="M98 102h4" />
        </g>
      )}
    </svg>
  );
}
