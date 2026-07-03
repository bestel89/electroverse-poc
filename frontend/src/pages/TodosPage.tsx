import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Heading,
  HStack,
  Input,
  Spinner,
  Stack,
  Text,
  Textarea,
} from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  getListTodosTodosGetQueryKey,
  useCreateTodoTodosPost,
  useHealthCheckHealthGet,
  useListTodosTodosGet,
} from "../api/client";
import type { TodoCreate } from "../api/client";

const createTodoSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(200, "Title must be 200 characters or less"),
  description: z
    .string()
    .trim()
    .max(1000, "Description must be 1000 characters or less")
    .optional(),
  charge_point_id: z
    .string()
    .trim()
    .max(100, "Charge point ID must be 100 characters or less")
    .optional(),
});

type CreateTodoForm = z.infer<typeof createTodoSchema>;

export function TodosPage() {
  const queryClient = useQueryClient();
  const todosQuery = useListTodosTodosGet();
  const healthQuery = useHealthCheckHealthGet();
  const createTodoMutation = useCreateTodoTodosPost({
    mutation: {
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: getListTodosTodosGetQueryKey(),
        });
      },
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateTodoForm>({
    resolver: zodResolver(createTodoSchema),
    defaultValues: {
      title: "",
      description: "",
      charge_point_id: "",
    },
  });

  const onSubmit = (values: CreateTodoForm) => {
    const payload: TodoCreate = {
      title: values.title.trim(),
      description: values.description?.trim() || null,
      charge_point_id: values.charge_point_id?.trim() || null,
      is_completed: false,
    };

    createTodoMutation.mutate(
      { data: payload },
      {
        onSuccess: () => {
          reset();
        },
      },
    );
  };

  const todos = todosQuery.data?.status === 200 ? todosQuery.data.data : [];
  const isHealthy = healthQuery.data?.status === 200;

  return (
    <Container maxW="4xl" py={10}>
      <HStack justify="space-between" mb={6} align="center">
        <Box>
          <Heading size="xl">Electroverse TODO App</Heading>
          <Text color="gray.500">React + Router + Query + Orval + Chakra UI</Text>
        </Box>
        <Badge colorPalette={isHealthy ? "green" : "red"} px={3} py={1} borderRadius="full">
          {isHealthy ? "API Healthy" : "API Unavailable"}
        </Badge>
      </HStack>

      <Card.Root mb={6}>
        <Card.Header>
          <Heading size="md">Create TODO</Heading>
        </Card.Header>
        <Card.Body>
          <Box as="form" onSubmit={handleSubmit(onSubmit)}>
            <Stack gap={4}>
              <Box>
                <Input placeholder="Title" {...register("title")} />
                {errors.title && (
                  <Text color="red.500" fontSize="sm" mt={1}>
                    {errors.title.message}
                  </Text>
                )}
              </Box>

              <Box>
                <Textarea placeholder="Description (optional)" {...register("description")} />
                {errors.description && (
                  <Text color="red.500" fontSize="sm" mt={1}>
                    {errors.description.message}
                  </Text>
                )}
              </Box>

              <Box>
                <Input
                  placeholder="Charge Point ID (optional)"
                  {...register("charge_point_id")}
                />
                {errors.charge_point_id && (
                  <Text color="red.500" fontSize="sm" mt={1}>
                    {errors.charge_point_id.message}
                  </Text>
                )}
              </Box>

              <Button type="submit" loading={createTodoMutation.isPending}>
                Create TODO
              </Button>

              {createTodoMutation.isError && (
                <Text color="red.500" fontSize="sm">
                  Could not create TODO. Check API/database connectivity.
                </Text>
              )}
            </Stack>
          </Box>
        </Card.Body>
      </Card.Root>

      <Card.Root>
        <Card.Header>
          <Heading size="md">Todos</Heading>
        </Card.Header>
        <Card.Body>
          {todosQuery.isLoading ? (
            <HStack>
              <Spinner size="sm" />
              <Text>Loading todos...</Text>
            </HStack>
          ) : null}

          {todosQuery.isError ? (
            <Text color="red.500">Could not load todos.</Text>
          ) : null}

          {!todosQuery.isLoading && !todos.length ? (
            <Text color="gray.500">No todos yet. Create one above.</Text>
          ) : null}

          <Stack gap={3}>
            {todos.map((todo) => (
              <Box key={todo.id} borderWidth="1px" borderRadius="md" p={4}>
                <HStack justify="space-between" mb={1}>
                  <Heading size="sm">{todo.title}</Heading>
                  <Badge colorPalette={todo.is_completed ? "green" : "yellow"}>
                    {todo.is_completed ? "Completed" : "Open"}
                  </Badge>
                </HStack>
                {todo.description ? (
                  <Text color="gray.600" mb={2}>
                    {todo.description}
                  </Text>
                ) : null}
                <HStack justify="space-between" align="center">
                  <Text fontSize="sm" color="gray.500">
                    Created {new Date(todo.created_at).toLocaleString()}
                  </Text>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      window.location.hash = `/todos/${todo.id}`;
                    }}
                  >
                    View
                  </Button>
                </HStack>
              </Box>
            ))}
          </Stack>
        </Card.Body>
      </Card.Root>
    </Container>
  );
}
