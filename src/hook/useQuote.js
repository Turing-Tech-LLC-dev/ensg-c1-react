import { useContext } from "react";
import { QuoteContext } from "../context/quotes/QuoteContext";

export function useQuote() {
    return useContext(QuoteContext);
}