import CreatePost from './pages/CreatePost'
import {Routes, Route } from 'react-router-dom'
import Feed from './pages/Feed'
const App = () => {
  return (
    
      <Routes>
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/feed" element={<Feed />} />
      </Routes>
    
  )
}

export default App  


