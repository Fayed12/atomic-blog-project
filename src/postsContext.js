import { createContext, useContext, useState } from "react";
import { faker } from "@faker-js/faker";

// create context
const allPostsContext = createContext()

// function to create random posts 
function createRandomPost() {
    return {
        title: `${faker.hacker.adjective()} ${faker.hacker.noun()}`,
        body: faker.hacker.phrase(),
    };
}

// main component
function PostsContext({ children }) {
    const [posts, setPosts] = useState(() =>
        Array.from({ length: 30 }, () => createRandomPost())
    );
    const [searchQuery, setSearchQuery] = useState("");

    // Derived state. These are the posts that will actually be displayed
    const searchedPosts =
        searchQuery.length > 0
            ? posts.filter((post) =>
                `${post.title} ${post.body}`
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase())
            )
            : posts;

    function handleAddPost(post) {
        setPosts((posts) => [post, ...posts]);
    }

    function handleClearPosts() {
        setPosts([]);
    }
    return (
        <>
            <allPostsContext.Provider value={{ searchedPosts, searchQuery, handleAddPost, setSearchQuery, handleClearPosts }}>
                {children}
            </allPostsContext.Provider>
        </>
    );
}

// useContext as custom hook
function usePosts() {
    const context = useContext(allPostsContext)
    if (context === "undefined") throw new Error ("you use the context outside the child component!!")
    return context;
}
export { PostsContext, usePosts };