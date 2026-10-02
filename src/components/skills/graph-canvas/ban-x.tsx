import { cn } from '@/lib/utils'
import { Ban } from 'lucide-react'
import { FC } from 'react'

export const BanX: FC<{ size?: 'md' | 'lg'; className: string }> = ({
  size = 'md',
  className
}) => {
  const ClassName =
    'flex justify-center items-center aspect-square rounded-full group-hover:bg-red-200/5 group-hover:backdrop-blur-xs transition-all duration-300'

  const H =
    size === 'md'
      ? ['h-[50%]', 'h-[70%]', '40%']
      : ['h-[400%]', 'h-[70%]', '40%']
  return (
    <div className={cn(className, COMMON_CN_BAN_X)}>
      <div
        className={cn(H[0], ClassName, 'delay-[1s] group-hover:delay-[2.5s]')}>
        <div
          className={cn(
            H[1],
            ClassName,
            'delay-[1.5s] group-hover:delay-[2s]'
          )}>
          <div
            className={cn(
              H[1],
              ClassName,
              'delay-[2s] group-hover:delay-[1.5s]'
            )}>
            <Ban
              size={H[2]}
              className='text-transparent group-hover:text-red-500 transition-all duration-300 delay-[2.5s] group-hover:delay-[1s]'
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export const COMMON_CN_BAN_X =
  'absolute flex overflow-hidden justify-center items-center bg-transparent group-hover:bg-red-200/5 group-hover:backdrop-blur-xs transition-all duration-300 delay-[0.5s] group-hover:delay-[3s]'
