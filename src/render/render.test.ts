import { describe, expect, test } from "vitest";
import { PostsList, PostsPageComponent } from "./render";
import { dispatch } from "../dispatch/dispatch";
import { createFakePosts, findFakePosts } from "../effect/effect";

// 상태를 전달받는다
const route: Route = { path: "/posts", query: { "page": "1" } }
const state: any = {
    route
}

createFakePosts(168)
const findPosts = findFakePosts(2)
const postsState: PostsState = { items: findPosts.items, totalPages: findPosts.totalPages, page: 2, loading: false }


describe("랜더 테스트", () => {
    test("", () => {

        const d = PostsPageComponent()

        const list = PostsList(postsState)

        expect(1).toBe(1)
    })
})