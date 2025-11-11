import { useMemo } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ScrollArea } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { cn, getActiveNavFromPath } from "@/src/utils/helpers";
import { topNavItems } from "@/src/utils/routes";
import { Button, Iconify } from "@/src/components/elements";
import Image from "next/image";
import { signOut } from "next-auth/react";

interface Props {
  toggle: () => void;
}
const Sidebar = ({ toggle }: Props) => {
  const pathname = usePathname();

  const active = useMemo(() => {
    return getActiveNavFromPath(pathname);
  }, [pathname]);

  return (
    <section className="flex flex-col justify-between gap-6 h-full">
      <Image
        src={"/logo.png"}
        alt="brutalism logo"
        width={0}
        height={0}
        sizes="100vw"
        className="w-36 ml-6 rounded-xl object-contain"
      />

      <div className="space-y-4 flex flex-col justify-between gap-5 h-full">
        <ScrollArea.Autosize className="flex-1 " offsetScrollbars>
          <div className="space-y-1.5 px-3">
            {topNavItems.map((item) => {
              if (!item.path && item.menus) {
                return (
                  <SubMenuItem
                    key={item.id}
                    label={item.label}
                    icon={item.icon}
                    active={active}
                    toggle={toggle}
                    menus={item.menus}
                  />
                );
              } else {
                return (
                  <NavLinkItem
                    key={item.id}
                    icon={item.icon}
                    label={item.label}
                    active={active === item.id}
                    href={item.path}
                    toggle={toggle}
                  />
                );
              }
            })}
          </div>
        </ScrollArea.Autosize>

        <div className="space-y-5 px-3">
          <div className="bg-white border border-theme-border rounded space-y-1.5 p-4">
            <h3 className="mid_text font-semibold">Upgrade to Pro</h3>
            <p className="text-label xs_text">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nemo,
              nesciunt.
            </p>
            <Button
              startIcon={
                <Iconify icon="hugeicons:arrow-right-02" className="text-2xl" />
              }
              title="Upgrade Now"
              customStyle="font-bold!  sm_text!"
            />
          </div>

          <Button
            variant="outlineDanger"
            title="Logout"
            size="sm"
            startIcon={<Iconify icon="tabler:logout" className="lag_text" />}
            customStyle="px-3"
            onClick={() => signOut({ callbackUrl: "/auth/login" })}
          />
        </div>
      </div>
    </section>
  );
};

export default Sidebar;

const NavLinkItem = ({
  icon,
  label,
  active,
  href,
  toggle,
}: {
  icon: string;
  label: string;
  active: boolean;
  href: string;
  toggle: () => void;
}) => {
  return (
    <div
      className={cn(
        "h-10 w-full hover:text-black px-4 capitalize transition-colors duration-300 ease-in rounded",
        active
          ? "text-black bg-white border border-theme-border"
          : "bg-transparent text-black/60"
      )}
    >
      <Link
        onClick={toggle}
        href={href}
        className="flex gap-3 items-center w-full h-full"
      >
        <Iconify icon={icon} className="lag_text" />
        <p className="xs_text">{label}</p>
      </Link>
    </div>
  );
};

const SubMenuItem = ({
  active,
  menus,
  toggle,
  label,
  icon,
}: {
  active: number;
  menus: { id: number; label: string; path: string }[];
  toggle: () => void;
  label: string;
  icon: string;
}) => {
  const [opened, { toggle: toggleMenu }] = useDisclosure();

  return (
    <div
      className={cn(
        "w-full hover:text-black capitalize hover:bg-lightGray transition-colors duration-300 ease-in rounded-lg",
        opened ? "text-black" : "text-black/60"
      )}
    >
      <div
        onClick={toggleMenu}
        className={cn(
          "cursor-pointer w-full flex items-center justify-between h-10 px-4 rounded",
          opened && "border bg-white border-theme-border"
        )}
      >
        <div className="flex flex-1 items-center gap-3">
          <Iconify icon={icon} className="lag_text" />
          <p className="xs_text truncate flex-1">{label}</p>
        </div>

        <Iconify
          icon="mdi:chevron-down"
          className={cn(
            "mid_text flex-none hover_transit",
            opened ? "rotate-180" : "rotate-0"
          )}
        />
      </div>

      <div className={cn("py-2 space-y-1.5", !opened && "hidden")}>
        {menus.map((menu) => (
          <div
            key={menu.id}
            className={cn(
              "h-10 w-full hover:text-black px-8 capitalize hover:bg-primary/20 transition-colors duration-300 ease-in rounded-lg",
              active === menu.id
                ? "text-black border bg-white border-theme-border"
                : "bg-transparent text-black/60"
            )}
          >
            <Link
              onClick={toggle}
              href={menu.path}
              className="flex gap-3 items-center w-full h-full"
            >
              <p className="xs_text">{menu.label}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
