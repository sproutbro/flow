import { describe, expect, test } from "vitest";
import { dispatch } from "../dispatch/dispatch";
import { logTraces } from "../logger/logger";
import { init } from "../helper";

function getActionFlow() {
    return logTraces.actions
        .map(x => x.type)
}

describe("dispatch 테스트", () => {
    init()
    test("INIT=>ROUTE_CHANGED", () => {
        dispatch({ type: "INIT" })
        expect(
            getActionFlow()
        ).toEqual([
            "INIT",
            "ROUTE_CHANGED",
        ])
    })
})