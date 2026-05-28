import InvestigationContextProvider from "@/context/InvestigationItemsContextProvider";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <InvestigationContextProvider type="PCB Defect" pageType="PCB">
      {children}
    </InvestigationContextProvider>
  );
}
