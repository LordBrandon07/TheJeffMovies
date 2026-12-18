import { useState } from "react";

import { useProfile } from "@context/ProfileContext";
import type { IProfile, IProfileInput } from "@ptypes/profile.types";

import { ProfilesUI } from "./interface";

function Profiles() {
  const {
    profiles,
    activeProfile,
    createProfile,
    updateProfile,
    deleteProfile,
    selectProfile,
  } = useProfile();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<IProfile | null>(null);
  const [deletingProfile, setDeletingProfile] = useState<IProfile | null>(null);

  const handleOpenCreate = () => {
    setEditingProfile(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (profile: IProfile) => {
    setEditingProfile(profile);
    setIsModalOpen(true);
  };

  const handleSubmitProfile = (input: IProfileInput) => {
    if (editingProfile) {
      updateProfile(editingProfile.id, input);
    } else {
      createProfile(input);
    }
  };

  const handleConfirmDelete = () => {
    if (!deletingProfile) return;
    deleteProfile(deletingProfile.id);
    setDeletingProfile(null);
  };

  return (
    <ProfilesUI
      profiles={profiles}
      activeProfileId={activeProfile?.id ?? null}
      isModalOpen={isModalOpen}
      editingProfile={editingProfile}
      deletingProfile={deletingProfile}
      onOpenCreate={handleOpenCreate}
      onOpenEdit={handleOpenEdit}
      onCloseModal={() => setIsModalOpen(false)}
      onSubmitProfile={handleSubmitProfile}
      onSelectProfile={selectProfile}
      onRequestDelete={setDeletingProfile}
      onCancelDelete={() => setDeletingProfile(null)}
      onConfirmDelete={handleConfirmDelete}
    />
  );
}

export { Profiles };
