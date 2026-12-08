function StoreItem({title, price, image, onViewProduct}) {
    return (
        <article className="border border-black/50 rounded-3xl shadow-2xl overflow-hidden py-8 px-4">
            <div className="border h-40 w-full overflow-hidden p-4">
                <img src={image} className="w-full h-full object-contain" loading="lazy" />
            </div>
            
            <div className="p-4">
                <h3 className="font-bold text-xl">{title}</h3>

                <span className="text-xs font-semibold">${price}</span>
            </div>

            <button className="bg-amber-300 cursor-pointer py-2 px-4 text-xs font-medium" onClick={onViewProduct}>
                View Product Details
            </button>
        </article>
    )
}

export default StoreItem;