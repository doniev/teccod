import type { ISelected } from "@/types/service"

interface Props {
    services: ISelected[]
}

export const SelectedServices = ({ services }: Props) => {
    if (services.length === 0) return null

    return (
        <div className="border-t pt-4">
            <h2 className="font-medium mb-2">Выбранные услуги</h2>
            <ul className="space-y-1 text-sm">
                {services.map((service) => (
                    <li key={service.id}>
                        {service.title} x {service.quantity} —{" "}
                        {service.price * service.quantity} ₽
                    </li>
                ))}
            </ul>
        </div>
    )
}
