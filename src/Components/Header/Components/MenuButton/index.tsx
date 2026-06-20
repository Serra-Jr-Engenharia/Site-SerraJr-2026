interface MenuButtonProps{
    status: boolean
}

const MenuButton: React.FC<MenuButtonProps> = ({status}) =>{
    return(
        <button className="brutalist-button bg-tertiary-fixed p-3 flex items-center justify-center border-[4px] border-black transition-all duration-300 hover:cursor-pointer max-[1100px]:flex hidden">
            <span className="material-symbols-outlined text-3xl text-black leading-none">
                {status ? 'close' : 'menu'}
            </span>
        </button>
    )
}

export default MenuButton
