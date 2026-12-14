import * as React from "react"

import { NavMain } from "./nav-main"
import {motion} from "framer-motion"
import { NavUser } from "./nav-user"
import {
  SquaresFourIcon,
  StorefrontIcon,
  CreditCardIcon,
  RepeatIcon,
  ChartPolarIcon,
  BookOpenIcon,

} from "@phosphor-icons/react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "./ui/sidebar"


import {
  ADMIN_ROUTES,
  MERCHANT_ROUTES,
} from "../app/routes";
import { useAuth } from "../hooks/is_authenticated";

export const adminData = {
 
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
  ],


};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const {user} = useAuth();

  const navMain = user?.role == "MERCHANT" ? merchantData : adminData

  return (
    <Sidebar collapsible="offcanvas" {...props} className=" bg-slate-950 text-white">
      <SidebarHeader className=" bg-slate-950 text-white">
        <SidebarMenu>
          <SidebarMenuItem className="mb-8">
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5! hover:bg-none!"
              render={<a href="#" />}
            >
             <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-2xl font-bold tracking-tight">
              Ledger<span className="text-blue-400">Pay</span>
            </h1>
          </motion.div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className=" bg-slate-950 text-white">
        <NavMain items={navMain.navMain} />
      </SidebarContent>
      <SidebarFooter className=" bg-slate-950">
       {user && <NavUser user={user} />}
      </SidebarFooter>
    </Sidebar>
  )
}
