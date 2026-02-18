export const Hero = () =>{
    return (
    <div className="mt-40 flex flex-col items-center ">
        <h1 className="max-w-3xl text-center  text-7xl font-bold  tracking-wide leading-20 bg-clip-text text-transparent bg-linear-to-b from-neutral-50 to-neutral-500 ">Unleash the power of intuitive finance</h1>
        <p className="text-neutral-400 max-w-3xl text-center text-xl mt-5 tracking-wide leading-8 mx-auto selection:bg-white">Say goodbye to the outdated financial tools. Every small business owner, regardless of the background, can now manage their business like a pro. Simple. Intuitive. And never boring.</p>
        <div className="flex justify-center mt-9  w-full max-w-lg">
            <input type="text" placeholder="Enter your email" className="px-5 py-2 border flex-1 border-neutral-700 rounded-full mr-4 placeholder:text-neutral-400 text-sm text-white focus:outline-none focus:ring-1 focus:ring-sky-400 transition duration-200" />
            <button className="px-4 py-2 relative bg-transparent text-neutral-400 border border-neutral-700 rounded-full cursor-pointer text-sm">Join the waitlist
                <div className="absolute inset-x-0 -bottom-px w-full h-px  bg-linear-to-r from-transparent from-5% via-sky-600 to-transparent to-95%"></div>
            </button>
        </div>
    </div>
    )
}