import { createBrowserRouter, RouterProvider } from "react-router"
import {
  About,
  Cocktail,
  Error,
  Landing,
  Newsletter,
  PageLayout,
  SinglePageError,
} from "./pages"
import { loader as landingLoader } from "./pages/Landing"
import { loader as singleCocktailLoader } from "./pages/Cocktail"
import { action as newletterAction } from "./pages/Newsletter"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
    },
  },
})

const router = createBrowserRouter([
  {
    path: "/",
    Component: PageLayout,
    errorElement: <Error />,
    children: [
      {
        index: true,
        Component: Landing,
        loader: landingLoader(queryClient),
        errorElement: <SinglePageError />,
      },

      {
        path: "cocktail/:id",
        errorElement: <SinglePageError />,
        loader: singleCocktailLoader(queryClient),
        Component: Cocktail,
      },
      {
        path: "newsletter",
        Component: Newsletter,
        action: newletterAction,
      },
      {
        path: "about",
        Component: About,
      },
    ],
  },
])

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}
export default App
