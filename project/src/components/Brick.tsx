type BrickColor =
  | 'red'
  | 'orange'
  | 'yellow'
  | 'green'
  | 'blue'
  | 'cyan'
  | 'slate';

const brickBg: Record<BrickColor, string> = {
  red: 'bg-brick-red',
  orange: 'bg-brick-orange',
  yellow: 'bg-brick-yellow',
  green: 'bg-brick-green',
  blue: 'bg-brick-blue',
  cyan: 'bg-brick-cyan',
  slate: 'bg-ink-600',
};

/** Top "studs" of a LEGO-style brick, tinted with the brick color. */
function Studs({ color }: { color: BrickColor }) {
  return (
    <div className="flex justify-center gap-2 -mt-3 mb-3" aria-hidden="true">
      {Array.from({ length: 2 }).map((_, i) => (
        <span
          key={i}
          className={`h-2.5 w-5 rounded-t-sm ${brickBg[color]} border border-black/60 border-b-0`}
        />
      ))}
    </div>
  );
}

type BrickProps = {
  children: React.ReactNode;
  color?: BrickColor;
  className?: string;
  hover?: boolean;
};

export function Brick({ children, color = 'slate', className = '', hover = true }: BrickProps) {
  return (
    <div className="flex h-full flex-col">
      <Studs color={color} />
      <div
        className={`relative flex-1 border-2 border-black bg-ink-800 shadow-brick transition-all duration-200 ${
          hover
            ? 'hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brick-lg'
            : ''
        } ${className}`}
      >
        <span
          className={`absolute left-0 top-0 h-1.5 w-1.5 ${brickBg[color]}`}
          aria-hidden="true"
        />
        {children}
      </div>
    </div>
  );
}

export function SectionTitle({
  children,
  color = 'blue',
}: {
  children: React.ReactNode;
  color?: BrickColor;
}) {
  const tagColor: Record<BrickColor, string> = {
    red: 'text-brick-red',
    orange: 'text-brick-orange',
    yellow: 'text-brick-yellow',
    green: 'text-brick-green',
    blue: 'text-brick-blue',
    cyan: 'text-brick-cyan',
    slate: 'text-slate-300',
  };
  return (
    <h2
      className={`font-pixel text-lg sm:text-2xl ${tagColor[color]} drop-shadow-[3px_3px_0_rgba(0,0,0,1)]`}
    >
      {children}
    </h2>
  );
}
