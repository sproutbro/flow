import { dispatch } from "../dispatch/dispatch"

export function effect(
    prev: any,
    next: any
) {
    if (postsBody(prev, next)) {
        dispatch({ type: "FETCH_START" })
        dispatch({
            type: "FETCH_SUCCESS", payload: findFakePosts(
                Number(next.route.query.page)
            )
        })
    }
}

function postsBody(prev: any, next: any) {
    return (
        next?.route?.path === "/posts" &&
        prev?.route?.query?.page !== next?.route?.query?.page)
        ? true
        : false
}

const fakePosts: Post[] = []

export function createFakePosts(last: number) {
    for (let i = 0; i < last; i++) {
        fakePosts.push({
            id: i,
            title: "title",
            content: "content"
        })
    }
}

export function findFakePosts(page: number) {
    let limit = 10
    let offset = page * limit

    const totalPages = Math.floor(155 / 7)
    const items = fakePosts.filter(post =>
        offset <= post.id && post.id < offset + 10)

    return { page, totalPages, items }
}