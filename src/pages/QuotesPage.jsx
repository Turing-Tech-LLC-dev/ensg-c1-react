import Container from "../components/Container";
import HeaderNav from "../components/HeaderNav";
import QuoteList from "../components/QuoteList";

function QuotesPage() {
    return (
        <div>
            <HeaderNav />
            <Container>
                <h1>Quotes page</h1>
                <QuoteList />
            </Container>
        </div>
    )
}

export default QuotesPage;