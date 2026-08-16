import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import styles from "./login.module.css";

async function LoginAction(formData: FormData) {
  "use server";

  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");

  const isValid = username === "admin" && password === "123";

  if (isValid) {
    const cookieStore = cookies();
    cookieStore.set({
      name: "auth",
      value: "token",
      path: "/",
      httpOnly: true,
      sameSite: "lax",
    });
    redirect("/dashboard");
  }

  redirect("/login?error=1");
}

export default function LoginPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string };
}) {
  const hasError = Boolean(searchParams && searchParams.error);

  return (
    <div className={styles.container}>
      <form action={LoginAction} className={styles.form}>
        <h2 className={styles.title}>Sign in</h2>
        {hasError && (
          <div className={styles.error}>Invalid username or password.</div>
        )}

        <label className={styles.label}>
          Username
          <input name="username" className={styles.input} required />
        </label>

        <label className={styles.label}>
          Password
          <input
            name="password"
            type="password"
            className={styles.input}
            required
          />
        </label>

        <button type="submit" className={styles.button}>
          Sign in
        </button>
      </form>
    </div>
  );
}
