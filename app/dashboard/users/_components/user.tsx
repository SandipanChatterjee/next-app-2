"use client";

type UserData = {
  id: number;
  name: string;
  email?: string;
  username?: string;
  phone?: string;
  website?: string;
};

type UserProps = {
  user: UserData;
};

export default function UserDetailsPageComponent({ user }: UserProps) {
  return (
    <div>
      <h1>{user.name}</h1>
      <p>
        <strong>Username:</strong> {user.username}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Phone:</strong> {user.phone}
      </p>
      <p>
        <strong>Website:</strong> {user.website}
      </p>
    </div>
  );
}
