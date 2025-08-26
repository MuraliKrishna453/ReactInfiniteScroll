import { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import axios from "axios";


const LiveSeachAxios = () => {
    const [ query, setQuery] = useState('');
    const debounced = useDebounce(query, 1000);
    const [results, setResults] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false)

    const handleQueryChange = (e) => {
        setQuery(e.target.value);
    }

    useEffect(() => {
        if (!debounced) return setResults([]);

        setLoading(true);
        const abortController = new AbortController();
        const signal = abortController.signal;

        axios.get(`https://dummyjson.com/products/search?q=${debounced}`, { signal })
        .then(response => {
            setLoading(false);
            setError(null);
            setResults(response.data.products || []);
        }).catch(error => {
            if (axios.isCancel(error) || error.name === 'CancelledError') {
                console.log('cancelError', error);
            } else {
                setLoading(false);
                setError(error.message)
            }
        })

        return () => {
            abortController.abort();
        }

    }, [debounced])

    return (
        <>
            <h3>Live Search with Axios</h3>
            <p>Search for products using the dummyjson API</p>
            <input 
            type = 'text'
            value = {query}
            onChange={e => handleQueryChange(e)}
            placeholder="Search for products..."
            />

            {
                loading && <p>loading...</p>
            }
            {
                error && <p>Error</p>
            }
            {
                results && results.length > 0 ? (
                    <ul>
                        {
                            results.map((item) => (
                                <li key = {item.id} >{item.title}</li>
                            ))
                        }
                    </ul>
                ) : <p>No results found</p>
            }
        
        </>
    )
}


export default LiveSeachAxios;