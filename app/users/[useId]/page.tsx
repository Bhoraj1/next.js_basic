import { notFound } from "next/navigation";

async function fetchUsers(id: string) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  const user = await res.json();
  if (!res.ok) {
    return null;
  }
  return user;
}

const userPage = async ({ params }: { params: Promise<{ useId: string }> }) => {
  const { useId } = await params;
  const user = await fetchUsers(useId);
  if (!user) {
    notFound();
  }

  return (
    <div>
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Website: {user.website}</p>
    </div>
  );
};

export default userPage;
