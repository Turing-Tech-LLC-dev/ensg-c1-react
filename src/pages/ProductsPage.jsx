import Container from "../components/Container";
import HeaderNav from "../components/HeaderNav";
import StoreList from "../components/StoreList";

function ProductsPage() {
    return (
        <div>
            <HeaderNav />
            <Container>
                <h1>Products page</h1>
                <StoreList />
            </Container>
        </div>
    )
}

export default ProductsPage;