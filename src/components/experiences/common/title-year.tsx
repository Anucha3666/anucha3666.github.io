export const TitleYear = ({ strat = '', end = '' }) => {
  return (
    <div className=' flex flex-col gap-4 items-center'>
      <p className=' text-[44px] text-center'>
        {end !== '' ? end : new Date()?.getFullYear()}
      </p>
      {strat && <div className=' w-2 h-8 bg-white rounded-2xl' />}
      <p className=' text-[44px] text-center'>{strat}</p>
    </div>
  )
}
