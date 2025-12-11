import { parseAsStringLiteral, useQueryState } from "nuqs"
import { inventoryFilters } from "../constants/shared"





export const  useInventoryFilterQueryStr =()=> {
    const  [filterQueryStr, setFilterQueryStr]=useQueryState('filter',parseAsStringLiteral(inventoryFilters).withDefault('all').withOptions({
        clearOnDefault: true
    }))


    return {
        filterQueryStr,
        setFilterQueryStr
    }
}