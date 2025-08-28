import { useEffect, useState } from "react";
import { searchVideos } from "../constants/youtube";

export function useYoutube(query: string) {
    const [videos, setVideos] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                setLoading(true);
                const data = await searchVideos(query);
                setVideos(data.items);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (query) {
            fetchVideos();
        }
    }, [query]);

    return { videos, loading, error };
}
