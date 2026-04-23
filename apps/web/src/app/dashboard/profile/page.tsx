import { Badge } from "@pubshare/ui";

import { ProfileForm } from "@/components/forms/profile-form";
import { getMyProfile } from "@/lib/api";

export default async function DashboardProfilePage() {
  const profile = await getMyProfile();

  return (
    <>
      <div>
        <Badge>Profile setup</Badge>
        <h1 className="mt-4 font-serif text-5xl text-ink">Build trust before the first message is ever sent.</h1>
      </div>
      <ProfileForm profile={profile} />
    </>
  );
}

