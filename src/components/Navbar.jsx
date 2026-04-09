import React, { useContext } from 'react'
import Nav2 from './Nav2'
import { ThemeDataContext } from './context/ThemeContext'

const Navbar = (props) => {

  const data = useContext(ThemeDataContext) 

  return (
    <div className='nav'>
      <h1>INTER</h1>

      <h2>{data}</h2> {/* from context */}

      <Nav2 theme={props.theme}/>
    </div>
  )
}

export default Navbar