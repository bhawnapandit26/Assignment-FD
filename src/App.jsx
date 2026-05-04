import { createBrowserRouter} from "react-router-dom";
import Home from "./pages/Home";
import Details from "./pages/Details";
import Layout from "./component/Layout";

export const AppRouter = createBrowserRouter([
    {
      path:"/",
      element:<Layout/>,
      children: [
        {
          index: true,
          element:<Home/>
        },
        {
          path: "/item/:id",
          element: <Details/>
        }
      ]
    }
  ])

function App() {
  return null;
}

export default App
