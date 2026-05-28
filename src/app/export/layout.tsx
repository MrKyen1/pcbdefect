import ExportContextProvider from "@/context/ExportContextProvider";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ExportContextProvider>{children}</ExportContextProvider>;
}
