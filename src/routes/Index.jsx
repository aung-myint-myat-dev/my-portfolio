import { createBrowserRouter } from "react-router";
import AppLayout from "../layouts/AppLayout";
import Home from "../pages/Home";
import Projects from "../pages/Projects";
import Skills from "../pages/Skills";
import ContactMe from "../pages/ContactMe";
import ProjectDetail from "../pages/ProjectDetail";
import Blogs from "../pages/Blogs";
import BlogDetail from "../pages/BlogDetail";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: AppLayout,
        children: [
            { index: true, Component: Home },
            { path: "projects",
              children: [
                {index: true, Component: Projects},
                { path: ":slug", Component: ProjectDetail},
              ],
            },
            { path: "skills", Component: Skills},
            { path: "contact-me", Component: ContactMe},
            { path: "blogs",
              children: [
                { index: true, Component: Blogs },
                { path: ":slug", Component: BlogDetail },
              ]
            },
        ]
    }
])