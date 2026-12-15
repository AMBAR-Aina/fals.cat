import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Landing } from "./Landing";
import { Privacy } from "./Privacy";
import "./index.css";

const rootElement = document.getElementById("root");
if (rootElement === null) {
  throw new Error("index.html must contain an element with id 'root'");
}

const isPrivacy = /\/privacitat(?:\/index\.html|\/)?$/.test(location.pathname);

createRoot(rootElement).render(
  <StrictMode>{isPrivacy ? <Privacy /> : <Landing />}</StrictMode>,
);
