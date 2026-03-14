import { createBrowserRouter } from "react-router";
import { Layout } from "./components/layout";
import { Home } from "./pages/home";
import { QuizSubjects } from "./pages/quiz-subjects";
import { QuizList } from "./pages/quiz-list";
import { QuizTake } from "./pages/quiz-take";
import { QuizResults } from "./pages/quiz-results";
import { Books } from "./pages/books";
import { BookDetail } from "./pages/book-detail";
import { Profile } from "./pages/profile";
import { ProfileEdit } from "./pages/profile-edit";
import { ProfileAccount } from "./pages/profile-account";
import { Login } from "./pages/login";
import { Signup } from "./pages/signup";
import { NotFound } from "./pages/not-found";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "quizzes", Component: QuizSubjects },
      { path: "quizzes/:subject", Component: QuizList },
      { path: "quiz/:id", Component: QuizTake },
      { path: "quiz/:id/results", Component: QuizResults },
      { path: "books", Component: Books },
      { path: "books/:id", Component: BookDetail },
      { path: "profile", Component: Profile },
      { path: "profile/edit", Component: ProfileEdit },
      { path: "profile/account", Component: ProfileAccount },
      { path: "*", Component: NotFound },
    ],
  },
  { path: "/login", Component: Login },
  { path: "/signup", Component: Signup },
]);
