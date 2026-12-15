

function UserIcon(){
    return (
        <>
        <button
              className="size-12 bg-[#7AFFC3] rounded-4xl flex flex-row justify-center gap-3 items-center transition-all duration-300 ease-out hover:bg-[#55EBA5] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-95 cursor-pointer shrink-0" onClick={() => navigate("")} 
            >
              <img src="/user_icon_b.svg" className="h-5 cursor-pointer" />
            </button>
        </>
    )
}

export default UserIcon;