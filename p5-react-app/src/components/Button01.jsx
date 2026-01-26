const Button01 = ({buttonName, onClick, disabled}) => {
  return (
  <>
    <button
    onClick={onClick}
    disabled={disabled}
    className={`text-white text-sm py-2 px-4 rounded-[10px] 
        ${disabled 
          ? "bg-gray-400 cursor-not-allowed" 
          : "bg-green-600 hover:not-focus:bg-green-700 cursor-pointer"
        }`}
    >
      {buttonName}
    </button>
  </>
  )
}

export default Button01