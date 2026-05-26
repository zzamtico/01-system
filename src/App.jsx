import { FaBeer, FaGithub, FaHeart } from 'react-icons/fa';
import './App.scss'

function App() {


  return (
    
    <>
     <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>리액트 아이콘 테스트 🚀</h1>
      
      {/* 2. 컴포넌트처럼 아이콘 넣기 (크기와 색상 조절 가능) */}
      <FaBeer size={50} color="orange" />
      <FaGithub size={50} color="black" style={{ margin: '0 20px' }} />
      <FaHeart size={50} color="red" />
    </div>
    </>
  );
}

export default App;
