function bind(
    document: Document,
    values: Record<string, string>
) {
    for (const [k, v] of Object.entries(values)) {
        const el = document.querySelector(`[data-bind="${k}"]`)

        if (!el) continue

        el.textContent = v
    }
}

function slot(
    document: Document,
    key: string,
    render: (parent: Element) => void
) {
    const el = document.querySelector(`[data-slot="${key}"]`)

    if (!el) return

    render(el)
}

function renderList<T>(
    parent: Element,
    items: T[],
    render: (item: T) => Element
) {
    for (const item of items) {
        const el = render(item)
        parent.append(el)
    }
}

export { bind, slot, renderList }