import React from "react";
import Link from "next/link";

interface User {
    id: number;
    name: string;
    email: string;
}

const UsersPage = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users', {cache: 'no-store'});
    const users: User[] = await res.json();

    return (
        <div className="flex items-center justify-center h-screen flex-col gap-4">
            <h1 className="text-2xl font-bold">Users Page</h1>
            <p className="text-sm text-gray-500">{new Date().toLocaleTimeString()}</p>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                    </tr>)}
                </tbody>
            </table>
            <Link href="/users/new" className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded">New User</Link>
        </div>
    )
}

export default UsersPage;