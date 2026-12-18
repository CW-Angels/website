import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, Maximize2, Minimize2, Play, RotateCcw } from 'lucide-react'
import { IMAGINE_IF_FILM } from '../content/film'
import { prefersReducedMotion } from '../utils/motion'

const PLAY_EVENT = 'ca-film-play'

export default function FilmTheatre({
  film = IMAGINE_IF_FILM,
  idPrefix = 'film-theatre',
  preload = 'metadata',
  captionsAlwaysOn = false,
  expanded,
  onExpandedChange,
  playTrigger = 0,
  endKicker = 'No jargon · No pressure · Free core program',
  endHeading = "Come see what's possible.",
  primaryActionLabel = 'Get the free briefing',
  onPrimaryAction,
  secondaryActionLabel = null,
  onSecondaryAction = null,
  onEndSignup,
}) {
  const { meta, chapters, transcript } = film
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const expandBtnRef = useRef(null)
  const collapseBtnRef = useRef(null)
  const pendingFocusRef = useRef(null)
  const lastTriggerRef = useRef(playTrigger)
  const [started, setStarted] = useState(false)
  const [ended, setEnded] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [transcriptOpen, setTranscriptOpen] = useState(false)

  // Pause this player automatically whenever another FilmTheatre on the page starts playing
  useEffect(() => {
    function handleOtherPlay(e) {
      if (e.detail?.idPrefix === idPrefix) return
      const video = videoRef.current
      if (video && !video.paused) {
        video.pause()
      }
    }
    window.addEventListener(PLAY_EVENT, handleOtherPlay)
    return () => window.removeEventListener(PLAY_EVENT, handleOtherPlay)
  }, [idPrefix])

  // Manage WebVTT captions: always on when captionsAlwaysOn is true (films with no burned-in desktop text),
  // otherwise mobile-only (<768px) so desktop burned-in subtitles never duplicate.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    function syncTrack(shouldShow) {
      const tracks = video.textTracks
      if (!tracks || tracks.length === 0) return
      tracks[0].mode = shouldShow ? 'showing' : 'hidden'
    }

    if (captionsAlwaysOn) {
      syncTrack(true)
      const onLoaded = () => syncTrack(true)
      video.addEventListener('loadedmetadata', onLoaded)
      return () => video.removeEventListener('loadedmetadata', onLoaded)
    }

    if (typeof window.matchMedia !== 'function') return undefined
    const mq = window.matchMedia('(max-width: 767px)')
    const syncMq = () => syncTrack(mq.matches)
    syncMq()
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', syncMq)
      return () => mq.removeEventListener('change', syncMq)
    }
    return undefined
  }, [captionsAlwaysOn, meta.captionsVtt])

  // Restore keyboard focus deterministically after Expand/Collapse transitions
  useEffect(() => {
    const pending = pendingFocusRef.current
    if (!pending) return
    pendingFocusRef.current = null
    if (pending === 'collapse' && expanded) {
      collapseBtnRef.current?.focus({ preventScroll: true })
    } else if (pending === 'expand' && !expanded) {
      expandBtnRef.current?.focus({ preventScroll: true })
    }
  }, [expanded])

  // Support external play requests (e.g., jumping from Hero end screen to Kitchen Table)
  const startOrExpandPlayRef = useRef(null)
  startOrExpandPlayRef.current = startOrExpandPlay
  useEffect(() => {
    if (playTrigger > lastTriggerRef.current) {
      lastTriggerRef.current = playTrigger
      startOrExpandPlayRef.current?.(0)
    }
  }, [playTrigger])

  function handleTheatreKeyDown(e) {
    if (expanded && e.key === 'Escape') {
      e.stopPropagation()
      pendingFocusRef.current = 'expand'
      onExpandedChange(false)
    }
  }

  function activeChapterIndex() {
    let idx = 0
    for (let i = 0; i < chapters.length; i += 1) {
      if (currentTime >= chapters[i].time) idx = i
    }
    return idx
  }

  function startOrExpandPlay(seekSeconds = null) {
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: { idPrefix } }))
    setEnded(false)
    setStarted(true)

    const video = videoRef.current
    if (video) {
      if (typeof seekSeconds === 'number') {
        video.currentTime = seekSeconds
        setCurrentTime(seekSeconds)
      }
      // Call play() synchronously inside the user gesture so browsers never block playback
      video.play().catch(() => {})
    }

    if (!expanded) {
      pendingFocusRef.current = 'collapse'
      onExpandedChange(true)
    } else {
      window.setTimeout(() => {
        collapseBtnRef.current?.focus({ preventScroll: true })
      }, 40)
    }

    window.setTimeout(() => {
      containerRef.current?.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      })
    }, 30)
  }

  function handleCollapse() {
    pendingFocusRef.current = 'expand'
    onExpandedChange(false)
  }

  function handleExpand() {
    pendingFocusRef.current = 'collapse'
    onExpandedChange(true)
    window.setTimeout(() => {
      containerRef.current?.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      })
    }, 30)
  }

  function seekTo(seconds) {
    if (!started || !expanded) {
      startOrExpandPlay(seconds)
      return
    }
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: { idPrefix } }))
    setEnded(false)
    const video = videoRef.current
    if (video) {
      video.currentTime = seconds
      setCurrentTime(seconds)
      video.play().catch(() => {})
    }
  }

  const activeIdx = activeChapterIndex()
  const primaryHandler = onPrimaryAction || onEndSignup
  const expandedColsClass =
    chapters.length <= 6 ? 'lg:grid-cols-6' : 'lg:grid-cols-8'

  return (
    <div
      id={`${idPrefix}-container`}
      ref={containerRef}
      onKeyDown={handleTheatreKeyDown}
      className="scroll-mt-[114px]"
    >
      <div className="overflow-hidden rounded-[12px] border border-blue-hairline bg-deep-iron">
        {/* Persistent control bar once playback starts or theatre expands */}
        {(expanded || started) && (
          <div className="flex items-center justify-between border-b border-chassis-ivory/15 bg-deep-iron px-4 py-2.5 text-chassis-ivory">
            <div className="flex items-center gap-3 text-[12px] tracking-[0.06em] uppercase text-chassis-ivory/90">
              <span>{meta.title}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{meta.durationLabel}</span>
            </div>
            {expanded ? (
              <button
                ref={collapseBtnRef}
                type="button"
                aria-label={`Collapse ${meta.title} theatre`}
                onClick={handleCollapse}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-[6px] border border-chassis-ivory/30 px-3 py-1 text-[13px] text-chassis-ivory transition-colors hover:border-copper-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-steel"
              >
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                Collapse
              </button>
            ) : (
              <button
                ref={expandBtnRef}
                type="button"
                aria-label={`Expand ${meta.title} theatre`}
                onClick={handleExpand}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-[6px] border border-chassis-ivory/30 px-3 py-1 text-[13px] text-chassis-ivory transition-colors hover:border-copper-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-steel"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                Expand theatre
              </button>
            )}
          </div>
        )}

        <div className="relative aspect-video w-full bg-deep-iron">
          <video
            key={`${meta.videoWebm}-${meta.videoMp4}`}
            ref={videoRef}
            className="h-full w-full object-cover"
            controls={started && !ended}
            playsInline
            preload={preload}
            poster={meta.posterJpg}
            onPlay={() => {
              window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: { idPrefix } }))
              setStarted(true)
              setEnded(false)
            }}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onEnded={() => setEnded(true)}
            aria-label={meta.ariaLabel || `Clockwork Angels ${meta.title} film`}
          >
            {meta.videoWebm && <source src={meta.videoWebm} type="video/webm" />}
            <source src={meta.videoMp4} type="video/mp4" />
            <track
              kind="captions"
              src={meta.captionsVtt}
              srcLang="en"
              label="English"
              default={captionsAlwaysOn}
            />
          </video>

          {!started && (
            <button
              type="button"
              onClick={() => startOrExpandPlay()}
              aria-label={`Play the ${meta.title} film (${meta.durationLabel})`}
              className="group absolute inset-0 flex cursor-pointer items-center justify-center bg-deep-iron/10 transition-colors hover:bg-deep-iron/20 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-sky-steel"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-chassis-ivory/45 bg-robot-black text-chassis-ivory transition-transform duration-150 group-hover:scale-105 group-hover:bg-burnt-rust motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
              </span>
              <span className="absolute bottom-3 left-3 rounded-[4px] border border-blue-hairline bg-blue-mist/95 px-2.5 py-1 text-[12px] tracking-[0.02em] text-deep-iron tabular-nums">
                Watch &ldquo;{meta.title}&rdquo; · {meta.durationLabel}
              </span>
            </button>
          )}

          {ended && (
            <div
              role="region"
              aria-label={`${meta.title} film finished`}
              className="absolute inset-0 flex flex-col items-center justify-center bg-blue-mist/96 px-6 py-8 text-center"
            >
              <p className="text-[12px] uppercase tracking-[0.08em] text-deep-steel">
                {endKicker}
              </p>
              <h2 className="mt-2 text-[26px] font-semibold tracking-[-0.025em] text-deep-iron sm:text-[34px]">
                {endHeading}
              </h2>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                {primaryHandler && (
                  <button
                    type="button"
                    onClick={primaryHandler}
                    className="btn-primary inline-flex min-h-[44px] cursor-pointer items-center gap-2 px-5 py-2.5 text-[14px]"
                  >
                    {primaryActionLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                {secondaryActionLabel && onSecondaryAction && (
                  <button
                    type="button"
                    onClick={onSecondaryAction}
                    className="btn-secondary inline-flex min-h-[44px] cursor-pointer items-center gap-2 px-5 py-2.5 text-[14px]"
                  >
                    {secondaryActionLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label={`Watch "${meta.title}" again`}
                  onClick={() => startOrExpandPlay(0)}
                  className="btn-ghost inline-flex min-h-[44px] cursor-pointer items-center gap-2 px-4 py-2.5 text-[14px]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Watch again
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Chapter rail visible once playback starts or theatre is expanded */}
        {(started || expanded) && (
          <div className="border-t border-chassis-ivory/15 bg-deep-iron px-3 py-3 sm:px-4">
            <div
              role="group"
              aria-label={`${meta.title} film chapters`}
              className={`grid grid-cols-2 gap-1.5 sm:grid-cols-3 ${
                expanded ? expandedColsClass : ''
              }`}
            >
              {chapters.map((chap, idx) => {
                const isActive = idx === activeIdx
                return (
                  <button
                    key={chap.id}
                    type="button"
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => seekTo(chap.time)}
                    className={`cursor-pointer rounded-[4px] border px-2.5 py-1.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-steel ${
                      isActive
                        ? 'border-copper-glow bg-robot-black text-chassis-ivory'
                        : 'border-chassis-ivory/20 bg-transparent text-chassis-ivory/85 hover:border-chassis-ivory/45 hover:text-chassis-ivory'
                    }`}
                  >
                    <span
                      className={`block text-[11px] tabular-nums ${
                        isActive ? 'text-copper-glow' : 'text-chassis-ivory/70'
                      }`}
                    >
                      {chap.num}
                    </span>
                    <span className="mt-0.5 block truncate text-[12px]">{chap.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Expandable plain-text transcript */}
      <details
        open={transcriptOpen}
        onToggle={(e) => setTranscriptOpen(e.currentTarget.open)}
        className="mt-2.5 rounded-[8px] border border-blue-hairline bg-chassis-ivory px-4 py-2.5"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between text-[13px] text-deep-steel select-none hover:text-burnt-rust focus-visible:rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-robot-blue">
          <span>
            Read &ldquo;{meta.title}&rdquo; transcript ({meta.durationLabel}) · Click any line to
            jump
          </span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-150 ${
              transcriptOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </summary>
        <ol className="mt-3 space-y-2 border-t border-blue-hairline pt-3">
          {transcript.map((line) => (
            <li key={line.id} className="flex items-baseline gap-3 text-[14px]">
              <button
                type="button"
                aria-label={`Jump film to ${line.time}: ${line.text}`}
                onClick={() => seekTo(line.start)}
                className="shrink-0 cursor-pointer rounded-[4px] border border-blue-hairline bg-blue-wash px-2 py-0.5 text-[12px] text-deep-steel tabular-nums hover:border-burnt-rust hover:text-burnt-rust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-robot-blue"
              >
                {line.time}
              </button>
              <span className="leading-[1.5] text-robot-black/90">{line.text}</span>
            </li>
          ))}
        </ol>
      </details>
    </div>
  )
}
