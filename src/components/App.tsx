import { createBrowserRouter, Link, RouterProvider } from 'react-router'
import LoginPage from '../pages/LoginPage.tsx'
import RegisterPage from '../pages/RegisterPage.tsx'
import NotesPage from '../pages/NotesPage.tsx'
import CreateNotePage from '../pages/CreateNotePage.tsx'
import NoteViewPage from '../pages/NoteViewPage.tsx'
import EditNotePage from '../pages/EditNotePage.tsx'
import ErrorPage from '../pages/ErrorPage.tsx'
import Layout from '../pages/Layout.tsx'
import ToastViewport from './ToastViewport.tsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useThemeStore } from '../stores/theme.state.ts'

const queryClient = new QueryClient()

const router = createBrowserRouter([
  {
    errorElement: <ErrorPage />,
    children: [
      {
        path: '/login',
        element: <LoginPage />,
      },
      {
        path: '/register',
        element: <RegisterPage />,
      },
      {
        element: <Layout />,
        children: [
          {
            path: '/notes',
            element: <NotesPage />,
          },
          {
            path: '/notes/new',
            element: <CreateNotePage />,
          },
          {
            path: '/notes/:id',
            element: <NoteViewPage />,
          },
          {
            path: '/notes/:id/edit',
            element: <EditNotePage />,
          },
          {
            path: '/',
            element: (
              <div className="mx-auto flex max-w-160 items-center gap-2 px-5 pt-12">
                home page
                <Link className="font-medium underline" to="/login">
                  Login
                </Link>
                <Link className="font-medium underline" to="/register">
                  Register
                </Link>
              </div>
            ),
          },
        ],
      },
    ],
  },
])

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ToastViewport />
      <QueryDevtools />
    </QueryClientProvider>
  )
}

function QueryDevtools() {
  const theme = useThemeStore((state) => state.theme)

  return (
    <ReactQueryDevtools
      theme={theme}
      initialIsOpen={false}
      buttonPosition="top-left"
    />
  )
}
