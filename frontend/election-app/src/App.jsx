import React from "react";
import RootLayout from "./pages/RootLayout";
import ErrorPage from "./pages/ErrorPage";
import Login from "./pages/Login";
import Register from "./pages/Reginster";
import Logout from "./pages/Logout";
import Results from "./pages/Results";
import Elections from "./pages/Elections";
import ElectionDetails from "./pages/ElectionDetails";
import Congrats from "./pages/Congrats";
import Candidates from "./pages/Candidates";
import Navbar from "./components/Navbar";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          element: <Login />,
        },
        {
          path: "register",
          element: <Register />,
        },
        {
          path: "results",
          element: <Results />,
        },
        {
          path: "elections",
          element: <Elections />,
        },
        {
          path: "elections/:id",
          element: <ElectionDetails />,
        },
        {
          path: "elections/:id/candidates",
          element: <Candidates />,
        },
        {
          path: "congrats",
          element: <Congrats />,
        },
        {
          path: "logout",
          element: <Logout />,
        },
  
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
