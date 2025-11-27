import supabase, { supabaseUrl } from "./supabase";

const BASE_URL = `${supabaseUrl}/storage/v1/object/public`;

export async function uploadImage(imageFile, bucket) {
  const imagePath = `${Math.random()}-${imageFile.name}`.replaceAll("/", "");

  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(imagePath, imageFile);

  if (error) {
    throw new Error("Image could not be uploaded now.");
  }
  return data.path;
}

export async function deleteImage(imageName, bucket) {
  const { error } = await supabase.storage.from(bucket).remove([imageName]);
  if (error) {
    throw new Error("Image could not be deleted now.");
  }
}

export function getImageUrl(imagePath, bucket) {
  return `${BASE_URL}/${bucket}/${imagePath}`;
}

export function getPathFromUrl(imageUrl, bucket) {
  const bucketURL = `${BASE_URL}/${bucket}`;
  if (!imageUrl?.startsWith(bucketURL)) return null;
  return imageUrl.slice(bucketURL.length + 1);
}
