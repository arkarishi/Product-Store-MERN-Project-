import { Container } from '@chakra-ui/react'
import { VStack, Text, SimpleGrid } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { useProductStore } from '../store/product.js'
import ProductCard from '../components/ProductCard.jsx'
import React from 'react'

const HomePage = () => {
  const {fetchProducts, products} = useProductStore();

  React.useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);
  
  console.log("products", products);

  return (
    <Container maxW='container.xl' py={12}>
      <VStack spacing={8}>
        <Text fontSize={"30"} fontWeight={"bold"} bgGradient='linear(to-r, cyan.500, blue.500)' bgClip='text' textAlign='center'>
          Current Products 🚀
        </Text>

        {/* Add null/undefined check before using .map() */}
        {products && Array.isArray(products) && products.length > 0 ? (
          <SimpleGrid
            columns={{ base: 1, md: 2, lg: 3 }}
            spacing={10}
            w={"full"}
          >
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </SimpleGrid>
        ) : (
          <Text fontSize={"20"} textAlign='center' fontWeight='bold' color='gray.500'>
            No products found 🥲{" "}
            <Link to={"/create"}>
              <Text as='span' color='blue.500' _hover={{ textDecoration: 'underline' }}>
                Create a Product
              </Text>
            </Link>
          </Text>
        )}
      </VStack>
    </Container>
  )
}

export default HomePage
