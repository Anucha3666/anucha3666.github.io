export const MaintenanceTechnicianWork = () => {
  return (
    <div className=' w-full py-2 gap-2 flex flex-col justify-center items-start'>
      <div className=' pl-2'>
        {[
          'Provided customer service and resolved technical issues',
          'Conducted training sessions for students on telecommunication systems',
          'Installed and repaired fiber optic cables',
          'Troubleshot and maintained telecommunication network systems',
          'Performed routine maintenance on communication equipment and network infrastructure',
          'Installed and upgraded various signal cable systems',
          'Documented maintenance activities and prepared technical reports'
        ]?.map((info, i) => (
          <div key={i} className='flex gap-2 items-center'>
            <div className=' w-[4px] h-[4px] rounded-full bg-black dark:bg-white' />
            <p>{info}</p>
          </div>
        ))}
        {/* สไปสายไฟล์เบอร์ offtice, เดินสาย, ดูแลและซ่อมบำรุงห้อง server, service ลูกค้าที่หน้างาน, เทรนให้กับนักศึกษาที่มาดูงานที่บริษัท */}
      </div>
    </div>
  )
}
