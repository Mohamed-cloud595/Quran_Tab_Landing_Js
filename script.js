import { clickLabelEvent, observeElement } from "./utils.js";

const labelElement = document.querySelectorAll("label");
const sectionElement = document.querySelectorAll("section");

labelElement.forEach(clickLabelEvent);
observeElement(sectionElement);
