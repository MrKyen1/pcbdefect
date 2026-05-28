import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
// import { Form } from "@/components/ui/form";
// import InputForm from "./input-form";
import { TUserSignUp, userSignUpSchema } from "@/lib/types";
// import ComboboxForm from "./combobox-form";
import { useOpenModal } from "@/lib/hooks";
import Link from "next/link";

export function SignUp() {
  const form = useForm<TUserSignUp>({
    resolver: zodResolver(userSignUpSchema),
    defaultValues: {
      code: "",
      password: "",
      fullName: "",
    },
  });

  const { openModal, setOpenModal, onModalChange } = useOpenModal(() =>
    form.reset(),
  );

  // const handleSignUp = async (form: TUserSignUp) => {
  //   console.log("🚀 ~ handleSignUp ~ factory:", form.factory);
  //   console.log("🚀 ~ handleSignUp ~ dept:", form.dept);
  //   console.log("🚀 ~ handleSignUp ~ fullName:", form.fullName);
  //   console.log("🚀 ~ handleSignUp ~ password:", form.password);
  //   console.log("🚀 ~ handleSignUp ~ code:", form.code);
  //   setOpenModal(false);
  // };

  return (
    // <Dialog open={openModal} onOpenChange={onModalChange}>
    //   <DialogTrigger asChild>
    <Button variant="outline" className="mr-4" asChild>
      <Link href="http://cvn-veng/portalsite/SignUp.aspx" target="_blank">
        Sign up
      </Link>
    </Button>
    //   </DialogTrigger>
    //   <DialogContent className="w-fit max-w-none">
    //     <DialogHeader>
    //       <DialogTitle>Sign up</DialogTitle>
    //       <DialogDescription className="w-[26rem] 2xl:w-[20rem]">
    //         Enter all information below. Click Sign up when you're done.
    //       </DialogDescription>
    //     </DialogHeader>
    //     <Form {...form}>
    //       <form
    //         onSubmit={form.handleSubmit(handleSignUp)}
    //         className="space-y-4"
    //       >
    //         <InputForm
    //           control={form.control}
    //           name="code"
    //           label="Code"
    //           type="number"
    //           placeholder="Enter your Code without V..."
    //         />
    //         <InputForm
    //           control={form.control}
    //           name="password"
    //           label="Password"
    //           type="password"
    //           placeholder="Enter your password..."
    //         />
    //         <InputForm
    //           control={form.control}
    //           name="fullName"
    //           label="Full name"
    //           placeholder="Enter your full name..."
    //         />
    //         <ComboboxForm
    //           control={form.control}
    //           setValue={form.setValue}
    //           name="factory"
    //           label="Factory"
    //           items={[
    //             { label: "Thang Long (TL)", value: "TL" },
    //             { label: "Tien Son (TS)", value: "TS" },
    //           ]}
    //           maxHeight="10rem"
    //         />
    //         <ComboboxForm
    //           control={form.control}
    //           setValue={form.setValue}
    //           name="dept"
    //           label="Dept"
    //           items={[
    //             { label: "ASSY", value: "ASSY" },
    //             { label: "PCB", value: "PCB" },
    //             { label: "PE2", value: "PE2" },
    //           ]}
    //           maxHeight="10rem"
    //         />
    //         <DialogFooter>
    //           <Button type="submit">Sign up</Button>
    //         </DialogFooter>
    //       </form>
    //     </Form>
    //   </DialogContent>
    // </Dialog>
  );
}
