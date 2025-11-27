import { getImageUrl, uploadImage } from "./apiImages";
import supabase from "./supabase";

const AVATAR_IMAGES_BUCKET = "avatars";

export async function login({ email, password }) {
  let { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error(error);
    throw new Error("There was an error while logging in.");
  }

  return data;
}

export async function getCurrentUser() {
  const { data: session } = await supabase.auth.getSession();
  if (!session.session) return null;
  const { data, error } = await supabase.auth.getUser();

  if (error) throw new Error(error.message);

  return data?.user;
}

export async function logout() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}

export async function signup({ fullName, email, password }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        fullName,
      },
    },
  });

  if (error) {
    console.error(error);
    throw new Error("There was an error while signing up.");
  }

  return data;
}

export async function updateUser({ password, fullName, avatar }) {
  let updatedData;
  if (password) updatedData = { password };
  if (fullName) updatedData = { data: { fullName } };

  const { data: updatedUser, error } = await supabase.auth.updateUser(
    updatedData
  );
  console.log(updatedUser);
  if (error) {
    console.error(error);
    throw new Error("There was an error while updating the account info.");
  }

  if (!avatar) return updatedUser;
  const avatarPath = await uploadImage(avatar, AVATAR_IMAGES_BUCKET);
  const avatarUrl = getImageUrl(avatarPath, AVATAR_IMAGES_BUCKET);
  updatedData = { data: { avatar: avatarUrl } };

  const { data: updatedUserWithAvatar, error: avatarError } =
    await supabase.auth.updateUser(updatedData);
  if (avatarError) {
    console.error(avatarError);
    throw new Error("There was an error while updating the avatar");
  }
  return updatedUserWithAvatar;
}
