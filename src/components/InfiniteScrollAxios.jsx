import axios from "axios";
import { useCallback, useEffect, useRef, useState } from "react";


const InfinteScrollAxios = () => {
    const [loading, setLoading] = useState(false);
    const [ items, setItems] = useState([]);
    const [ error,setError ] = useState(null);
    const [ skip, setSkip] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const loaderRef = useRef(false);
    const pageLimit = 10;
    const useController = useRef(null);
     const didMountRef = useRef(false); // Prevent duplicate first call

    const loadMore = useCallback(() => {
        if (loading && !hasMore) return;
        setLoading(true);
        setError(null);

        if (useController.current) {
            useController.current.abort();
        }

        useController.current = new AbortController();
        const abortController = useController;
        const signal = abortController.signal;

        axios.get(`https://dummyjson.com/products?skip=${skip}&limit=${pageLimit}`, { signal})
        .then(response => {
            const products = response.data.products || [];
            setError(null);
            setItems((prev) => [...prev, ...products]);
            setSkip((prev) => prev + pageLimit)
            setHasMore(products.length > 0);
        }).catch(error => {
            setItems([]);
            if (axios.isCancel(error) || error.name === 'CancelledError') {
                console.log('Cancelled error')
            } else {
                setError(error.message);
            }
        }).finally(() => {
            setLoading(false);
        });


        return () => {
            abortController.abort();
        }
    }, [ skip, loading, hasMore]);

    
    // ✅ Initial load only once
    useEffect(() => {
        if (!didMountRef.current) {
            loadMore(); // First load
            didMountRef.current = true;
        }
    }, [loadMore]);

    useEffect(() => {
         if (skip === 0) return; 
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && hasMore && !loading) {
                    loadMore();
                }
            },
            {threshold: 1.0}
        );

        const node = loaderRef.current;
        if (node) observer.observe(node);

        return () => {
            if (node) observer.unobserve(node)
            if (useController.current) useController.current.abort()
        };
    }, [hasMore, loading, loadMore, skip])


    return (
        <div>
        
        {
            error && <p>Error occured:: ${error}</p>
        }
        {
            items.length && <ul>
                {
                    items.map((item) => (
                        <li key={item.id}>{item.id}::<b>{item.title}</b> - ${item.price}</li>
                    ))
                }
            </ul>
        }
        <div ref={loaderRef} style={{ padding: "20px", textAlign: "center" }}>
            { loading ? 'Loading...' : 'LoadMore'}
        </div>
        </div>
    )

}

export default InfinteScrollAxios;