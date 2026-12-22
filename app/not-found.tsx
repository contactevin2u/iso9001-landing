import NotFoundError from 'next/dist/client/components/not-found-error'
import RootDocument from '@/components/RootDocument'

/** Next's standard 404 page. It sits outside the language groups, so it brings its own <html>. */
export default function NotFound() {
  return (
    <RootDocument locale="en">
      <NotFoundError />
    </RootDocument>
  )
}
