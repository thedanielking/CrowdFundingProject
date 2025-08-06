import { useRef, useState } from "react"
import MainComponent from "./MainComponent"
import NavigationBar from "./NavigationBar"
import Modal from "./Modal";
import ModalSuccess from "./ModalSuccess";

function App() {
  const [openModal, setOpenModal] = useState(false);
  const [isModalSuccess , setIsModalSuccess] = useState(false);
  const [pledge, setPledge] = useState(0);

  const backedAmount = useRef(89914);
  const totalBacked = useRef(5007);


  const handleBacked = ()=>{
    backedAmount.current += pledge;
    totalBacked.current += 1;
    setIsModalSuccess(false);
    setOpenModal(false);
    setPledge(0);
  }

  return (
    <div className="relative">
      <NavigationBar />
      <MainComponent setOpenModal={setOpenModal} backedAmount={backedAmount} totalBacked={totalBacked} />
      {openModal && (
        <>
          {isModalSuccess 
          ? <div className="min-h-[200vh] min-w-screen absolute top-0  z-12 bg-[#000]/50 flex justify-center items-center ">
            <ModalSuccess onClick={handleBacked} />
          </div>
          : <div className="min-h-[250vh] md:min-h-[200vh] min-w-screen absolute top-0  z-12 bg-[#000]/50 flex justify-center items-center ">
            <Modal setOpenModal={setOpenModal} setIsModalSuccess={setIsModalSuccess} pledge={pledge} setPledge={setPledge} />
          </div> 
        }
        </>
      )}
    </div>
  )
}

export default App
