import React, { useState } from 'react'
import Navbar from './components/Navbar'
import ThemeContext from './components/context/ThemeContext'

const App = () => {

  const [theme, setTheme] = useState('light')

  return (
<ThemeContext>
    <Navbar theme={theme}/>
</ThemeContext>
  

  )
}

export default App