import { useEffect, useState } from "react"

export default function useDebounce(search, delay = 500) {
    const [data, setData] = useState(search);

    useEffect(() => {
        const timer = setTimeout(() => {
            setData(search);
        }, delay);

        return() => clearInterval(timer)
    }, [search, delay])

    return data;
}