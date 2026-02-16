import { useRouteError } from "react-router"

const SinglePageError = () => {
  const error = useRouteError()
  console.log(error.message)

  return <h3>There was an error...</h3>
}

export default SinglePageError
