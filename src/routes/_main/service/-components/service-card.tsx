import type { IService } from "@/types/service"

interface Props {
    service: IService
    onAdd: (service: IService) => void
}

export const ServiceCard = ({ service, onAdd }: Props) => {
    return (
        <div
            className="
                border rounded-lg p-4 flex flex-col xs:flex-row gap-4 justify-between xs:items-center
                transition-transform duration-200
                hover:shadow-lg hover:scale-[1.02]
                bg-white dark:bg-gray-800
            "
        >
            <div>
                <h3 className="font-medium text-gray-800 dark:text-gray-100">
                    {service.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    {service.price} ₽
                </p>
            </div>

            <button
                onClick={() => onAdd(service)}
                className="
                    bg-blue-600 text-white px-4 py-2 rounded-md text-sm w-full xs:w-auto
                    transition-colors duration-150
                    hover:bg-blue-700
                    focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1
                    active:bg-blue-800
                "
            >
                Добавить
            </button>
        </div>
    )
}
