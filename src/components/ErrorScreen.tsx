import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { type IconDefinition } from '@fortawesome/free-solid-svg-icons'

type ErrorMessageProps = {
    icon: IconDefinition
    caption: string
    message: string
    button?: string
    onRetry?: () => Promise<void>
}

const ErrorScreen = ({ icon, message, caption, button, onRetry }: ErrorMessageProps) => {
    return (
        <div className='flex min-h-80 w-full flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-white px-4 py-8 text-center sm:h-116.5 sm:px-6'>
            <FontAwesomeIcon icon={icon} className='rounded-md bg-accent-soft p-3.5 text-lg text-accent sm:p-4 sm:text-xl' />
            <h2 className='text-xl font-bold text-ink sm:text-2xl'>{caption}</h2>
            <p className='max-w-md text-sm text-muted sm:text-base'>{message}</p>
            {button && (
                <button
                    type="button"
                    onClick={onRetry}
                    className='mt-1 cursor-pointer rounded-md bg-accent px-4 py-2 text-sm font-semibold text-ink transition-all hover:bg-accent-hover sm:text-base'
                >
                    {button}
                </button>
            )}
        </div>
    )
}

export default ErrorScreen
