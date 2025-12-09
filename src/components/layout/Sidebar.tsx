"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Package, Box, Warehouse, Calculator, Truck, FileText, X, ChevronRight, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

type SubMenuItem = {
  title: string;
  url: string;
};

type MenuItem = {
  title: string;
  url: string;
  icon: LucideIcon;
  items?: SubMenuItem[];
};

const menuItems: MenuItem[] = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  {
    title: "Đặt chỉ",
    url: "/dat-chi",
    icon: Package,
    items: [
      { title: "Danh sách", url: "/dat-chi" },
      { title: "Lịch sử đặt chỉ", url: "/dat-chi/lich-su" },
    ],
  },
  {
    title: "Đặt thùng",
    url: "/dat-thung",
    icon: Box,
    items: [
      { title: "Danh sách", url: "/dat-thung" },
      { title: "Lịch sử đặt thùng", url: "/dat-thung/lich-su" },
    ],
  },
  {
    title: "Kho chỉ",
    url: "/kho-chi",
    icon: Warehouse,
    items: [
      { title: "Tồn kho", url: "/kho-chi" },
      { title: "Lịch sử xuất nhập", url: "/kho-chi/lich-su" },
    ],
  },
  { title: "Định mức chỉ", url: "/dinh-muc-chi", icon: Calculator },
  {
    title: "Nhà cung cấp",
    url: "/nha-cung-cap-chi",
    icon: Truck,
    items: [
      { title: "Nhà cung cấp", url: "/nha-cung-cap-chi" },
      { title: "Loại chỉ", url: "/nha-cung-cap-chi/loai-chi" },
      { title: "Màu chỉ", url: "/nha-cung-cap-chi/mau-chi" },
    ],
  },
  { title: "Đơn hàng PO", url: "/don-hang-po", icon: FileText },
];

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
  collapsed?: boolean;
}

interface NavItemProps {
  item: MenuItem;
  pathname: string;
  onNavigate?: () => void;
  collapsed?: boolean;
}

function NavItem({ item, pathname, onNavigate, collapsed }: NavItemProps) {
  const isActive = pathname === item.url || pathname.startsWith(`${item.url}/`);
  const hasSubItems = item.items && item.items.length > 0;

  if (collapsed) {
    return (
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild>
          <Link
            href={item.url}
            onClick={onNavigate}
            className={cn(
              "flex items-center justify-center rounded-lg p-2.5 transition-colors",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <item.icon className="h-5 w-5" />
          </Link>
        </TooltipTrigger>
        <TooltipContent side="right" sideOffset={10}>
          {item.title}
        </TooltipContent>
      </Tooltip>
    );
  }

  if (!hasSubItems) {
    return (
      <Link
        href={item.url}
        onClick={onNavigate}
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
          isActive
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-muted hover:text-foreground"
        )}
      >
        <item.icon className="h-4 w-4 shrink-0" />
        <span className="truncate">{item.title}</span>
      </Link>
    );
  }

  return (
    <Collapsible defaultOpen={isActive}>
      <CollapsibleTrigger className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors text-muted-foreground hover:bg-muted hover:text-foreground group">
        <item.icon className="h-4 w-4 shrink-0" />
        <span className="flex-1 text-left truncate">{item.title}</span>
        <ChevronRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-90" />
      </CollapsibleTrigger>
      <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        <div className="ml-4 border-l pl-4 py-1 space-y-1">
          {item.items!.map((subItem) => {
            const isSubActive = pathname === subItem.url;
            return (
              <Link
                key={subItem.url}
                href={subItem.url}
                onClick={onNavigate}
                className={cn(
                  "flex items-center rounded-lg px-3 py-1.5 text-sm transition-colors",
                  isSubActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <span className="truncate">{subItem.title}</span>
              </Link>
            );
          })}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

interface SidebarContentProps {
  onNavigate?: () => void;
  collapsed?: boolean;
}

function SidebarContent({ onNavigate, collapsed }: SidebarContentProps) {
  const pathname = usePathname();

  return (
    <ScrollArea className="h-full py-4">
      <nav className={cn("space-y-1", collapsed ? "px-2" : "px-2")}>
        {menuItems.map((item) => (
          <NavItem
            key={item.url}
            item={item}
            pathname={pathname}
            onNavigate={onNavigate}
            collapsed={collapsed}
          />
        ))}
      </nav>
    </ScrollArea>
  );
}

export function Sidebar({ open, onClose, collapsed }: SidebarProps) {
  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "hidden lg:flex h-screen flex-col border-r bg-background transition-all duration-300 ease-in-out overflow-hidden",
          collapsed ? "w-[68px]" : "w-64"
        )}
      >
        <div className={cn(
          "flex h-14 items-center border-b transition-all duration-300",
          collapsed ? "justify-center px-2" : "px-4"
        )}>
          {collapsed ? (
            <LayoutDashboard className="h-6 w-6 text-primary" />
          ) : (
            <span className="font-semibold whitespace-nowrap">Quản lý Nhà máy</span>
          )}
        </div>
        <SidebarContent collapsed={collapsed} />
      </aside>

      <Sheet open={open} onOpenChange={onClose}>
        <SheetContent side="left" className="w-64 p-0">
          <SheetHeader className="flex h-14 flex-row items-center justify-between border-b px-4">
            <SheetTitle>Quản lý Nhà máy</SheetTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </SheetHeader>
          <SidebarContent onNavigate={onClose} collapsed={false} />
        </SheetContent>
      </Sheet>
    </TooltipProvider>
  );
}

