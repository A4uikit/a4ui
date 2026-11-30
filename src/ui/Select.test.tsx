import { createSignal, For } from 'solid-js'
import { render } from 'solid-js/web'
import { afterEach, describe, expect, it } from 'vitest'

import { Select } from './Select'

interface Item {
  id: string
  name: string
}

describe('Select', () => {
  let dispose: (() => void) | undefined
  afterEach(() => {
    dispose?.()
    document.body.innerHTML = ''
  })

  function mount(items: () => Item[], value: () => string) {
    const host = document.createElement('div')
    document.body.append(host)
    dispose = render(
      () => (
        <Select value={value()} onChange={() => {}} aria-label="Machine">
          <option value="">Pick one…</option>
          <For each={items()}>{(m) => <option value={m.id}>{m.name}</option>}</For>
        </Select>
      ),
      host,
    )
    return host.querySelector('select')!
  }

  it('keeps its value when a refetch recreates the options', () => {
    // A refetch hands back new objects with the same ids: <For> replaces every <option>, and a native
    // <select> whose chosen option is removed falls back to the first one.
    const [items, setItems] = createSignal<Item[]>([
      { id: 'a', name: 'Mill A' },
      { id: 'b', name: 'Mill B' },
    ])
    const select = mount(items, () => 'b')
    expect(select.value).toBe('b')

    const before = select.options[2]
    setItems(items().map((m) => ({ ...m })))
    expect(select.options[2]).not.toBe(before)
    expect(select.value).toBe('b')
  })

  it('selects the value once its option arrives', () => {
    const [items, setItems] = createSignal<Item[]>([])
    const select = mount(items, () => 'b')
    expect(select.value).toBe('')

    setItems([
      { id: 'a', name: 'Mill A' },
      { id: 'b', name: 'Mill B' },
    ])
    expect(select.value).toBe('b')
  })

  it('follows the value when it changes', () => {
    const [value, setValue] = createSignal('a')
    const select = mount(
      () => [
        { id: 'a', name: 'Mill A' },
        { id: 'b', name: 'Mill B' },
      ],
      value,
    )
    expect(select.value).toBe('a')
    setValue('b')
    expect(select.value).toBe('b')
  })
})
