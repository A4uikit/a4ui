// A long list shows its first batch and grows on demand ("Show 20 more" / "Show all"), so a page stays a
// few screens tall however much the data grows. Not numbered pages: on a phone people scroll with a
// finger and never jump to page 7. The list starts over at the first batch when `resetOn` changes (a
// filter). Rows marked recent (`markRecent`) can be pinned first, so a batch never hides what the person
// just created.
//
// Two shapes of one thing: <ShowMore> renders a flat list; createShowMore() hands back the visible slice
// and the footer, for lists that group or lay out the rows themselves (tables by group).
import { type Accessor, type JSX, Index, Show, createEffect, createSignal, on } from 'solid-js'

import { cn } from '../lib/cn'
import { Button } from './Button'
import { VirtualList } from './VirtualList'

// What the person just created or changed, for the rest of the page session. Lists pass
// `pin: (row) => isRecent(row.id)` so those rows come first.
const [recent, setRecent] = createSignal<ReadonlySet<string>>(new Set())

/** Mark a record as just created or changed, so lists that pin with {@link isRecent} show it first. */
export function markRecent(id: string | null | undefined): void {
  if (id) setRecent((s) => new Set(s).add(id))
}

/** Whether {@link markRecent} marked this id in this page session. Reactive. */
export const isRecent = (id: string): boolean => recent().has(id)

/** Rows per batch by default. */
export const SHOW_MORE_BATCH = 20
/** A short batch, for a personal queue worked one at a time (what comes next, 3 at a time). */
export const SHOW_MORE_SHORT_BATCH = 3

/** Footer strings (i18n). */
export interface ShowMoreLabels {
  /** "20 of 151 parts". */
  summary: (shown: number, total: number) => string
  /** "Show 20 more". */
  more: (count: number) => string
  /** "Show all". */
  all: string
}

const defaultLabels = (noun: string): ShowMoreLabels => ({
  summary: (shown, total) => `${shown} of ${total} ${noun}`,
  more: (count) => `Show ${count} more`,
  all: 'Show all',
})

export interface ShowMoreOptions<T> {
  /** Plural noun for the default summary: "20 of 151 parts". */
  noun?: string
  /** Footer strings; override for i18n. */
  labels?: Partial<ShowMoreLabels>
  /** Rows per batch (default {@link SHOW_MORE_BATCH}). */
  batch?: number
  /** When this value changes the list goes back to the first batch. */
  resetOn?: () => unknown
  /** Rows that go first, in their order (e.g. the ones just created: `isRecent`). */
  pin?: (item: T) => boolean
  /** Classes of the footer's buttons (e.g. a 44px touch target). */
  buttonClass?: string
  /** Classes of the footer's "20 of 151" count (e.g. a monospace figure style). */
  summaryClass?: string
}

/**
 * The visible slice of a long list plus its "Show N more · Show all" footer. Use it when the rows are
 * laid out by the caller (a table grouped by project); for a flat list use {@link ShowMore}.
 *
 * @example
 * ```tsx
 * const more = createShowMore(() => parts(), { noun: 'parts', resetOn: () => search() })
 * <For each={more.shown()}>{(p) => <PartRow part={p} />}</For>
 * {more.footer()}
 * ```
 */
export function createShowMore<T>(each: () => readonly T[], o: ShowMoreOptions<T>) {
  const batch = () => o.batch ?? SHOW_MORE_BATCH
  const labels = (): ShowMoreLabels => ({ ...defaultLabels(o.noun ?? 'items'), ...o.labels })
  const ordered = (): readonly T[] => {
    const pin = o.pin
    const xs = each()
    return pin ? [...xs.filter(pin), ...xs.filter((x) => !pin(x))] : xs
  }
  const [limit, setLimit] = createSignal(batch())
  createEffect(
    on(
      () => o.resetOn?.(),
      () => setLimit(batch()),
      { defer: true },
    ),
  )
  const shown = () => ordered().slice(0, limit())
  const rest = () => each().length - shown().length
  const footer = (): JSX.Element => (
    <Show when={rest() > 0}>
      <div
        class="flex flex-wrap items-center gap-2 py-2 text-sm text-muted-foreground"
        data-testid="show-more"
      >
        <span class={cn('me-auto tabular-nums', o.summaryClass)}>
          {labels().summary(shown().length, each().length)}
        </span>
        <Button variant="outline" class={o.buttonClass} onClick={() => setLimit((n) => n + batch())}>
          {labels().more(Math.min(batch(), rest()))}
        </Button>
        <Show when={rest() > batch()}>
          <Button variant="ghost" class={o.buttonClass} onClick={() => setLimit(each().length)}>
            {labels().all}
          </Button>
        </Show>
      </div>
    </Show>
  )
  return { shown, footer }
}

/** Render "all" through a {@link VirtualList} once the list is long. */
export interface ShowMoreVirtualize {
  /** Estimated row height in px. */
  estimateSize: number
  /** Scroll-container classes; MUST constrain its height (e.g. "max-h-[70vh]"). */
  class: string
  /** Rows shown from which it virtualizes (default 100). */
  threshold?: number
}

export interface ShowMoreProps<T> extends ShowMoreOptions<T> {
  each: readonly T[]
  /** Once more than `threshold` rows are shown, only the visible ones are mounted. */
  virtualize?: ShowMoreVirtualize
  children: (item: Accessor<T>, index: number) => JSX.Element
}

/**
 * A flat list that shows its first batch and a "Show N more · Show all" footer.
 *
 * @example
 * ```tsx
 * <ShowMore each={orders()} noun="orders" pin={(o) => isRecent(o.id)}>
 *   {(o) => <OrderCard order={o()} />}
 * </ShowMore>
 * ```
 */
export function ShowMore<T>(props: ShowMoreProps<T>): JSX.Element {
  const more = createShowMore(() => props.each, props)
  const virtual = () => {
    const v = props.virtualize
    return v && more.shown().length > (v.threshold ?? 100) ? v : undefined
  }
  return (
    <>
      <Show when={virtual()} fallback={<Index each={more.shown()}>{props.children}</Index>}>
        {(v) => (
          <VirtualList each={more.shown() as T[]} estimateSize={v().estimateSize} class={v().class} measure>
            {(item, index) => props.children(() => item, index())}
          </VirtualList>
        )}
      </Show>
      {more.footer()}
    </>
  )
}
