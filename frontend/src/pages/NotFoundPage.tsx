import { Button, Container, Heading, Stack, Text } from "@chakra-ui/react";

export function NotFoundPage() {
  return (
    <Container maxW="lg" py={16}>
      <Stack gap={4}>
        <Heading>Page not found</Heading>
        <Text color="gray.500">The route does not exist in this frontend app.</Text>
        <Button
          width="fit-content"
          onClick={() => {
            window.location.hash = "/";
          }}
        >
          Go home
        </Button>
      </Stack>
    </Container>
  );
}
