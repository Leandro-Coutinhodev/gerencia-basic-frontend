import { Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Projetos from "../pages/projetos/Projetos";
import Home from "../pages/home/Home";


    const routeConfig = [
        {
            path: '/',
            element: <MainLayout/>,
            children: [
                {
                    path: '',
                    element: <Home/>
                },
                {
                    path: '/projetos',
                    element: <Projetos/>
                }
            ]
        }
    ]


export function generateRoutes(routes) {

        return routes.map(({ path, element, children, index }, i) => (
        <Route key={i} path={path} element={element} index={index}>
        {children && generateRoutes(children)}
        </Route>
  ));
}


export default routeConfig