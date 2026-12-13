import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser, faBars } from '@fortawesome/free-solid-svg-icons'

interface HeaderProps {
    onMenuClick?: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
    return (
        <header className="fixed top-0 right-0 left-0 z-40 flex h-16 items-center justify-between border-b border-gray-300 bg-white px-4 sm:px-6 lg:left-60 lg:h-18 lg:px-8">
            <div className='flex items-center gap-3'>
                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Open sidebar"
                    className='inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-border text-ink hover:bg-bg lg:hidden'
                >
                    <FontAwesomeIcon icon={faBars} />
                </button>

                <p className='text-xs font-medium text-muted sm:text-sm'>
                    <span className='hidden sm:inline'>Workspace &gt; </span>
                    <span className='text-sm font-bold text-ink sm:text-base'>Employees</span>
                </p>
            </div>

            <div className='flex items-center gap-2'>
                <FontAwesomeIcon icon={faUser} className='rounded-md bg-accent p-2 text-white' />
                <div className='hidden sm:block'>
                    <h3 className='text-[14px] font-semibold leading-tight'>Covenant Tandu</h3>
                    <p className='text-[12px] text-muted'>Administrator</p>
                </div>
            </div>
        </header>
    )
}

export default Header
