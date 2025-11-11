export const topNavItems = [
  {
    id: 1,
    icon: "hugeicons:marketing",
    label: "Marketing",
    path: "/dashboard",
  },

  {
    id: 2,
    icon: "mdi:analytics",
    label: "Analytics",
    path: "/dashboard",
  },

  {
    id: 3,
    icon: "material-symbols:business-center-sharp",
    label: "Business",
    path: "/dashboard",
  },

  {
    id: 4,
    icon: "ant-design:project-twotone",
    label: "Project",
    path: "/dashboard",
  },

  {
    id: 5,
    icon: "proicons:apps",
    label: "Apps",
    menus: [
      {
        id: 6,
        label: "Calender",
        path: "/dashboard/students",
      },
      {
        id: 7,
        label: "Email",
        path: "/dashboard/email",
      },
      {
        id: 8,
        label: "Invoice",
        path: "/dashboard/tutors",
      },
      {
        id: 9,
        label: "Charts",
        path: "/dashboard/tutors",
      },
      {
        id: 10,
        label: "Widget",
        path: "/dashboard/tutors",
      },
    ],
  },

  {
    id: 11,
    icon: "bxs:file",
    label: "Content",
    menus: [
      {
        id: 12,
        label: "Charts",
        path: "/dashboard/library/courses",
      },
      {
        id: 13,
        label: "Invoice",
        path: "/dashboard/library/resources",
      },
    ],
  },
  {
    id: 14,
    icon: "mdi:user",
    label: "Users",
    menus: [
      {
        id: 15,
        label: "Overview",
        path: "/dashboard/finance",
      },
      {
        id: 16,
        label: "Payouts",
        path: "/dashboard/finance/payouts",
      },
      {
        id: 17,
        label: "Transactions",
        path: "/dashboard/finance/transactions",
      },
    ],
  },
];
