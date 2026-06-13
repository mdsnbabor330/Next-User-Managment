"use client"
import React from 'react';
import {FloppyDisk} from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
} from "@heroui/react";
import { redirect } from 'next/navigation';


const onSubmit = async (e)=>{
    e.preventDefault();

    const formData = new FormData(e.target);
    const newUsers = Object.fromEntries(formData.entries());
    console.log(newUsers);

    const res =await fetch("http://localhost:8000/users",{
      method: 'POST',
      headers: {
        'Content-type':'application/json'
      },
      body: JSON.stringify(newUsers)
    })
    const adduser = await res.json();
    console.log(adduser);

    if(adduser.success){
      alert('users added successfully');
      redirect('/users')
    }
}

const UserData = () => {
    
    
    return (
       <Form className="w-full max-w-100 mx-auto p-10 shadow-2xl" onSubmit={onSubmit}>
      <Fieldset>
        <Fieldset.Legend>Profile Settings</Fieldset.Legend>
        <Description>Update your profile information.</Description>
        <FieldGroup>
          <TextField
            isRequired
            name="name"
            validate={(value) => {
              if (value.length < 3) {
                return "Name must be at least 3 characters";
              }
              return null;
            }}
          >
            <Label>Name</Label>
            <Input placeholder="John Doe" />
            <FieldError />
          </TextField>
          <TextField isRequired name="email" type="email">
            <Label>Email</Label>
            <Input placeholder="john@example.com" />
            <FieldError />
          </TextField>
          <TextField isRequired name="phone" type="text">
            <Label>Phone</Label>
            <Input placeholder="+009867578687" />
            <FieldError />
          </TextField>
          <TextField isRequired name="address" type="text">
            <Label>Address</Label>
            <Input placeholder="address" />
            <FieldError />
          </TextField>
          
        </FieldGroup>
        <Fieldset.Actions>
          <Button type="submit">
            <FloppyDisk />
            Add User
          </Button>
          <Button type="reset" variant="secondary">
            Cancel
          </Button>
        </Fieldset.Actions>
      </Fieldset>
    </Form>
    );
};

export default UserData;