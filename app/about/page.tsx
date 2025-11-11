const page = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();
  // console.log(posts);
  return <div>This is the test</div>;
};

export default page;
