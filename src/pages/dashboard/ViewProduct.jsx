import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

function ViewProduct() {
    const {productId} = useParams();
    const navigate = useNavigate();
    const [product, setproduct] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
                const data = await response.json();
                setproduct(data);
            } catch (err) {
                console.error(err);
            }
        }
        fetchProduct();
    }, [productId]);

    if (!product) {
        return <p className="text-2xl">Loading...</p>
    }

    return (
        <div className="max-w-md border mx-auto">
            <div className="w-full h-50">
                <img 
                    src={product.image}
                    className="w-full h-full object-contain"
                />
            </div>

            <span className="font-bold text-3xl">{product.price}</span>

            <button onClick={() => navigate(-1)}>
                Go back
            </button>
        </div>
    )
}

export default ViewProduct;