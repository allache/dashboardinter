import React from "react";

const Users = () => {
  // مثال بيانات وهمية
  const users = [
    { id: 1, name: "أحمد", email: "ahmed@example.com" },
    { id: 2, name: "فاطمة", email: "fatima@example.com" },
    { id: 3, name: "سعيد", email: "said@example.com" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">جميع المستخدمين</h1>

      <table className="min-w-full bg-white rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="py-2 px-4 text-left">ID</th>
            <th className="py-2 px-4 text-left">الاسم</th>
            <th className="py-2 px-4 text-left">البريد الإلكتروني</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-b hover:bg-gray-50">
              <td className="py-2 px-4">{user.id}</td>
              <td className="py-2 px-4">{user.name}</td>
              <td className="py-2 px-4">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;