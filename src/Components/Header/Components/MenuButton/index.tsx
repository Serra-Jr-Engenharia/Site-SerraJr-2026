interface MenuButtonProps{
    status: boolean
}

const MenuButton: React.FC<MenuButtonProps> = ({status}) =>{
    return(
        <div className="flex items-center justify-center flex-col bg-transparent border-none hidden transition-all duration-300 hover:opacity-60 hover:cursor-pointer max-[1024px]:flex max-[1024px]:mr-5">
            <div className={`h-[3px] bg-white w-[30px] m-[3px] transition-all duration-200 ${status ? 'rotate-45 absolute' : ''}`} />
            <div className={`h-[3px] bg-white w-[30px] m-[3px] transition-all duration-200 ${status ? 'hidden' : ''}`} />
            <div className={`h-[3px] bg-white w-[30px] m-[3px] transition-all duration-200 ${status ? '-rotate-45 absolute' : ''}`} />
        </div>
    )
}
 
export default MenuButton
