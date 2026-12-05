import Container from "../components/Container";
import HeaderNav from "../components/HeaderNav";
import WelcomeBanner from "../components/WelcomeBanner";

function HomePage() {
    return (
        <div>
            <HeaderNav />
            <Container>
                <h1>Home page</h1>
                <WelcomeBanner />
            </Container>
        </div>
    )
}

export default HomePage;