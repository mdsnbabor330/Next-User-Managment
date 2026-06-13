

export const getUsersData = async()=>{
    const res = await fetch('http://localhost:8000/users');
    const users = res.json();
    return users;
}
export const getUsersDetails = async(id)=>{
    const res = await fetch(`http://localhost:8000/users/${id}`);
    const usersDetails = res.json();
    return usersDetails;
}