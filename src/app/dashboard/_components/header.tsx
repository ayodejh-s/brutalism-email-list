import { Avatar, Button, Iconify } from "@/src/components/elements";
import { SearchInput } from "@/src/components/formInputs";
import { useAppSelector } from "@/src/redux/store";

const Header = () => {
  const { user } = useAppSelector((state) => state.user);

  return (
    <header className="fixed bg-lightGray z-50 w-[calc(100%-250px)] h-16 px-4 flex items-center justify-between border-b border-theme-border">
      <SearchInput setSearchInput={(val) => console.log(val)} />

      <div className="flex items-center gap-4">
        <Button
          variant="outlineGray"
          title=""
          startIcon={
            <Iconify icon="hugeicons:settings-01" className=" lag_text" />
          }
          data-lock-button
          customStyle="h-8 w-8 rounded-full p-0"
        />
        <Button
          variant="outlineGray"
          title=""
          startIcon={
            <Iconify icon="hugeicons:translation" className=" lag_text" />
          }
          data-lock-button
          customStyle="h-8 w-8 rounded-full p-0"
        />
        <Button
          variant="outlineGray"
          title=""
          startIcon={<Iconify icon="hugeicons:mail-01" className="lag_text" />}
          data-lock-button
          customStyle="h-8 w-8 rounded-full p-0"
          badgeNumber={user?.unreadMessages}
        />
        <Button
          variant="outlineGray"
          title=""
          startIcon={
            <Iconify icon="hugeicons:notification-01" className=" lag_text" />
          }
          data-lock-button
          customStyle="h-8 w-8 rounded-full p-0"
          badgeNumber={user?.unreadNotifications}
        />
        <Avatar
          className="border border-primary bg-primary"
          color={"white"}
          firstName={user?.name || ""}
        />
      </div>
    </header>
  );
};

export default Header;
