import { Link, Outlet } from 'react-router'

export default function Layout() {
  return (
    <div>
      <header className="border-b border-stone-200 p-4">
        <nav className="mx-auto flex max-w-6xl items-center justify-between">
          <Link to="/" className="text-xl font-bold">
            KAIZ
          </Link>
          <div className="flex gap-4 text-sm">
            <Link to="/shop">Shop</Link>
            <Link to="/cart">Cart</Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl p-4">
        <Outlet />
      </main>
    </div>
  )
}
