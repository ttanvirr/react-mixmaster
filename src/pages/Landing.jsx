import axios from "axios"
import { useLoaderData } from "react-router"
import CocktailList from "../components/CocktailList"
import SearchForm from "../components/SearchForm"
import { useQuery } from "@tanstack/react-query"

const cocktailSearchUrl =
  "https://www.thecocktaildb.com/api/json/v1/1/search.php?s="

const searchCocktailsQuery = (searchTerm) => {
  return {
    queryKey: ["search", searchTerm || "all"],
    queryFn: async () => {
      searchTerm = searchTerm || "margarita"
      const response = await axios.get(`${cocktailSearchUrl}${searchTerm}`)
      // console.log(response)
      return response.data.drinks
    },
  }
}

export const loader =
  (queryClient) =>
  async ({ request }) => {
    const url = new URL(request.url)
    // console.log(url.searchParams.get("search"))
    const searchTerm = url.searchParams.get("search") || "margarita"
    // const response = await axios.get(`${cocktailSearchUrl}${searchTerm}`)
    // console.log(response.data.drinks)
    await queryClient.ensureQueryData(searchCocktailsQuery(searchTerm))
    return { searchTerm }
  }

const Landing = () => {
  const { searchTerm } = useLoaderData()
  const { data: drinks } = useQuery(searchCocktailsQuery(searchTerm))
  // console.log(drinks)

  return (
    <>
      <SearchForm searchTerm={searchTerm} />
      <CocktailList drinks={drinks} />
    </>
  )
}

export default Landing
