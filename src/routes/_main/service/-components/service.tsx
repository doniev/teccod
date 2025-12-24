import { servicesList } from "@/data/services"
import type { IService } from "@/types/service"
import { useReducer } from "react"
import { SelectedServices } from "./selected-services"
import { ServiceCard } from "./service-card"
import { TotalBlock } from "./total-block"

type ISelectedItem = IService & { quantity: number }

type State = {
    selected: ISelectedItem[]
}

type Action = { type: "ADD_SERVICE"; payload: IService }

const initialState: State = {
    selected: [],
}

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case "ADD_SERVICE": {
            const existing = state.selected.find(
                (s) => s.id === action.payload.id,
            )
            if (existing) {
                return {
                    ...state,
                    selected: state.selected.map((s) =>
                        s.id === action.payload.id ?
                            { ...s, quantity: s.quantity + 1 }
                        :   s,
                    ),
                }
            } else {
                return {
                    ...state,
                    selected: [
                        ...state.selected,
                        { ...action.payload, quantity: 1 },
                    ],
                }
            }
        }
        default:
            return state
    }
}

export const Service = () => {
    const [state, dispatch] = useReducer(reducer, initialState)

    const handleAdd = (service: IService) => {
        dispatch({ type: "ADD_SERVICE", payload: service })
    }

    return (
        <div className="max-w-xl mx-auto p-4 space-y-6">
            <h1 className="text-xl font-semibold">Дополнительные услуги</h1>

            <div className="space-y-3">
                {servicesList.map((service) => (
                    <ServiceCard
                        key={service.id}
                        service={service}
                        onAdd={handleAdd}
                    />
                ))}
            </div>

            <SelectedServices services={state.selected} />
            <TotalBlock services={state.selected} />
        </div>
    )
}
