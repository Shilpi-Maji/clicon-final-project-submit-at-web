import LoginForm from "@/components/LoginForm";
import { Breadcrumb } from "@/components/Breadcrumb";

export default function Page() {
  return (
    <main>
      <Breadcrumb items={["User Account", "Sign In"]} />
      <div className="px-4 py-12 sm:py-16">
        <LoginForm />
      </div>
    </main>
  );
}
