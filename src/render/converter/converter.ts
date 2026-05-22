export function converter({ route }: any) {


    main(route)
}

function main(route: any) {
    switch (route?.path) {
        case "/":
            return ""
        case "/posts":
            return ""
        default:
            return;
    }
}