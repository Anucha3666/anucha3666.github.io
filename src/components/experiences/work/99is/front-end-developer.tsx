import { WHO_IMAGE } from '@/constants'
import Image from 'next/image'
import { ExperienceHeader } from '../../common'

export const FrontEndDeveloperWork = () => {
  const timeline = [
    {
      text: 'เริ่มจากไปเดินสวนทุเรียนเอง ไม่ได้นั่งออฟฟิศสั่งงาน ลงพื้นที่จริง คุยกับเจ้าของสวน 2 ที่ จนได้ของที่ใช่',
      img: 'sourcing'
    },
    {
      text: 'พอได้สวนแล้ว ก็คิดว่าทำไมไม่ติดตามทุเรียนแบบรายต้นไปเลย เลยติดเสา IoT ไว้ที่สวนทั้งสอง คอยเก็บข้อมูลแบบเรียลไทม์',
      img: 'iot'
    },
    {
      text: 'ส่วนนี้แหละที่ Dev ในตัวออกมาทำงาน นั่งเขียนระบบติดตามทุเรียนเองทั้งหมด ตั้งแต่ต้นจนถึงปลายทาง',
      img: 'dev'
    },
    {
      text: 'ก่อนส่งออกต้องมั่นใจว่าคุณภาพโอเค เลยบินไปทดสอบทุเรียนทั้งในไทยและหน้างานต่างประเทศด้วยตัวเอง',
      img: 'qa'
    },
    {
      text: 'ถึงเวลาขายจริง! ไปนั่งหน้าร้านกับคู่ค้าที่จีนเองเลย 10 วันเต็มๆ คุยกับลูกค้าทุกคนแบบสดๆ',
      img: 'retail'
    },
    {
      text: 'แล้วก็ไปเปิดบูธหน้าห้างอีก 8 วัน คนเดินผ่านไปมา ต้องเรียกลูกค้าเองแบบสุดฤทธิ์',
      img: 'booth'
    },
    {
      text: 'บางล็อตก็ขายส่งแบบเปิดตู้เลย 3 วัน เร็วและตรงไปตรงมา',
      img: 'wholesale'
    },
    {
      text: 'ปิดท้ายด้วยการไลฟ์สดร่วมกับทีมไลฟ์ในจีน 1 วันเต็ม นี่คือครั้งแรกที่รู้สึกว่าทุเรียนไทยขายผ่านจอได้จริง',
      img: 'live'
    }
  ]

  return (
    <div className=' w-fullpy-2 gap-2 flex flex-col justify-center items-start'>
      <ExperienceHeader
        text='99IS'
        label='Front-End Developer & UX/UI Designer'
        placeName=' 99 Industrial Solutions co., ltd. (SNC)'
        location='Rayong, TH'
        isCompany
      />

      <div className='w-full rounded-2xl border-2 border-green-300 p-6'>
        <div className='flex items-center gap-2 text-green-400 -mt-4'>
          <div className='text-2xl font-bold'>Project</div>
          <p className='snc-logo !text-green-600 text-4xl mt-0.5'>DEMETER</p>
          <div className='text-2xl font-bold'>Durian Export to China</div>
        </div>
        <div className='w-full'>
          <Image
            src={WHO_IMAGE}
            width={400}
            height={300}
            className='object-contain w-full '
            alt={'WHO_IMAGE'}
          />
        </div>

        {/* Timeline */}
        <div className='relative hidden'>
          {/* เส้นแกนกลาง */}
          <div className='absolute left-1/2 top-0 bottom-0 w-px bg-green-200 -translate-x-1/2 hidden md:block' />

          <div className='space-y-10'>
            {timeline.map((step, i) => {
              const isLeft = i % 2 === 0
              return (
                <div
                  key={i}
                  className='flex flex-col md:flex-row items-center gap-4'>
                  {/* ฝั่งซ้าย */}
                  <div
                    className={`flex-1 ${isLeft ? '' : 'order-2 md:order-1'}`}>
                    {isLeft ? (
                      <p className='text-sm text-gray-700 leading-relaxed md:text-right'>
                        {step.text}
                      </p>
                    ) : (
                      <div className='w-full h-40 rounded-xl bg-green-50 border border-dashed border-green-300 flex items-center justify-center text-green-400 text-xs'>
                        [ {step.img} ]
                      </div>
                    )}
                  </div>

                  {/* จุดกลาง */}
                  <div className='w-3 h-3 rounded-full bg-green-400 shrink-0 hidden md:block' />

                  {/* ฝั่งขวา */}
                  <div className={`flex-1 ${isLeft ? 'order-2' : ''}`}>
                    {isLeft ? (
                      <div className='w-full h-40 rounded-xl bg-green-50 border border-dashed border-green-300 flex items-center justify-center text-green-400 text-xs'>
                        [ {step.img} ]
                      </div>
                    ) : (
                      <p className='text-sm text-gray-700 leading-relaxed'>
                        {step.text}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className='  '>
        <div className='flex gap-2 items-center'>
          <div className=' w-[4px] h-[4px] rounded-full bg-black' />
          <p>
            Responsible for website development and user interface design
            (UX/UI)
          </p>
        </div>
        <div className='flex gap-2 items-center'>
          <div className=' w-[4px] h-[4px] rounded-full bg-black' />
          <p>
            Collaborated with teams to enhance website usability and visual
            appeal
          </p>
        </div>
      </div>
    </div>
  )
}
