import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { expect, it, vi } from "vitest";
import { CourseCard } from "@/components/academy";
import { courses } from "@/lib/academy";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: ReactNode }) => <a>{children}</a>,
}));

it("cycles each collage independently and keeps the title visible", () => {
  render(<>{courses.map(course => <CourseCard key={course.slug} course={course} />)}</>);
  const cards = screen.getAllByRole("article");
  const featured = (i: number) => cards[i].querySelector("img")?.getAttribute("src");
  courses.forEach((course, i) => {
    const button = screen.getByRole("button", { name: "Switch featured photo for " + course.title });
    expect(featured(i)).toBe(course.image);
    for (const image of [...course.collage, course.image]) {
      fireEvent.click(button);
      expect(featured(i)).toBe(image);
      expect(cards[i].querySelector("h3")?.textContent).toBe(course.title);
      const next = (i + 1) % cards.length;
      expect(featured(next)).toBe(courses[next].image);
    }
  });
});
