import avatar1Img from "@assets/avatars/Avatar1.png";
import avatar2Img from "@assets/avatars/Avatar2.png";
import avatar3Img from "@assets/avatars/Avatar3.png";
import avatar4Img from "@assets/avatars/Avatar4.png";
import type { IAvatarPreset } from "@ptypes/profile.types";

const avatarPresets: IAvatarPreset[] = [
  {
    id: "avatar1",
    label: "Avatar 1",
    imageSrc: avatar1Img,
  },
  {
    id: "avatar2",
    label: "Avatar 2",
    imageSrc: avatar2Img,
  },
  {
    id: "avatar3",
    label: "Avatar 3",
    imageSrc: avatar3Img,
  },
  {
    id: "avatar4",
    label: "Avatar 4",
    imageSrc: avatar4Img,
  },
];

export { avatarPresets };
