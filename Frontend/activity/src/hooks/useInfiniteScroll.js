import { useEffect, useRef } from "react";

const useInfiniteScroll = ({
    callback,
    hasMore,
    loading
}) => {

    const observerRef = useRef(null);

    const loaderRef = useRef(null);

    useEffect(() => {

        if (loading || !hasMore) return;

        observerRef.current = new IntersectionObserver(
            (entries) => {

                if (entries[0].isIntersecting) {
                    callback();
                }
            },
            {
                threshold: 1
            }
        );

        const currentLoader = loaderRef.current;

        if (currentLoader) {
            observerRef.current.observe(currentLoader);
        }

        return () => {

            if (observerRef.current) {
                observerRef.current.disconnect();
            }
        };

    }, [callback, hasMore, loading]);

    return loaderRef;
};

export default useInfiniteScroll;