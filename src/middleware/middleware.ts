import { dispatch } from "../dispatch/dispatch"
import { parseLocation } from "../route/route"

export const middleware = (action: Action) => {
    if (action.type === "INIT") {
        dispatch({ type: "ROUTE_CHANGED", payload: parseLocation() })
    }

    if (action.type === "NAVIGATE") {
        history.pushState(null, "", action.payload)
        dispatch({ type: "ROUTE_CHANGED", payload: parseLocation() })
    }
}
