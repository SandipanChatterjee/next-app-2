type Geo = {
  lat: string;
  lng: string;
};

type Address = {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
};

type Company = {
  name: string;
  catchPhrase: string;
  bs: string;
};

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
};

const getData = async (): Promise<User[]> => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    // cache: "no-store", // SSR
    // next: { revalidate: 10 }, // ISR
    cache: "force-cache",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  const data: User[] = await res.json();
  return data;
};

export default async function Home(): Promise<JSX.Element> {
  const data = await getData();

  return (
    <main className="w-full">
      <header className="mb-4">
        <h1 className="text-2xl font-bold">Users</h1>
        <p className="text-sm text-zinc-600">
          List of users fetched from JSONPlaceholder
        </p>
      </header>

      {Array.isArray(data) && data.length > 0 ? (
        <section aria-label="Users list">
          <ul className="grid gap-3 list-none p-0 m-0">
            {data.map((user) => (
              <li key={user.id}>
                <article className="p-3 rounded-md">
                  <header>
                    <h2 className="text-lg font-semibold">
                      {user.name}{" "}
                      <span className="text-sm text-zinc-500">
                        @{user.username}
                      </span>
                    </h2>
                  </header>

                  <address className="not-italic text-sm text-zinc-600">
                    <div>
                      {user.email} • {user.phone}
                    </div>
                    <div>
                      {user.address.street}, {user.address.city}
                    </div>
                  </address>

                  <footer className="mt-2 text-sm text-zinc-500">
                    <div>
                      {user.company.name} — {user.company.catchPhrase}
                    </div>
                    <a
                      className="text-blue-600"
                      href={`http://${user.website}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {user.website}
                    </a>
                  </footer>
                </article>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <p>No data available.</p>
      )}
    </main>
  );
}
