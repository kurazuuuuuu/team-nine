import { Navigate, Route, Routes } from 'react-router'
import { SiteLayout } from './components/SiteLayout'
import { EditPage } from './pages/EditPage'
import { ItemDetailPage } from './pages/ItemDetailPage'
import { ItemListPage } from './pages/ItemListPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<ItemListPage />} />
        <Route path="/items/:id" element={<ItemDetailPage />} />
        <Route path="/items/:id/edit" element={<EditPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>
      <Route path="/login" element={<LoginPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
