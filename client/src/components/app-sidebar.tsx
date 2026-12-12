import * as React from "react"

import { NavMain } from "./nav-main"
import { NavUser } from "./nav-user"
import {
  SquaresFourIcon,
  StorefrontIcon,
  CreditCardIcon,
  CommandIcon,
  UsersIcon,
  RepeatIcon,
  ChartPolarIcon,
  BookOpenIcon,

} from "@phosphor-icons/react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "./ui/sidebar"


import {
  ADMIN_ROUTES,
  MERCHANT_ROUTES,
} from "../app/routes";

export const adminData = {
  user: {
    name: "Platform Admin",
    email: "admin@ledger-pay.lol",
    avatar: "/avatars/admin.jpg",
  },

  navMain: [
    {
      title: "Overview",
      url: ADMIN_ROUTES.overview,
      icon: <SquaresFourIcon />,
    },
    {
      title: "Merchants",
      url: ADMIN_ROUTES.merchants,
      icon: <StorefrontIcon />,
    },
    {
      title: "Payments",
      url: ADMIN_ROUTES.payments,
      icon: <CreditCardIcon />,
    },
    {
      title: "Reconciliation",
      url: ADMIN_ROUTES.reconciliation,
      icon: <RepeatIcon />,
    },
    {
      title: "Audit Logs",
      url: ADMIN_ROUTES.webhooks,
      icon: <ChartPolarIcon />,
    },
  ],
};

export const merchantData = {
  user: {
    name: "Merchant",
    email: "merchant@example.com",
    avatar: "/avatars/merchant.jpg",
  },

  navMain: [
    {
      title: "Overview",
      url: MERCHANT_ROUTES.overview,
      icon: <SquaresFourIcon />,
    },
    {
      title: "Payments",
      url: MERCHANT_ROUTES.payments,
      icon: <CreditCardIcon />,
    },
    {
      title: "Journal",
      url: MERCHANT_ROUTES.journal,
      icon: <BookOpenIcon />,
    },
    {
      title: "Reconciliation",
      url: MERCHANT_ROUTES.reconciliation,
      icon: <RepeatIcon />,
    },
    {
      title: "Profile",
      url: MERCHANT_ROUTES.profile,
      icon: <UsersIcon />,
    }
  ],


};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem className="mb-10">
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<a href="#" />}
            >
              <CommandIcon className="size-5!" />
              <span className="text-base font-semibold">Ledger Pay Inc.</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={adminData.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={adminData.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
