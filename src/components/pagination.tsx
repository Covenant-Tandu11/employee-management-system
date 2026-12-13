import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'

type PaginationProps = {
    page: number
    totalPages: number
    totalItems: number
    pageSize: number
    onPageChange: (page: number) => void
}

const buttonClass =
    'inline-flex size-8 items-center justify-center rounded-sm border border-border text-primary enabled:cursor-pointer enabled:hover:bg-primary-soft disabled:opacity-40'

const Pagination = ({ page, totalPages, totalItems, pageSize, onPageChange }: PaginationProps) => {
    const from = totalItems === 0 ? 0 : (page - 1) * pageSize + 1
    const to = Math.min(page * pageSize, totalItems)

    return (
        <div className='flex flex-col gap-3 border-t border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between'>
            <p className='text-sm text-muted'>
                Showing {from}-{to} of {totalItems} employees
            </p>

            <div className='flex items-center gap-3'>
                <button
                    type='button'
                    onClick={() => onPageChange(page - 1)}
                    disabled={page === 1}
                    aria-label='Previous page'
                    className={buttonClass}
                >
                    <FontAwesomeIcon icon={faChevronLeft} />
                </button>

                <span className='text-sm text-muted'>
                    Page {page} of {totalPages}
                </span>

                <button
                    type='button'
                    onClick={() => onPageChange(page + 1)}
                    disabled={page === totalPages}
                    aria-label='Next page'
                    className={buttonClass}
                >
                    <FontAwesomeIcon icon={faChevronRight} />
                </button>
            </div>
        </div>
    )
}

export default Pagination