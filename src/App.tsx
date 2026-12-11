import { Box, ChakraProvider } from '@chakra-ui/react'
import { Card } from './components/Card'
import { Layout } from './components/Layout'

function App() {
  return (
    <ChakraProvider>
      <Box minHeight='100vh' backgroundColor='#9413dc' padding='25px'>
        <Layout>
          <Card />
        </Layout>
      </Box>
    </ChakraProvider>
  );
}

export default App;
