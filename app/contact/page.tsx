import type { Metadata } from "next";
import { GroupHome } from "@/components/group/GroupHome";
import { groupSite } from "@/lib/group-content";

export const metadata: Metadata = {
  title: `Contact | ${groupSite.groupName}`,
  description:
    "Get in touch with Hotel Golden Anchor — reservations, events, and enquiries for Paradeep and Dhamara.",
};

export default function ContactRoute() {
  return <GroupHome page="contact" />;
}