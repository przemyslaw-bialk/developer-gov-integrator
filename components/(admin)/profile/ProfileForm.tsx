import {
  createProfileInfoAction,
  getUserProfileInfoAction,
} from "@/actions/profile.actions";

import ProfileFormHeader from "./ProfileFormHeader";
import ProfileFormCompanyInfo from "./ProfileFormCompanyInfo";
import ProfileFormAddress from "./ProfileFormAddress";
import ProfileFormFooter from "./ProfileFormFooter";

const ProfileForm = async () => {
  const user = await getUserProfileInfoAction();

  if (!user) return;

  return (
    <form
      action={createProfileInfoAction}
      className="mx-auto w-full space-y-6 "
    >
      <ProfileFormHeader />
      <ProfileFormCompanyInfo user={user} />
      <ProfileFormAddress user={user} />
      <ProfileFormFooter />
    </form>
  );
};

export default ProfileForm;
