import Navbar from './components/Navbar'
import Home from './components/landing_home'
import './App.css'
import Skills from './components/my_skills'
import Projects from './components/my_projects'

function App() {
  
  return (
    <>
      <div className='container' style={{width:'100%', display:'flex',
        flexDirection:'column', justifyContent:'center',alignItems:'center'}}>
          <Navbar/>
          <Home/>
          <Skills/>
          <Projects/>
      </div>
    </>
  )
}

export default App
