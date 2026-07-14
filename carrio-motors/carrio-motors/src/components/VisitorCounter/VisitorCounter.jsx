import { FaUserGroup } from 'react-icons/fa6'
import useVisitorCount from '../../hooks/useVisitorCount'
import './visitorcounter.css'

export default function VisitorCounter() {
  const visitors = useVisitorCount()
  return (
    <div className="visitor-badge" title="Total site visitors">
      <FaUserGroup size={13} />
      <span>{visitors.toLocaleString()}</span>
    </div>
  )
}
