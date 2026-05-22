type Reducer = (state: any, action: any) => any

const reducers: Reducer[] = []
export function subscribeReducer(r: Reducer) {
    reducers.push(r)
}

export function rootReducer(state: any, action: Action) {
    let prev = state
    for (const r of reducers) { prev = r(prev, action) }
    return prev
}

export function routeReducer(state: any, action: Action): any {
    switch (action.type) {
        case "ROUTE_CHANGED": return {
            ...state,
            route: action.payload
        }
        default:
            return state
    }
}

export function postReducer(state: any, action: Action): any {
    switch (action.type) {
        case "FETCH_START": return {
            ...state,
            posts: {
                ...state.ui,
                loading: true
            }
        }

        case "FETCH_SUCCESS": return {
            ...state,
            posts: {
                items: action.payload.items,
                totalPages: action.payload.totalPages,
                page: action.payload.page,
                loading: false
            }
        }
        default:
            return state
    }
}