import Link from "next/link";
import styles from "./_components/PostsList.module.css";

interface Post {
  id: string;
  title: string;
}

async function getPostsData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  return response.json();
}

export default async function Page() {
  const postsData = await getPostsData();
  return (
    <div className={styles.container}>
      {postsData.map((post: Post) => {
        return (
          <div key={post.id} className={styles.item}>
            <Link href={`posts/${post.id}`} className={styles.link}>
              {post.title}
            </Link>
          </div>
        );
      })}
    </div>
  );
}
