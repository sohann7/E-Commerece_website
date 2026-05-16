import { Route, Routes } from "react-router"
import { Banner,  Banner2,  Contact,  Feature, Footer, Herosection, Navbar, Service } from "./assets/components"
import Login from "./page/Login"
const App = () => {
  return (
    <div>
      <Navbar/>
      
      <Routes>
        <Route path="/" element={
          <>
          <Herosection/>
      <Feature/>
      <Banner/>
      <Banner2/>
      <Service/>
      <Contact/>
      <Footer/></>
        } />

        <Route path="login" element={<Login/> } />
      </Routes>
      
    </div>
  )
}

export default App
