import {
  deleteImage,
  getImageUrl,
  getPathFromUrl,
  uploadImage,
} from "./apiImages";
import supabase, { supabaseUrl } from "./supabase";

const CABIN_IMAGES_BUCKET = "cabin-images";

export async function fetchCabins() {
  let { data, error } = await supabase.from("cabins").select("*");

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
  const oldImagePath = getPathFromUrl(oldImageUrl, CABIN_IMAGES_BUCKET);

  const cabinsWithSameImage = await checkIfOtherCabinsWithSameImageExist(
    oldImageUrl,
    cabinId
  );

  if (oldImagePath && !cabinsWithSameImage) {
    await deleteImage(oldImagePath, CABIN_IMAGES_BUCKET);
  }

  const { error } = await supabase.from("cabins").delete().eq("id", cabinId);
  if (error) {
    console.error(error);
    throw new Error("Cabins could not be deleted.");
  }
}

export async function createCabin(newCabin) {
  // https://ykietuljwfgtxwgfqhiv.supabase.co/storage/v1/object/public/cabin-images/cabin-001.jpg

  const isDuplicate =
    typeof newCabin?.image === "string" &&
    newCabin.image.startsWith(supabaseUrl);

  // 1. Upload Image
  const imagePath = isDuplicate
    ? ""
    : await uploadImage(newCabin.image, CABIN_IMAGES_BUCKET);
  const imageUrl = isDuplicate
    ? newCabin.image
    : getImageUrl(imagePath, CABIN_IMAGES_BUCKET);

  // 2. Create Cabin
  const { data, error } = await supabase
    .from("cabins")
    .insert([{ ...newCabin, image: imageUrl }])
    .select()
    .single();

  // 3. Delete image if there was an error creating the cabin
  if (error) {
    console.error(error);
    if (!isDuplicate) await deleteImage(imagePath, CABIN_IMAGES_BUCKET);
    throw new Error("Cabins could not be created.");
  }

  return data;
}

export async function updateCabin(cabinId, newCabin) {
  // 1. Check if the image is updated or not
  const oldCabin = await fetchCabin(cabinId);
  const oldImageUrl = oldCabin?.image;
  const isImageUpdated = newCabin?.image !== oldImageUrl;

  let newImagePath;
  let newImageUrl = oldImageUrl;

  // 2. Upload the new image
  if (isImageUpdated) {
    newImagePath = await uploadImage(newCabin.image, CABIN_IMAGES_BUCKET);
    newImageUrl = getImageUrl(newImagePath, CABIN_IMAGES_BUCKET);
  }

  // 3. Update cabin with new image
  const { data, error } = await supabase
    .from("cabins")
    .update({ ...newCabin, image: newImageUrl })
    .eq("id", cabinId)
    .select()
    .single();

  if (error) {
    console.error(error);
    if (newImagePath) await deleteImage(newImagePath, CABIN_IMAGES_BUCKET);
    throw new Error("Cabins could not be updated.");
  }

  // 4. Check if other cabins use the same old image, if not, then delete
  const cabinsWithSameImage = await checkIfOtherCabinsWithSameImageExist(
    oldImageUrl,
    cabinId
  );
  if (isImageUpdated && oldImageUrl && !cabinsWithSameImage) {
    const oldImagePath = getPathFromUrl(oldImageUrl, CABIN_IMAGES_BUCKET);
    if (oldImagePath) {
      await deleteImage(oldImagePath, CABIN_IMAGES_BUCKET);
    }
  }

  return data;
}

async function checkIfOtherCabinsWithSameImageExist(oldImageUrl, cabinId) {
  const { data: cabinsWithSameImage, error: sameImgError } = await supabase
    .from("cabins")
    .select("id")
    .eq("image", oldImageUrl)
    .neq("id", cabinId);

  console.log(cabinsWithSameImage);

  if (sameImgError) {
    console.error(sameImgError);
    throw new Error("Could not check image usage now.");
  }

  return cabinsWithSameImage?.length !== 0;
}
