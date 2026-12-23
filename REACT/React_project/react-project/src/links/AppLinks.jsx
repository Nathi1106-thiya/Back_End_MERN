import {
  LayoutTemplate,
  Boxes,
  CreditCard,
  Compass,
  Navigation,
  Layers,
  SlidersHorizontal,
  Database,
  UserCog,
} from 'lucide-react'

export const dayNavItems = [
  { id: '01', path: '/day-01', label: 'Day 01', project: 'Student Portal', icon: LayoutTemplate },
  { id: '02', path: '/day-02', label: 'Day 02', project: 'Props & Children', icon: Boxes },
  { id: '03', path: '/day-03', label: 'Day 03', project: 'Reusable Cards', icon: CreditCard },
  { id: '04', path: '/day-04', label: 'Day 04', project: 'Router Portal', icon: Compass },
  { id: '05', path: '/day-05', label: 'Day 05', project: 'useNavigate Flow', icon: Navigation },
  { id: '06', path: '/day-06', label: 'Day 06', project: 'Outlet Layout', icon: Layers },
  { id: '07', path: '/day-07', label: 'Day 07', project: 'State & Toggle', icon: SlidersHorizontal },
  { id: '08', path: '/day-08', label: 'Day 08', project: 'Data Rendering', icon: Database },
  { id: '09', path: '/day-09', label: 'Day 09', project: 'CRUD Manager', icon: UserCog },
]
