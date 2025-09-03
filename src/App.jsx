import "./App.css";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { AUTH_ROUTES, ADMIN_ROUTES, RESTAURANT_ROUTES } from "./routes";
import MainLayout from "./layout";
import useUserStore from "./zustand/useUserStore";
import { AuthProtectedLayout, ProtectedLayout } from "./routes/RoutesLayout";
import { SnackbarProvider } from "notistack";

function App() {
  const { user } = useUserStore();
  console.log(user, "Current User");

  return (
    <SnackbarProvider
      maxSnack={3}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "right",
      }}
    >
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
          <Route
            path="*"
            element={<Navigate to={user ? "/" : "/login"} replace />}
          />
        </Routes>
      </BrowserRouter>
    </SnackbarProvider>
  );
}

export default App;
