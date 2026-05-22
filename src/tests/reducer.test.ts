import { describe, expect, test } from "vitest";
import { rootReducer, routeReducer, subscribeReducer, postReducer } from "../reducer/reducer";

let state: any = {}
const action: Action = { type: "ROUTE_CHANGED", payload: { path: "/post", query: {} } }
const action2: Action = { type: "FETCH_START" }

describe("redux 테스트", () => {
    subscribeReducer(routeReducer)
    subscribeReducer(postReducer)

    test("reducer 는 액션을 전달받아 상태를 만들어야한다", () => {
        state = rootReducer(state, action)
        expect(state.route.path).toBe("/post")
    })

    test("fetch start를 하면 로딩 트루", () => {
        state = rootReducer(state, action2)
        expect(state.posts.loading).toBe(true)
    })
})

