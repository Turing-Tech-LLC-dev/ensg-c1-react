function QuoteCard({quote, author}) {
    return (
        <article className="flex flex-col gap-2.5 border border-black/50 shadow-2xl rounded-3xl py-8 px-4">
            <p className="italic text-2xl">{quote}</p>
            <h3 className="font-bold">{author}</h3>
        </article>
    )
}

export default QuoteCard;