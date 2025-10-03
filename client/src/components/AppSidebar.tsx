import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Home, CheckSquare, FileText, Wallet, Camera, BarChart3, MessageSquare, Settings, Trophy } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useLanguage } from "@/lib/language-provider";
import { TranslationKey } from "@/lib/translations";

const getMainItems = (t: (key: TranslationKey) => string) => [
  {
    title: t("home"),
    url: "/",
    icon: Home,
  },
  {
    title: t("tasks"),
    url: "/tasks",
    icon: CheckSquare,
  },
  {
    title: t("notes"),
    url: "/notes",
    icon: FileText,
  },
  {
    title: t("finance"),
    url: "/finance",
    icon: Wallet,
  },
  {
    title: t("journal"),
    url: "/journal",
    icon: Camera,
  },
  {
    title: t("reports"),
    url: "/reports",
    icon: BarChart3,
  },
  {
    title: t("chat"),
    url: "/chat",
    icon: MessageSquare,
  },
];

const getBottomItems = (t: (key: TranslationKey) => string) => [
  {
    title: t("settings"),
    url: "/settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { t, language } = useLanguage();

  const mainItems = getMainItems(t);
  const bottomItems = getBottomItems(t);

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Trophy className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="font-bold text-lg">
              {language === 'ar' ? 'إدارتي' : 'My Manager'}
            </h2>
            <p className="text-xs text-muted-foreground">
              {language === 'ar' ? 'تطبيق الإدارة الشخصي' : 'Personal Management App'}
            </p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            {language === 'ar' ? 'القائمة الرئيسية' : 'Main Menu'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    data-testid={`nav-${item.title}`}
                  >
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          {bottomItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={location === item.url}
                data-testid={`nav-${item.title}`}
              >
                <Link href={item.url}>
                  <item.icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
