import InvestigationContextProvider from "@/context/InvestigationItemsContextProvider";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <InvestigationContextProvider type="ASSY Defect" pageType="PE2">
      {children}
    </InvestigationContextProvider>
  );
}
