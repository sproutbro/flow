export function parseLocation(): Route {
    const url = new URL(location.href)
    const query: Record<string, string> = {}
    url.searchParams.forEach((value, key) => {
        query[key] = value
    })
    return { path: url.pathname, query }
}

export function parseString(path: string, query = {}): Route {
    return { path, query }
}