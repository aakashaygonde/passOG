
const Navbar = () => {
  return (
    <nav className="bg-slate-950  text-white">
      <div className="mycontainer flex justify-between px-4 py-7 h-10 items-center">
        <div className="logo font-bold text-2xl">
          <span className='text-blue-500'>&lt;</span>
          <span className='font-bold '>Pass</span>
          <span className='text-blue-500'>OG /&gt;</span>
        </div>
        {/* <ul className='flex gap-4'>
          <li className='hover:underline underline-offset-4 decoration-white'><a href="#">Home</a></li>
          <li className='hover:underline underline-offset-4 decoration-white'><a href="#">About</a></li>
          <li className='hover:underline underline-offset-4 decoration-white'><a href="#">Contact</a></li>
        </ul> */}
        <button className='text-white rounded-md my-5 p-2  justify-between items-center ring-1 ring-white  bg-blue-800 flex gap-2'>
          <img className='w-7' src="icons/github-logo-white.svg" alt="" />
          <span className='font-bold'>Github</span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
