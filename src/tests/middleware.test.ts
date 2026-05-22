import { describe, expect, test } from "vitest"
import { dispatch, subscribeMiddleware } from "../dispatch/dispatch"
import { middleware } from "../middleware/middleware"
import { logTraces } from "../logger/logger"

describe("미들웨어 테스트", () => {
    subscribeMiddleware(middleware)
    test("미들웨어는 액션을 전달받아야한다", () => {
        dispatch({ type: "INIT" })
        expect(logTraces.actions).toContainEqual({ type: "INIT" })
    })
})