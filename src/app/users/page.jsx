import React from "react";
import { CircleDollar } from "@gravity-ui/icons";
import { Card } from "@heroui/react";
import Link from "next/link";
import { getUsersData } from "@/lib/data";

const Users = async () => {
  const users = await getUsersData();

  console.log(users);

  return (
    <div className="max-w-250 mx-auto grid grid-cols-3 p-5 gap-5">
      {users.map((user) => {
        return (
            <Card key={user._id} className="w-[300px] bg-warning/20 rounded-2xl">
              <CircleDollar
                aria-label="Dollar sign icon"
                className="text-primary size-6"
                role="img"
              />
              <Card.Header>
                <Card.Title>{user.name}</Card.Title>
                <Card.Description>
                  {user.email}
                </Card.Description>
                <Card.Description>
                  {user.phone}
                </Card.Description>
                <Card.Description>
                  {user.address}
                </Card.Description>
              </Card.Header>
            </Card>
        );
      })}
    </div>
  );
};

export default Users;
