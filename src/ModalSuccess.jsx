function ModalSuccess({onClick}) {
    return (
        <div className="bg-white text-center p-6 max-w-4/5 md:max-w-[500px]  flex flex-col items-center gap-8 rounded-xl">
            <img src="icon-check.svg" alt="success" />
            <h2 className="font-bold text-xl">Thanks for your support!</h2>
            <p className="text-[var(--clr--neutral--100)]">Your pledge brings us one step closer to sharing Mastercraft Bamboo Monitor Riser worldwide. You will get an email once our campaign is completed. </p>
            <button className="bg-[var(--clr--primary--100)] py-3 px-8 rounded-full text-white" onClick={onClick}>Got it!</button>
        </div>
    )
}

export default ModalSuccess
