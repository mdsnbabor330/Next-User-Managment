import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    return (
        <div>
        <div>
        Click Here:
        <Link href={'/users'} className="text-red-500"> USERS</Link>
      </div>
      <div>
        Click Here: 
        <Link href={'/form'} className='text-blue-500'>FORM</Link>
      </div>
      <div>
        Click Here: 
        <Link href={'/member'} className='text-blue-500'>MEMBER</Link>
      </div>
        </div>
    );
};

export default Navbar;