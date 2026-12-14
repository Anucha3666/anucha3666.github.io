'use client'
import { motion } from 'motion/react'
import React, { useEffect, useRef, useState } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from './accordion'

interface TimelineEntry {
  header?: string | React.ReactNode | React.ReactNode[]
  title: string | React.ReactNode
  summary?: string | string[]
  content?: React.ReactNode | React.ReactNode[]
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)
  const [heightContainer, setHeightContainer] = useState(0)
  const [scrollTop, setScrollTop] = useState(0)
  // จำกัดการ re-render ให้เกิดไม่เกินรอบเฟรมเดียวต่อการเลื่อนหน้าจอ
  const scrollRafRef = useRef(0)

  useEffect(() => {
    const container = containerRef.current
    const content = contentRef.current
    if (!content || !container) return
    if (heightContainer === 0) setHeightContainer(container?.scrollHeight)
    if (height === 0) setHeight(content?.scrollHeight)
    const handleScroll = () => {
      if (scrollRafRef.current) return
      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = 0
        setScrollTop(content.scrollTop)
      })
    }

    content.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.cancelAnimationFrame(scrollRafRef.current)
      content.removeEventListener('scroll', handleScroll)
    }
  }, [height, heightContainer])

  return (
    <div
      ref={containerRef}
      className='w-full max-w-7xl h-[74vh] overflow-hidden bg-[#FFFFFF05] backdrop-blur-md rounded-2xl shadow-xl border-[1px] border-[#00000005]'>
      <div
        ref={contentRef}
        className='w-full h-full justify-center items-center overflow-auto font-sans'>
        <div className='w-full h-max font-sans md:px-4'>
          <div className='relative max-w-7xl mx-auto pb-6 pt-6'>
            {data?.map((item, index) => (
              <div key={index} className='flex justify-start md:gap-10 pb-12'>
                <div className='sticky min-w-0 flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs md:min-w-16 lg:max-w-sm md:w-[12rem]'>
                  <div className='h-10 absolute left-3 md:left-3 w-10 rounded-full bg-white flex items-center justify-center'>
                    <div className='h-4 w-4 rounded-full bg-neutral-200 border border-neutral-300 dark:border-neutral-700 p-2' />
                  </div>
                  <h3 className='hidden md:block text-xl md:pl-18 md:text-5xl font-bold text-neutral-500 dark:text-neutral-100'>
                    {item.title}
                  </h3>
                </div>

                <div className='relative w-full pl-16 pr-3 max-md:flex-1 max-md:min-w-0 md:pl-4 md:pr-4'>
                  <h3 className='md:hidden block text-2xl mb-4 text-left font-bold text-neutral-500 dark:text-neutral-100'>
                    {item.title}
                  </h3>

                  {Array.isArray(item?.header) ? (
                    item?.header?.map((header, i) => {
                      const contents = React.Children.toArray(item.content)
                      return (
                        <React.Fragment key={i}>
                          <div className={i > 0 ? 'pt-4' : ''}>{header}</div>
                          <p className=' indent-8'>
                            {Array.isArray(item?.summary) && item?.summary[i]}
                          </p>
                          {item?.content !== undefined && (
                            <Accordion type='multiple' className=' w-full'>
                              <AccordionItem value='shipping'>
                                <AccordionTrigger className='group'>
                                  <span className='group-data-[state=open]:hidden'>
                                    View Details
                                  </span>
                                  <span className='hidden group-data-[state=open]:inline'>
                                    Hide Details
                                  </span>
                                </AccordionTrigger>
                                <AccordionContent>
                                  {contents[i]}
                                </AccordionContent>
                              </AccordionItem>
                            </Accordion>
                          )}
                        </React.Fragment>
                      )
                    })
                  ) : (
                    <>
                      {item?.header}
                      <p className=' text-sm indent-8 my-1'>{item.summary}</p>
                      {item?.content !== undefined && (
                        <Accordion type='multiple' className=' w-full'>
                          <AccordionItem value='shipping'>
                            <AccordionTrigger className='group'>
                              <span className='group-data-[state=open]:hidden'>
                                View Details
                              </span>
                              <span className='hidden group-data-[state=open]:inline'>
                                Hide Details
                              </span>
                            </AccordionTrigger>
                            <AccordionContent>{item.content}</AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}
            <div className='absolute md:left-8 h-full left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-200 dark:via-neutral-700 to-transparent to-[99%]  [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] '>
              <motion.div
                style={{
                  height:
                    scrollTop + heightContainer * (scrollTop === 0 ? 0.3 : 0.5)
                }}
                className='absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-purple-500 via-blue-500 to-transparent from-[0%] via-[40%] rounded-full'
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
