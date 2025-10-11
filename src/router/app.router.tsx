import { lazy } from "react";

import { createHashRouter, Navigate } from "react-router";
import { ShopLayout } from "../shop/layouts/ShopLayout";
import { HomePage } from "../shop/pages/home/HomePage";
import { ProductPage } from "../shop/pages/product/ProductPage";
import { GenderPage } from "../shop/pages/gender/GenderPage";

import { LoginPage } from "../auth/pages/login/LoginPage";
import { RegisterPage } from "../auth/pages/register/RegisterPage";
import { DashboardPage } from "../admin/pages/dashboard/DashboardPage";
import { AdminProductPage } from "../admin/pages/product/AdminProductPage";
import { AdminProductsPage } from "../admin/pages/products/AdminProductsPage";
import { AdminRoute, NotAuthenticatedRouter } from "@/components/routes/ProtectedRoutes";

// carga peresosa
// se debe hacer una exportacion por defecto de los componentes
const AuthLayout = lazy(() => import("../auth/layouts/AuthLayout"));
const AdminLayout = lazy(() => import("../admin/layouts/AdminLayout"));

export const appRouter = createHashRouter([
// export const appRouter = createBrowserRouter([

    // Public routes
    {
        path: '/',
        element: <ShopLayout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: 'product/:idSlug',
                element: <ProductPage />
            },
            {
                path: 'gender/:gender',
                element: <GenderPage />
            }
        ]
    },

    // Auth routes
    {
        path: '/auth',
        element:
            <NotAuthenticatedRouter>
                <AuthLayout />
            </NotAuthenticatedRouter>,
        children: [
            {
                index: true,
                element: <Navigate to={'/auth/login'} />
            },
            {
                path: 'login',
                element: <LoginPage />
            },
            {
                path: 'register',
                element: <RegisterPage />
            }
        ]

    },

    // Admin routes
    {
        path: '/admin',
        element:
            <AdminRoute>
                <AdminLayout />
            </AdminRoute>,
        children: [
            {
                index: true,
                element: <DashboardPage />
            },
            {
                path: 'products/:id',
                element: <AdminProductPage />
            },
            {
                path: 'products',
                element: <AdminProductsPage />
            }
        ]
    },

    // rutas desconocidas
    {
        path: '*',
        element: <Navigate to={'/'} />
    }
])

//NOTE - Cuando son rutas hijas no iniciar con slash /