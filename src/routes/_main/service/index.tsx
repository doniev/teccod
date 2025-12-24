import { createFileRoute } from "@tanstack/react-router"
import { Service } from "./-components/service"

export const Route = createFileRoute("/_main/service/")({
    component: Service,
})
