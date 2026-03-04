"use client"

import {
  LayoutDashboard,
  Sparkles,
  History,
  Settings,
  Users,
  FileText,
  MessageSquare,
  ClipboardList,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"

const navGroups = [
  {
    label: "概要",
    items: [
      { title: "ダッシュボード", url: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "コンテンツ",
    items: [
      { title: "新規生成", url: "/content", icon: Sparkles },
      { title: "履歴", url: "/content/history", icon: History },
    ],
  },
  {
    label: "採用CRM",
    items: [
      { title: "候補者管理", url: "/recruit", icon: Users },
      { title: "スカウト生成", url: "/recruit/scout", icon: MessageSquare },
      { title: "面談ログ", url: "/recruit/meetings", icon: ClipboardList },
    ],
  },
  {
    label: "書類作成",
    items: [
      { title: "書類管理", url: "/documents", icon: FileText },
    ],
  },
  {
    label: "その他",
    items: [
      { title: "設定", url: "/settings", icon: Settings },
    ],
  },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
                  L
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">LiP Portal</span>
                  <span className="text-xs text-muted-foreground">統合業務ポータル</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {navGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={
                        item.url === "/dashboard"
                          ? pathname === "/dashboard"
                          : pathname.startsWith(item.url)
                      }
                    >
                      <Link href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                瀧
              </div>
              <div className="flex flex-col gap-0.5 leading-none">
                <span className="text-sm font-medium">瀧田隆希</span>
                <span className="text-xs text-muted-foreground">takita@lip-inc.jp</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
