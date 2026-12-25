import { Text, Title, SimpleGrid, Container, Loader, Flex } from '@mantine/core';
import '@mantine/core/styles.css';

import ProductCard from '@/App/components/ProductCard/ProductCard';
import { useTypedDispatch, useTypedSelector } from '@/App/hooks/storeHooks';
import { useEffect } from 'react';
import { fetchProducts } from '@/App/store/productSlice';
// import { useProduct } from '@/App/hooks/useProducts';

export default function ContainerCard() {
    // const { data, loading, isError } = useProduct();

    const products=useTypedSelector((state)=>state.product.products)
    const loading=useTypedSelector((state)=>state.product.loading)
    const error=useTypedSelector((state)=>state.product.error)

    const dispatch=useTypedDispatch()

    useEffect(()=>{
        dispatch(fetchProducts())
    },[dispatch])

    if (loading) {
        return (
            <Flex justify="center" py="xl">
                <Loader color="#54B46A" />
            </Flex>
        );
    }

    if (error) return <Text c="black">{error}</Text>;

    return (
        <Container size={1280} px="md" pb={40}>
            <Title c="black" mt={40}>
                Catalog
            </Title>
            <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="md" mt={40}>
                {products.map((item) => (
                    <ProductCard key={item.id} item={item} />
                ))}
            </SimpleGrid>
        </Container>
    );
}
