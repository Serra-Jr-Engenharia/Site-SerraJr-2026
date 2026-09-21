interface MenuButtonProps{
    status: boolean
    onClick: () => void
}

const MenuButton: React.FC<MenuButtonProps> = ({status, onClick}) =>{
    return(
        <button
            className="brutalist-button bg-secondary-container p-3 flex items-center justify-center border-4 border-black transition-all duration-300 hover:cursor-pointer max-desktop:flex hidden"
            onClick={onClick}
            aria-label={status ? "Fechar menu" : "Abrir menu"}
            aria-expanded={status}
            aria-controls="mobile-nav"
        >
            <span className="material-symbols-outlined text-3xl text-black leading-none" aria-hidden="true">
                {status ? 'close' : 'menu'}
            </span>
        </button>
    )
}

export default MenuButton
