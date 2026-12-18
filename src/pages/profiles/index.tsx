import { useState } from "react";

import { useCollection } from "@context/CollectionContext";
import { useProfile } from "@context/ProfileContext";
import type { IProfileInput } from "@ptypes/profile.types";

import { ProfilesUI } from "./interface";

function Profiles() {
  const { activeProfile, clerkEmail, syncError, updateMyProfile, signOutUser } =
    useProfile();
  const { stats } = useCollection();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmitProfile = (input: IProfileInput) => {
    void updateMyProfile(input);
  };

  return (
    <ProfilesUI
      profile={activeProfile}
      email={clerkEmail}
      stats={stats}
      syncError={syncError}
      isModalOpen={isModalOpen}
      onOpenEdit={() => setIsModalOpen(true)}
      onCloseModal={() => setIsModalOpen(false)}
      onSubmitProfile={handleSubmitProfile}
      onSignOut={() => void signOutUser()}
    />
  );
}

export { Profiles };
