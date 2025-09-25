export const metadata = {
  title: 'PFAS Map AI',
  description: 'Carte mondiale de l’exposition PFAS (démo)'
}

import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header className="header">
          <div className="brand">PFAS Map AI</div>
          <nav className="nav">
            <a href="/" aria-label="Carte">Carte</a>
            <a href="https://vercel.com" target="_blank" rel="noreferrer">Powered by Vercel</a>
          </nav>
        </header>
        <main className="main">{children}</main>
        <footer className="footer">© {new Date().getFullYear()} PFAS Map AI – Démo</footer>
      </body>
    </html>
  )
}
