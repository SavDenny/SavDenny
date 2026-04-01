import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<div>App entry — routes coming in Phase 6</div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
