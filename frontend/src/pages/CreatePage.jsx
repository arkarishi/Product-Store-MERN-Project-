import { Container, useColorModeValue, VStack, Heading, Box, Input, Button, useToast } from '@chakra-ui/react'
import React from 'react'
import { useProductStore } from '../store/product.js'

const CreatePage = () => {
  const [newProduct, setNewProduct] = React.useState({
    name: '',
    price: '',
    image: '',
  })

  const { createProduct } = useProductStore()
  const toast = useToast()

  const handleAddProduct = async () => {
    const {success, message} = await createProduct(newProduct)
    if(!success){
      toast({
        title: "Error",
        description: message,
        status: "error",
        isClosable: true,
      })
    } else{
      toast({
        title: "Success",
        description: message,
        status: "success",
        isClosable: true,
      })
    }
    setNewProduct({ name: '', price: '', image: '' })
  }
  return (
    <Container maxW={"container.sm"}>
      <VStack spacing={8} align="stretch">
        <Heading as={"h1"} size={"2xl"} textAlign={"center"} mb={8}>
          Create New Product
        </Heading>
        <Box
          w={"full"} 
          bg={useColorModeValue("white","gray.800")} 
          p={6} 
          rounded={"lg"} 
          shadow={"md"}
        >
          <Input
            placeholder="Product Name"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            mb={4}
          />
          <Input
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            mb={4}
          />
          <Input
            placeholder="Image URL"
            value={newProduct.image}
            onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
            mb={4}
          />
          <Button colorScheme={"blue"} onClick={handleAddProduct}>
            Add Product
          </Button>
        </Box>
      </VStack>
    </Container>
  )
}

export default CreatePage
