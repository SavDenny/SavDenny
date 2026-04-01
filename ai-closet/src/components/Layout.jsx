import BottomNav from './BottomNav'

function Layout({ children }) {
  return (
    <div className="app-shell">
      <main className="screen">
        {children}
      </main>
      <BottomNav />
    </div>
  )
}

export default Layout
