import { useEffect, useState } from "react";
import { QuoteContext } from "./QuoteContext";
import { getAllQuotes } from "../../services/quotes";

// 2. Provide the context
export function QuoteProvider({children}) {
    const [quotes, setQuotes] = useState(null);

    useEffect(() => {
        const fetchQuotes = async () => {
            const data = await getAllQuotes();
            setQuotes(data.quotes);
        }
        fetchQuotes();
    }, []);

    return (
        <QuoteContext value={quotes}>
            {children}
        </QuoteContext>
    )
} 