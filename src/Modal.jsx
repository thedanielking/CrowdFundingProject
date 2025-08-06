import { useState } from "react"

const data = [
    {
        title: "Pledge with no reward",
        subTitle: "",
        description: "Choose to support us without a reward if you simply believe in our project. As a backer, you will be signed up to receive product updates via email.",
        remainder: "",
        fee: 0,
    },
    {
        title: "Bamboo Stand",
        subTitle: "Pledge $25 or more",
        description: "You get an ergonomic stand made of natural bamboo. You've helped us launch our promotional campaign, and you'll be added to a special Backer member list.",
        remainder: 101,
        fee: 25,
    },
    {
        title: "Black Edition Stand",
        subTitle: "Pledge $75 or more",
        description: "You get a Black Special Edition computer stand and a personal thank you. You'll be added to our Backer member list. Shipping is included.",
        remainder: 64,
        fee: 75,
    },
    {
        title: "Mahogany Special Edition",
        subTitle: "Pledge $200 or more",
        description: "You get two Special Edition Mahogany stands, a Backer T-Shirt, and a personal thank you. You'll be added to our Backer member list. Shipping is included.",
        remainder: 0,
        fee: 200,
    }
]






function Modal({setOpenModal, setIsModalSuccess, pledge, setPledge}) {
    
    return (
        <div className="bg-white max-w-4/5 max-h-3/5 p-6 space-y-4 rounded-xl">
           <div className="flex flex-row-reverse items-center justify-between">
             <img src="icon-close-modal.svg" alt="close modal" onClick={()=> setOpenModal(false)} />
            <h2 className="font-bold text-xl">Back this project</h2>
           </div>
            <p>Want to support us in brining Mastercraft Bamboo Monitor Riser out in the world?</p>

            <ul className="grid gap-6">
                {data.map((item,i)=>(
                    <ModalList key={i} item={item} setIsModalSuccess={setIsModalSuccess} pledge={pledge} setPledge={setPledge} />
                ) )}
            </ul>


        </div>
    )
}



function ModalList({item, setIsModalSuccess, pledge, setPledge}){

    const [isChecked, setIsChecked] = useState(false);

    const handleChecked = ()=>{
        setIsChecked((value)=> !value);
    }

    const handleBtn = ()=>{
        setIsModalSuccess(true)
    }


    return (
        <div className={`border border-[var(--clr--neutral--200)] p-6 rounded-xl ${item.remainder === 0 && "opacity-30" } ${isChecked && "border-[var(--clr--primary--100)] border-3"}`}>

                    <div className="flex gap-4 items-start md:p-4">
                        <div className="md:w-[30px] md:h-[30px] border rounded-full border-[var(--clr--neutral--200)] h-[25px] grid place-items-center">
                            <input type="radio" className=" w-[20px] m-auto" checked={isChecked} onChange={handleChecked}  />
                        </div>

                        <div className="w-full">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                                <div className="flex md:gap-3 flex-col md:flex-row">
                                    <p className="font-bold">{item.title}</p>
                                    <p className="text-[var(--clr--primary--100)] font-semibold">{item.subTitle}</p>
                                </div>
                                <div className="  flex gap-2 items-center">
                                    <p className="text-3xl font-bold">{item.remainder}</p>
                                    <span className="text-[var(--clr--neutral--100)]">{item.remainder !== "" && "left"}</span>
                                </div>
                            </div>
                            <p>{item.description}</p>
                        </div>

                    </div>
                    {isChecked && <div className="">
                        
                        <div className="flex flex-col items-center gap-2 border-t border-t-[var(--clr--neutral--200)] p-3">
                            <p className="text-[var(--clr--neutral--100)]">Enter your pledge</p>
                            <div className="flex gap-4">
                                <div className="flex border p-2 w-[100px] rounded-full border-[var(--clr--neutral--200)] gap-3">
                                    <span>$</span>
                                    <input type="text" value={pledge} onChange={(e)=> setPledge(Number(e.target.value))}  className="w-[100%] border-0 outline-0 text-left" />
                                </div>
                                <button className="bg-[var(--clr--primary--100)] px-4 rounded-full text-white cursor-pointer disabled:cursor-no-drop" onClick={handleBtn} disabled={pledge < item.fee} >Continue</button>
                            </div>
                        </div>
                    </div>}

                </div>
    )
} 

 

export default Modal
