import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Heading,
  HStack,
  Spinner,
  Text,
} from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import { useGetTodoTodosTodoIdGet } from "../api/client";

export function TodoDetailPage() {
  const { todoId } = useParams();
  const query = useGetTodoTodosTodoIdGet(todoId ?? "", {
    query: {
      enabled: Boolean(todoId),
    },
  });

  const todo = query.data?.status === 200 ? query.data.data : null;

  return (
    <Container maxW="3xl" py={10}>
      <HStack justify="space-between" mb={6}>
        <Heading size="lg">Todo Details</Heading>
        <Button
          variant="outline"
          onClick={() => {
            window.location.hash = "/";
          }}
        >
          Back
        </Button>
      </HStack>

      {query.isLoading ? (
        <HStack>
          <Spinner size="sm" />
          <Text>Loading todo...</Text>
        </HStack>
      ) : null}

      {query.isError ? <Text color="red.500">Could not load todo.</Text> : null}

      {!query.isLoading && !todo ? (
        <Text color="gray.500">Todo not found.</Text>
      ) : null}

      {todo ? (
        <Card.Root>
          <Card.Body>
            <Heading size="md" mb={3}>
              {todo.title}
            </Heading>
            <HStack mb={3}>
              <Badge colorPalette={todo.is_completed ? "green" : "yellow"}>
                {todo.is_completed ? "Completed" : "Open"}
              </Badge>
              <Text fontSize="sm" color="gray.500">
                ID: {todo.id}
              </Text>
            </HStack>
            <Box mb={3}>
              <Text fontWeight="medium">Description</Text>
              <Text color="gray.600">{todo.description || "No description provided."}</Text>
            </Box>
            <Box mb={3}>
              <Text fontWeight="medium">Charge Point ID</Text>
              <Text color="gray.600">{todo.charge_point_id || "None"}</Text>
            </Box>
            <Text fontSize="sm" color="gray.500">
              Created: {new Date(todo.created_at).toLocaleString()}
            </Text>
            <Text fontSize="sm" color="gray.500">
              Updated: {new Date(todo.updated_at).toLocaleString()}
            </Text>
          </Card.Body>
        </Card.Root>
      ) : null}
    </Container>
  );
}
