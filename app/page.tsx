import Hello from "../components/Hello";

const Home = () => {
  console.log("Hello who am i?");
  return (
    <main>
      <Hello />
      <div className="text-5xl underline text-blue-200">Welcome to Next.js</div>
    </main>
  );
};

export default Home;
