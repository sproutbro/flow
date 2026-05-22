export const logTraces: {
    actions: Action[]
    messages: string[]
    state: any[]
} = {
    actions: [],
    state: [],
    messages: []
}

export const trace = {
    action: (action: Action) => logTraces.actions.push(action),
    message: (message: string) => logTraces.messages.push(message),
    state: (state: any) => logTraces.state.push(state)
}