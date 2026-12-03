import QuoteCard from "./QuoteCard";
import { useQuote } from "../hook/useQuote";

function QuoteList() {
    const quotes = useQuote();

    if (!quotes) {
        return <h2 className="font-bold text-4xl">No quotes available!</h2>
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {
                quotes.map(q => (
                    <QuoteCard 
                        key={q.id}
                        quote={q.quote}
                        author={q.author}
                    />
                ))
            }
        </div>
    )
}

export default QuoteList;