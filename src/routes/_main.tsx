import { createFileRoute, Outlet } from "@tanstack/react-router"
import MainLayout from "./-main"

export const Route = createFileRoute("/_main")({
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <MainLayout>
            <Outlet />
        </MainLayout>
    )
}
