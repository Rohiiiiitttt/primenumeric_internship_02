async function getUsers() {
  const res = await fetch("http://127.0.0.1:8000/api/users/", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  return res.json();
}

export default async function DashboardPage() {
  const users = await getUsers();

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>

      <table className="border border-collapse w-full">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Name</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user: any) => (
            <tr key={user.id}>
              <td className="border px-4 py-2">{user.id}</td>
              <td className="border px-4 py-2">{user.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
