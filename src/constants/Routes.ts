import React from "react";

const Home = React.lazy(() => import("@pages/home"));


export const PATHS = {
    HOME: '/',
    TEST: '/test',
}

export const ROUTES = [
    {
        path: PATHS.HOME,
        element: Home,
    }
];
