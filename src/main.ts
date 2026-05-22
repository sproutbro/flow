import { eventBinds } from "./bind/bindEvents";
import { dispatch } from "./dispatch/dispatch";
import { init } from "./helper";
import { render } from "./render/render";
import { getState } from "./store/store";

init()
dispatch({ type: "INIT" })

const app = document.getElementById("app")!
render(app, getState())
eventBinds(app, dispatch)