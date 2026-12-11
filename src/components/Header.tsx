import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'


const Header = () => {
    return (
        <header className="fixed z-50 border border-gray-300 top-0 left-60 right-0 flex justify-between p-4 bg-white">
            <p className='font-medium text-muted text-sm'>Workspace &gt; <span className='text-base font-bold text-ink'>Employees</span></p>
            <div className='flex items-center gap-1.5'>
                <FontAwesomeIcon icon={faUser} className='bg-accent text-white p-2 rounded-md'/>
                <div>
                    <h3 className='font-semibold text-[14px]'>Covenant Tandu</h3>
                    <p className='text-[12px] text-muted'>Administrator</p>
                </div>
            </div>
        </header>
    )
}

export default Header
