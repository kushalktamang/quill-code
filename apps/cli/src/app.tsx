import type { JSX } from "@opentui/react/jsx-runtime";
import { createMemoryRouter, RouterProvider } from "react-router";

import Root from "./___root";
import Home from "./screens/home";

const router = createMemoryRouter([
  {
    path: "/",
    element: <Root />,
    children: [{ index: true, element: <Home /> }],
  },
]);

function App(): JSX.Element {
  return <RouterProvider router={router} />;
}

export default App;
