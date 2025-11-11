import { colors } from "@/src/utils/constants";
import { cn } from "@/src/utils/helpers";
import {
  AvatarProps,
  Avatar as MantineAvatar,
  MantineSize,
} from "@mantine/core";

interface Props extends AvatarProps {
  firstName: string;
  lastName?: string;
  url?: string | null;
  size?: number | MantineSize | (string & {}) | undefined;
  customStyle?: string;
}

export const Avatar = ({
  firstName,
  lastName = "",
  url,
  size = "md",
  customStyle,
  ...props
}: Props) => {
  return (
    <div className={cn("w-max", customStyle)}>
      {url ? (
        <MantineAvatar src={url} alt={firstName} size={size} {...props}>
          <MantineAvatar color={colors.primary} size={size} {...props}>
            {firstName.charAt(0)}
            {lastName?.charAt(0)}
          </MantineAvatar>
        </MantineAvatar>
      ) : (
        <MantineAvatar color={colors.primary} size={size} {...props}>
          {firstName.charAt(0)}
          {lastName?.charAt(0)}
        </MantineAvatar>
      )}
    </div>
  );
};
