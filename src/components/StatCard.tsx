import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { type IconDefinition } from '@fortawesome/free-solid-svg-icons'

type StatCardProps = {
    label: string
    icon: IconDefinition
    value: number | string
    caption: string
}

const StatCard = ({label, icon, value, caption}: StatCardProps) => {
    return (
        <div className='group transition-all hover:border-border-hover hover:-translate-y-2 border border-border cursor-pointer bg-card p-3 lg:p-4.5 lg:h-35 w-full min-w-0 flex flex-col justify-between rounded-[14px]'>
            <div className='flex gap-2 items-center'>
                <span className='bg-icon-bg group-hover:bg-accent-soft px-2 py-1 rounded-md' >
                    <FontAwesomeIcon icon={icon} className='text-primary  text-xs'/>
                </span>
                <span className='text-muted font-medium'>{label}</span>
            </div>
            <p className='font-bold text-2xl lg:text-4xl text-primary '>{value}</p>
            <p className='hidden text-muted font-medium text-sm'>{caption}</p>
        </div>
    )
}

export default StatCard
