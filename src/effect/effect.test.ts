import { describe, expect, test } from "vitest";
import { createFakePosts, effect } from "./effect";
import { logTraces } from "../logger/logger";

createFakePosts(132)

const prev: AppState = {
    route: { path: "/", query: {} },
}

const next: AppState = {
    route: { path: "/posts", query: { "page": "0" } },
}

describe("effect 테스트", () => {
    test("prev next 비교", () => {
        effect(prev, next)
        const types = logTraces.actions.map(x => x.type)
        expect(types).toEqual(["FETCH_START", "FETCH_SUCCESS"])
    })
})