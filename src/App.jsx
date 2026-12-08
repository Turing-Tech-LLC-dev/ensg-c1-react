import { Routes, Route } from "react-router";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/dashboard/ProductsPage";
import QuotesPage from "./pages/QuotesPage";
import DashboardLayout from "./components/DashboardLayout";
import DashboardPage from "./pages/dashboard/DashboardPage";
import ProfilePage from "./pages/dashboard/ProfilePage";
import ViewProduct from "./pages/dashboard/ViewProduct";

function App() {

  return (
    <>
      <Routes>
        {/* <Route index element={<HomePage />} /> */}
        <Route path="/" element={<HomePage />} />        
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/quotes" element={<QuotesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        
        <Route path="dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:productId" element={<ViewProduct />} />
        </Route>

      </Routes>
    </>
  )
}

export default App;

/* 
- Home (/)
- Products (/products)
- Quotes (/quotes)
- Contact  (/contact)

*/