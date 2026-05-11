import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App";
import "@testing-library/jest-dom";

test("renders transactions", () => {
  render(<App />);
  expect(screen.getByText("Salary")).toBeInTheDocument();
});

test("adds transaction", () => {
  render(<App />);

  fireEvent.change(screen.getByPlaceholderText("add transaction"), {
    target: { value: "Food" }
  });

  fireEvent.click(screen.getByText("Add"));

  expect(screen.getByText("Food")).toBeInTheDocument();
});

test("search filters transactions", () => {
  render(<App />);

  fireEvent.change(screen.getByPlaceholderText("search"), {
    target: { value: "salary" }
  });

  expect(screen.getByText("Salary")).toBeInTheDocument();
});