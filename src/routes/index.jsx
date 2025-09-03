// Icons (Lucide React)
import {
  LayoutDashboard,
  Settings,
  Users,
  Car,
  CookingPot,
  DollarSign,
  Hamburger,
  ShoppingCart,
  ChartBar,
  Tag,
  Star,
  Palette,
} from "lucide-react";

// ======================= AUTH =======================
import Login from "../container/auth/login";
import RegisterVendor from "../container/auth/registerVendor";
import ForgotPassword from "../container/auth/forgotPassword";
import OTPVerification from "../container/auth/otpVerification";
import VendorOTPVerification from "../container/auth/vendorOtpVerification";
import SetNewPassword from "../container/auth/setNewPassword";

// ======================= ADMIN =======================
import Dashboard from "../container/admin/dashboard";
import UsersManagement from "../container/admin/users";
import SettingsManagement from "../container/admin/settings";
import DeliveryBoyManagement from "../container/admin/deliveryBoyManagement";
import DetailView from "../container/admin/deliveryBoyManagement/detail";
import DriverManagement from "../container/admin/driver";
import DetailViewDriver from "../container/admin/driver/driverDetail";
import VendorsManagement from "../container/admin/vendor";
import DetailViewVendor from "../container/admin/vendor/vendorDetail";
import OrderDetails from "../container/admin/vendor/orderDetails";
import UserOrderDetail from "../container/admin/users/userOrderDetails";
import TripManagement from "../container/admin/trip";
import FareManagement from "../container/admin/fare";
import PromoCodeManagement from "../container/admin/promoCode";

// ======================= RESTAURANT =======================
import RestaurantDashboard from "../container/restaurant/dashboard";
import FoodManagement from "../container/restaurant/foods";
import AddEditFood from "../container/restaurant/foods/AddEditFood";
import FoodCategory from "../container/restaurant/foodCategory";
import VendorOrders from "../container/restaurant/order";
import VendorSettings from "../container/restaurant/vendorSettings";
import RestaurantReporting from "../container/restaurant/reporting";
import RatingAndReviews from "../container/restaurant/reviews";
import FlavorManagement from "../container/restaurant/flavors";
import DealsManagement from "../container/restaurant/deals";
import AddEditDeals from "../container/restaurant/deals/addEditDeals";

const AUTH_ROUTES = [
  {
    id: 1,
    name: "Login",
    component: <Login />,
    exact: "exact",
    path: "login",
  },
  {
    id: 2,
    name: "Vendor Registration",
    component: <RegisterVendor />,
    exact: "exact",
    path: "register-vendor",
  },
  {
    id: 3,
    name: "Forgot Password",
    component: <ForgotPassword />,
    exact: "exact",
    path: "forgot-password",
  },
  {
    id: 4,
    name: "OTP Verification",
    component: <OTPVerification />,
    exact: "exact",
    path: "otp-verification",
  },
  {
    id: 5,
    name: "Vendor OTP Verification",
    component: <VendorOTPVerification />,
    exact: "exact",
    path: "vendor-otp-verification",
  },
  {
    id: 6,
    name: "Reset Password",
    component: <SetNewPassword />,
    exact: "exact",
    path: "set-new-password",
  },
];

