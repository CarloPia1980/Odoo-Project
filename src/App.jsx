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
import WarrantyPage from "./pages/WarrantyPage";
import OrderStatusPage from "./pages/OrderStatusPage";
import CareersPage from "./pages/CareersPage";
import AmbassadorsPage from "./pages/AmbassadorsPage";
import FindInstallerPage from "./pages/FindInstallerPage";
import CarbStickersPage from "./pages/CarbStickersPage";
import WholesalePage from "./pages/WholesalePage";
import ShippingReturnPolicyPage from "./pages/ShippingReturnPolicyPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import DoNotSellPage from "./pages/DoNotSellPage";
import RefundPolicyPage from "./pages/RefundPolicyPage";
import TermsOfServicePage from "./pages/TermsOfServicePage";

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
        <Route path="/warranty" element={<WarrantyPage />} />
        <Route path="/order-status" element={<OrderStatusPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/ambassadors" element={<AmbassadorsPage />} />
        <Route path="/find-installer" element={<FindInstallerPage />} />
        <Route path="/carb-eo-stickers" element={<CarbStickersPage />} />
        <Route path="/wholesale" element={<WholesalePage />} />
        <Route path="/shipping-return-policy" element={<ShippingReturnPolicyPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/do-not-sell" element={<DoNotSellPage />} />
        <Route path="/refund-policy" element={<RefundPolicyPage />} />
        <Route path="/terms-of-service" element={<TermsOfServicePage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
