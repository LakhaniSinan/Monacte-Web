import "./App.css";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { AUTH_ROUTES, ADMIN_ROUTES, RESTAURANT_ROUTES } from "./routes";
import MainLayout from "./layout";
import useUserStore from "./zustand/useUserStore";
import { AuthProtectedLayout, ProtectedLayout } from "./routes/RoutesLayout";

function App() {
  const { user } = useUserStore();
  console.log(user, "Current User");

  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes (Login, Register, Forgot etc.) */}
        <Route element={<AuthProtectedLayout />}>
          {AUTH_ROUTES?.map((route) => (
            <Route
              key={route.id}
              path={route.path}
              element={route.component}
            />
          ))}
        </Route>

        {/* Protected Routes */}
        <Route element={<ProtectedLayout />}>
          {/* Admin Routes */}
          {user?.role === "admin" &&
            ADMIN_ROUTES?.map((route) => (
              <Route
                key={route.id}
                path={route.path}
                element={<MainLayout>{route.component}</MainLayout>}
              />
            ))}

          {/* Vendor Routes */}
          {user?.role === "vendor" &&
            RESTAURANT_ROUTES?.map((route) => (
              <Route
                key={route.id}
                path={route.path}
                element={<MainLayout>{route.component}</MainLayout>}
              />
            ))}
        </Route>

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to={user ? "/" : "/login"} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
