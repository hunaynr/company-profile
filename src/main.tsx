import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
import About from "./pages/About";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ProductPage from "./pages/ProductPage";
import Register from "./pages/Register";
import Team from "./pages/Team";
import CreateBlog from "./pages/CreateBlog";
import EditBlog from "./pages/EditBlog";
import RootLayout from "./layouts/RootLayout";
import ProductDetail from "./pages/ProductDetail";
import { authLoader } from "./loaders/authLoader";
import NotFound from "./components/NotFound";

const router = createBrowserRouter([
    {
        element: <RootLayout />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/about",
                element: <About />,
                loader: authLoader,
            },
            {
                path: "/product",
                element: <ProductPage />,
                loader: authLoader,
            },
            {
                path: "/team",
                element: <Team />,
                loader: authLoader,
            },
            {
                path: "/login",
                element: <Login />,
            },
            {
                path: "/register",
                element: <Register />,
            },
            {
                path: "/blog",
                element: <Blog />,
                loader: authLoader,
            },
            {
                path: "/blog/:objectId",
                element: <BlogDetail />,
                loader: authLoader,
            },
            {
                path: "/create",
                element: <CreateBlog />,
                loader: authLoader,
            },
            {
                path: "/edit/:objectId",
                element: <EditBlog />,
                loader: authLoader,
            },
            {
                path: "/product/:objectId",
                element: <ProductDetail />,
                loader: authLoader,
            },
            {
                path: "*",
                element: <NotFound message="Page Not Found" showBtnHome />,
            },
        ],
    },
]);

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />,
        </QueryClientProvider>

        <Toaster />
    </StrictMode>,
);
