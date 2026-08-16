import PostDetails from "../_components/PostDetails";

interface Post {
  id: string;
  title: string;
  body?: string;
}

export async function generateStaticParams() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();
  return posts.map((post: Post) => {
    return {
      id: post.id.toString(),
    };
  });
}

export default async function getPostDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
  );

  const postData = await response.json();

  return <PostDetails post={postData} />;
}
