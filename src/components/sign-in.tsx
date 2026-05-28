import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import { useUserInfoStore } from "@/store/user-store";
import InputForm from "./input-form";
import { TUserSignIn, userSignInSchema } from "@/lib/types";
import { useOpenModal } from "@/lib/hooks";
import { toast } from "sonner";

export function SignIn() {
  const signIn = useUserInfoStore((state) => state.signIn);

  const form = useForm<TUserSignIn>({
    resolver: zodResolver(userSignInSchema),
    defaultValues: {
      code: "",
      password: "",
    },
  });

  const { openModal, onModalChange } = useOpenModal(() => form.reset());

  const handleSignIn = async ({ code, password }: TUserSignIn) => {
    const isSuccess = await signIn(code, password);

    if (!isSuccess) {
      toast.error("Failed!", {
        description: "Please recheck your Code or your Password.",
        duration: 2000,
      });
      return;
    }

    toast.success("Success!", {
      description: "Xin chao, welcome to PCB Defect System 😊!",
    });
  };

  return (
    <Dialog open={openModal} onOpenChange={onModalChange}>
      <DialogTrigger asChild>
        <Button variant="default">Sign in</Button>
      </DialogTrigger>
      <DialogContent className="w-fit max-w-none">
        <DialogHeader>
          <DialogTitle>Sign in</DialogTitle>
          <DialogDescription className="w-[26rem] 2xl:w-[20rem]">
            Input your Code and your Password below. Click Sign in when you're
            done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSignIn)}
            className="space-y-4"
          >
            <InputForm
              control={form.control}
              name="code"
              label="Code"
              // type="number"
              placeholder="Enter your Code without V..."
            />
            <InputForm
              control={form.control}
              name="password"
              label="Password"
              type="password"
              placeholder="Enter your password..."
            />
            <DialogFooter>
              <Button type="submit">Sign in</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
