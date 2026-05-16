import './globals.css'

export const metadata = {
  title: 'The Agency — AI Specialist Agents',
  description: 'A complete collection of AI agent personalities for every domain',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
