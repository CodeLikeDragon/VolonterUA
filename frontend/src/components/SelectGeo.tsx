import { useEffect, useState } from "react"
import { apiGet } from "../api"
import type { Country, City } from "../types"


function SelectGeo({ countryId, cityId, setCountryId, setCityId }: { countryId: string, cityId: string, setCountryId: (id: string) => void, setCityId: (id: string) => void }) {
    
    const [countries, setCountries] = useState<Country[]>([])
    const [cities, setCities] = useState<City[]>([])

    useEffect(() => {
        apiGet<Country[]>('/geo/countries').then(setCountries)
    }, [])

    useEffect(() => {
        setCityId("")
        if (!countryId) {
            setCities([])
            return
        }
        apiGet<City[]>(`/geo/countries/${countryId}/cities`).then(setCities)
    }, [countryId])


    return (
        <div className="flex flex-col gap-4">
            <select
                value={countryId}
                onChange={e => setCountryId(e.target.value)}
                className="border border-slate-300 rounded px-3 py-2"
            >
                <option value="">Оберіть країну</option>
                {countries.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
                ))}
            </select>

            <select
                value={cityId}
                onChange={e => setCityId(e.target.value)}
                className="border border-slate-300 rounded px-3 py-2"
            >
                <option value="">Оберіть місто</option>
                {cities.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
                ))}
            </select>
        </div>
    )
}

export default SelectGeo
