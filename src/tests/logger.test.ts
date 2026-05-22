import { describe, expect, test } from "vitest";
import { logTraces } from "../logger/logger";
import { dispatch, subscribeMiddleware } from "../dispatch/dispatch";

describe("log 테스트", () => {
    const listener = () => { }
    subscribeMiddleware(listener)

    test("액션 전달시 로그가 남아야한다.", () => {
        dispatch({ type: "INIT" })
        expect(logTraces.actions).toContainEqual({ type: "INIT" })
    })
})