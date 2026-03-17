function App() {
    const name ="태지환";
    const age = 23;
    const major = "컴퓨터공학";
  return (
    <div style={{
      border:"1px solid gray",
      padding:"20px",
      width:"250px" 
    }}>
      <div><img scr="dog.jpg"/></div>
      <h1>프로필</h1>
      <p>이름: {name}</p>
      <p>나이: {age}</p>
      <p>전공: {major}</p>
    </div>
  );
}

export default App;