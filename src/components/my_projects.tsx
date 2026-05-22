import React, { useState } from 'react'

function Projects() {
  const [project,setProject]=useState([{url:'https://mini-dashboard-opal.vercel.app/',name:'mini dashboard',desc:"it's mini dashboard have a crud + search + bar+notifaction"}
    ,{url:'https://retaurunt.vercel.app/',name:'landingPage restaurunt', desc:'Modern and responsive restaurant landing page with clean UI, food showcase'}
  ])
    return (
    <div className='projects' id='projects' >
        <h1 style={{textAlign:'center' ,marginTop:'10px'}}>projects</h1>
        {project.map((e,id)=><div style={{marginTop:'15px'}} className='project'><a href={e.url}>{e.name} </a>
        <b>{e.desc}</b></div>)}

    </div>
  )
}

export default Projects