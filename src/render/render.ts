import nav from "/src/render/template/nav.html?raw"
import home from "/src/render/template/home.html?raw"
import posts from "/src/render/template/posts.html?raw"
import page404 from "/src/render/template/404.html?raw"

const header = document.createElement("header")
const main = document.createElement("main")

export function render(root: HTMLElement, state: any) {
    header.innerHTML = nav
    main.innerHTML = Main(state["route"]?.path)
    root.append(header, main)
}

export function update(_: any, next: any) {
    PostsList(next["posts"])
    main.innerHTML = Main(next["route"])
}

export function Main(route: Route) {
    switch (route.path) {
        case "/":
            return HomeComponent()
        case "/posts":
            return PostsPageComponent()
        default:
            return Page404Component()
    }
}

function HomeComponent() {
    return home
}

function Page404Component() {
    return page404
}

export function PostsPageComponent() {
    return posts
}

export function PostsList(postsState: PostsState) {

}