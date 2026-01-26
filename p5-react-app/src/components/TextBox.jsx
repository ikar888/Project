const TextBox = ({placeHolderText, type, onChange, value}) => {

  return (
    <>
      <input className='bg-white rounded-[5px]'
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeHolderText}
      />
    </>
  )
}

export default TextBox;