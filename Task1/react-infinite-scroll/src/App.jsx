import { useEffect, useState } from "react";
import Skeleton from "./Skeleton";
import { useRef } from "react";
import { useCallback } from "react";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    console.log("1. useEffect triggered for page:", page);

    const fetchPosts = async () => {
      console.log("2. fetchPosts function started");
      setLoading(true);

      try {
        console.log("3. Attempting to fetch from API...");
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=10`,
        );
        console.log("4. API responded with status:", response.status);

        const data = await response.json();

        await new Promise ((resolve)=>setTimeout(resolve,2000));

        console.log(
          "5. Data parsed successfully. Found",
          data.length,
          "items.",
        );

        setPosts((prevPosts) => [...prevPosts, ...data]);

        if (data.length === 0) {
          setHasMore(false);
        }
      } catch (error) {
        console.error("🚨 Error caught in try/catch:", error);
      } finally {
        console.log("6. Finally block reached. Setting loading to false.");
        setLoading(false);
      }
    };

    fetchPosts();
  }, [page]);

  const observer = useRef();

  const lastPostRef = useCallback(
    (node) => {
      if (loading) return;

      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prevPage) => prevPage + 1);
        }
      });
      if (node) observer.current.observe(node);
    },
    [loading, hasMore],
  );

  return (
    <div className="main">
      <h1>Infinite Feed</h1>
      {posts.map((post, index) => {
        if (posts.length === index + 1) {
          return (
            <div ref={lastPostRef} className="card" key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </div>
          );
        }
        return (
          <div className="card" key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        );
      })}

      {loading && (
        <>
          <Skeleton />
          <Skeleton />
          <Skeleton />
        </>
      )}

      {!hasMore && <div className="end-message"> End of Posts</div>}
    </div>
  );
}
