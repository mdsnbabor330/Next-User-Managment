'use client';

import React from "react";
import { AlertDialog, Button, Table } from "@heroui/react";
import Link from "next/link";


const UserTable = ({ users, deleteUserAction }) => {
  const handelDelete = async (userId) => {
    await deleteUserAction(userId);
  };
  return (
    <div>
      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label="Team members" className="min-w-[600px]">
            <Table.Header>
              <Table.Column isRowHeader>Name</Table.Column>
              <Table.Column>Email</Table.Column>
              <Table.Column>Phone</Table.Column>
              <Table.Column>Address</Table.Column>
              <Table.Column>Actions</Table.Column>
            </Table.Header>
            <Table.Body>
              {users.map((user) => {
                return (
                  <Table.Row key={user._id}>
                    <Table.Cell>{user.name}</Table.Cell>
                    <Table.Cell>{user.email}</Table.Cell>
                    <Table.Cell>{user.phone}</Table.Cell>
                    <Table.Cell>{user.address}</Table.Cell>
                    <Table.Cell className={"space-x-1.5"}>
                      <Link href={`/member/${user._id}`}>
                        <Button variant="outline" className="text-sky-500">
                          Details
                        </Button>
                      </Link>
                      <Link href={`/member/${user._id}/edit`}>
                        <Button variant="outline" className="text-green-500">
                          Edit
                        </Button>
                      </Link>
                      <AlertDialog>
                        <Button variant="danger">Delete</Button>
                        <AlertDialog.Backdrop>
                          <AlertDialog.Container>
                            <AlertDialog.Dialog className="sm:max-w-[400px]">
                              <AlertDialog.CloseTrigger />
                              <AlertDialog.Header>
                                <AlertDialog.Icon status="danger" />
                                <AlertDialog.Heading>
                                  Delete user permanently?
                                </AlertDialog.Heading>
                              </AlertDialog.Header>
                              <AlertDialog.Body>
                                <p>
                                  This will permanently delete{" "}
                                  <strong>{user.name}</strong> and all of its
                                  data. This action cannot be undone.
                                </p>
                              </AlertDialog.Body>
                              <AlertDialog.Footer>
                                <Button slot="close" variant="tertiary">
                                  Cancel
                                </Button>
                                <Button
                                  onClick={() => handelDelete(user._id)}
                                  slot="close"
                                  variant="danger"
                                >
                                  Delete User
                                </Button>
                              </AlertDialog.Footer>
                            </AlertDialog.Dialog>
                          </AlertDialog.Container>
                        </AlertDialog.Backdrop>
                      </AlertDialog>
                    </Table.Cell>
                  </Table.Row>
                );
              })}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
};

export default UserTable;
