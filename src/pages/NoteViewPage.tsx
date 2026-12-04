import { useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import Button from '../components/Button.tsx'
import { cardClass, hiddenCardClass } from '../styles/ui.ts'
import { useAuthState } from '../stores/auth.state.ts'
import { showToast } from '../stores/toast.state.ts'
import { formatNoteDate } from '../utils.ts'
import { useMutationState, useQuery } from '@tanstack/react-query'
import { fetchNote } from '../api.ts'

export default function NoteViewPage() {
  const { id } = useParams()
  const { key: visitKey, state: navigationState } = useLocation()
  const fromEdit = navigationState?.fromEdit === true
  const notifiedVisit = useRef<string | null>(null)
  const userId = useAuthState((state) => state.user?.id)
  const navigate = useNavigate()
  const updateStatuses = useMutationState({
    filters: { mutationKey: ['notes', 'update', id], exact: true },
    select: ({ state }) => state.status,
  })
  const updateStatus = updateStatuses.at(-1)

  const {
    data: note,
    isPending,
    isError,
  } = useQuery({
    queryKey: ['notes', id],
    queryFn: ({ signal }) => fetchNote(id!, signal),
    staleTime: 5 * 60 * 1000,
  })

  useEffect(() => {
    if (isPending || fromEdit || notifiedVisit.current === visitKey) return

    notifiedVisit.current = visitKey
    if (isError) {
      showToast('Could not load note.', 'error')
    } else if (!note || note.authorId !== userId) {
      showToast('Note not found.', 'error')
    } else {
      showToast(`Note “${note.title}” opened.`, 'info')
    }
  }, [fromEdit, isError, isPending, note, userId, visitKey])

  const backLink = (
    <Link
      className="text-sm text-muted transition-colors hover:text-ink"
      to="/notes"
    >
      ← Back to notes
    </Link>
  )

  if (isPending) {
    return (
      <div className="mx-auto max-w-160 px-5 pt-12 text-muted">Loading…</div>
    )
  }

  if (isError) {
    return (
      <div className="mx-auto flex max-w-160 flex-col gap-6 px-5 pt-12 pb-16">
        {backLink}
        <p className="rounded-lg border border-dashed border-line-strong px-4 py-10 text-center text-muted">
          Failed to load note, please try again later
        </p>
      </div>
    )
  }

  if (!note || note.authorId !== userId) {
    return (
      <div className="mx-auto flex max-w-160 flex-col gap-6 px-5 pt-12 pb-16">
        {backLink}
        <p className="rounded-lg border border-dashed border-line-strong px-4 py-10 text-center text-muted">
          Note not found
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-160 flex-col gap-6 px-5 pt-12 pb-16">
      {backLink}
      {updateStatus === 'pending' && (
        <p className="text-sm text-muted" role="status">
          Saving changes…
        </p>
      )}
      {updateStatus === 'error' && (
        <p className="text-sm text-danger" role="alert">
          Could not save changes. Edit the note to try again.
        </p>
      )}
      <article
        className={`flex flex-col gap-3 ${note.hidden ? hiddenCardClass : cardClass}`}
      >
        <header className="flex items-baseline justify-between gap-4">
          <h1 className="text-2xl font-semibold tracking-[-0.01em] wrap-anywhere">
            {note.title}
          </h1>
          <span className="text-meta text-muted">
            {note.hidden ? 'Hidden' : 'Visible'}
          </span>
        </header>
        <time
          className="text-meta text-muted"
          dateTime={note.createdAt.toISOString()}
        >
          {formatNoteDate(note.createdAt)}
        </time>
        {note.tags.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {note.tags.map((tag, index) => (
              <li
                key={`${tag}-${index}`}
                className="rounded-full bg-tag px-2.5 py-0.5 text-xs text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
        {note.content ? (
          <p className="whitespace-pre-wrap wrap-anywhere">{note.content}</p>
        ) : (
          <p className="text-muted">No content</p>
        )}
        <footer className="mt-2 flex justify-end">
          <Button
            disabled={updateStatus === 'pending'}
            onClick={() => navigate(`/notes/${note.id}/edit`)}
          >
            Edit
          </Button>
        </footer>
      </article>
    </div>
  )
}
