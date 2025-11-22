import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";
import FormRow from "../../ui/FormRow";

function CreateCabinForm() {
  const { register, handleSubmit, reset, getValues, formState } = useForm();
  const { errors } = formState;
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: createCabin,
    onSuccess: () => {
      toast.success("New cabin has been created successfully");
      queryClient.invalidateQueries({
        queryKey: ["cabins"],
      });
      reset();
    },
    onError: (err) => toast.error(err.message),
  });

  function onSubmit(data) {
    mutate({ ...data, image: data.image[0] });
  }

  function onError(errors) {
    // console.error(errors);
  }
  return (
    <Form onSubmit={handleSubmit(onSubmit, onError)}>
      <FormRow label="Cabin Name" htmlFor="name" error={errors?.name?.message}>
        <Input
          disabled={isPending}
          type="text"
          id="name"
          {...register("name", { required: "This field is required." })}
        />
      </FormRow>

      <FormRow
        label="Maximum Capacity"
        htmlFor="maxCapacity"
        error={errors?.maxCapacity?.message}
      >
        <Input
          disabled={isPending}
          type="number"
          id="maxCapacity"
          {...register("maxCapacity", {
            required: "This field is required.",
            min: { value: 1, message: "The capacity should be at least one." },
          })}
        />
      </FormRow>

      <FormRow
        label="Regular Price"
        htmlFor="regularPrice"
        error={errors?.regularPrice?.message}
      >
        <Input
          disabled={isPending}
          type="number"
          id="regularPrice"
          {...register("regularPrice", {
            required: "This field is required.",
            valueAsNumber: true,
            min: {
              value: 1,
              message: "The regular price should be at least one.",
            },
          })}
        />
      </FormRow>

      <FormRow
        label="Discount"
        htmlFor="discount"
        error={errors?.discount?.message}
      >
        <Input
          disabled={isPending}
          type="number"
          id="discount"
          defaultValue={0}
          {...register("discount", {
            required: "This field is required.",
            validate: (value) =>
              value <= getValues("regularPrice") ||
              "The discount should be less than the regular price.",
          })}
        />
      </FormRow>

      <FormRow
        label="Description for website"
        htmlFor="description"
        error={errors?.description?.message}
      >
        <Textarea
          disabled={isPending}
          type="number"
          id="description"
          defaultValue=""
          {...register("description", { required: "This field is required." })}
        />
      </FormRow>

      <FormRow
        label="Cabin photo"
        htmlFor="image"
        error={errors?.image?.message}
      >
        <FileInput
          disabled={isPending}
          id="image"
          accept="image/*"
          {...register("image", { required: "This field is required." })}
        />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button $variation="secondary" type="reset">
          Cancel
        </Button>
        <Button disabled={isPending}>Add cabin</Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
