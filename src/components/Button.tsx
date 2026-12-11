import type { MouseEventHandler, ReactNode } from 'react'
import { Button as ChakraButton } from '@chakra-ui/react'

interface ButtonProps {
  children: ReactNode
  onClick: MouseEventHandler<HTMLButtonElement>
}

export const Button = ({ children, onClick }: ButtonProps) => {
  return (
    <ChakraButton
      onClick={onClick}
      colorScheme='teal'
      size='sm'
      width='100%'
      marginTop='12px'
    >
      {children}
    </ChakraButton>
  )
}
