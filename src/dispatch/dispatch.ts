import { trace } from "../logger/logger"
import { notify } from "../store/store"
const middlewares: Function[] = []

export function subscribeMiddleware(middleware: Function, message?: string) {
    message ? trace.message(message) : trace.message("미들웨어 등록")
    middlewares.push(middleware)
}

export function dispatch(action: Action) {
    trace.action(action)
    middlewares.forEach(m => m(action))
    notify(action)
}