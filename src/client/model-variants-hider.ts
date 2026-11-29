/**
 * Transparent routing for the host model selector: when `imageInputVariants.hidden`
 * is enabled, variant routes keep the upstream provider/model display names and
 * the browser hides the upstream text-only entries that have a variant twin.
 * Users then see one entry per model — the original name — while the session
 * actually runs on the image-capable variant, so pasted images, history with
 * images, and the built-in `read_image` tool all keep working on text-only
 * models without exposing `(Vision Toolkit)` routes.
 *
 * Current host selectors expose provider and model IDs on each option label.
 * Older selectors embedded only the provider ID in the group title ID.
 * Use those identities and matching display names to hide upstream twins
 * and collapse fully-hidden upstream groups.
 *
 * The hiding decision is purely DOM-local: transparent mode is exactly the
 * case where a variant twin keeps the upstream display name, while explicit
 * mode appends `(Vision Toolkit)` and therefore never matches. No display-config
 * round-trip is needed before the selector can be tidied, so the first paint
 * of an opened menu already shows the merged list instead of flashing the
 * duplicate upstream group.
 * @module dsh-vision-toolkit/model-variants-hider
 */

const VARIANT_PROVIDER_PREFIX = 'vision-toolkit-'

/** Elements we hid and their original inline display value, for restoration. */
const hiddenElements = new Map<HTMLElement, string>()

let active = false
let observer: MutationObserver | undefined
let tidyQueued = false

interface ModelOption {
  button: HTMLElement
  providerId: string | undefined
  modelId: string | undefined
  name: string
}

interface ModelGroup {
  group: HTMLElement
  options: ModelOption[]
}

function modelOptions(group: HTMLElement): ModelOption[] {
  return [...group.querySelectorAll<HTMLElement>('[role="menuitemradio"]')].map(button => {
    const label = button.querySelector<HTMLElement>('[data-provider-id][data-model-id]')
    return {
      button,
      providerId: label?.dataset.providerId || undefined,
      modelId: label?.dataset.modelId || undefined,
      name: (button.title || button.textContent || '').trim(),
    }
  })
}

function providerIdOf(group: HTMLElement, options: readonly ModelOption[]): string | undefined {
  const providerId = options.find(option => option.providerId !== undefined)?.providerId
  if (providerId !== undefined) {
    return options.every(option => option.providerId === providerId && option.modelId !== undefined)
      ? providerId
      : undefined
  }
  // Legacy selectors embedded the provider id in the group's title id.
  const labelledBy = group.getAttribute('aria-labelledby')
  if (labelledBy === null || labelledBy === '') return undefined
  const titleId = document.getElementById(labelledBy)?.id ?? labelledBy
  const reactPrefixed = /^:[^:]+:-(.+)$/u.exec(titleId)
  if (reactPrefixed !== null) return reactPrefixed[1]
  return titleId.replace(/^-/u, '')
}

function twinKey(option: ModelOption): string {
  return JSON.stringify([option.modelId, option.name])
}

function hideElement(element: HTMLElement): void {
  if (!hiddenElements.has(element)) hiddenElements.set(element, element.style.display)
  element.style.display = 'none'
}

function restoreHidden(): void {
  for (const [element, display] of hiddenElements) {
    element.style.display = display
  }
  hiddenElements.clear()
}

/**
 * Hide upstream text-only entries with a matching variant, even when the
 * provider names coincide in transparent mode.
 */
export function tidyModelSelector(): void {
  if (document.querySelector('[role="menu"]') === null) return
  // The host re-renders selectors while sessions stay open; drop bookkeeping
  // for entries that already left the DOM so the map cannot grow unboundedly.
  for (const element of [...hiddenElements.keys()]) {
    if (!element.isConnected) hiddenElements.delete(element)
  }
  const groups = [...document.querySelectorAll<HTMLElement>('[role="menu"] [role="group"]')]
  const byProvider = new Map<string, ModelGroup[]>()
  for (const group of groups) {
    const options = modelOptions(group)
    const provider = providerIdOf(group, options)
    if (provider === undefined) continue
    const modelGroup = { group, options }
    const entries = byProvider.get(provider)
    if (entries === undefined) byProvider.set(provider, [modelGroup])
    else entries.push(modelGroup)
  }

  const shouldHide = new Set<HTMLElement>()
  for (const [provider, providerGroups] of byProvider) {
    if (!provider.startsWith(VARIANT_PROVIDER_PREFIX)) continue
    const upstream = provider.slice(VARIANT_PROVIDER_PREFIX.length)
    const twins = new Set(providerGroups.flatMap(({ options }) =>
      options.filter(option => option.name !== '').map(twinKey)))
    if (twins.size === 0) continue
    for (const { group, options } of byProvider.get(upstream) ?? []) {
      const matched = options.filter(option => twins.has(twinKey(option)))
      if (matched.length === 0) continue
      for (const { button } of matched) shouldHide.add(button)
      // Collapse the whole group only when every model has a variant twin;
      // otherwise a partially matched group keeps its unmatched entries.
      if (matched.length === options.length) shouldHide.add(group)
    }
  }

  // Restore entries whose twin disappeared (e.g. transparent routing was
  // disabled and the wrapper rebuilt with explicit `(Vision Toolkit)` names).
  for (const [element, display] of [...hiddenElements]) {
    if (!shouldHide.has(element)) {
      element.style.display = display
      hiddenElements.delete(element)
    }
  }
  for (const element of shouldHide) hideElement(element)
}

/**
 * Install the transparent-routing integrator. It watches the document for
 * model-selector renderings and re-tidies them whenever the host re-renders.
 * Tidy runs in a microtask (before the browser paints) and is coalesced across
 * the render batch, so opening the selector never shows the upstream twins.
 * @returns the disposer that stops observation and restores hidden entries.
 */
export function installModelVariantsHider(): () => void {
  if (observer !== undefined) {
    // A previous install is still active; a duplicate effect must not tear
    // down the integrator while its original owner still expects it.
    return () => {}
  }
  let disposed = false
  const tidySoon = (): void => {
    if (tidyQueued || disposed) return
    tidyQueued = true
    queueMicrotask(() => {
      tidyQueued = false
      if (disposed) return
      active = true
      tidyModelSelector()
    })
  }

  observer = new MutationObserver(tidySoon)
  observer.observe(document.body, { childList: true, subtree: true })
  active = true
  tidyModelSelector()

  return () => {
    disposed = true
    observer?.disconnect()
    observer = undefined
    tidyQueued = false
    restoreHidden()
    active = false
  }
}

/** Test seam: expose whether the integrator is currently installed. */
export function isModelVariantsHiderActive(): boolean {
  return active
}
