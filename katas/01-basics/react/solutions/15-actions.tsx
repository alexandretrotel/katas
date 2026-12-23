// API: <form action={fn}> · useActionState · useFormStatus · useOptimistic · useTransition
import { type ReactNode, useActionState, useOptimistic, useState, useTransition } from "react";
import { useFormStatus } from "react-dom";

// A <button>: "Save", or "Saving..." and disabled while the form around it is sending.
export function SubmitButton(): ReactNode {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? "Saving..." : "Save"}</button>;
}

type NewsletterProps = {
  subscribe: (previousState: string, formData: FormData) => Promise<string>;
};

// `subscribe(previousState, formData)` is async and returns a message (a string).
// A <form> with <input name="email">, a <button>, and a <p> with the last message
// (empty at the start). useActionState gives you [state, formAction].
export function Newsletter({ subscribe }: NewsletterProps): ReactNode {
  const [message, formAction] = useActionState(subscribe, "");
  return (
    <form action={formAction}>
      <input name="email" />
      <button>Subscribe</button>
      <p>{message}</p>
    </form>
  );
}

// A <button> with the number of likes. `sendLike()` is async and returns the new number.
// useTransition: disable the button while it is pending, then save the new number.
export function LikeButton({
  initialLikes,
  sendLike,
}: {
  initialLikes: number;
  sendLike: () => Promise<number>;
}): ReactNode {
  const [likes, setLikes] = useState(initialLikes);
  const [isPending, startTransition] = useTransition();
  function handleClick() {
    startTransition(async () => {
      const newLikes = await sendLike();
      startTransition(() => setLikes(newLikes));
    });
  }
  return (
    <button disabled={isPending} onClick={handleClick}>
      {likes}
    </button>
  );
}

// `likes` comes from the parent, and `sendLike()` is async.
// A <form> with a <button> that shows likes + 1 right away, BEFORE the server answers.
// If sendLike fails, React goes back to `likes` by itself.
export function OptimisticLike({
  likes,
  sendLike,
}: {
  likes: number;
  sendLike: () => Promise<unknown>;
}): ReactNode {
  const [shown, addLike] = useOptimistic<number, void>(likes, (current) => current + 1);
  async function like() {
    addLike();
    await sendLike();
  }
  return (
    <form action={like}>
      <button>{shown}</button>
    </form>
  );
}
