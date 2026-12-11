import { Box, Center, Heading, Input } from '@chakra-ui/react'
import { Button } from './Button'
import { login } from '../services/login'

export const Card = () => {
  return (
    <Box
      as='section'
      backgroundColor='#FFFFFF'
      borderRadius='25px'
      maxWidth='420px'
      mx='auto'
      padding='20px'
    >
      <Center marginBottom='16px'>
        <Heading as='h2' size='md'>Faça o login</Heading>
      </Center>
      <Input type='email' placeholder='E-mail' aria-label='E-mail' marginBottom='10px' />
      <Input type='password' placeholder='Senha' aria-label='Senha' />
      <Button onClick={login}>Entrar</Button>
    </Box>
  )
}