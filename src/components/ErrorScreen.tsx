import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { type IconDefinition } from '@fortawesome/free-solid-svg-icons'

type ErrorMessageProps = {
    icon: IconDefinition
    caption: string
    message: string
    button?: string
    onRetry?: () => Promise<void>
}

const ErrorScreen = ({icon, message, caption, button, onRetry}: ErrorMessageProps) => {
    return (
        <div className='w-full h-116.5 border border-border bg-white rounded-2xl flex flex-col items-center gap-2.5 justify-center'>
            <FontAwesomeIcon icon={icon} className='bg-accent-soft text-accent p-4 rounded-md'/>
            <h2 className='font-bold text-ink text-2xl'>{caption}</h2>
            <p className='text-muted'>{message}</p>
            <button onClick={onRetry} className='bg-accent font-semibold hover:bg-accent-hover cursor-pointer rounded-md py-2 px-3 transition-all'>{button}</button>
        </div>
    )
}

export default ErrorScreen
