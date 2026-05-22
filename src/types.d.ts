type AppState = {
    route: Route
}

type Route = {
    path: string,
    query: Record<string, string>
}

type PostsState = {
    items: Post[]
    loading: boolean
    error?: string
    totalPages: number
    page: number
}

type Post = {
    id: number
    title: string
    content: string
}

type Action =
    | { type: "INIT" }
    | { type: "ROUTE_CHANGED", payload: Route }
    | { type: "FETCH_START" }
    | { type: "FETCH_SUCCESS", payload: { items: Post[], page: number, totalPages: number } }
    | { type: "NAVIGATE", payload: string }

type Dispatch = (action: Action) => void