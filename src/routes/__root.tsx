import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'


import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Protevia — Comparez votre mutuelle santé gratuitement',
      },
      {
        name: 'description',
        content: 'Arrêtez de payer trop cher votre mutuelle. En 5 minutes, Hicham analyse votre contrat et vous prouve que vous pouvez avoir les mêmes remboursements pour moins cher.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
