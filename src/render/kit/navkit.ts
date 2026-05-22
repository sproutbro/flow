import { bind, renderList, slot } from "../core"
import template from "/src/template/nav.html?raw"

type Item = {
    label: string
    href: string
}

type Props = {
    brand: string
    items: Item[]
}

export function NavKit({
    brand,
    items
}: Props) {

    const parser = new DOMParser()
    const document = parser.parseFromString(template, "text/html")

    bind(document, { brand })

    slot(document, "items", parent => {
        renderList(parent, items, item => {
            const li = document.createElement("li")
            const a = document.createElement("a")

            a.href = item.href
            a.textContent = item.label

            li.append(a)
            return li
        })
    })

    return document.body.firstElementChild!
}