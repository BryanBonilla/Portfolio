// Original, hand-authored line-art icons. None of these trace or copy any
// existing copyrighted artwork — they're generic maritime/pirate motifs
// (skull-and-crossbones flags, compasses, spiral shells predate any single
// franchise) redrawn from scratch for this site.

type IconProps = {
  className?: string;
};

/** A seal-stamp emblem: skull, crossbones, and a wide-brim hat. */
export function JollyRogerEmblem({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="97" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      <circle cx="100" cy="100" r="86" stroke="currentColor" strokeWidth="1" opacity="0.2" />

      {/* crossbones */}
      <g stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity="0.9">
        <line x1="48" y1="118" x2="152" y2="162" />
        <line x1="48" y1="162" x2="152" y2="118" />
      </g>
      <g fill="currentColor" opacity="0.9">
        <circle cx="48" cy="118" r="6" />
        <circle cx="152" cy="118" r="6" />
        <circle cx="48" cy="162" r="6" />
        <circle cx="152" cy="162" r="6" />
      </g>

      {/* skull */}
      <path
        d="M100 48c-24 0-40 17-40 39 0 15 7 24 13 30v14c0 4 3 7 7 7h40c4 0 7-3 7-7v-14c6-6 13-15 13-30 0-22-16-39-40-39z"
        fill="currentColor"
      />
      {/* eye sockets */}
      <circle cx="83" cy="92" r="9" className="fill-ink" />
      <circle cx="117" cy="92" r="9" className="fill-ink" />
      {/* nose */}
      <path d="M100 104l-6 10h12l-6-10z" className="fill-ink" />
      {/* teeth hint */}
      <path d="M84 128h32M90 128v8M100 128v8M110 128v8" stroke="currentColor" strokeOpacity="0" />
      <rect x="84" y="126" width="32" height="6" className="fill-ink" opacity="0.85" />

      {/* straw hat */}
      <path
        d="M56 58c8-16 26-26 44-26s36 10 44 26c3 6-1 10-7 10H63c-6 0-10-4-7-10z"
        fill="currentColor"
      />
      <ellipse cx="100" cy="60" rx="52" ry="9" fill="currentColor" />
      <rect x="80" y="44" width="40" height="7" rx="3" className="fill-ink" opacity="0.8" />
    </svg>
  );
}

/** A log-pose style compass rose. */
export function LogPoseCompass({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1="50"
          y1="8"
          x2="50"
          y2={deg % 90 === 0 ? 14 : 12}
          stroke="currentColor"
          strokeWidth={deg % 90 === 0 ? 1.6 : 1}
          opacity={deg % 90 === 0 ? 0.8 : 0.4}
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      {/* needle */}
      <g>
        <path d="M50 18l7 32-7 8-7-8z" fill="currentColor" />
        <path d="M50 82l-7-32 7-8 7 8z" fill="currentColor" opacity="0.35" />
      </g>
      <circle cx="50" cy="50" r="4.5" fill="currentColor" />
    </svg>
  );
}

/** Generic anonymous bust silhouette — stands in for a "photo" on the
 * Wanted posters without needing (or fabricating) an actual portrait. */
export function WantedSilhouette({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="50" cy="36" r="17" fill="currentColor" />
      <path d="M14 92c0-22.1 16.1-34 36-34s36 11.9 36 34" fill="currentColor" />
    </svg>
  );
}

/** An original stylized "devil fruit": a rounded body with a swirl marking,
 * stem and leaf. Not a reproduction of any specific canonical fruit design —
 * shape/pattern/color are invented per use. `locked` adds a wrapped-chain
 * overlay for the one project kept sealed under NDA. */
export function DevilFruitIcon({
  className,
  locked = false,
}: IconProps & { locked?: boolean }) {
  return (
    <svg
      viewBox="0 0 100 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* stem */}
      <path
        d="M50 26c-2-6 0-12 5-16"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* leaf */}
      <path
        d="M55 12c7-6 16-5 19 2-7 5-15 4-19-2z"
        fill="currentColor"
        opacity="0.55"
      />
      {/* body */}
      <path
        d="M50 26c-22 0-36 20-36 46 0 26 15 44 36 44s36-18 36-44c0-26-14-46-36-46z"
        fill="currentColor"
      />
      {/* swirl marking */}
      <path
        d="M50 46c12 0 20 9 20 20s-9 18-19 18-16-7-16-16 6-14 13-14 11 5 11 11"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="66" cy="52" r="3" fill="currentColor" opacity="0.35" />
      {/* gloss highlight */}
      <ellipse cx="36" cy="60" rx="7" ry="12" fill="white" opacity="0.18" />

      {locked && (
        <g stroke="currentColor" strokeLinecap="round">
          <line x1="14" y1="70" x2="86" y2="46" strokeWidth="6" opacity="0.85" />
          <circle cx="30" cy="65" r="4" strokeWidth="2.5" opacity="0.9" fill="none" />
          <circle cx="50" cy="59" r="4" strokeWidth="2.5" opacity="0.9" fill="none" />
          <circle cx="70" cy="53" r="4" strokeWidth="2.5" opacity="0.9" fill="none" />
        </g>
      )}
    </svg>
  );
}

/** An original little pirate ship — hull, mast, two sails, flag, and a
 * carved wave-scroll figurehead (deliberately not the lion figurehead of
 * any specific franchise ship). Used as the clickable "vessel" in the
 * Honors section. */