const ADMIN_ROUTES = [
  {
    id: 1,
    name: "Dashboard",
    component: <Dashboard />,
    exact: "exact",
    path: "/",
    activeIcon: <LayoutDashboard size={20} color="#000" />,
    inActiveIcon: <LayoutDashboard size={20} color="#64748b" />,
  },

  {
    id: 2,
    name: "Users",
    component: <UsersManagement />,
    exact: "exact",
    path: "/users",
    activeIcon: <Users size={20} color="#000" />,
    inActiveIcon: <Users size={20} color="#64748b" />,
  },
  {
    id: 2,
    name: "User Order Details",
    component: <UserOrderDetail />,
    exact: "exact",
    path: "/user-order-details",
    activeIcon: <Users size={20} color="#000" />,
    inActiveIcon: <Users size={20} color="#64748b" />,
    isHideMenu: true,
  },

  {
    id: 3,
    name: "Delivery Boys",
    component: <DeliveryBoyManagement />,
    exact: "exact",
    path: "/delivery-boys",
    activeIcon: <Car size={20} color="#000" />,
    inActiveIcon: <Car size={20} color="#64748b" />,
  },
  {
    id: 3,
    name: "Delivery boys details",
    component: <DetailView />,
    exact: "exact",
    path: "/delivery-boys-details/:id",
    activeIcon: <Car size={20} color="#000" />,
    inActiveIcon: <Car size={20} color="#64748b" />,
    isHideMenu: true,
  },
  {
    id: 4,
    name: "Driver",
    component: <DriverManagement />,
    exact: "exact",
    path: "/driver",
    activeIcon: <Car size={20} color="#000" />,
    inActiveIcon: <Car size={20} color="#64748b" />,
  },
  {
    id: 4,
    name: "Driver details",
    component: <DetailViewDriver />,
    exact: "exact",
    path: "/driver-details/:id",
    activeIcon: <Car size={20} color="#000" />,
    inActiveIcon: <Car size={20} color="#64748b" />,
    isHideMenu: true,
  },

  {
    id: 5,
    name: "Promo Code",
    component: <PromoCodeManagement />,
    exact: "exact",
    path: "/promo-code",
    activeIcon: <Tag size={20} color="#000" />,
    inActiveIcon: <Tag size={20} color="#64748b" />,
  },
  {
    id: 6,
    name: "Vendors",
    component: <VendorsManagement />,
    exact: "exact",
    path: "/vendors",
    activeIcon: <CookingPot size={20} color="#000" />,
    inActiveIcon: <CookingPot size={20} color="#64748b" />,
  },

  {
    id: 7,
    name: "Vendors Details",
    component: <DetailViewVendor />,
    exact: "exact",
    path: "/vendor-details/:id",
    activeIcon: <CookingPot size={20} color="#000" />,
    inActiveIcon: <CookingPot size={20} color="#64748b" />,
    isHideMenu: true,
  },
  {
    id: 8,
    name: "Order Details",
    component: <OrderDetails />,
    exact: "exact",
    path: "/order-details",
    isHideMenu: true,
  },
  {
    id: 9,
    name: "Trip",
    component: <TripManagement />,
    exact: "exact",
    path: "/trip",
    activeIcon: <Car size={20} color="#000" />,
    inActiveIcon: <Car size={20} color="#64748b" />,
  },
  {
    id: 10,
    name: "Fare",
    component: <FareManagement />,
    exact: "exact",
    path: "/fare",
    activeIcon: <DollarSign size={20} color="#000" />,
    inActiveIcon: <DollarSign size={20} color="#64748b" />,
  },
  {
    id: 11,
    name: "Settings",
    component: <SettingsManagement />,
    exact: "exact",
    path: "/settings",
    activeIcon: <Settings size={20} color="#000" />,
    inActiveIcon: <Settings size={20} color="#64748b" />,
  },
];

const RESTAURANT_ROUTES = [
  {
    id: 1,
    name: "Dashboard",
    component: <RestaurantDashboard />,
    exact: "exact",
    path: "/",
    activeIcon: <LayoutDashboard size={20} color="#000" />,
    inActiveIcon: <LayoutDashboard size={20} color="#64748b" />,
  },
  {
    id: 2,
    name: "Foods",
    component: <FoodManagement />,
    exact: "exact",
    path: "/foods",
    activeIcon: <CookingPot size={20} color="#000" />,
    inActiveIcon: <CookingPot size={20} color="#64748b" />,
  },
  {
    id: 3,
    name: "Add Edit Food",
    component: <AddEditFood />,
    exact: "exact",
    path: "/add-food/:type",
    isHideMenu: true,
  },

  {
    id: 4,
    name: "Food Category",
    component: <FoodCategory />,
    exact: "exact",
    path: "/food-category",
    activeIcon: <Hamburger size={20} color="#000" />,
    inActiveIcon: <Hamburger size={20} color="#64748b" />,
  },
  {
    id: 10,
    name: "Deals",
    component: <DealsManagement />,
    exact: "exact",
    path: "/deals",
    activeIcon: <DollarSign size={20} color="#000" />,
    inActiveIcon: <DollarSign size={20} color="#64748b" />,
  },

  {
    id: 5,
    name: "Flavors",
    component: <FlavorManagement />,
    exact: "exact",
    path: "/flavors",
    activeIcon: <Palette size={20} color="#000" />,
    inActiveIcon: <Palette size={20} color="#64748b" />,
  },
  {
    id: 6,
    name: "Orders",
    component: <VendorOrders />,
    exact: "exact",
    path: "/orders",
    activeIcon: <ShoppingCart size={20} color="#000" />,
    inActiveIcon: <ShoppingCart size={20} color="#64748b" />,
  },
  {
    id: 7,
    name: "Rating and Reviews",
    component: <RatingAndReviews />,
    exact: "exact",
    path: "/rating-and-reviews",
    activeIcon: <Star size={20} color="#000" />,
    inActiveIcon: <Star size={20} color="#64748b" />,
  },
  {
    id: 8,
    name: "Reporting",
    component: <RestaurantReporting />,
    exact: "exact",
    path: "/reporting",
    activeIcon: <ChartBar size={20} color="#000" />,
    inActiveIcon: <ChartBar size={20} color="#64748b" />,
  },
  {
    id: 9,
    name: "Vendor Settings",
    component: <VendorSettings />,
    exact: "exact",
    path: "/settings",
    activeIcon: <Settings size={20} color="#000" />,
    inActiveIcon: <Settings size={20} color="#64748b" />,
  },
  {
    id: 10,
    name: "Add Edit Deals",
    component: <AddEditDeals />,
    exact: "exact",
    path: "/add-edit-deals/:type",
    isHideMenu: true,
  },
];

export { ADMIN_ROUTES, AUTH_ROUTES, RESTAURANT_ROUTES };
