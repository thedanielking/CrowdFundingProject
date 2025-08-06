import { useState } from "react"

function MainComponent({setOpenModal, backedAmount, totalBacked}) {
    const [isBookmarked, setIsBookmarked] = useState(false);
    const progress = Math.floor((backedAmount.current / 100000)*10)

    
    return (
        <main className="p-4 grid gap-6 max-w-[600px] m-auto ">
            <div className="text-center p-2 bg-white  rounded space-y-3 relative md:p-6 md:space-y-5 ">
                <div className="grid place-items-center relative -top-7">
                    <img src="./logo-mastercraft.svg" alt="mastercraftLogo" width={45} className="" />
                </div>
                <h1 className="font-bold md:text-2xl">Mastercraft Bamboo Monitor Riser</h1>
                <p>A beautifully handcrafted monitor to reduce neck and eye strain.</p>
                <div className="flex justify-between items-center">
                    <button className="bg-[var(--clr--primary--100)] hover:bg-[var(--clr--primary--200)] py-2 md:py-3 md:px-9 px-6 rounded-full text-white cursor-pointer disabled:cursor-no-drop" onClick={()=>setOpenModal(true)} disabled={backedAmount.current > 100000}>Back this project</button>
                    <div className={`flex items-center gap-2 md:bg-[var(--clr--neutral--200)] md:rounded-full md:pr-6 cursor-pointer `} onClick={()=> setIsBookmarked((value)=> !value)}>
                        <svg width="56" height="56" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><circle fill={isBookmarked ? `var(--clr--primary--200)`: `#2F2F2F`} cx="28" cy="28" r="28"/><path fill={isBookmarked ? `white`: `#B1B1B1`} d="M23 19v18l5-5.058L33 37V19z"/></g></svg>
                        <span className={`hidden md:inline md:text-[var(--clr--neutral--100)] ${isBookmarked && `md:text-[var(--clr--primary--200)]`} font-bold`}>
                            {isBookmarked ? "Bookmarked": "Bookmark"}
                        </span>
                    </div>
                </div>
                
            </div>

            <div className="text-center bg-white p-4 space-y-3 md:space-y-6 ">
                <div className="flex flex-col gap-4 md:flex-row items-center  md:justify-around">
                    <div className="md:border-r md:px-10 border-r-[var(--clr--neutral--200)] border-b border-b-[var(--clr--neutral--200)] py-4 md:py-0 md:border-b-0">
                    <p className="font-bold text-xl md:text-2xl">${backedAmount.current}</p>
                    <span className="text-sm text-[var(--clr--neutral--100)]">of $100,000 backed</span>
                </div>
                {/* <hr className="w-1/4 m-auto border-[var(--clr--neutral--200)]" /> */}
                <div className="md:border-r md:px-10 md:py-0 border-r-[var(--clr--neutral--200)] border-b border-b-[var(--clr--neutral--200)] py-4 md:border-b-0">
                    <p className="font-bold text-xl md:text-2xl">{totalBacked.current}</p>
                    <span className="text-sm text-[var(--clr--neutral--100)]">total backers</span>
                </div>
                {/* <hr className="w-1/4 m-auto border-[var(--clr--neutral--200)]" /> */}
                <div className="md:border-r-0 md:px-10 md:py-0 py-4 ">
                    <p className="font-bold text-xl md:text-2xl">56</p>
                    <span className="text-sm text-[var(--clr--neutral--100)]">days left</span>
                </div>
                </div>
                <progress className="progress " max={10} value={progress} ></progress> 
            </div>
           
            <div className="bg-white px-4 py-10 space-y-6">
                <h2 className="font-bold">About this project</h2>
                <p className="text-[var(--clr--neutral--100)]">The Mastercraft Bamboo Monitor Riser is a sturdy and stylish platform that elevates your screen to a more comfortable viewing height. Placing your monitor at eye level has the potential to improve your posture and make you more comfortable while at work, helping you stay focused on the task at hand. </p>
                <p className="text-[var(--clr--neutral--100)]">Featuring artisan craftsmanship, the simplicity of design creates extra desk space below your computer to  allow notepads, pens and USB sticks to be stored under the stand.</p>

                <div className="grid gap-4">

                    <div className="border border-[var(--clr--neutral--200)] rounded-lg p-4 space-y-4">
                        <div>
                            <p className="font-bold">Bamboo Stand</p>
                            <p className="text-[var(--clr--primary--100)] font-semibold">Pledge $25 or more</p>
                        </div>
                        <p className="text-[var(--clr--neutral--100)]">You get an ernogomic stand made of natural bamboo. You've helped us launch our promotional campaign, and you'll be added to a special Backer member list.</p>
                        <div className="flex flex-col gap-4">
                            <div className="  flex gap-2 items-center">
                                <p className="text-3xl font-bold">101</p>
                                <span className="text-[var(--clr--neutral--100)]">left</span>
                            </div>
                            <button className="bg-[var(--clr--primary--100)] hover:bg-[var(--clr--primary--200)] cursor-pointer py-2 px-6 w-fit rounded-full text-white">Select Reward</button>
                        </div>
                    </div>

                    <div className="border border-[var(--clr--neutral--200)] rounded-lg p-4 space-y-4">
                        <div>
                            <p className="font-bold">Black Edition Stand</p>
                            <p className="text-[var(--clr--primary--100)] font-semibold">Pledge $75 or more</p>
                        </div>
                        <p className="text-[var(--clr--neutral--100)]">You get a Black Special Edition computer stand and a personal thank you. You'll be added to our Backer member list. Shipping is included.</p>
                        <div className="flex flex-col gap-4">
                            <div className="  flex gap-2 items-center">
                                <p className="text-3xl font-bold">64</p>
                                <span className="text-[var(--clr--neutral--100)]">left</span>
                            </div>
                            <button className="bg-[var(--clr--primary--100)] hover:bg-[var(--clr--primary--200)] cursor-pointer py-2 px-6 w-fit rounded-full text-white">Select Reward</button>
                        </div>
                    </div>

                    <div className="border border-[var(--clr--neutral--200)] rounded-lg p-4 space-y-4 opacity-30">
                        <div>
                            <p className="font-bold">Mahogany Special Edition</p>
                            <p className="text-[var(--clr--primary--100)] font-semibold">Pledge $200 or more</p>
                        </div>
                        <p className="text-[var(--clr--neutral--100)]">You get two Special Edition Mahogany stands, a Backer T-Shirt, and a personal thank you. You'll be added to our Backer member list. Shipping is included.</p>
                        <div className="flex flex-col gap-4">
                            <div className="  flex gap-2 items-center">
                                <p className="text-3xl font-bold">0</p>
                                <span className="text-[var(--clr--neutral--100)]">left</span>
                            </div>
                            <button className="bg-[var(--clr--neutral--100)] py-2 px-6 w-fit rounded-full text-white">Out of Stock</button>
                        </div>
                    </div>

                                        
                </div>

            </div>
        
        </main>
    )
}

export default MainComponent
