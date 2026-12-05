import { useInfiniteQuery } from '@tanstack/react-query'
import { useWindowVirtualizer } from '@tanstack/react-virtual'
import {
  memo,
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { fetchNotes, notesListQueryKey } from '../api.ts'
import Button from './Button.tsx'
import NoteCard from './NoteCard.tsx'
import type { Note } from '../types.ts'

type NoteListProps = {
  queryString: string
  onDelete: (note: Note) => void
}

function NoteList({ queryString, onDelete }: NoteListProps) {
  const {
    data,
    isPending,
    isError,
    hasNextPage,
    fetchNextPage,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useInfiniteQuery({
    queryKey: notesListQueryKey(queryString),
    queryFn: ({ pageParam, signal }) =>
      fetchNotes(queryString, pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.next,
    staleTime: 5 * 60 * 1000,
  })

  const pages = data?.pages
  const notes = useMemo(
    () => pages?.flatMap((page) => page.data) ?? [],
    [pages],
  )

  if (isPending) {
    return <p className="text-muted">Loading…</p>
  }

  if (isError && !data) {
    return (
      <p className="rounded-lg border border-dashed border-line-strong px-4 py-10 text-center text-muted">
        Failed to load notes, please try again later
      </p>
    )
  }

  if (notes.length === 0 && !hasNextPage) {
    return (
      <p className="rounded-lg border border-dashed border-line-strong px-4 py-10 text-center text-muted">
        No notes found
      </p>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {notes.length > 0 && (
        <VirtualNoteCards notes={notes} onDelete={onDelete} />
      )}
      {isFetchNextPageError && (
        <p className="text-sm text-danger" role="alert">
          Could not load more notes. Try again.
        </p>
      )}
      {hasNextPage && (
        <Button
          className="self-center"
          type="button"
          disabled={isFetching}
          onClick={() => void fetchNextPage({ cancelRefetch: false })}
        >
          {isFetchingNextPage ? 'Loading…' : 'Load more'}
        </Button>
      )}
    </div>
  )
}

function VirtualNoteCards({
  notes,
  onDelete,
}: {
  notes: Note[]
  onDelete: NoteListProps['onDelete']
}) {
  const listRef = useRef<HTMLDivElement>(null)
  const [scrollMargin, setScrollMargin] = useState(0)
  const getItemKey = useCallback((index: number) => notes[index].id, [notes])

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return

    const measureListTop = () => {
      setScrollMargin(list.getBoundingClientRect().top + window.scrollY)
    }

    measureListTop()
    const observer = new ResizeObserver(measureListTop)
    observer.observe(document.body)
    window.addEventListener('resize', measureListTop)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measureListTop)
    }
  }, [])

  const virtualizer = useWindowVirtualizer({
    count: notes.length,
    getItemKey,
    estimateSize: () => 180,
    gap: 12,
    overscan: 3,
    scrollMargin,
  })

  return (
    <div
      ref={listRef}
      className="relative"
      style={{ height: virtualizer.getTotalSize() }}
    >
      {virtualizer.getVirtualItems().map((row) => (
        <div
          key={row.key}
          data-index={row.index}
          ref={virtualizer.measureElement}
          className="absolute inset-x-0 top-0"
          style={{ transform: `translateY(${row.start - scrollMargin}px)` }}
        >
          <NoteCard note={notes[row.index]} onDelete={onDelete} />
        </div>
      ))}
    </div>
  )
}

export default memo(NoteList)
