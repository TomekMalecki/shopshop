import * as React from "react";
import { Outlet, createRootRoute } from "@tanstack/react-router";

import HeaderComponent from "../components/Header.component";

export const Route = createRootRoute({
    component: RootComponent,
});

function RootComponent() {
    return (
        <React.Fragment>
            <HeaderComponent />
            <Outlet />
        </React.Fragment>
    );
}
