export default function LedFace({ state = 'idle' }) {
  const isDone = state === 'done'
  const isWorking = state === 'working'

  return (
    <span
      aria-hidden="true"
      className="inline-flex h-7 w-10 items-center justify-center rounded-[5px] border border-robot-black/25 bg-deep-iron px-1.5"
    >
      <svg viewBox="0 0 32 18" className="h-4 w-7 overflow-visible" fill="none">
        {/* Left dot-matrix eye */}
        <rect
          x="5"
          y={isWorking ? '5' : '4'}
          width="4"
          height={isWorking ? '3' : '5'}
          rx="1"
          className="fill-sky-steel transition-all duration-150"
        />
        {/* Right dot-matrix eye */}
        <rect
          x="23"
          y={isWorking ? '5' : '4'}
          width="4"
          height={isWorking ? '3' : '5'}
          rx="1"
          className="fill-sky-steel transition-all duration-150"
        />
        {/* Mouth: straight pulse line when working, gentle LED curve when idle/done */}
        {isWorking ? (
          <rect x="11" y="13" width="10" height="2" rx="1" className="fill-copper-glow" />
        ) : (
          <path
            d={isDone ? 'M 10 12 Q 16 16.5 22 12' : 'M 11 12.5 Q 16 15 21 12.5'}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className={isDone ? 'text-copper-glow' : 'text-sky-steel'}
          />
        )}
      </svg>
    </span>
  )
}
