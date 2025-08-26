import React, { useState } from "react";
const DetailPost: React.FC<{
  id: number;
  title: string;
  content: string;
  author: string;
}> = ({ id, title, content, author }) => {
  return (
    <div>
      <p><b>Id:</b> {id}</p>
      <p><b>Title:</b> {title}</p>
      <p><b>Content:</b> {content}</p>
      <p><b>Author:</b> {author}</p>
      <hr />
    </div>
  );
};
const ListPost: React.FC = () => {
  const [posts] = useState([
    {
      id: 1,
      title: "Tại sao nên học ReactJS",
      content: "Học ReactJS để đi làm",
      author: "David",
    },
    {
      id: 2,
      title: "Props trong ReactJS",
      content: "Props giúp truyền dữ liệu từ component con xuống component cha",
      author: "Linda",
    },
    {
      id: 3,
      title: "State trong ReactJS là gì?",
      content:
        "State giúp lưu trữ trạng thái dữ liệu bên trong một component",
      author: "David",
    },
  ]);

  return (
    <div>
      <h2>Danh sách bài viết</h2>
      {posts.map((post) => (
        <DetailPost
          key={post.id}
          id={post.id}
          title={post.title}
          content={post.content}
          author={post.author}
        />
      ))}
    </div>
  );
};

export default ListPost;
