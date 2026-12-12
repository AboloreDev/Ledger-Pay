import { Link, useLocation } from "react-router-dom";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";

type NavItem = {
  title: string;
  url?: string;
  icon?: React.ReactNode;
  items?: { title: string; url: string }[];
};

function isRouteActive(pathname: string, url: string) {
  if (url === "/") return pathname === "/";
  return  pathname.startsWith(`${url}/*`);
}

export function NavMain({ items }: { items: NavItem[] }) {
  const { pathname } = useLocation();

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-4">
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                isActive={
                  item.url ? isRouteActive(pathname, item.url) : false
                }
                tooltip={item.title}
                render={<Link to={item.url ?? "#"} />}
                className="h-15 rounded-xl px-2 transition-colors duration-200 hover:bg-primary hover:text-primary-foreground data-active:bg-primary data-active:text-primary-foreground"
              >
                {item.icon && <span className="shrink-0">{item.icon}</span>}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
