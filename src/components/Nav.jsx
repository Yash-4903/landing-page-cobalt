export const Nav = () =>{

const Links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
  { name: "Blog", path: "/blog" }
];

    return(
        <div className=" h-20 max-w-6xl mx-auto flex items-center justify-between  px-10">
            <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-b from-neutral-50 to-neutral-400">Cobalt</h1>
            <div className="flex items-center gap-5">
                <div className="text-white flex items-center gap-5">
                {Links.map((Link,index)=>
                    <a className="hover:text-neutral-400" href="link.path" key={index}>{Link.name}</a>           
            )}
            </div>
            <button className="px-4 py-2 relative bg-transparent text-neutral-400 border border-neutral-700 rounded-full cursor-pointer text-sm">Join the waitlist
                <div className="absolute inset-x-0 -bottom-px w-full h-px  bg-linear-to-r from-transparent from-5% via-sky-600 to-transparent to-95%"></div>
            </button>
            </div>
        </div>
    )
}