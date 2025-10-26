const BlogsDetails = async ({ params }) => {
  const { slug } = await params;

  return (
    <>
      <h1>Blog Detail Page for slug: {slug}</h1>
      <ul>
        <li>{slug[0]}</li>
        <li>{slug[1]}</li>
        <li>{slug[2]}</li>
      </ul>
    </>
  );
};

export default BlogsDetails;
