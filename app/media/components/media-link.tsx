import Link from "next/link";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Link>;

export default function MediaLink({ href, ...props }: Props) {
  let target = href;
  if (typeof href === "string" && href.startsWith("/") && !href.startsWith("//") && href !== "/media" && !href.startsWith("/media/")) {
    target = "/media" + href;
  }
  return <Link href={target} {...props} />;
}
