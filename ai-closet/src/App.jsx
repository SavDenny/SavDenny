import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './screens/Home'
import Closet from './screens/Closet'
import DecisionTreeStep1 from './screens/DecisionTreeStep1'
import DecisionTreeStep2 from './screens/DecisionTreeStep2'
import DecisionTreeStep3 from './screens/DecisionTreeStep3'
import OutfitResult from './screens/OutfitResult'
import Outfits from './screens/Outfits'
import Insights from './screens/Insights'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/"                    element={<Home />} />
          <Route path="/closet"              element={<Closet />} />
          <Route path="/decide/step1"        element={<DecisionTreeStep1 />} />
          <Route path="/decide/step2"        element={<DecisionTreeStep2 />} />
          <Route path="/decide/step3"        element={<DecisionTreeStep3 />} />
          <Route path="/decide/result"       element={<OutfitResult />} />
          <Route path="/outfits"             element={<Outfits />} />
          <Route path="/insights"            element={<Insights />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
