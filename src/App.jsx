import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import HomePage from "./pages/Homepage";
import CategoriesPage from "./pages/CategoriesPage";
import NotFoundPage from "./pages/NotFoundPage";
import AvailablePartsPage from "./pages/AvailablePartsPage";
import OrderOverviewPage from "./pages/OrderOverviewPage";
import DetailsPage from "./pages/DetailsPage";
import Login from "./pages/LoginPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import RegisterPage from "./pages/RegisterPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmationPage from "./pages/OrderConfirmationPage";
import ProductDetailPage from "./pages/ProductDetailsPage";
import FAQPage from "./pages/FAQPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/category" element={<CategoriesPage />} />
        <Route path="/available-parts" element={<AvailablePartsPage />} />
        <Route path="/order-overview" element={<OrderOverviewPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/details" element={<DetailsPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
        <Route path="/products" element={<AvailablePartsPage />} />
        <Route path="/faq" element={<FAQPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
