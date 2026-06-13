
import AddUser from "@/components/AddUser";
import UserTable from "@/components/UserTable";
import { createUser, deleteUser } from "@/lib/actions";
import { getUsersData } from "@/lib/data";

import React from "react";


const Members = async () => {
  const users = await getUsersData();
  console.log("users form member", users);

  

  return (
    <div className="p-8">
        <div className="flex justify-end items-center my-3">
            <AddUser createUserAction={createUser}></AddUser>
        </div>
      <UserTable users={users} deleteUserAction={deleteUser} ></UserTable>
    </div>
  );
};

export default Members;
