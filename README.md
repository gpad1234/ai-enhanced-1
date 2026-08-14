# Build AI-Enhanced Web Apps

Small, runnable lessons based on Theo Despoudis' source repository at `/Users/gp/ai-apps-source`: build one visible behavior at a time, then connect the pieces.

## Book Source Map

Use the book repository as the reference implementation while completing each lesson:

| Guide lesson | Book source project | Focus |
| --- | --- | --- |
| 1. Interaction shell | `ch02/chat-client` | Client-side chat experience |
| 2. Server boundary | `ch02/chat-client-next` | Next.js chat application |
| 3. Model integration | `ch03/chat-providers` | Switching AI providers safely |
| 4. Streaming | `ch03/chat-streaming` | Progressive model responses |
| 5. Rich AI UI | `ch04/chat-rsc*` | React Server Components and AI UI |

The source repository also includes `ch03/chat-multimedia` and `ch03/chat-vercel-ai` for follow-up experiments.

## Project Plan

Complete one step, run its check, then move forward. Do not add an AI provider key until Step 4.

### Step 1: Run the interaction shell

- Open [index.html](index.html) in a browser.
- Select each action and submit a prompt with the button and `Cmd/Ctrl + Enter`.
- Check: the selected action appears in the response and messages do not overlap.
- Reference: `ch02/chat-client`.

### Step 2: Define the chat contract

- Create a `POST /api/chat` request shape with `message` and `action` fields.
- Define the response shape as `{ "message": "..." }`.
- Check: write one success example and one error example in the project notes before writing the endpoint.
- Reference: `ch02/chat-client-next`.

### Step 3: Move to the Chapter 2 app

- Copy `ch02/chat-client-next` into a new working directory, leaving the book source unchanged.
- Run its documented install and development commands.
- Locate its chat page, input component, and API route.
- Check: submit a request to its local endpoint and render a placeholder reply.

### Step 4: Connect one model provider

- Copy the environment-variable pattern from `ch03/chat-providers/.env.example`.
- Store the provider key only in the server environment.
- Map each UI action to a short, server-side instruction.
- Check: a request returns one live model response; a missing key returns a helpful error without exposing configuration.

### Step 5: Add streaming

- Use `ch03/chat-streaming` as the reference.
- Add a pending assistant message, then append received chunks to it.
- Add a Stop control using `AbortController`.
- Check: a longer response visibly arrives in pieces and can be cancelled.

### Step 6: Add one useful capability

- Choose only one: image input from `ch03/chat-multimedia`, provider switching from `ch03/chat-providers`, or a structured/tool response from a `ch04/chat-rsc*` example.
- State the input, expected output, and failure state before implementation.
- Check: manually exercise the happy path and failure path.

### Step 7: Make it dependable

- Add tests for empty prompts, failed requests, cancellation, and action-to-instruction mapping.
- Add a length limit before requests reach the model.
- Check: run the project tests and verify no API key appears in browser code or commits.

## Lesson 1: Make the assistant feel useful

This first lesson has no dependencies, server, or API key. It lets you practice the interaction that matters before any model call exists:

1. Open [index.html](index.html) in a browser.
2. Select an action such as **Summarize**.
3. Enter a request and submit it with the button or `Cmd/Ctrl + Enter`.
4. Inspect the optimistic response, loading state, action label, and conversation history.

The browser currently uses a deterministic local response in [app.js](app.js). That keeps the lesson runnable and makes the UI contract explicit.

### Checkpoint

You should be able to ask "Summarize this release note" and see a response that acknowledges the active action. Try a few different action buttons and verify that the context changes.

## Lesson 2: Add a protected server endpoint

Move the model request to a server route such as `POST /api/chat`. Send only the user message and the selected action from the browser. Keep your provider API key in the server environment, never in JavaScript shipped to the browser.

Suggested response shape:

```json
{ "message": "The assistant response" }
```

Replace `createLocalReply()` in [app.js](app.js) with `fetch('/api/chat', ...)`, then handle loading and error states using the UI already here.

## Lesson 3: Make the prompt intentional

On the server, map each action to a narrow system instruction. For example, **Summarize** should request a concise summary, while **Explain** should request a clear, step-by-step explanation. Validate the request body and cap message length before calling the provider.

## Lesson 4: Stream the answer

Change the server route to stream tokens and update the last assistant message as chunks arrive. Preserve cancellation with `AbortController`, and show a Stop control while the request is in progress.

## Lesson 5: Test the boundaries

Add tests for an empty prompt, server failure, cancelled streaming, and each action-to-instruction mapping. Log request duration and provider errors without recording users' full prompts.

## Next exercise

When Lesson 1 feels solid, choose a framework for the server boundary. A small Next.js app or a Vite frontend plus an API server are both good next moves. The goal is unchanged: keep the API key on the server and evolve one observable behavior per lesson.