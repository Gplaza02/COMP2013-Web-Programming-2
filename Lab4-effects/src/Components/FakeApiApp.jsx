import { useState, useEffect } from "react";
import PostForm from "./PostForm.jsx";
import PostContainer from "./PostContainer.jsx";

export default function FakeApiApp() {
    const URL = "https://jsonplaceholder.typicode.com/posts";
    const [data, setData] = useState([]); // 
    const [loading, setLoading] = useState(true); 
    const [post, setPost] = useState({ title: "", body: "" });

    useEffect(() => {
    fetchData();
  }, []);

    const fetchData = async () => {
        setLoading(true)
        try{
        const response = await fetch(URL);
        const json = await response.json();
        setData(json);
        //const data = await response.json(); i left this as comment because i re-wrote above it, 
        // whas not getting the url so i wrote like above which was also in one of the leture and it worked
        } catch(error){
            console.log("Could not get post ", error) // was getting an error here for not adding catch
        }
        //setPost({title: data.title.text, body: data.title.body}); in the lecture there was something similar to this,
        // but i comented it out because it was not working on my code, i comment it the code worked
        
        setLoading(false);
    };

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setPost({ ...post, [name]: value }); 
    };

    const handleOnAddPost = () => {
        setData([{ ...post, id: Date.now() }, ...data]); 
        setPost({ title: "", body: "" }); 
    };


    /* on the lecture it looked like this  {isLoading && <h1>Loading...</h1>}
    and on my code i changed because it was showing Loading.. as a text as the <h1>*/ 
    return (
        <div>
            
            <h1>Fake Api App</h1> 
            {loading && <h2>Loading...</h2>}
        <div>
            <PostForm 
                newPost={post} 
                handleOnChange={handleOnChange} 
                handleOnAddPost={handleOnAddPost} 
            />
            </div>

            <PostContainer posts={data} />
        </div>
    );
}



// in this code i followed this code from the lecture on blackboard

/*
import { useState, useEffect } from "react";

export default function QuoteFetcher() {
  const URL = "https://inspo-quotes-api.herokuapp.com/quotes/random";
  const [quote, setQuote] = useState({ quote: "", author: "" });
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    fetchQuote();
  }, []);

  const fetchQuote = async () => {
    const response = await fetch(URL);
    const data = await response.json();
    setQuote({ quote: data.quote.text, author: data.quote.author });
    setIsLoading(false);
  };

  return (
    <div>
      {isLoading && <h1>Loading...</h1>}
      <h1>{quote.quote}</h1>
      <h2>{quote.author}</h2>
      <button onClick={() => fetchQuote()}>Get Quote</button>
    </div>
  );
}

for the handleers i used the pasts lectures to follow your syntax, 

*/