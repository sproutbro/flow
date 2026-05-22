export function eventBinds(container: Element, dispatch: Dispatch) {

    container.addEventListener("click", (e) => {
        const target = e.target as HTMLElement

        const action = target.dataset.action

        if (!action) return

        const type = action.toUpperCase()
        const payload = target.dataset.payload

        dispatch({ type, payload } as Action)
    })
}