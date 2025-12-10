import {
  IconBottle,
  IconBuildingWarehouse,
  IconCamera,
  IconChartBar,
  IconDashboard,
  IconDatabase,
  IconFileAi,
  IconFileDescription,
  IconReport,
  IconUsers
} from '@tabler/icons-react'
import type { NavData } from '@/types'

export const navData: NavData = {
  user: {
    name: 'Admin',
    email: 'admin@sheba.com',
    avatar: '/avatars/shadcn.jpg'
  },
  navMain: [
    {
      title: 'Dashboard',
      url: '/',
      icon: IconDashboard
    },
    {
      title: 'Medicines',
      url: '/medicines',
      icon: IconBottle
    },
    {
      title: 'Inventory',
      url: '/inventory',
      icon: IconChartBar
    },
    {
      title: 'Suppliers',
      url: '/suppliers',
      icon: IconBuildingWarehouse
    },
    {
      title: 'Manufacturers',
      url: '/manufacturers',
      icon: IconUsers
    }
  ],
  navClouds: [
    {
      title: 'Capture',
      icon: IconCamera,
      isActive: true,
      url: '#',
      items: [
        {
          title: 'Active Proposals',
          url: '#',
          icon: undefined
        },
        {
          title: 'Archived',
          url: '#',
          icon: undefined
        }
      ]
    },
    {
      title: 'Proposal',
      icon: IconFileDescription,
      url: '#',
      items: [
        {
          title: 'Active Proposals',
          url: '#',
          icon: undefined
        },
        {
          title: 'Archived',
          url: '#',
          icon: undefined
        }
      ],
      isActive: false
    },
    {
      title: 'Prompts',
      icon: IconFileAi,
      url: '#',
      items: [
        {
          title: 'Active Proposals',
          url: '#',
          icon: undefined
        },
        {
          title: 'Archived',
          url: '#',
          icon: undefined
        }
      ],
      isActive: false
    }
  ],
  // navSecondary: [
  // 	{
  // 		title: 'Settings',
  // 		url: '#',
  // 		icon: IconSettings,
  // 	},
  // ],
  reports: [
    {
      title: 'Low Stocks',
      url: '#',
      icon: IconDatabase
    },
    {
      title: 'Summary',
      url: '#',
      icon: IconReport
    }
  ]
}
