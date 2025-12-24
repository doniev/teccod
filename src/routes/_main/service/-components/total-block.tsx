import type { ISelected } from "@/types/service"

interface Props {
    services: ISelected[]
}

export const TotalBlock = ({ services }: Props) => {
    const total = services.reduce(
        (acc, service) => acc + service.price * service.quantity,
        0,
    )

    if (services.length === 0) return null

    return (
        <div className="border rounded-lg p-4 flex flex-col xs:flex-row gap-4 justify-between xs:items-center">
            <div>
                <p className="text-sm text-gray-500">Итого</p>
                <p className="font-semibold">{total} ₽</p>
            </div>

            <button className="w-full xs:w-auto bg-green-600 text-white px-4 py-2 rounded-md">
                Оформить заказ
            </button>
        </div>
    )
}
