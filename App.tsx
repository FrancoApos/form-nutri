"use client"

import React from "react"
import { useState } from "react"

interface FormData {
  apellido: string
  dni: string
  foods: {
    [key: string]: {
      quantity: string
      frequency: string
      observations: string
    }
  }
}

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    apellido: "",
    dni: "",
    foods: {},
  })

  const foodCategories = [
    {
      name: "Lácteos y Huevos",
      items: [
        "Leche entera",
        "Leche semidescremada",
        "Leche descremada",
        "Yogurt natural",
        "Yogurt con sabor",
        "Quesos de rallar",
        "Queso semiduro",
        "Queso blando",
        "Huevos enteros",
        "Yema",
        "Clara",
      ],
    },
    {
      name: "Carnes y Pescados",
      items: [
        "Carnes grasas (carne molida común, muslos de pollo, cerdo, asado)",
        "Carnes magras (pechuga de pollo, nalga, bola de lomo, lomo de cerdo)",
        "Pescados blancos (merluza, pejerrey)",
        "Pescados azules (sardina, salmón, atún, caballa, trucha)",
      ],
    },
    {
      name: "Vegetales y Frutas",
      items: [
        "Vegetales A (tomate, brócoli, lechuga, rúcula, espinaca, acelga, zapallito verde, berenjena)",
        "Vegetales B (zapallo, zanahoria, cebolla, ajo)",
        "Vegetales C (papa, batata, choclo)",
        "Frutas A (cítricos, manzana, pera, durazno, mango, kiwi, ciruela, ananá, frutilla)",
        "Frutas B (bananas, higo, uvas)",
      ],
    },
    {
      name: "Frutos Secos y Semillas",
      items: [
        "Maní",
        "Frutos secos (almendra, nuez, avellana, pistacho)",
        "Semillas de chía o lino (únicamente trituradas)",
        "Otras semillas (girasol, sésamo, amapola)",
        "Palta",
        "Aceitunas",
      ],
    },
    {
      name: "Aceites y Grasas",
      items: ["Aceite de girasol", "Aceite de oliva extra virgen (en crudo)", "Manteca-margarina", "Crema de leche"],
    },
    {
      name: "Cereales y Legumbres",
      items: [
        "Cereales refinados (harinas blancas, arroz, fideos blancos)",
        "Cereales integrales (arroz yamaní e integral, avena, fideos integrales)",
        "Legumbres (lentejas, arvejas, garbanzos, porotos, soja)",
      ],
    },
    {
      name: "Productos Procesados",
      items: [
        "Productos de copetín (papas fritas, chizitos, palitos salados)",
        "Productos de panadería (facturas, criollos, chipa)",
        "Gaseosa/agua saborizada/jugos industriales",
        "Pan blanco",
        "Pan integral",
      ],
    },
    {
      name: "Azúcares y Dulces",
      items: [
        "Azúcar",
        "Miel",
        "Caramelos/gomitas/chupetines",
        "Dulce de leche",
        "Chocolate",
        "Galletas industriales (saladas y dulces)",
      ],
    },
    {
      name: "Bebidas",
      items: [
        "Agua",
        "Mate",
        "Café",
        "Té negro/verde",
        "Té de hierbas naturales (ej: manzanilla, cedrón, boldo)",
        "Bebidas alcohólicas",
      ],
    },
    {
      name: "Otros",
      items: ["Otro alimento que consideres importante en tu dieta"],
    },
  ]

  const frequencyOptions = [
    { value: "never", label: "Nunca", group: "never" },
    { value: "1-month", label: "1", group: "month" },
    { value: "2-month", label: "2", group: "month" },
    { value: "3-month", label: "3", group: "month" },
    { value: "1-week", label: "1", group: "week" },
    { value: "2-3-week", label: "2-3", group: "week" },
    { value: "4-6-week", label: "4-6", group: "week" },
    { value: "1-day", label: "1", group: "day" },
    { value: "2-3-day", label: "2-3", group: "day" },
    { value: "4-5-day", label: "4-5", group: "day" },
    { value: "6-plus-day", label: "+6", group: "day" },
  ]

  const handleUserInfoChange = (field: "apellido" | "dni", value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleFoodChange = (foodItem: string, field: "quantity" | "frequency" | "observations", value: string) => {
    setFormData((prev) => ({
      ...prev,
      foods: {
        ...prev.foods,
        [foodItem]: {
          ...prev.foods[foodItem],
          [field]: value,
        },
      },
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  try {
    const response = await fetch("https://form-nutri-backend.onrender.com/api/form/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })

    if (!response.ok) {
      throw new Error(`Error del servidor: ${response.statusText}`)
    }

    const data = await response.json()
    console.log("Respuesta del backend:", data)
    alert("Formulario enviado correctamente")
  } catch (error: any) {
    console.error("Error enviando formulario:", error)
    alert(`Error enviando formulario: ${error.message}`)
  }
}


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-4 px-2 sm:py-8 sm:px-4">
      <div className="max-w-7xl mx-auto">
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-xl border border-slate-200 p-4 sm:p-8">
          <div className="text-center mb-8 sm:mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-3 leading-tight">
              Cuestionario de frecuencia alimentaria
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full"></div>
          </div>

          <div className="mb-8 sm:mb-10 p-4 sm:p-6 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl border border-slate-200">
            <h2 className="text-lg font-semibold text-slate-700 mb-4">Información Personal</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4">
              <div>
                <label htmlFor="apellido" className="block text-sm font-medium text-slate-700 mb-2">
                  Apellido:
                </label>
                <input
                  type="text"
                  id="apellido"
                  value={formData.apellido}
                  onChange={(e) => handleUserInfoChange("apellido", e.target.value)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-base transition-colors"
                  required
                />
              </div>
              <div>
                <label htmlFor="dni" className="block text-sm font-medium text-slate-700 mb-2">
                  DNI:
                </label>
                <input
                  type="text"
                  id="dni"
                  value={formData.dni}
                  onChange={(e) => handleUserInfoChange("dni", e.target.value)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-base transition-colors"
                  required
                />
              </div>
            </div>
            <p className="text-sm text-slate-600 italic bg-white/50 p-3 rounded-lg">
              (esta información se utilizará solamente para identificarlos con los formularios)
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
            <table className="w-full border-collapse min-w-[1400px]">
              <thead>
                <tr className="bg-gradient-to-r from-slate-100 to-slate-200">
                  <th className="border-r border-slate-300 px-3 py-4 text-left font-bold text-slate-800 w-48 max-w-48">
                    Alimentos
                  </th>
                  <th className="border-r border-slate-300 px-2 py-4 text-center font-bold text-slate-800 w-24 max-w-24">
                    <div className="flex flex-col items-center">
                      <span className="text-xs">Cantidad</span>
                      <span className="text-xs font-normal text-slate-600 break-words leading-tight">
                        (medida casera/gramos)
                      </span>
                    </div>
                  </th>
                  <th className="border-r border-slate-300 px-2 py-4 text-center font-bold text-slate-800 min-w-[60px]">
                    <div className="flex flex-col items-center">
                      <span className="text-xs">Nunca</span>
                    </div>
                  </th>
                  <th
                    colSpan={3}
                    className="border-r border-slate-300 px-2 py-2 text-center font-bold text-slate-800 bg-emerald-50"
                  >
                    <div className="text-xs">Veces al Mes</div>
                  </th>
                  <th
                    colSpan={3}
                    className="border-r border-slate-300 px-2 py-2 text-center font-bold text-slate-800 bg-blue-50"
                  >
                    <div className="text-xs">Veces a la semana</div>
                  </th>
                  <th
                    colSpan={4}
                    className="border-r border-slate-300 px-2 py-2 text-center font-bold text-slate-800 bg-amber-50"
                  >
                    <div className="text-xs">Veces al día</div>
                  </th>
                  <th className="px-2 py-4 text-center font-bold text-slate-800 min-w-[120px]">
                    <span className="text-xs">Observaciones</span>
                  </th>
                </tr>
                <tr className="bg-gradient-to-r from-slate-50 to-slate-100">
                  <th className="border-r border-slate-300"></th>
                  <th className="border-r border-slate-300"></th>
                  <th className="border-r border-slate-300"></th>
                  <th className="border-r border-slate-300 px-1 py-2 text-center text-xs font-semibold text-slate-700 bg-emerald-50">
                    1
                  </th>
                  <th className="border-r border-slate-300 px-1 py-2 text-center text-xs font-semibold text-slate-700 bg-emerald-50">
                    2
                  </th>
                  <th className="border-r border-slate-300 px-1 py-2 text-center text-xs font-semibold text-slate-700 bg-emerald-50">
                    3
                  </th>
                  <th className="border-r border-slate-300 px-1 py-2 text-center text-xs font-semibold text-slate-700 bg-blue-50">
                    1
                  </th>
                  <th className="border-r border-slate-300 px-1 py-2 text-center text-xs font-semibold text-slate-700 bg-blue-50">
                    2-3
                  </th>
                  <th className="border-r border-slate-300 px-1 py-2 text-center text-xs font-semibold text-slate-700 bg-blue-50">
                    4-6
                  </th>
                  <th className="border-r border-slate-300 px-1 py-2 text-center text-xs font-semibold text-slate-700 bg-amber-50">
                    1
                  </th>
                  <th className="border-r border-slate-300 px-1 py-2 text-center text-xs font-semibold text-slate-700 bg-amber-50">
                    2-3
                  </th>
                  <th className="border-r border-slate-300 px-1 py-2 text-center text-xs font-semibold text-slate-700 bg-amber-50">
                    4-5
                  </th>
                  <th className="border-r border-slate-300 px-1 py-2 text-center text-xs font-semibold text-slate-700 bg-amber-50">
                    +6
                  </th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {foodCategories.map((category, categoryIndex) => (
                  <React.Fragment key={categoryIndex}>
                    <tr>
                      <td
                        colSpan={14}
                        className="bg-gradient-to-r from-emerald-50 to-teal-50 border-t-2 border-emerald-200 px-3 py-3"
                      >
                        <h3 className="font-bold text-emerald-800 text-sm flex items-center">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></div>
                          {category.name}
                        </h3>
                      </td>
                    </tr>
                    {category.items.map((food, itemIndex) => (
                      <tr
                        key={`${categoryIndex}-${itemIndex}`}
                        className={
                          itemIndex % 2 === 0 ? "bg-white hover:bg-slate-50" : "bg-slate-50/50 hover:bg-slate-100"
                        }
                      >
                        <td className="border-r border-slate-200 px-3 py-3 font-medium text-slate-800 text-sm w-48 max-w-48">
                          <div className="break-words leading-tight">{food}</div>
                        </td>
                        <td className="border-r border-slate-200 px-2 py-3 w-24 max-w-24">
                          <input
                            type="text"
                            value={formData.foods[food]?.quantity || ""}
                            onChange={(e) => handleFoodChange(food, "quantity", e.target.value)}
                            className="w-full px-1 py-1 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                            placeholder="1 taza"
                          />
                        </td>
                        {frequencyOptions.map((option) => (
                          <td key={option.value} className="border-r border-slate-200 px-1 py-3 text-center">
                            <label className="flex justify-center cursor-pointer">
                              <input
                                type="radio"
                                name={`frequency-${food}`}
                                value={option.value}
                                checked={formData.foods[food]?.frequency === option.value}
                                onChange={(e) => handleFoodChange(food, "frequency", e.target.value)}
                                className="text-emerald-600 focus:ring-emerald-500 w-3 h-3"
                              />
                            </label>
                          </td>
                        ))}
                        <td className="px-2 py-3">
                          <input
                            type="text"
                            value={formData.foods[food]?.observations || ""}
                            onChange={(e) => handleFoodChange(food, "observations", e.target.value)}
                            className="w-full px-2 py-1 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                            placeholder="Observaciones..."
                          />
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 sm:mt-10 text-center">
            <button
              type="submit"
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-4 px-8 sm:px-12 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-emerald-500/50 focus:ring-offset-2 text-base shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Enviar Cuestionario
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default App
