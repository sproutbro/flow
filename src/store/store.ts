import { trace } from "../logger/logger"
import { rootReducer } from "../reducer/reducer"

let state: any = {}
export const getState = () => state

const listeners: Function[] = []
export const subscribe = (listener: Function) => {
    listeners.push(listener)
}

export const notify = (action: Action) => {
    trace.state(state)
    const prev = getState()
    state = rootReducer(state, action)
    listeners.forEach(l => l(prev, state))
}