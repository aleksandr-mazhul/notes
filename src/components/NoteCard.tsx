import { memo } from 'react'
import type { Note } from '../types'
import { Link } from 'react-router'
import { cardClass, hiddenCardClass } from '../styles/ui.ts'
import { useFavoritesStore } from '../stores/favorites.state.ts'
import { showToast } from '../stores/toast.state.ts'
import Button from './Button.tsx'
import { formatNoteDate } from '../utils.ts'

type Props =
  | { note: Note; onDelete: (note: Note) => void }
  | { note: Omit<Note, 'id'>; onDelete?: never }

function NoteCard({ note, onDelete }: Props) {
  const noteId = 'id' in note ? note.id : undefined
  const isFavorite = useFavoritesStore(
    (state) => noteId !== undefined && state.noteIds.includes(noteId),
  )
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)

  return (
    <article
      className={
        note.hidden
          ? `flex flex-col gap-2 ${hiddenCardClass} opacity-60 transition-opacity focus-within:opacity-100 hover:opacity-100`
          : `flex flex-col gap-2 ${cardClass}`
      }
    >
      <header className="flex items-start justify-between gap-3">
        <h2 className="min-w-0 wrap-anywhere text-card-title font-semibold">
          {onDelete ? (
            <Link className="hover:underline" to={`/notes/${note.id}`}>
              {note.title}
            </Link>
          ) : (
            note.title
          )}
        </h2>
        <div className="flex shrink-0 items-center gap-2">
          <span className="text-meta text-muted">
            {note.hidden ? 'Hidden' : 'Visible'}
          </span>
          {noteId !== undefined && (
            <button
              type="button"
              aria-label={`Favorite ${note.title}`}
              aria-pressed={isFavorite}
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              className={`grid size-9 cursor-pointer place-items-center rounded-md border text-lg leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                isFavorite
                  ? 'border-line-strong bg-tag text-ink hover:border-ink'
                  : 'border-transparent text-muted hover:bg-tag hover:text-ink'
              }`}
              onClick={() => {
                toggleFavorite(noteId)
                showToast(
                  isFavorite
                    ? `“${note.title}” removed from favorites.`
                    : `“${note.title}” added to favorites.`,
                )
              }}
            >
              <span aria-hidden="true">{isFavorite ? '★' : '☆'}</span>
            </button>
          )}
        </div>
      </header>
      <time
        className="text-meta text-muted"
        dateTime={note.createdAt.toISOString()}
      >
        {formatNoteDate(note.createdAt)}
      </time>
      {note.content && (
        <p className="mt-1 whitespace-pre-wrap wrap-anywhere">{note.content}</p>
      )}
      <footer className="mt-2 flex items-center justify-between gap-4">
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
        {onDelete && (
          <Button variant="danger" onClick={() => onDelete(note)}>
            Delete
          </Button>
        )}
      </footer>
    </article>
  )
}

export default memo(NoteCard)
