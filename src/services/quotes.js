export async function getAllQuotes() {
    try {
        const response = await fetch("https://dummyjson.com/quotes");
        if (!response.ok) {
            throw new Error(`Unable to fetch all quotes: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (err) {
        console.error(err);
    }
}