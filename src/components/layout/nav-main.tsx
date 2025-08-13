"use client";
import { ChevronLeft, type LucideIcon } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { SidebarGroup, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from "@/components/ui/sidebar";
import { Link } from "@tanstack/react-router";

export type NavigationItem =
  | {
      title: string;
      url: string;
      icon: LucideIcon;
      isActive?: boolean;
      group?: undefined;
      items?: undefined;
    }
  | {
      group: string;
      icon?: LucideIcon;
      isActive?: boolean;
      items: {
        title: string;
        url: string;
        icon: LucideIcon;
        isActive?: boolean;
      }[];
      title?: undefined;
      url?: undefined;
    };

export function NavMain({ items }: { items: NavigationItem[] }) {
  return (
    <SidebarGroup>
      <SidebarMenu dir="rtl">
        {items.map((item) =>
          item.items ? (
            <Collapsible key={item.group} asChild defaultOpen={item.isActive} className="group/collapsible">
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton tooltip={item.group} className="cursor-pointer">
                    {item.icon && <item.icon className="!w-6 !h-6" />}
                    <span>{item.group}</span>
                    <ChevronLeft className=" mr-auto transition-transform duration-200 group-data-[state=open]/collapsible:-rotate-90 " />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-[slideUp_300ms_ease-out] data-[state=open]:animate-[slideDown_300ms_ease-out]">
                  <SidebarMenuSub>
                    {item.items.map((subItem) => (
                      <SidebarMenuSubItem key={subItem.title}>
                        <SidebarMenuSubButton asChild>
                          <Link to={subItem.url}>
                            {subItem.icon && <subItem.icon className="!w-6 !h-6" />}
                            <span>{subItem.title}</span>
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          ) : (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild tooltip={item.title}>
                <a href={item.url}>
                  {item.icon && <item.icon className="!w-6 !h-6" />}
                  <span>{item.title}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        )}
      </SidebarMenu>
    </SidebarGroup>
  );
}
