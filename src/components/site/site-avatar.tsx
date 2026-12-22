import Image from "next/image";
import { cn } from "@/lib/utils";
import githubAvatar from "../../../public/identity/github-avatar.jpg";

export function SiteAvatar({ className }: { className?: string }) {
  return (
    <Image
      alt=""
      className={cn(
        "size-6 shrink-0 rounded-full object-cover ring-1 ring-border",
        className,
      )}
      height={48}
      src={githubAvatar}
      unoptimized
      width={48}
    />
  );
}