export function VoyageShip({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 160 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* wake ripples */}
      <path
        d="M6 112c8 4 16 4 24 0s16-4 24 0 16 4 24 0 16-4 24 0 16 4 24 0 16-4 24 0"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* hull */}
      <path
        d="M14 84h132l-14 22c-2 4-6 6-10 6H38c-4 0-8-2-10-6z"
        fill="currentColor"
      />
      {/* deck rail */}
      <rect x="20" y="80" width="120" height="6" rx="2" fill="currentColor" opacity="0.85" />
      {/* portholes */}
      <circle cx="55" cy="96" r="3.2" className="fill-ink" opacity="0.55" />
      <circle cx="80" cy="98" r="3.2" className="fill-ink" opacity="0.55" />
      <circle cx="105" cy="96" r="3.2" className="fill-ink" opacity="0.55" />
      {/* carved wave-scroll figurehead at the bow */}
      <path
        d="M14 84c-7-1-12-7-11-14 5 1 10 5 12 10 1 2 1 3-1 4z"
        fill="currentColor"
        opacity="0.85"
      />

      {/* mast */}
      <rect x="77" y="14" width="5" height="70" rx="2" fill="currentColor" />
      {/* main sail */}
      <path
        d="M82 18c22 3 30 20 27 42-15-3-27-6-27-6z"
        className="fill-foam"
        opacity="0.92"
      />
      {/* fore sail */}
      <path
        d="M77 40c-14 4-19 15-17 30 12-3 17-7 17-7z"
        className="fill-foam"
        opacity="0.78"
      />
      {/* flag */}
      <path d="M82 14l14 4.5-14 4.5z" fill="currentColor" />
    </svg>
  );
}

/** Transponder-snail contact icon: a coiled shell + small body, abstracted. */
export function SnailReceiver({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M70 78c-19 0-33-13-33-30s12-28 27-28c12 0 21 8 21 20 0 10-7 16-16 16-7 0-12-5-12-11 0-5 4-8 8-8"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M18 80c0-14 12-22 27-22 20 0 34 12 34 20"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="16" cy="80" r="5" fill="currentColor" />
      <line x1="30" y1="52" x2="24" y2="40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="23" cy="37" r="3.5" fill="currentColor" />
      <line x1="42" y1="50" x2="40" y2="37" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="40" cy="34" r="3.5" fill="currentColor" />
    </svg>
  );
}

/** A small cannon on wheels — the Arsenal waypoint marker. The cannonball
 * itself is animated separately by the consuming component (it needs to
 * fly independently of this static body). */
export function CannonIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* wheel */}
      <circle cx="38" cy="78" r="15" stroke="currentColor" strokeWidth="4" opacity="0.85" />
      <circle cx="38" cy="78" r="4" fill="currentColor" />
      <line x1="38" y1="63" x2="38" y2="93" stroke="currentColor" strokeWidth="2" opacity="0.5" />
      <line x1="23" y1="78" x2="53" y2="78" stroke="currentColor" strokeWidth="2" opacity="0.5" />

      {/* carriage */}
      <rect x="26" y="58" width="46" height="12" rx="3" fill="currentColor" opacity="0.9" />

      {/* barrel, angled up */}
      <g transform="rotate(-10 40 55)">
        <rect x="30" y="46" width="84" height="20" rx="10" fill="currentColor" />
        <rect x="40" y="44" width="10" height="24" rx="2" fill="currentColor" opacity="0.75" />
        <ellipse cx="112" cy="56" rx="7" ry="10" className="fill-ink" opacity="0.65" />
      </g>
    </svg>
  );
}

/** A small treasure chest — the Treasures waypoint marker. The lid is a
 * separate <g> that swings open on a plain CSS transition driven by the
 * `open` prop (simpler and more robust here than a Motion wrapper, and it
 * still gets caught by the site's reduced-motion CSS rule). */
export function TreasureChestIcon({
  className,
  open = false,
}: IconProps & { open?: boolean }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* body */}
      <rect x="18" y="50" width="64" height="32" rx="4" fill="currentColor" />
      <rect x="46" y="50" width="8" height="32" fill="currentColor" opacity="0.6" />
      <rect x="16" y="78" width="68" height="6" rx="2" fill="currentColor" opacity="0.9" />

      {/* glint, revealed once the lid swings out of the way */}
      <g
        style={{
          opacity: open ? 1 : 0,
          transition: "opacity 0.5s ease 0.15s",
        }}
      >
        <path
          d="M40 58l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z"
          fill="#FFFFFF"
          opacity="0.9"
        />
        <circle cx="61" cy="66" r="2.5" fill="#FFFFFF" opacity="0.8" />
      </g>

      {/* lid, hinged along the back edge */}
      <g
        style={{
          transformOrigin: "50px 50px",
          transform: `rotate(${open ? -40 : 0}deg)`,
          transition: "transform 0.6s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        <path
          d="M16 50 L16 34 Q16 22 30 22 L70 22 Q84 22 84 34 L84 50 Z"
          fill="currentColor"
          opacity="0.92"
        />
        <rect x="44" y="42" width="12" height="9" rx="2" className="fill-ink" opacity="0.7" />
        <circle cx="50" cy="45.5" r="2" className="fill-ink" opacity="0.9" />
      </g>
    </svg>
  );
}
