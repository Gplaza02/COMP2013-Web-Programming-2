import React from "react";

export default function PostForm({ newPost, handleOnChange, handleOnAddPost }) {
  return (
    <div>
      <h2>Post Form</h2>

      <label htmlFor="title">Title: </label>
      <input
        type="text"
        name="title"
        id="title"
        value={newPost.title}
        onChange={handleOnChange}
      />
      <br />

      <label htmlFor="body">Body: </label>
      <input
        type="text"
        name="body"
        id="body"
        value={newPost.body}
        onChange={handleOnChange}
      />
      <br />

      <button onClick={handleOnAddPost}>Submit</button>
    </div>
  );
}


// here i followed this code from the lecture on blackboard

/*
import { useState, useEffect } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [username, setUsername] = useState("");
  useEffect(() => {
    console.log(`You clicked ${count} times`);
  }, []);

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <br />
      <label htmlFor="username">Username: </label>
      <input
        type="text"
        name="username"
        id="username"
        value={username}
        onChange={(e) => {
          setUsername(e.target.value);
        }}
      />
    </div>
  );
}

*/