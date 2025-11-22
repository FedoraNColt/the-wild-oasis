import {
  deleteImage,
  getImageUrl,
  getPathFromUrl,
  uploadImage,
} from "./apiImages";
import supabase from "./supabase";

const BUCKET = "cabins";

export async function fetchCabins() {
  let { data, error } = await supabase.from(BUCKET).select("*");

  if (error) {
    console.error(error);
    throw new Error("Cabins could not be loaded.");
  }

  return data;
}

export async function fetchCabin(id) {
  const { data, error } = await supabase
    .from("cabins")
    .select("*")
    .eq("id", id)
    .single(); // or .maybeSingle() if id might not exist

  if (error) {
    console.error(error);
    throw new Error("Cabin could not be loaded.");
  }

  return data;
}

export async function deleteCabin(cabinId) {
  const oldCabin = await fetchCabin(cabinId);
  const oldImageUrl = oldCabin?.image;
  const oldImagePath = getPathFromUrl(oldImageUrl);
  if (oldImagePath) {
    await deleteImage(oldImagePath);
  }

  const { error } = await supabase.from(BUCKET).delete().eq("id", cabinId);
  if (error) {
    console.error(error);
    throw new Error("Cabins could not be deleted.");
  }
}

export async function createCabin(newCabin) {
  // https://ykietuljwfgtxwgfqhiv.supabase.co/storage/v1/object/public/cabin-images/cabin-001.jpg

  // 1. Upload Image
  const imagePath = await uploadImage(newCabin.image);
  const imageUrl = getImageUrl(imagePath);

  // 2. Create Cabin
  const { error } = await supabase
    .from("cabins")
    .insert([{ ...newCabin, image: imageUrl }])
    .select()
    .single();

  // 3. Delete image if there was an error creating the cabin
  if (error) {
    console.error(error);
    await deleteImage(imagePath);
    throw new Error("Cabins could not be created.");
  }
}

export async function updateCabin(cabinId, newCabin) {
  const oldCabin = await fetchCabin(cabinId);
  const oldImageUrl = oldCabin?.image;

  const imageUpdated = newCabin?.image !== oldImageUrl;

  let newImagePath;
  let newImageUrl = oldImageUrl;

  if (imageUpdated) {
    newImagePath = await uploadImage(newCabin.image);
    newImageUrl = getImageUrl(newImagePath);
  }

  const { error } = await supabase
    .from("cabins")
    .update({ ...newCabin, image: newImageUrl })
    .eq("id", cabinId)
    .select()
    .single();

  if (error) {
    console.error(error);
    if (newImagePath) await deleteImage(newImagePath);
    throw new Error("Cabins could not be updated.");
  }

  if (imageUpdated && oldImageUrl) {
    const oldImagePath = getPathFromUrl(oldImageUrl);
    if (oldImagePath) {
      await deleteImage(oldImagePath);
    }
  }
}
