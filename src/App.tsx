import { Route, Routes } from 'react-router-dom'
import { LINKS, ROUTES } from '@/constants'
import { Navbar, NavOperations } from '@/components'
import './App.scss'

const App = () => {
  return (
    <div className='app-container'>
      <Navbar />
      <main className='app-container__main-content'>
        <NavOperations items={LINKS} />
        <section className='app-container__section'>
          <Routes>
            <>
            {ROUTES.map((route, index) => (
              <Route
                key={index}
                path={route.path}
                element={<route.element />}
              />
            ))}
            <Route path="/test" element={<div>Test Page</div>} />
            </>
          </Routes>
        </section>
      </main>
    </div>
  )
}

export default App
