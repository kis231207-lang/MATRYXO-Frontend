import { Link } from 'react-router-dom'
import { EmptyState } from '../components/ui/index.js'

export default function NotFound() {
  return (
    <div className="center-page">
      <EmptyState icon="alert" title="Page not found" text="This page does not exist in the MATRYXO demo." action={<Link to="/">Back to MATRYXO Home</Link>} />
    </div>
  )
}
