import styles from "./PostDetails.module.css";

interface Post {
  id: number | string;
  title: string;
  body?: string;
}

export default function PostDetails({ post }: { post: Post }) {
  return (
    <main className={styles.container}>
      <section className={styles.card}>
        <div className={styles.id}>Post #{post.id}</div>
        <h1 className={styles.title}>{post.title}</h1>
        {post.body && <p className={styles.body}>{post.body}</p>}
      </section>
    </main>
  );
}
