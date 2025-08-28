const API_KEY = "AIzaSyAVYLLfGRAs7DQL3PA6Js_tsDc9EfdZxF8";
const BASE_URL = "https://www.googleapis.com/youtube/v3";

export const searchVideos = async (query: string) => {
    try {
        const url = `${BASE_URL}/search?part=snippet&type=video&maxResults=10&q=${encodeURIComponent(
            query
        )}&key=${API_KEY}`;

        const response = await fetch(url);

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || "Error en la API de YouTube");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("❌ Error en searchVideos:", error);
        throw error;
    }
};
