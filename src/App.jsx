import { Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Shell from './components/Shell.jsx'
import Home from './pages/Home.jsx'
import Programs from './pages/Programs.jsx'
import Program from './pages/Program.jsx'
import Learn from './pages/Learn.jsx'
import Paths from './pages/Paths.jsx'
import Assess from './pages/Assess.jsx'
import About from './pages/About.jsx'
import Stories from './pages/Stories.jsx'
import Apply from './pages/Apply.jsx'
import Contact from './pages/Contact.jsx'
import Policy from './pages/Policy.jsx'
import Community from './pages/Community.jsx'
import NotFound from './pages/NotFound.jsx'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const titles = {
      '/': 'Nexora | Skills that hire you back',
      '/programs': 'Programs | Nexora',
      '/studio': 'Studio | Nexora',
      '/paths': 'Career paths | Nexora',
      '/assess': 'Skill assessment | Nexora',
      '/about': 'About | Nexora',
      '/stories': 'Scholar stories | Nexora',
      '/apply': 'Apply | Nexora',
      '/contact': 'Contact | Nexora',
      '/policy': 'Student policy | Nexora',
      '/community': 'Community | Nexora',
    }
    document.title = titles[pathname] || 'Nexora'
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<Home />} />
          <Route path="programs" element={<Programs />} />
          <Route path="programs/:slug" element={<Program />} />
          <Route path="studio" element={<Learn />} />
          <Route path="paths" element={<Paths />} />
          <Route path="assess" element={<Assess />} />
          <Route path="about" element={<About />} />
          <Route path="stories" element={<Stories />} />
          <Route path="apply" element={<Apply />} />
          <Route path="contact" element={<Contact />} />
          <Route path="policy" element={<Policy />} />
          <Route path="community" element={<Community />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
