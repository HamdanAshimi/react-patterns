import { createContext, useContext } from "react";

const AccordItemConnect = createContext();

export function useAccordionItemContext() {
  const ctx = useContext(AccordItemConnect);

  if (!ctx) {
    throw new Error(
      "AccordionItem-related components must be wrapped in an <Accordion.Item> ",
    );
  }

  return ctx;
}

export default function AccordionItem({ id, className, children }) {
  return (
    <AccordItemConnect.Provider value={id}>
      <li className={className}>{children}</li>
    </AccordItemConnect.Provider>
  );
}
