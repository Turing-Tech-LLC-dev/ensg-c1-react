function QuoteCount({quotes}) {
    if (!quotes) {
        return <h2 className="font-bold text-3xl">No quotes available!</h2>
    }

    return <div className="w-40 h-40 flex justify-center items-center font-bold text-2xl bg-blue-500 text-white py-8 px-4">
        {quotes.length} Quotes
    </div>
}

export default QuoteCount;