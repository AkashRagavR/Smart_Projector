
    import {  Routes, Route , Link} from 'react-router-dom';
    import Home from './pages/Home'; 
    import User from './pages/User';
    import Projector from './pages/Projector';
    import Classroom from './pages/Classroom';
    function App() {
      return (
        
          <div className='min-h-screen bg-white '>
            <b className='m-8 text-5xl text-blue-500 flex justify-center'>Admin Panel</b>
            <nav className='m-8 p-4 bg-blue-600 text-3xl text-white flex flex-row gap-8 justify-around'>
              
                  <Link to='/home' className='hover:text-yellow-300 hover:underline transition duration-300'>Home</Link>
                  <Link to='/user' className='hover:text-yellow-300 hover:underline transition duration-300'>User</Link>
                  <Link to='/projector' className='hover:text-yellow-300 hover:underline transition duration-300'>Projector</Link>
                  <Link to='/classroom' className='hover:text-yellow-300 hover:underline transition duration-300'>Classroom</Link>
            </nav> 
            <Routes>
              <Route path="/home" element={<Home />} />
              <Route path="/user" element={<User />} />
              <Route path="/projector" element={<Projector />} />
              <Route path="/classroom" element={<Classroom />} />
            </Routes>
        </div>
      
      );
    }

    export default App;