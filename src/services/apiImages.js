import supabase, { supabaseUrl } from "./supabase";

const BUCKET = "cabin-images";
const BASE_URL = `${supabaseUrl}/storage/v1/object/public/${BUCKET}/`;

export async function uploadImage(imageFile) {
  const imagePath = `${Math.random()}-${imageFile.name}`.replaceAll("/", "");

  const { data, error } = await supabase.storage
    .from(BUCKET)
    .upload(imagePath, imageFile);

  if (error) {
    throw new Error("Image could not be uploaded now.");
  }
  return data.path;
}

export async function deleteImage(imageName) {
  const { error } = await supabase.storage.from(BUCKET).remove([imageName]);
  if (error) {
    throw new Error("Image could not be deleted now.");
  }
}

export function getImageUrl(imagePath) {
  return `${BASE_URL}/${imagePath}`;
}

export function getPathFromUrl(imageUrl) {
  if (!imageUrl?.startsWith(BASE_URL)) return null;
  return imageUrl.slice(BASE_URL.length + 1);
}
