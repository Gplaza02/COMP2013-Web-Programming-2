import PostCard from "./PostCard.jsx";

export default function PostContainer({ posts }) {
    const addedPosts = [...posts].sort((a, b) => b.id - a.id);

    return (
        <div>
            {addedPosts.map((post) => (
                <PostCard 
                    key={post.id} 
                    posTitle={post.title} 
                    postContent={post.body} 
                />
            ))}
        </div>
    );
}
