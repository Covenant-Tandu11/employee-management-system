const SkeletonRow = () => {
    return (
        <tr className="border-b border-border">
            {[
                'w-18',
                'w-26',
                'w-39',
                'w-22.5',
                'w-29.25',
                'w-17.25',
                'w-25.5'
            ].map((width, index) => (
                <td key={index} className="px-4 py-4">
                    <div className={`h-2.5 ${width} rounded-full bg-gray-200 animate-pulse`}></div>
                </td>
            ))
            }
        </tr>
    )
}

export default SkeletonRow
