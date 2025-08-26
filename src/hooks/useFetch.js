import axios from "axios";
import { useEffect, useState } from "react";


export default function useFetch(url) {
    const [data, setData] = useState({
        data: [],
        loading: true,
        error: null
    });


    useEffect(() => {
        setData({data: [], loading: true, error: null})
        const abortController = new AbortController();
        const signal = abortController.signal;

        axios.get(url, {signal}).then(response => {
            setData({
                data: response.data,
                loading: false,
                error: null,
            });
        }).catch(error => {
            if (axios.isCancel(error) || error.name === 'CancelledError') {
                console.log('Abort controoler eror:', error.name)
            } else {
                setData({
                    data: [],
                    loading: false,
                    error: error.message
                });
            }
        });

        return () => {
            abortController.abort(); // Clean up the request on component unmount
        }
    }, [url])

    return data;
}