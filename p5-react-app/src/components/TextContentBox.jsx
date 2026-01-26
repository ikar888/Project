const TextContentBox = ({paragraph, values, onDelete, onEdit, showDelete, showEdit, loading}) => {

  return (
    <>
    <div className='bg-white shadow-[0_4px_8px_rgb(162,169,152)] whitespace-pre-wrap w-[300px] h-[450px] resize-none overflow-auto p-2 box-border rounded-[10px]'>
      {loading ? (
        <div className='flex justify-center items-center h-full'>
          <div className='w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin'></div>
        </div>
      ) : values ? (
        <ul>
          {values.map((value, index) => (
            <li
            key={index}
            className='break-words'
            >
              <span>{value}</span>
              {showDelete && (
                <span className='cursor-pointer'
                onClick={() => onDelete(index)}
                >
                  ❌
                </span>
              )}
              {showEdit && (
                <span className='cursor-pointer'
                onClick={() => onEdit(index)}
                >
                  ✏️
                </span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className='break-words'>
          <pre className='whitespace-pre-wrap'>
            <span>{paragraph}</span>
          </pre>
        </div>
      )

      }
    </div>
    </>
  )
}

export default TextContentBox;