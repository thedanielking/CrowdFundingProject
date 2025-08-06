import { useState } from "react"

function NavigationBar() {
    const [isOpen, setIsOpen] = useState(false);


    return (
        <nav className=" flex justify-between py-6 px-12 items-start navBackground h-[500px] relative cursor-pointer ">
            <img src="./logo.svg" alt="logo" />
            {isOpen  ? (
                <div className="min-h-screen min-w-screen fixed top-0 left-0 z-10 bg-[#000]/50 grid place-items-center md:relative md:bg-transparent md:min-w-fit md:min-h-fit">
                    <ul className="flex gap-4 flex-col bg-white w-3/4 rounded p-8 font-bold absolute top-20 text-xl md:flex-row md:relative md:top-0 md:w-fit md:bg-transparent md:p-0 md:text-white">
                        <li>About</li>
                        <hr className="" />
                        <li>Discover</li>
                        <hr />
                        <li>Get Started</li>
                    </ul>
                </div>
            ): (
                <ul className="hidden md:flex flex-row text-white gap-4 font-bold">
                    <li>About</li>
                    <li>Discover</li>
                    <li>Get Started</li>
                </ul>
            )
            }
            <picture className="z-10 md:hidden" onClick={()=> setIsOpen((value)=> !value)}>
                {isOpen ? <img src="./icon-close-menu.svg" alt="close menu" />
                : <img src="./icon-hamburger.svg" alt="open menu" />
                }
            </picture>
        </nav>
    )
}

export default NavigationBar
