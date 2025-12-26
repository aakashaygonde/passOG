

const Footer = () => {
    return (
        <div className='bg-slate-950 text-white flex flex-col justify-center items-center w-full fixed bottom-0 '>
            <div className="logo font-bold text-2xl">
                <span className='text-blue-500'>&lt;</span>
                <span className='font-bold text-white '>Pass</span>
                <span className='text-blue-500'>OG /&gt;</span>
            </div>
            <div className='flex gap-1 justify-center items-center'>
                Created with <img className='w-5' src="icons/heart.png" alt="heart" /> by Aakash
            </div>
        </div>
    )
}

export default Footer
