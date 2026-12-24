import type { Metadata } from "next";
import { GroupHome } from "@/components/group/GroupHome";
import { groupSite } from "@/lib/group-content";

export const metadata: Metadata = {
  title: `Blog | ${groupSite.groupName}`,
  description:
    "Stories from Odisha's coast — heritage, travel tips, and hospitality from Hotel Golden Anchor.",
};

export default function BlogRoute() {
  return <GroupHome page="blog" />;
}