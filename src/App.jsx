import { Hero } from "./components/Hero"
import { Nav } from "./components/Nav"

function App(){
  return(
    <div className="min-h-screen bg-neutral-950 ">
      <Nav></Nav>
      <Hero></Hero>
    </div>
  )
}

export default App
