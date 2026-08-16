import UserDetailsPageComponent from "../_components/user";
import Link from "next/link";

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
};

async function getUser(id: string): Promise<User> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch user");
  }

  return res.json();
}

export default async function UserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getUser(id);

  return (
    <main style={{ padding: "2rem" }}>
      <Link href="/dashboard/users">← Back to users</Link>
      <UserDetailsPageComponent user={user} />
    </main>
  );
}
