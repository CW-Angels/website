import { useEffect, useState } from 'react'
import { ArrowRight, Check, Clock, Copy, Printer, RotateCcw, Scissors } from 'lucide-react'
import { DEFAULT_SELECTED_TASKS, WEEK_TASKS } from '../content/helpers'
import { prefersReducedMotion } from '../utils/motion'
import LedFace from './LedFace'

const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI']

export default function WeekLabSection({ onOpenNotebookTask }) {
  const [selectedIds, setSelectedIds] = useState(DEFAULT_SELECTED_TASKS)
  const [hoursMode, setHoursMode] = useState(false)
  const [hoursMap, setHoursMap] = useState({})
  const [knifed, setKnifed] = useState(false)
  const [railState, setRailState] = useState('idle')
  const [copyStatus, setCopyStatus] = useState('idle') // 'idle' | 'copied' | 'failed'
  const [copyFeedback, setCopyFeedback] = useState('')
  const [copyCount, setCopyCount] = useState(0)

  useEffect(() => {
    if (railState !== 'working') return undefined
    const timer = window.setTimeout(() => {
      setRailState('done')
    }, 360)
    return () => window.clearTimeout(timer)
  }, [railState])

  useEffect(() => {
    if (!copyFeedback) return undefined
    const timer = window.setTimeout(() => {
      setCopyFeedback('')
      setCopyStatus('idle')
    }, 3200)
    return () => window.clearTimeout(timer)
  }, [copyFeedback, copyCount])

  const selectedTasks = WEEK_TASKS.filter((t) => selectedIds.includes(t.id))

  function toggleTask(id) {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id)
      }
      return [...prev, id]
    })
  }

  function updateTaskHours(id, rawVal) {
    if (rawVal === '') {
      setHoursMap((prev) => {
        const next = { ...prev }
        delete next[id]
        return next
      })
      return
    }
    const parsed = Math.max(0, Math.min(20, Math.round(Number(rawVal) || 0)))
    setHoursMap((prev) => ({ ...prev, [id]: parsed }))
  }

  function handleToggleHoursMode() {
    setHoursMode((prev) => !prev)
  }

  function handleImagineIf() {
    if (selectedTasks.length === 0) return
    if (knifed) {
      setKnifed(false)
      setRailState('idle')
      return
    }
    setKnifed(true)
    setRailState(prefersReducedMotion() ? 'done' : 'working')
  }

  // Build 40-cell allocation strictly from visitor-entered hours (never pre-filled)
  const totalEnteredHours = selectedTasks.reduce(
    (sum, task) => sum + (Number.isFinite(hoursMap[task.id]) ? hoursMap[task.id] : 0),
    0,
  )

  const cellEntries = []
  selectedTasks.forEach((task) => {
    const hrs = Number.isFinite(hoursMap[task.id]) ? hoursMap[task.id] : 0
    for (let i = 0; i < hrs; i += 1) {
      cellEntries.push({
        taskId: task.id,
        shortLabel: task.shortLabel,
        isFirstOfBlock: i === 0,
      })
    }
  })

  const gridCells = Array.from({ length: 40 }, (_, index) => {
    const dayCol = Math.floor(index / 8)
    const hourRow = index % 8
    return {
      index,
      dayCol,
      hourRow,
      entry: cellEntries[index] || null,
    }
  })

  const rowMajorCells = []
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 5; c += 1) {
      rowMajorCells.push(gridCells[c * 8 + r])
    }
  }

  const overflowHours = Math.max(0, totalEnteredHours - 40)

  async function handleCopyStartingList() {
    if (selectedTasks.length === 0) return
    const lines = [
      'Clockwork Angels — My Starting List',
      '-----------------------------------',
      ...selectedTasks.map(
        (task, idx) =>
          `${idx + 1}. ${task.label}\n   Try tonight: ${task.tryTonight}\n   Workshop topic: ${task.workshopTopic}`,
      ),
    ]
    if (hoursMode && totalEnteredHours > 0) {
      lines.splice(2, 0, `Your entered weekly admin estimate: ${totalEnteredHours} hours`, '')
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      setCopyStatus('copied')
      setCopyFeedback('Starting list copied to clipboard.')
      setCopyCount((c) => c + 1)
    } catch {
      setCopyStatus('failed')
      setCopyFeedback('Could not copy automatically. Use Print starting list or select the text.')
      setCopyCount((c) => c + 1)
    }
  }

  return (
    <section
      id="how-it-works"
      className="scroll-mt-[108px] border-b border-blue-hairline py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div data-print-hide="true">
          {/* Swiss hairline header + giant numeral anchor */}
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-blue-hairline pb-4">
            <p className="text-[12px] tracking-[0.08em] uppercase text-burnt-rust">
              01 · Give Me My Week Back · Interactive Lab
            </p>
            <p className="text-[12px] tracking-[0.08em] uppercase text-deep-steel">
              {hoursMode ? '1 CELL = 1 HR · YOUR ESTIMATE' : 'QUALITATIVE MAP · NOT TO SCALE'}
            </p>
          </div>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-baseline gap-4">
                <span
                  className="text-[88px] leading-[0.88] font-semibold tracking-[-0.04em] text-deep-iron tabular-nums sm:text-[112px]"
                  aria-hidden="true"
                >
                  40
                </span>
                <div className="text-[12px] leading-[1.4] tracking-[0.08em] uppercase text-deep-steel">
                  Hours / week
                  <br />
                  One lean team
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <h2 className="text-[32px] leading-[1.08] font-semibold tracking-[-0.03em] text-deep-iron sm:text-[42px]">
                Pick what eats your week, then see where a small team of AI helpers steps in.
              </h2>
              <p className="mt-3 max-w-[660px] text-[17px] leading-[1.52] text-robot-black/85">
                Toggle the everyday non-sensitive tasks crowding out your mission. We never guess or
                promise saved hours—instead, see how written playbooks handle first drafts while
                nothing goes out without your OK and sensitive data stays human work.
              </p>
            </div>
          </div>
        </div>

        {/* Main 12-column Interactive Lab */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 print:mt-0 print:block">
          {/* Left 7 cols: Task selector + 5x8 / Qualitative Week Grid (hidden in print handout) */}
          <div
            data-print-hide="true"
            className="rounded-[12px] border border-blue-hairline bg-chassis-ivory p-5 sm:p-6 lg:col-span-7"
          >
            <fieldset>
              <legend className="text-[13px] font-semibold tracking-[0.04em] uppercase text-deep-steel">
                1. Choose what pulls you away from the work
              </legend>
              <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                {WEEK_TASKS.map((task) => {
                  const checked = selectedIds.includes(task.id)
                  return (
                    <div
                      key={task.id}
                      className={`flex items-center justify-between gap-2 rounded-[8px] border px-3 py-2.5 transition-colors ${
                        checked
                          ? knifed
                            ? 'border-copper-glow bg-apricot-wash'
                            : 'border-robot-black bg-blue-wash'
                          : 'border-blue-hairline bg-blue-mist/60'
                      }`}
                    >
                      <label className="flex flex-1 cursor-pointer items-center gap-2.5 text-[14px] text-robot-black select-none">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleTask(task.id)}
                          className="h-4 w-4 shrink-0 cursor-pointer accent-robot-black"
                        />
                        <span>{task.shortLabel}</span>
                      </label>

                      {hoursMode && checked && (
                        <div className="flex items-center gap-1.5">
                          <label htmlFor={`hrs-${task.id}`} className="sr-only">
                            Estimated weekly hours for {task.shortLabel}
                          </label>
                          <input
                            id={`hrs-${task.id}`}
                            type="number"
                            min="0"
                            max="20"
                            inputMode="numeric"
                            placeholder="—"
                            value={hoursMap[task.id] ?? ''}
                            onChange={(e) => updateTaskHours(task.id, e.target.value)}
                            className="ca-input w-14 px-2 py-1 text-right text-[13px] tabular-nums"
                          />
                          <span className="text-[12px] text-deep-steel">hrs</span>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </fieldset>

            {/* Controls bar */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-blue-hairline py-4">
              <button
                type="button"
                aria-pressed={hoursMode}
                onClick={handleToggleHoursMode}
                className="btn-blue-surface inline-flex min-h-[40px] cursor-pointer items-center gap-2 px-3.5 py-2 text-[13px]"
              >
                <Clock className="h-3.5 w-3.5 text-deep-steel" aria-hidden="true" />
                {hoursMode ? 'Hide hours (qualitative view)' : 'Add your hours (optional)'}
              </button>

              <button
                type="button"
                disabled={selectedTasks.length === 0}
                onClick={handleImagineIf}
                className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 px-4 py-2 text-[14px] disabled:cursor-not-allowed disabled:opacity-50 ${
                  knifed ? 'btn-ghost' : 'btn-secondary'
                }`}
              >
                {knifed ? (
                  <>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Reset week
                  </>
                ) : (
                  <>
                    <Scissors className="h-4 w-4" aria-hidden="true" />
                    But imagine if…
                  </>
                )}
              </button>
            </div>

            {/* Week visualization */}
            <div className="mt-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[12px] tracking-[0.06em] uppercase text-deep-steel">
                <span>
                  {hoursMode
                    ? 'Mon–Fri · 40-Hour Sheet (Your Estimate)'
                    : 'Your Week · Equal-Size Priority Strip'}
                </span>
                {hoursMode ? (
                  <span className="tabular-nums text-robot-black/85">
                    {totalEnteredHours > 0
                      ? `You entered ${totalEnteredHours} of 40 hours`
                      : 'Enter your rough hours above'}
                  </span>
                ) : (
                  <span>Not to scale</span>
                )}
              </div>

              {selectedTasks.length === 0 ? (
                <div className="rounded-[8px] border border-dashed border-grid-steel bg-blue-mist p-6 text-center text-[14px] text-deep-steel">
                  Select at least one admin task above to map your week.
                </div>
              ) : !hoursMode ? (
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {selectedTasks.map((task) => (
                    <div
                      key={task.id}
                      className={`relative overflow-hidden rounded-[6px] border px-4 py-3.5 transition-colors duration-200 ${
                        knifed
                          ? 'border-2 border-copper-glow bg-apricot-wash text-deep-iron'
                          : 'border-deep-iron bg-deep-iron text-chassis-ivory'
                      }`}
                    >
                      {knifed && (
                        <div
                          aria-hidden="true"
                          className="knife-line mb-2 h-[2px] w-full bg-copper-glow"
                        />
                      )}
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-semibold">{task.shortLabel}</span>
                        <span
                          className={`text-[11px] tracking-[0.05em] uppercase ${
                            knifed ? 'text-burnt-rust' : 'text-chassis-ivory/80'
                          }`}
                        >
                          {knifed ? 'Helper drafts · you review' : 'Manual load'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div>
                  <div className="grid grid-cols-5 gap-1.5 text-center text-[11px] tracking-[0.08em] text-deep-steel">
                    {DAYS.map((day) => (
                      <div key={day} className="pb-1">
                        {day}
                      </div>
                    ))}
                  </div>
                  <div
                    role="img"
                    aria-label={
                      totalEnteredHours > 0
                        ? `40-hour grid showing ${totalEnteredHours} visitor-entered admin hours`
                        : 'Blank 40-hour weekly grid waiting for your estimates'
                    }
                    className="grid grid-cols-5 gap-1 rounded-[8px] border border-blue-hairline bg-blue-mist p-2"
                  >
                    {rowMajorCells.map((cell) => {
                      const filled = Boolean(cell.entry)
                      if (!filled) {
                        return (
                          <div
                            key={cell.index}
                            className="flex h-7 items-center justify-center rounded-[3px] border border-blue-hairline bg-chassis-ivory/70 text-[10px] text-deep-steel/60"
                          >
                            {knifed && totalEnteredHours > 0 ? '·' : ''}
                          </div>
                        )
                      }
                      return (
                        <div
                          key={cell.index}
                          title={`${cell.entry.shortLabel} (your estimate)`}
                          className={`flex h-7 items-center truncate rounded-[3px] px-1.5 text-[10px] font-semibold transition-colors ${
                            knifed
                              ? 'border border-copper-glow bg-apricot-wash text-burnt-rust'
                              : 'bg-deep-iron text-chassis-ivory'
                          }`}
                        >
                          {cell.entry.isFirstOfBlock ? cell.entry.shortLabel : ''}
                        </div>
                      )
                    })}
                  </div>

                  {overflowHours > 0 && (
                    <div
                      className={`mt-2.5 flex items-center justify-between rounded-[6px] border px-3.5 py-2.5 text-[13px] tabular-nums ${
                        knifed
                          ? 'border-copper-glow bg-apricot-wash text-burnt-rust'
                          : 'border-deep-iron bg-deep-iron text-chassis-ivory'
                      }`}
                    >
                      <span className="font-semibold">
                        Late nights · +{overflowHours} hrs past your 40-hour week
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.06em]">
                        {knifed ? 'Helper drafts · you review' : 'Overflow'}
                      </span>
                    </div>
                  )}

                  {knifed && totalEnteredHours > 0 && (
                    <p className="mt-2.5 text-[13px] text-robot-black/85 tabular-nums">
                      You told us admin takes <strong className="text-deep-iron">{totalEnteredHours}</strong>{' '}
                      of your 40 hours. Orange blocks show where a quiet helper can prepare first
                      drafts—while you review every word.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right 5 cols: Quiet Background Helper Rail + Starting List (sole printed sheet) */}
          <div className="lg:col-span-5">
            <div
              id="starting-list-sheet"
              className="rounded-[12px] border border-copper-border bg-apricot-wash p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-3 border-b border-copper-border pb-3.5">
                <div>
                  <p className="text-[12px] tracking-[0.08em] uppercase text-burnt-rust print:hidden">
                    {knifed ? 'Quiet Background Rail · Active' : 'Your Starting List'}
                  </p>
                  <p className="hidden text-[12px] tracking-[0.08em] uppercase text-burnt-rust print:block">
                    Clockwork Angels · Your Starting List
                  </p>
                  <h3 className="mt-0.5 text-[20px] font-semibold tracking-[-0.02em] text-deep-iron">
                    {knifed
                      ? 'Where small helpers take the first pass'
                      : 'Clockwork Angels · Your starting priorities'}
                  </h3>
                </div>
                <div className="print:hidden">
                  <LedFace state={railState} />
                </div>
              </div>

              {selectedTasks.length === 0 ? (
                <p className="mt-4 text-[14px] leading-[1.55] text-robot-black/80">
                  Check any task on the left to build a tailored starting list you can copy, print,
                  or bring to a live Google Meet workshop.
                </p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {selectedTasks.map((task, idx) => (
                    <li
                      key={task.id}
                      className="rounded-[8px] border border-copper-border bg-chassis-ivory p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-semibold tracking-[0.06em] uppercase text-burnt-rust tabular-nums">
                          {String(idx + 1).padStart(2, '0')} · {task.shortLabel}
                        </span>
                        <span className="text-[11px] text-deep-steel">{task.workshopTopic}</span>
                      </div>

                      {knifed ? (
                        <>
                          <p className="mt-2 text-[14px] leading-[1.5] text-robot-black/90">
                            {task.plainReality}
                          </p>
                          <p className="mt-2 border-t border-copper-border/70 pt-2 text-[13px] leading-[1.48] text-robot-black/85">
                            <strong className="text-deep-iron">Try tonight:</strong> {task.tryTonight}
                          </p>
                          <button
                            type="button"
                            data-print-hide="true"
                            onClick={() => onOpenNotebookTask(task.notebookId)}
                            className="mt-2.5 inline-flex cursor-pointer items-center gap-1 text-[13px] text-deep-steel underline underline-offset-4 hover:text-burnt-rust focus-visible:rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-robot-blue"
                          >
                            See example &amp; prompt
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </>
                      ) : (
                        <>
                          <p
                            data-print-hide="true"
                            className="mt-1.5 text-[14px] leading-[1.5] text-robot-black/80"
                          >
                            Ready in your list — press <strong>&ldquo;But imagine if…&rdquo;</strong>{' '}
                            to see how an AI helper drafts this while you stay in control.
                          </p>
                          <p className="mt-2 hidden text-[13px] leading-[1.48] text-robot-black/85 print:block">
                            <strong className="text-deep-iron">Try tonight:</strong> {task.tryTonight}
                          </p>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {/* Real working Copy + Print controls */}
              <div
                data-print-hide="true"
                className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-copper-border pt-4"
              >
                <button
                  type="button"
                  disabled={selectedTasks.length === 0}
                  onClick={handleCopyStartingList}
                  className="btn-primary inline-flex min-h-[40px] cursor-pointer items-center gap-2 px-3.5 py-2 text-[13px] disabled:opacity-50"
                >
                  {copyStatus === 'copied' ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  Copy starting list
                </button>
                <button
                  type="button"
                  disabled={selectedTasks.length === 0}
                  onClick={() => window.print()}
                  className="btn-ghost inline-flex min-h-[40px] cursor-pointer items-center gap-2 px-3.5 py-2 text-[13px] disabled:opacity-50"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  Print starting list
                </button>
              </div>

              <p
                data-print-hide="true"
                role="status"
                aria-live="polite"
                className="mt-2 min-h-[18px] text-[12px] text-burnt-rust"
              >
                {copyFeedback}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
