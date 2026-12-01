
import { Link } from "react-router";

function NotFoundPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-4xl font-bold">404</h1>
      <h2 className="text-xl font-semibold">Сторінку не знайдено</h2>

      <Link className="btn btn-primary" to="/">Повернутися на головну</Link>
    </section>
  );
}

export default NotFoundPage;
