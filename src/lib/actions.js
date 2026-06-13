import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export const createUser = async(formdata)=>{
    'use server';

    const newUser = Object.fromEntries(formdata.entries());
    const res = await fetch('http://localhost:8000/users',{
        method:'POST',
        headers :{
            'Content-type':'application/json'
        },
        body:JSON.stringify(newUser)
    })
    const data = await res.json();
    if(data.insertedId){
        revalidatePath('/member')
    }
    return data;
}

export const UpdateUser = async(id,formdata)=>{
    'use server';

    const UpdateUser = Object.fromEntries(formdata.entries());
    const res = await fetch(`http://localhost:8000/users/${id}`,{
        method:'PATCH',
        headers :{
            'Content-type':'application/json'
        },
        body:JSON.stringify(UpdateUser)
    })
    const data = await res.json();

    if(data.modifiedCount > 0){
        revalidatePath('/member');
        redirect('/member');
    }
    
    return data;
}

export const deleteUser = async(id)=>{
    'use server';

    const res = await fetch(`http://localhost:8000/users/${id}`,{
        method: 'DELETE'
    });
    const data = await res.json();
    console.log('after delete' , data);

    if(data.deletedCount>0){
        revalidatePath('/member')
    }

    return data;

}