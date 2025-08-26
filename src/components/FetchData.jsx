import useFetch from "../hooks/useFetch";

const FetchData = () => {
    const { data, loading, error} = useFetch('https://dummyjson.com/products/88');


    return (
        <>
        {
            loading && <p>loading ...</p>
        }
        {
            error && <p>Error :: {error}</p>
        }
        {
            data && data.title && <h2>{data.title}</h2>
        }
        </>
    );
}

export default FetchData;