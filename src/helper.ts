import { subscribeMiddleware } from "./dispatch/dispatch"
import { effect } from "./effect/effect"
import { middleware } from "./middleware/middleware"
import { routeReducer, subscribeReducer, postReducer } from "./reducer/reducer"
import { update } from "./render/render"
import { subscribe } from "./store/store"

export const actions = {
    "INIT": { type: "INIT" },
    "FETCH_START": { type: "FETCH_START" }
}

export function init() {
    subscribeMiddleware(middleware)
    subscribeReducer(routeReducer)
    subscribeReducer(postReducer)
    subscribe(effect)
    subscribe(update)
}