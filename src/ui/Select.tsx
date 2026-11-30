// Controlled native <select>.
import type { JSX, ParentProps } from 'solid-js'
import { children, createEffect, splitProps } from 'solid-js'

import { cn } from '../lib/cn'

const SELECT_BASE =
  'w-full rounded-md border border-input bg-background text-foreground px-3 py-2 text-sm outline-none transition-colors a4-field'

interface SelectProps
  extends ParentProps, Omit<JSX.SelectHTMLAttributes<HTMLSelectElement>, 'value' | 'onChange'> {
  value: string
  onChange: (value: string) => void
  class?: string
}

/**
 * Controlled native `<select>`, styled to match the design system. Pass
 * `<option>` elements as children. Not a Kobalte primitive — for a
 * non-native, fully custom dropdown consider building on Kobalte's `Select`
 * directly.
 *
 * @example
 * ```tsx
 * <Select value={country()} onChange={setCountry}>
 *   <option value="mx">Mexico</option>
 *   <option value="us">United States</option>
 * </Select>
 * ```
 */
export function Select(props: SelectProps): JSX.Element {
  const [local, rest] = splitProps(props, ['value', 'onChange', 'class', 'children'])
  let el!: HTMLSelectElement
  // A native <select> silently drops its value when the matching <option> isn't
  // in the DOM: options loaded async, the value set (edit form) before the
  // options mount, or a refetch whose <For> replaces every <option> (the chosen
  // one is removed and the select falls back to the first). `children()`
  // resolves the options into a memo, so this effect re-applies the value
  // whenever EITHER the value or the rendered option nodes change.
  const options = children(() => local.children)
  createEffect(() => {
    const v = local.value ?? ''
    options()
    if (el && el.value !== v) el.value = v
  })
  return (
    <select
      ref={el}
      class={cn(SELECT_BASE, local.class)}
      value={local.value}
      onChange={(ev) => local.onChange(ev.currentTarget.value)}
      {...rest}
    >
      {options()}
    </select>
  )
}
