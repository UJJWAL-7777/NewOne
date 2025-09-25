
const Navbar = ()=>{
    return(
        <div>
            <div className="flex justify-around p-7">
                <div>
                    <div><img src="https://m.media-amazon.com/images/I/51Iy5h5rqgL.jpg" className="h-15 w-20"/></div>
                </div>

                <div className="flex gap-7 pt-2">
                    <span className="font-bold">Menue</span>
                    <span className="font-bold">Location</span>
                    <span className="font-bold">About</span>
                    <span className="font-bold">Contact</span>
                </div>

                <div className="pt-1">
                    <div className="border-2 bg-red-700 text-white px-5 py-1"><p>Login</p></div>
                </div>
            </div>
        </div>
    )
}

export default Navbar;