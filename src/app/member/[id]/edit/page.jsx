import { UpdateUser } from "@/lib/actions";
import { getUsersDetails } from "@/lib/data";
import { Button, Input, Label, TextField } from "@heroui/react";
import React from "react";

const EditUserData = async ({ params }) => {
  const { id } = await params;
  const user = await getUsersDetails(id);

    const updateUserWrapper = async (formData) =>{
        'use server';
        return await UpdateUser(id,formData);
    }

  return (
    <div className="max-w-100 mx-auto shadow-sm p-5 border-2 border-gray-100 rounded-2xl">
        <h1 className="mb-3 font-bold text-xl text-sky-500">Update User</h1>
      <form action={updateUserWrapper} className="flex flex-col gap-4">
        <TextField
          className="w-full"
          name="name"
          type="text"
          variant="secondary"
          defaultValue={user?.name}
        >
          <Label>Name</Label>
          <Input placeholder="Enter your name"  />
        </TextField>
        <TextField
          className="w-full"
          name="email"
          type="email"
          variant="secondary"
          defaultValue={user?.email}
        >
          <Label>Email</Label>
          <Input placeholder="Enter your email"  />
        </TextField>
        <TextField
          className="w-full"
          name="phone"
          type="tel"
          variant="secondary"
          defaultValue={user?.phone}
        >
          <Label>Phone</Label>
          <Input
            placeholder="Enter your phone number"
          />
        </TextField>
        <TextField 
        className="w-full" 
        type="text" 
        name="address" 
        variant="secondary" 
        defaultValue={user?.address}>
          <Label>Address</Label>
          <Input placeholder="Enter your address"  />
        </TextField>
        <div className=" space-x-2">
          <Button slot="close" variant="secondary">
            Cancel
          </Button>
          <Button type="submit" slot="close">
            Update
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditUserData;
