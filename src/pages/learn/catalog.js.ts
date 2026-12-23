import { courses } from "../../data/campus";

export const GET = () => new Response(`window.TcuCourses = ${JSON.stringify(courses)};`, {
  headers: { "Content-Type": "text/javascript; charset=utf-8" },
});
