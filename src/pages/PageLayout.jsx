import { Outlet, useNavigation } from "react-router"
import Navbar from "../components/Navbar"

const HomeLayout = () => {
  const navigation = useNavigation()
  // console.log(navigation)

  const isPageLoading = navigation.state === "loading"

  return (
    <>
      <Navbar />
      <main className="page">
        {isPageLoading ? (
          <div style={{ margin: "0 auto" }} className="loading" />
        ) : (
          <Outlet />
        )}
      </main>
    </>
  )
}

export default HomeLayout
