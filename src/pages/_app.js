// import "@/styles/globals.css";
import { DataContextProvider } from "@/context/data-context";
import "../styles/style.css"
export default function App({ Component, pageProps }) {
  return <DataContextProvider >
    <Component {...pageProps} />
  </DataContextProvider>;
}
