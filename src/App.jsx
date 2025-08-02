import Navbar from './components/Navbar';

function App() {
  return (
    <>
      <Navbar />
      <div className='flex gap-12 p-12'>
        <div className='bg-[#ab1233] w-1/3  h-[200px] rounded-3xl p-12'>
          <span className='text-2xl font-bold tracking-wider'>Logo</span>
        </div>
        <div className='bg-[#ab1233] w-2/3 h-[200px] rounded-3xl p-12'>
          <span className='text-2xl font-bold tracking-wider'>Logo</span>
        </div>
      </div>
    </>
  );
}

export default App;
96;
