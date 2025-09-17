import React from "react";
import Link from 'next/link';

export default function Header () {
    return (
        <>
            <header>
                <div className='flex justify-between'>
                    <Link href='/'>Home</Link>
                    <nav>
                        <Link href='todolist'>TodoList</Link>
                        <Link href='newtodo'>NewTodo</Link>
                    </nav>
                </div>
            </header>
        </>
    );
}