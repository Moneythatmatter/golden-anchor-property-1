import type { Metadata } from "next";
import { GroupHome } from "@/components/group/GroupHome";
import { groupSite } from "@/lib/group-content";

export const metadata: Metadata = {
  title: `About Us | ${groupSite.groupName}`,
  description:
    "Hotel Golden Anchor — born of the sea, rooted in Odisha since 1990. Heritage, leadership, and our vision for the coast ahead.",
};

export default function AboutRoute() {
  return <GroupHome showAboutPage />;
}